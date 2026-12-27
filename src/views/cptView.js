import { FlightModel } from '../sim/flightModel.js';
import { soundEngine } from '../audio/soundEngine.js';
import { renderGauge } from '../sim/gaugesRenderer.js';
import { setupHiDPICanvas } from '../core/canvasDpr.js';

export function renderCptView(container, app) {
  const pack = app.activeAircraft;
  const procedures = pack.procedures;
  const cptGauges = pack.cockpit.cptGauges || pack.cockpit.gauges.slice(0, 6);
  const controls = pack.cockpit.controls;
  const sliders = pack.cockpit.sliders || [{ id: 'throttle', field: 'throttle', label: '油门杆 (Throttle)' }];

  let procIdx = 0;
  let stepIdx = 0;
  let guidedMode = true;
  let lastClickedId = null;
  let completedBanner = false;
  let mistakeMsg = '';
  let mistakeTimer = null;
  let rafId = null;
  let lastTs = 0;
  const gaugeCtxMap = new Map();

  const model = new FlightModel(pack);

  function showMistake(msg) {
    mistakeMsg = msg;
    soundEngine.playError();
    const toast = container.querySelector('#cpt-mistake-toast');
    if (toast) {
      toast.style.display = 'block';
      toast.innerHTML = msg;
    }
    clearTimeout(mistakeTimer);
    mistakeTimer = setTimeout(() => {
      mistakeMsg = '';
      const t = container.querySelector('#cpt-mistake-toast');
      if (t) t.style.display = 'none';
    }, 4800);
  }

  function clearMistake() {
    mistakeMsg = '';
    clearTimeout(mistakeTimer);
    const t = container.querySelector('#cpt-mistake-toast');
    if (t) t.style.display = 'none';
  }

  function loadProcedure(idx) {
    procIdx = idx;
    stepIdx = 0;
    lastClickedId = null;
    completedBanner = false;
    clearMistake();
    model.reset(procedures[procIdx].preset);
    buildDOM();
  }

  function updateCheckProgress() {
    const proc = procedures[procIdx];
    if (stepIdx >= proc.steps.length) return false;
    const step = proc.steps[stepIdx];
    if (step.check(model, lastClickedId)) {
      stepIdx += 1;
      lastClickedId = null;
      clearMistake();
      soundEngine.playChime(true);
      if (stepIdx >= proc.steps.length) {
        completedBanner = true;
        app.markCptDone(proc.id);
      }
      refreshControlsAndChecklist(true);
      return true;
    }
    return false;
  }

  function diagnoseControlAction(ctrl) {
    const proc = procedures[procIdx];
    if (stepIdx >= proc.steps.length) return;
    const step = proc.steps[stepIdx];
    const caps = pack.capabilities;

    // 针对典型物理前置条件的精准教员诊断
    if (ctrl.id === 'starter') {
      if (caps.starterType === 'pneumatic' && (!model.mainAirValveOn || model.mainAirKg < 15)) {
        showMistake('⚠️ <strong>起动失败诊断</strong>：主冷气未接通或气压不足！初教-6 靠高压冷气冲转气缸，请先打开【主冷气总开关】。');
        return;
      }
      if (caps.starterType === 'electric' && !model.batteryOn) {
        showMistake('⚠️ <strong>起动失败诊断</strong>：未接通主电瓶电源（24V/28V），起动与点火控制电路无法工作！请先打开【主电瓶开关】。');
        return;
      }
      if (caps.apuSupported && !model.apuOn) {
        showMistake('⚠️ <strong>起动失败诊断</strong>：尾部 APU 尚未起动或未接通引气（APU BLEED），没有高压气源无法吹转大涵道比涡扇发动机！请先打开【APU 起动与引气】。');
        return;
      }
      if (!model.fuelValveOn) {
        showMistake('⚠️ <strong>起动失败诊断</strong>：燃油泵 / 燃油总开关仍处于关闭断油状态，起动机只能空转无法着火！');
        return;
      }
      if (caps.conditionLever && model.conditionLever < 0.25) {
        showMistake('⚠️ <strong>起动失败诊断</strong>：涡桨【状态杆 Condition Lever】仍在 0% 断油位（FUEL SO），请先推至 35% 以上顺桨供油区！');
        return;
      }
      if (caps.mixtureControl && model.mixture < 0.2) {
        showMistake('⚠️ <strong>起动失败诊断</strong>：红头混合比杆仍在 0% 断油位（Idle Cut-Off），请先推至全富油（100%）！');
        return;
      }
      if (model.magneto === 0) {
        showMistake('⚠️ <strong>起动失败诊断</strong>：点火开关处于 OFF 断火位，请先切至双路点火位再起动！');
        return;
      }
    }

    if (ctrl.kind === 'gear' && model.gearHandle === 1 && model.iasKmh > pack.specs.speeds.maxGear) {
      showMistake(`⚠️ <strong>超速放轮警告</strong>：当前空速 ${Math.round(model.iasKmh)} 超出放轮限速（${pack.specs.speeds.maxGear}）！请先收油门消速！`);
      return;
    }

    if (ctrl.kind === 'flap' && model.flapDetentIdx > 0 && model.iasKmh > pack.specs.speeds.maxFlaps) {
      showMistake(`⚠️ <strong>超速放襟翼警告</strong>：当前空速超出襟翼限速！请先减速至白弧区以内再放襟翼。`);
      return;
    }

    // 若操作的控件不是当前步骤目标且未能推进步骤，给出温和顺序提醒
    if (ctrl.id !== step.target) {
      showMistake(`👨‍✈️ <strong>教员顺序提醒</strong>：你操作了【${ctrl.label}】，但当前第 ${stepIdx + 1} 步应执行：<strong>${step.title}</strong>`);
    }
  }

  function controlDomId(ctrl, idx) {
    return ctrl.domId || `${ctrl.id}_${idx}`;
  }

  function buildDOM() {
    const proc = procedures[procIdx];
    const gaugeCols = cptGauges.length <= 4 ? 2 : 3;

    container.innerHTML = `
      <div class="sim-toolbar">
        <div class="sim-mission-tabs">
          ${procedures.map((p, idx) => {
            const done = app.progress.cptDone.includes(p.id);
            return `<button class="btn btn-sm ${idx === procIdx ? 'btn-primary' : ''}" data-proc="${idx}">${done ? '✅ ' : ''}${p.title.replace('科目 ', '')}</button>`;
          }).join('')}
        </div>
        <div class="sim-options">
          <button class="btn btn-sm ${guidedMode ? 'btn-amber' : ''}" id="btn-cpt-guide">${guidedMode ? '💡 教员高亮指引：开' : '🎯 独立盲操考核'}</button>
          <button class="btn btn-sm" id="btn-cpt-warmup" title="加速暖机至起飞工作温度">⚡ 加速暖机</button>
          <button class="btn btn-sm" id="btn-cpt-reset">🔄 重置本科目</button>
        </div>
      </div>

      <div id="cpt-mistake-toast" class="cpt-toast" style="display:${mistakeMsg ? 'block' : 'none'};">${mistakeMsg}</div>

      <div class="cockpit-layout">
        <div class="cockpit-panel-frame">
          <div class="cockpit-panel-header">
            <span style="font-weight:700;color:#d1fae5;">${pack.meta.shortName} · ${proc.title}</span>
            <span class="badge badge-blue" id="cpt-engine-badge">发动机状态</span>
          </div>

          <div class="gauges-grid" style="grid-template-columns:repeat(${gaugeCols},1fr);">
            ${cptGauges.map((g) => `
              <div class="gauge-slot" data-cpt-id="${g.id}">
                <canvas data-cpt-gauge="${g.id}" width="140" height="140"></canvas>
                <div class="gauge-caption">${g.label}</div>
              </div>
            `).join('')}
          </div>

          <div class="controls-deck" style="margin-bottom:12px;">
            ${controls.map((c, idx) => {
              const cid = controlDomId(c, idx);
              const isGuarded = c.id === 'emergair';
              return `
                <div class="cockpit-ctrl ${isGuarded ? 'guarded' : ''}" data-cpt-id="${c.id}" id="ctrl-${cid}">
                  <div class="ctrl-label">${c.label}</div>
                  ${c.kind === 'gearLights'
                    ? `<div class="gear-lights" id="cpt-gear-lamps"><span class="gear-lamp"></span><span class="gear-lamp"></span><span class="gear-lamp"></span></div>`
                    : `<div class="ctrl-state" id="st-${cid}">--</div>`}
                </div>
              `;
            }).join('')}
          </div>

          <div class="demo-controls" style="background:#0f171b;padding:12px;border-radius:8px;border:1px solid #2c403a;">
            ${sliders.map((s) => `
              <div class="slider-group" data-cpt-id="${s.id}" style="padding:6px;border-radius:6px;">
                <label><span>${s.label}</span><strong id="lbl-${s.id}">0%</strong></label>
                <input type="range" id="cpt-sl-${s.id}" min="0" max="100" value="${Math.round((model[s.field] ?? 0) * 100)}" />
              </div>
            `).join('')}
          </div>
        </div>

        <aside class="card">
          <div class="card-title">
            <span>📋 教员检查单进度</span>
            <span class="badge badge-blue" id="cpt-step-counter">0 / ${proc.steps.length}</span>
          </div>
          <p style="font-size:12.5px;color:var(--text-dim);margin-bottom:10px;">${proc.subtitle}</p>
          <div class="checklist-steps" id="cpt-checklist"></div>
          <div id="cpt-complete-box" style="margin-top:12px;"></div>
        </aside>
      </div>
    `;

    // 初始化 HiDPI 仪表画布
    gaugeCtxMap.clear();
    cptGauges.forEach((g) => {
      const c = container.querySelector(`canvas[data-cpt-gauge="${g.id}"]`);
      if (c) gaugeCtxMap.set(g.id, setupHiDPICanvas(c, 140, 140));
    });

    container.querySelectorAll('[data-proc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundEngine.playClick();
        loadProcedure(Number(btn.dataset.proc));
      });
    });

    container.querySelector('#btn-cpt-guide')?.addEventListener('click', () => {
      soundEngine.playClick();
      guidedMode = !guidedMode;
      buildDOM();
    });

    container.querySelector('#btn-cpt-reset')?.addEventListener('click', () => {
      soundEngine.playClick();
      loadProcedure(procIdx);
    });

    container.querySelector('#btn-cpt-warmup')?.addEventListener('click', () => {
      if (model.engineRunning) {
        model.oilTempC = Math.max(model.oilTempC, 50);
        model.chtC = Math.max(model.chtC, 140);
        soundEngine.playChime(true);
        updateCheckProgress();
      } else {
        showMistake('⚠️ 发动机尚未着车运转，请先完成起动再执行暖机！');
      }
    });

    let starterTimer = null;
    controls.forEach((c, idx) => {
      const cid = controlDomId(c, idx);
      const el = container.querySelector(`#ctrl-${cid}`);
      if (!el) return;

      const triggerSound = () => {
        if (c.sound === 'pneumatic') soundEngine.playPneumaticHiss(0.35);
        else if (c.sound === 'starter') soundEngine.playStarter(pack.capabilities.starterType);
        else soundEngine.playClick();
      };

      if (c.kind === 'hold') {
        const startCrank = () => {
          model[c.field] = true;
          triggerSound();
          diagnoseControlAction(c);
          refreshControlsAndChecklist();
          clearTimeout(starterTimer);
          starterTimer = setTimeout(() => {
            model[c.field] = false;
            refreshControlsAndChecklist();
          }, 1900);
        };
        el.addEventListener('mousedown', startCrank);
        el.addEventListener('touchstart', (e) => { e.preventDefault(); startCrank(); });
      } else {
        el.addEventListener('click', () => {
          triggerSound();
          if (c.kind === 'toggle') {
            model[c.field] = !model[c.field];
          } else if (c.kind === 'toggleNumber') {
            model[c.field] = model[c.field] > 0.5 ? 0 : 1;
          } else if (c.kind === 'cycle') {
            const len = (c.labels || []).length || 4;
            model[c.field] = ((model[c.field] || 0) + 1) % len;
          } else if (c.kind === 'gear') {
            model.toggleGear();
          } else if (c.kind === 'flap') {
            model.toggleFlaps();
          } else if (c.kind === 'gearLights') {
            lastClickedId = c.id;
          }
          const advanced = updateCheckProgress();
          if (!advanced) {
            diagnoseControlAction(c);
            refreshControlsAndChecklist();
          }
        });
      }
    });

    sliders.forEach((s) => {
      const input = container.querySelector(`#cpt-sl-${s.id}`);
      if (!input) return;
      input.addEventListener('input', () => {
        model[s.field] = Number(input.value) / 100;
        const lbl = container.querySelector(`#lbl-${s.id}`);
        if (lbl) lbl.textContent = `${input.value}%`;
      });
    });

    refreshControlsAndChecklist();
  }

  function refreshControlsAndChecklist(autoScroll = false) {
    const proc = procedures[procIdx];
    const currentStep = stepIdx < proc.steps.length ? proc.steps[stepIdx] : null;
    const targetId = guidedMode && currentStep ? currentStep.target : null;

    container.querySelectorAll('[data-cpt-id]').forEach((el) => {
      el.classList.toggle('highlight-target', Boolean(targetId && el.dataset.cptId === targetId));
    });

    controls.forEach((c, idx) => {
      if (c.kind === 'gearLights') return;
      const cid = controlDomId(c, idx);
      const stEl = container.querySelector(`#st-${cid}`);
      if (!stEl) return;

      let text = '--';
      let cls = '';
      if (c.kind === 'toggle') {
        const on = Boolean(model[c.field]);
        text = on ? (c.onText || 'ON') : (c.offText || 'OFF');
        cls = on ? (c.onStyle || 'on') : '';
      } else if (c.kind === 'toggleNumber') {
        const on = (model[c.field] || 0) > 0.5;
        text = on ? (c.onText || 'ON') : (c.offText || 'OFF');
        cls = on ? (c.onStyle || 'warn') : '';
      } else if (c.kind === 'cycle') {
        const val = model[c.field] || 0;
        text = c.labels?.[val] || String(val);
        cls = val === (c.labels.length - 1) ? 'on' : val > 0 ? 'warn' : '';
      } else if (c.kind === 'hold') {
        const active = Boolean(model[c.field]);
        text = active ? (c.activeText || '起动中...') : (c.idleText || '点击起动');
        cls = active ? 'on' : 'warn';
      } else if (c.kind === 'gear') {
        text = model.gearHandle === 1 ? '放下 (DOWN)' : '收上 (UP)';
        cls = model.gearHandle === 1 ? 'on' : '';
      } else if (c.kind === 'flap') {
        text = model.getFlapLabel();
        cls = model.flapDetentIdx > 0 ? 'warn' : '';
      }
      stEl.textContent = text;
      stEl.className = `ctrl-state ${cls}`;
    });

    sliders.forEach((s) => {
      const lbl = container.querySelector(`#lbl-${s.id}`);
      if (lbl) lbl.textContent = `${Math.round((model[s.field] ?? 0) * 100)}%`;
    });

    const pType = pack.capabilities.propulsionType;
    const pwrStr = pType === 'jet'
      ? `N1 ${Math.round(model.n1Pct)}%`
      : (pType === 'turboprop'
        ? (model.propBrakeOn ? `HOTEL (TQ ${Math.round(model.tqPct)}%)` : `TQ ${Math.round(model.tqPct)}% · NP ${Math.round(model.npPct)}%`)
        : `${Math.round(model.rpm)} RPM`);
    const badge = container.querySelector('#cpt-engine-badge');
    if (badge) {
      badge.textContent = model.engineRunning ? `发动机运转中 · ${pwrStr}` : '发动机停车';
      badge.className = `badge ${model.engineRunning ? 'badge-green' : 'badge-amber'}`;
    }

    const counter = container.querySelector('#cpt-step-counter');
    if (counter) counter.textContent = `${Math.min(stepIdx, proc.steps.length)} / ${proc.steps.length}`;

    const list = container.querySelector('#cpt-checklist');
    if (list) {
      list.innerHTML = proc.steps.map((st, idx) => {
        const cls = idx < stepIdx ? 'done' : idx === stepIdx ? 'current' : '';
        return `
          <div class="check-step ${cls}">
            <div class="step-idx">${idx < stepIdx ? '✓' : idx + 1}</div>
            <div>
              <div style="font-weight:700;color:${idx === stepIdx ? '#fef3c7' : '#e2e8f0'};">${st.title}</div>
              ${idx === stepIdx ? `<div style="font-size:12px;color:var(--text-dim);margin-top:3px;">${st.detail}</div>` : ''}
            </div>
          </div>
        `;
      }).join('');

      if (autoScroll) {
        const curEl = list.querySelector('.check-step.current');
        curEl?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }

    const compBox = container.querySelector('#cpt-complete-box');
    if (compBox) {
      if (completedBanner) {
        compBox.innerHTML = `
          <div class="lesson-section" style="border-color:#22c55e;background:#0f2b1c;text-align:center;">
            <div style="font-size:16px;font-weight:800;color:#4ade80;margin-bottom:6px;">🎉 科目演练通过！</div>
            <div style="font-size:12.5px;color:#d1fae5;margin-bottom:10px;">你已熟练掌握【${proc.title}】标准流程！</div>
            <div style="display:flex;gap:8px;justify-content:center;">
              ${procIdx < procedures.length - 1
                ? `<button class="btn btn-primary btn-sm" id="btn-next-proc">下一程序科目 →</button>`
                : `<button class="btn btn-success btn-sm" id="btn-cpt-to-sim">进入第四阶段：实时模拟飞行 →</button>`}
            </div>
          </div>
        `;
        compBox.querySelector('#btn-next-proc')?.addEventListener('click', () => loadProcedure(procIdx + 1));
        compBox.querySelector('#btn-cpt-to-sim')?.addEventListener('click', () => app.navigate('sim'));
      } else {
        compBox.innerHTML = '';
      }
    }
  }

  function loop(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    const presetName = procedures[procIdx].preset;
    const pType = pack.capabilities.propulsionType;
    const isFast = pType === 'jet' || pType === 'turboprop';
    if (presetName === 'cpt_approach' || presetName === 'cpt_emergency_air') {
      model.updatePneumaticsAndSurfaces(dt);
      if (pType === 'jet') model.updateJetEngine(dt, 0.95);
      else if (pType === 'turboprop') model.updateTurbopropEngine(dt, 0.95);
      else model.updatePistonEngine(dt, 0.96);

      const baseSpeed = pack.specs.speeds.cruiseMin;
      const sbDrop = pack.capabilities.speedbrake ? model.speedbrakePos * 125 : 0;
      const gearDrop = pack.capabilities.retractableGear ? model.gearPos * (isFast ? 45 : 28) : 0;
      const flapDrop = model.flapPos * (isFast ? 65 : 26);
      const targetIas = Math.max(pack.specs.speeds.finalApproach * 0.92, baseSpeed * 0.55 + model.throttle * baseSpeed * 0.85 - sbDrop - gearDrop - flapDrop);
      model.iasKmh += (targetIas - model.iasKmh) * Math.min(1, dt * (model.speedbrake ? 1.35 : 0.85));
    } else {
      model.step(dt, { pitch: 0, roll: 0, yaw: 0 });
      model.vx = 0;
      model.vz = 0;
      model.x = 60;
      model.z = 0;
    }

    const evs = model.consumeEvents();
    if (evs.includes('gear_lock') || evs.includes('engine_start')) soundEngine.playThump();

    soundEngine.updateEngine(model.rpm, model.throttle, model.engineRunning, pack.specs.maxRpm);
    updateCheckProgress();

    const tel = model.getTelemetry();
    cptGauges.forEach((g) => {
      const ctx = gaugeCtxMap.get(g.id);
      if (ctx) renderGauge(ctx, g, tel, pack);
    });

    const pwrStr = pType === 'jet'
      ? `N1 ${Math.round(model.n1Pct)}%`
      : (pType === 'turboprop'
        ? (model.propBrakeOn ? `HOTEL 锁桨 (TQ ${Math.round(model.tqPct)}%)` : `TQ ${Math.round(model.tqPct)}% · NP ${Math.round(model.npPct)}%`)
        : `${Math.round(model.rpm)} RPM`);
    const badge = container.querySelector('#cpt-engine-badge');
    if (badge) {
      badge.textContent = model.engineRunning ? `发动机运转中 · ${pwrStr}` : '发动机停车';
    }

    container.querySelectorAll('#cpt-gear-lamps .gear-lamp').forEach((l) => {
      l.className = 'gear-lamp';
      if (!model.batteryOn) return;
      if (model.gearPos >= 0.98) l.classList.add('green');
      else if (model.gearPos <= 0.02) l.classList.add('red');
      else l.classList.add('amber');
    });

    rafId = requestAnimationFrame(loop);
  }

  loadProcedure(0);
  rafId = requestAnimationFrame(loop);

  return () => {
    clearTimeout(mistakeTimer);
    if (rafId) cancelAnimationFrame(rafId);
    soundEngine.stopEngineLoop();
  };
}

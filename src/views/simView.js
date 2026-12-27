import { FlightModel } from '../sim/flightModel.js';
import { MissionTracker } from '../sim/missions.js';
import { renderWorldView } from '../sim/worldRenderer.js';
import { renderGauge } from '../sim/gaugesRenderer.js';
import { soundEngine } from '../audio/soundEngine.js';
import { formatSpeed, formatAlt, formatVS, formatMP, formatPress, speedFromKmh, altFromM } from '../core/units.js';
import { setupHiDPICanvas } from '../core/canvasDpr.js';

export function renderSimView(container, app) {
  const pack = app.activeAircraft;
  const caps = pack.capabilities;
  const u = pack.units;
  const pType = caps.propulsionType;
  const isJet = pType === 'jet';
  const isTurboprop = pType === 'turboprop';
  const assistLabelOn = caps.fbwProtection ? '🛡️ 电传:正常法则' : '🛡️ 辅助:开';
  const assistLabelOff = caps.fbwProtection ? '⚡ 电传:直接法则' : '⚡ 拟真物理';

  const model = new FlightModel(pack);
  const tracker = new MissionTracker(pack, pack.missions[0]?.id || 'takeoff');
  model.reset(tracker.mission.preset);

  let paused = false;
  let slowMo = false;
  let showGates = true;
  let cameraMode = 'cockpit'; // 'cockpit' | 'chase'
  let weatherPreset = 'calm';
  let failurePreset = 'none';
  let showHelp = false;
  let showProfileOnly = false;
  let debriefReport = null;
  let rafId = null;
  let lastTs = 0;
  let flightTimeAccum = 0;

  // 飞行轨迹记录器（每 0.4s 采样一点，最多 600 点）
  const flightLog = [];
  let logSampleAccum = 0;

  const keys = new Set();
  const stick = { pitch: 0, roll: 0, yaw: 0 };
  const mouseStick = { enabled: true, dragging: false, startX: 0, startY: 0, pitch: 0, roll: 0 };

  function applyWeatherPreset(presetKey) {
    weatherPreset = presetKey;
    if (presetKey === 'crosswind') {
      model.setWeather({ windSpeedMs: 6, windDirDeg: 180, turbulence: 0.12 });
    } else if (presetKey === 'storm') {
      model.setWeather({ windSpeedMs: 11, windDirDeg: 165, turbulence: 0.55 });
    } else {
      model.setWeather({ windSpeedMs: 0, windDirDeg: 180, turbulence: 0 });
    }
  }

  function applyFailurePreset(failKey) {
    failurePreset = failKey;
    model.clearFailures();
    if (failKey === 'engineOut') {
      // 若在地面则自动抬升至五边高空便于立即体验无动力滑翔迫降！
      if (model.onGround && model.y < 10) {
        model.reset('final_approach');
        model.y = Math.max(model.y, 290);
      }
      model.setFailure('engineOut', true);
    } else if (failKey === 'sysFail') {
      if (caps.pneumaticSystem) {
        if (model.onGround) {
          model.reset('final_approach');
          model.gearHandle = 0;
          model.gearPos = 0;
        }
        model.setFailure('pneumaticLeak', true);
      } else {
        model.setFailure('electricalFail', true);
      }
    }
  }

  function loadMission(missionId) {
    tracker.load(missionId);
    model.reset(tracker.mission.preset);
    applyWeatherPreset(weatherPreset);
    failurePreset = 'none';
    const failSel = container.querySelector('#sel-sim-failure');
    if (failSel) failSel.value = 'none';
    paused = false;
    debriefReport = null;
    showProfileOnly = false;
    flightLog.length = 0;
    logSampleAccum = 0;
    stick.pitch = 0;
    stick.roll = 0;
    stick.yaw = 0;
    mouseStick.dragging = false;
    mouseStick.pitch = 0;
    mouseStick.roll = 0;
    syncSliders();
    renderMissionTabs();
    renderModal();
  }

  container.innerHTML = `
    <div class="sim-toolbar">
      <div class="sim-mission-tabs" id="sim-mission-tabs"></div>
      <div class="sim-options">
        <button class="btn btn-sm" id="btn-sim-cam" title="快捷键 C：切换座舱内/机外追尾视角">🎥 视角[C]: 座舱</button>
        <select class="sim-select" id="sel-sim-weather" title="切换侧风与乱流气象条件">
          <option value="calm">🌤️ 静风无乱流</option>
          <option value="crosswind">🌬️ 正侧风 6m/s</option>
          <option value="storm">⛈️ 强侧风+乱流</option>
        </select>
        <select class="sim-select" id="sel-sim-failure" title="注入特情故障练习迫降与应急处置">
          <option value="none">🛡️ 特情：正常</option>
          <option value="engineOut">🔥 空中发动机停车</option>
          <option value="sysFail">${caps.pneumaticSystem ? '💨 主冷气漏气失压' : '🔋 发电机失效'}</option>
        </select>
        <button class="btn btn-sm btn-success" id="btn-sim-assist">${assistLabelOn}</button>
        <button class="btn btn-sm" id="btn-sim-gates">⭕ 引导环</button>
        <button class="btn btn-sm" id="btn-sim-slow">🐢 0.5×</button>
        <button class="btn btn-sm" id="btn-sim-profile">📊 轨迹讲评</button>
        <button class="btn btn-sm" id="btn-sim-pause">⏸️ 暂停</button>
        <button class="btn btn-sm" id="btn-sim-reset">🔄 重置</button>
        <button class="btn btn-sm" id="btn-sim-help">⌨️ 键位</button>
      </div>
    </div>

    <div class="instructor-bar" id="sim-instructor-bar">
      <div class="instructor-text" id="sim-instructor-text">准备起飞...</div>
      <span class="badge badge-blue" id="sim-gamepad-badge">🖱️ 拖拽画面/键盘</span>
    </div>

    <div class="sim-stage">
      <div>
        <div class="viewport-wrap" style="cursor:crosshair;" title="按住鼠标左键在画面内上下左右拖动即可虚拟推拉驾驶杆">
          <canvas id="sim-world-canvas" width="960" height="440"></canvas>
        </div>

        <div class="sim-gauges-strip">
          <div class="sim-gauge-cell"><canvas id="sg-asi" width="120" height="120"></canvas><div class="sim-gauge-val" id="gv-asi">0</div></div>
          <div class="sim-gauge-cell"><canvas id="sg-ai" width="120" height="120"></canvas><div class="sim-gauge-val" id="gv-ai">0° / 0°</div></div>
          <div class="sim-gauge-cell"><canvas id="sg-alt" width="120" height="120"></canvas><div class="sim-gauge-val" id="gv-alt">0</div></div>
          <div class="sim-gauge-cell"><canvas id="sg-vsi" width="120" height="120"></canvas><div class="sim-gauge-val" id="gv-vsi">0</div></div>
          <div class="sim-gauge-cell"><canvas id="sg-turn" width="120" height="120"></canvas><div class="sim-gauge-val" id="gv-turn">侧滑 0°</div></div>
          <div class="sim-gauge-cell"><canvas id="sg-hdg" width="120" height="120"></canvas><div class="sim-gauge-val" id="gv-hdg">090°</div></div>
        </div>
      </div>

      <aside class="sim-side-console">
        <div class="console-section">
          <h4>🎛️ ${pack.meta.shortName} 动力操纵台</h4>
          <div class="slider-group" style="margin-bottom:8px;">
            <label><span>${isJet ? '推力杆 (Shift/Ctrl)' : (isTurboprop ? '功率杆 Power (Shift/Ctrl)' : '油门杆 (Shift/Ctrl)')}</span><strong id="sim-v-thr">8%</strong></label>
            <input type="range" id="sim-sl-thr" min="0" max="100" value="8" />
          </div>
          ${caps.conditionLever ? `
            <div class="slider-group" style="margin-bottom:8px;">
              <label><span>状态杆 Condition (100%=AUTO)</span><strong id="sim-v-cond">100%</strong></label>
              <input type="range" id="sim-sl-cond" min="0" max="100" value="100" />
            </div>
          ` : ''}
          ${caps.constantSpeedProp ? `
            <div class="slider-group" style="margin-bottom:8px;">
              <label><span>变距杆 (R / F · 100%小距)</span><strong id="sim-v-prop">100%</strong></label>
              <input type="range" id="sim-sl-prop" min="0" max="100" value="100" />
            </div>
          ` : ''}
          ${caps.mixtureControl ? `
            <div class="slider-group" style="margin-bottom:8px;">
              <label><span>红头混合比杆 (100%=全富油)</span><strong id="sim-v-mix">100%</strong></label>
              <input type="range" id="sim-sl-mix" min="0" max="100" value="100" />
            </div>
          ` : ''}
          <div class="slider-group" style="margin-bottom:8px;">
            <label><span>升降舵配平 ( [ / ] )</span><strong id="sim-v-trim">0%</strong></label>
            <input type="range" id="sim-sl-trim" min="-100" max="100" value="0" />
          </div>
          ${caps.cowlFlaps ? `
            <div class="slider-group">
              <label><span>鱼鳞片散热风门</span><strong id="sim-v-gill">60%</strong></label>
              <input type="range" id="sim-sl-gill" min="0" max="100" value="60" />
            </div>
          ` : ''}
        </div>

        <div class="console-section">
          <h4>⚙️ 构型 / 减速 / 应急控制</h4>
          <div style="display:grid;grid-template-columns:${caps.retractableGear ? '1fr 1fr' : '1fr'};gap:7px;margin-bottom:7px;">
            ${caps.retractableGear ? `<button class="btn btn-sm btn-success" id="btn-sim-gear">起落架 [G]: 下</button>` : ''}
            <button class="btn btn-sm" id="btn-sim-flap">襟翼 [V]: ${model.getFlapLabel()}</button>
          </div>
          ${caps.speedbrake ? `
            <button class="btn btn-sm" style="width:100%;margin-bottom:7px;" id="btn-sim-sb">扰流/减速板 [H]: 收起</button>
          ` : ''}
          ${caps.reverseThrust ? `
            <button class="btn btn-sm" style="width:100%;margin-bottom:7px;" id="btn-sim-rev">反推装置 [T]: 关闭 (仅地面)</button>
          ` : ''}
          ${caps.hotelModePropBrake ? `
            <button class="btn btn-sm" style="width:100%;margin-bottom:7px;" id="btn-sim-pbrk">螺旋桨刹车 (PROP BRK): 解除</button>
          ` : ''}
          ${caps.emergencyGearAir ? `
            <button class="btn btn-sm btn-danger" style="width:100%;margin-bottom:7px;" id="btn-sim-emergair">🚨 应急冷气放轮: OFF</button>
          ` : ''}
          <button class="btn btn-sm" style="width:100%;margin-bottom:8px;" id="btn-sim-brake">按住${caps.brakeType === 'pneumatic' ? '冷气' : '液压'}刹车 [B]</button>
          ${caps.retractableGear ? `
            <div style="display:flex;align-items:center;justify-content:space-between;background:#0d1419;padding:6px 10px;border-radius:6px;border:1px solid var(--border);">
              <span style="font-size:11.5px;color:var(--text-dim);">起落架信号灯</span>
              <div class="gear-lights" id="sim-gear-lamps" style="padding:0;">
                <span class="gear-lamp green"></span><span class="gear-lamp green"></span><span class="gear-lamp green"></span>
              </div>
            </div>
          ` : `<div style="font-size:11.5px;color:#4ade80;text-align:center;">✓ 固定前三点起落架（无需收放）</div>`}
        </div>

        <div class="console-section">
          <h4>🔥 发动机与系统监控</h4>
          <div class="telemetry-mini">
            <div class="tele-item"><span>${isJet ? '风扇转速 N1' : (isTurboprop ? '输出扭矩 TQ' : '转速 RPM')}</span><strong id="t-rpm">0</strong></div>
            <div class="tele-item"><span>${isJet ? '排气 EGT' : (isTurboprop ? '六叶桨速 NP' : (caps.constantSpeedProp ? '进气压力' : '混合比'))}</span><strong id="t-aux1">--</strong></div>
            <div class="tele-item"><span>${isJet ? '发动机状态' : (isTurboprop ? '涡轮温 ITT' : '汽缸温 CHT')}</span><strong id="t-cht">--</strong></div>
            <div class="tele-item"><span>滑油压力</span><strong id="t-oil">--</strong></div>
            <div class="tele-item"><span>${caps.pneumaticSystem ? '主冷气压力' : '剩余航油'}</span><strong id="t-aux2">--</strong></div>
            <div class="tele-item"><span>迎角 / 过载</span><strong id="t-aoa">0° / 1.0G</strong></div>
          </div>
        </div>

        <div class="console-section" style="font-size:11.5px;color:var(--text-dim);">
          <strong>多维操控：</strong>画面拖拽虚拟摇杆 · <code>W/S/A/D</code> 姿态 · <code>Q/E</code> 舵 · <code>C</code> 机外视角${caps.speedbrake ? ' · <code>H</code> 减速板' : ''}
        </div>
      </aside>
    </div>

    <div id="sim-modal-root"></div>
  `;

  function drawFlightProfileCanvas(canvas) {
    if (!canvas) return;
    const ctx = setupHiDPICanvas(canvas, 500, 170);
    const w = 500;
    const h = 170;
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#091117';
    ctx.fillRect(0, 0, w, h);

    // 左半幅：水平地面航迹俯视图 (Ground Track)
    const leftW = 215;
    ctx.strokeStyle = '#253744';
    ctx.strokeRect(8, 8, leftW, h - 16);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('水平航迹俯视图 (Ground Track)', 16, 23);

    const rwyLen = pack.specs.runway.lengthM;
    const spanX = Math.max(6800, rwyLen * 3.5);
    const spanZ = Math.max(3300, rwyLen * 1.8);
    const mapX = (wx) => 16 + ((wx + spanX * 0.42) / spanX) * (leftW - 16);
    const mapY = (wz) => 28 + ((wz + spanZ * 0.65) / spanZ) * (h - 44);

    // 跑道
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(mapX(0), mapY(0));
    ctx.lineTo(mapX(pack.specs.runway.lengthM), mapY(0));
    ctx.stroke();

    if (flightLog.length > 1) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      flightLog.forEach((pt, idx) => {
        const px = Math.max(12, Math.min(leftW + 4, mapX(pt.x)));
        const py = Math.max(26, Math.min(h - 12, mapY(pt.z)));
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
    }

    // 右半幅：高度(绿) & 空速(蓝) 时间剖面曲线
    const rx = 232;
    const rw = w - rx - 8;
    ctx.strokeStyle = '#253744';
    ctx.strokeRect(rx, 8, rw, h - 16);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(`高度(${u.altitude}·绿) / 空速(${u.speed}·蓝) 剖面`, rx + 8, 23);

    if (flightLog.length > 1) {
      const maxAlt = Math.max(100, ...flightLog.map((p) => altFromM(p.y, u.altitude)));
      const maxSpd = Math.max(100, ...flightLog.map((p) => speedFromKmh(p.ias, u.speed)));
      const plotX = (i) => rx + 10 + (i / (flightLog.length - 1)) * (rw - 20);
      const plotY = (norm) => (h - 18) - Math.max(0, Math.min(1, norm)) * (h - 52);

      // 高度曲线
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 2;
      ctx.beginPath();
      flightLog.forEach((pt, i) => {
        const x = plotX(i);
        const y = plotY(altFromM(pt.y, u.altitude) / maxAlt);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();

      // 空速曲线
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      flightLog.forEach((pt, i) => {
        const x = plotX(i);
        const y = plotY(speedFromKmh(pt.ias, u.speed) / maxSpd);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();

      ctx.font = '10px monospace';
      ctx.fillStyle = '#4ade80';
      ctx.fillText(`峰值高度 ${Math.round(maxAlt)}${u.altitude}`, rx + 10, h - 14);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText(`峰值空速 ${Math.round(maxSpd)}${u.speed}`, rx + 135, h - 14);
    } else {
      ctx.fillStyle = '#64748b';
      ctx.font = '12px sans-serif';
      ctx.fillText('飞行采样中，飞一小段后即可查看完整曲线...', rx + 12, h * 0.55);
    }
  }

  function renderMissionTabs() {
    const wrap = container.querySelector('#sim-mission-tabs');
    wrap.innerHTML = pack.missions.map((m) => {
      const grade = app.progress.missionGrades[m.id];
      return `<button class="btn btn-sm ${m.id === tracker.mission.id ? 'btn-primary' : ''}" data-mid="${m.id}">${m.name}${grade ? ` [${grade}]` : ''}</button>`;
    }).join('');
    wrap.querySelectorAll('[data-mid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundEngine.playClick();
        loadMission(btn.dataset.mid);
      });
    });
  }

  function syncSliders() {
    const slThr = container.querySelector('#sim-sl-thr');
    const slCond = container.querySelector('#sim-sl-cond');
    const slProp = container.querySelector('#sim-sl-prop');
    const slMix = container.querySelector('#sim-sl-mix');
    const slTrim = container.querySelector('#sim-sl-trim');
    const slGill = container.querySelector('#sim-sl-gill');
    if (slThr) slThr.value = String(Math.round(model.throttle * 100));
    if (slCond) slCond.value = String(Math.round(model.conditionLever * 100));
    if (slProp) slProp.value = String(Math.round(model.propPitch * 100));
    if (slMix) slMix.value = String(Math.round(model.mixture * 100));
    if (slTrim) slTrim.value = String(Math.round(model.elevatorTrim * 100));
    if (slGill) slGill.value = String(Math.round(model.gillShutter * 100));
  }

  function renderModal() {
    const root = container.querySelector('#sim-modal-root');
    if (debriefReport || showProfileOnly) {
      const rpt = debriefReport;
      root.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-box" style="max-width:600px;">
            ${rpt ? `
              <div class="grade-circle" style="border-color:${rpt.passed ? '#22c55e' : '#ef4444'};color:${rpt.passed ? '#4ade80' : '#f87171'};background:${rpt.passed ? '#103220' : '#3d1418'};">
                ${rpt.grade}
              </div>
              <h3 style="text-align:center;">${rpt.title}</h3>
              <p style="text-align:center;color:var(--text-dim);margin-bottom:12px;">综合得分：<strong>${rpt.score} / 100</strong></p>
              <div class="lesson-section" style="margin-bottom:10px;">
                <h3>📋 教员讲评</h3>
                <ul>${rpt.details.map((d) => `<li>${d}</li>`).join('')}</ul>
              </div>
            ` : `
              <h3 style="margin-bottom:8px;">📊 实时飞行航迹与高度/空速剖面复盘</h3>
              <p style="font-size:12.5px;color:var(--text-dim);margin-bottom:10px;">已记录 ${flightLog.length} 个航迹采样点，直观复盘你的起落航线规整度与下滑能量控制。</p>
            `}

            <canvas id="debrief-profile-canvas" width="500" height="170" style="width:100%;height:170px;border-radius:8px;border:1px solid var(--border);display:block;margin-bottom:12px;"></canvas>

            <div style="display:flex;gap:10px;justify-content:center;">
              ${rpt ? `<button class="btn btn-primary" id="btn-debrief-retry">🔄 重飞本科目</button>` : ''}
              <button class="btn btn-success" id="btn-debrief-close">返回座舱继续飞行</button>
            </div>
          </div>
        </div>
      `;
      drawFlightProfileCanvas(root.querySelector('#debrief-profile-canvas'));
      root.querySelector('#btn-debrief-retry')?.addEventListener('click', () => loadMission(tracker.mission.id));
      root.querySelector('#btn-debrief-close')?.addEventListener('click', () => {
        debriefReport = null;
        showProfileOnly = false;
        paused = false;
        container.querySelector('#btn-sim-pause').textContent = '⏸️ 暂停';
        renderModal();
      });
      return;
    }

    if (showHelp) {
      root.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-box">
            <h3>⌨️ ${pack.meta.shortName} 操纵方式全指南</h3>
            <table class="table-clean" style="margin-bottom:14px;">
              <tbody>
                <tr><td><strong>鼠标拖拽 3D 画面</strong></td><td>虚拟驾驶杆：下滑抬头、上推低头、左右压坡度（松手自动回中）</td></tr>
                <tr><td><code>W</code> / <code>S</code> 或 <code>↑</code> / <code>↓</code></td><td>推杆低头 / 拉杆抬头（俯仰 Pitch）</td></tr>
                <tr><td><code>A</code> / <code>D</code> 或 <code>←</code> / <code>→</code></td><td>左压坡度 / 右压坡度（滚转 Roll）</td></tr>
                <tr><td><code>Q</code> / <code>E</code></td><td>左脚蹬 / 右脚蹬（地面滑行转向 & 侧风修正）</td></tr>
                <tr><td><code>Shift</code> / <code>Ctrl</code> 或 <code>=</code> / <code>-</code></td><td>加大 / 减小油门</td></tr>
                <tr><td><code>C</code></td><td>切换【座舱内第一人称视角 ↔ 机外追尾第三人称视角】</td></tr>
                ${caps.constantSpeedProp ? `<tr><td><code>R</code> / <code>F</code></td><td>变距杆推前（小距高转）/ 拉后（大距低转）</td></tr>` : ''}
                ${caps.speedbrake ? `<tr><td><code>H</code></td><td>打开 / 收起飞行扰流板与减速板</td></tr>` : ''}
                ${caps.reverseThrust ? `<tr><td><code>T</code></td><td>接地滑跑开启 / 关闭发动机反推（REV）</td></tr>` : ''}
                <tr><td><code>[</code> / <code>]</code></td><td>低头配平 / 抬头配平</td></tr>
                <tr><td>${caps.retractableGear ? '<code>G</code> / ' : ''}<code>V</code> / <code>B</code></td><td>${caps.retractableGear ? '起落架 / ' : ''}循环切换襟翼档位 / 按住刹车</td></tr>
                <tr><td><code>Space</code> 或 <code>P</code></td><td>暂停 / 继续仿真</td></tr>
              </tbody>
            </table>
            <button class="btn btn-primary" style="width:100%;" id="btn-close-help">知道了，回到座舱</button>
          </div>
        </div>
      `;
      root.querySelector('#btn-close-help')?.addEventListener('click', () => {
        showHelp = false;
        renderModal();
      });
      return;
    }

    root.innerHTML = '';
  }

  // 顶部工具栏事件绑定
  const btnCam = container.querySelector('#btn-sim-cam');
  const toggleCamera = () => {
    cameraMode = cameraMode === 'cockpit' ? 'chase' : 'cockpit';
    btnCam.textContent = cameraMode === 'chase' ? '🎥 视角[C]: 机外追尾' : '🎥 视角[C]: 座舱';
    btnCam.className = `btn btn-sm ${cameraMode === 'chase' ? 'btn-amber' : ''}`;
  };
  btnCam.addEventListener('click', () => { soundEngine.playClick(); toggleCamera(); });

  const selWeather = container.querySelector('#sel-sim-weather');
  selWeather.addEventListener('change', () => {
    soundEngine.playClick();
    applyWeatherPreset(selWeather.value);
  });

  const selFailure = container.querySelector('#sel-sim-failure');
  selFailure.addEventListener('change', () => {
    soundEngine.playClick();
    applyFailurePreset(selFailure.value);
  });

  const btnAssist = container.querySelector('#btn-sim-assist');
  btnAssist.addEventListener('click', () => {
    soundEngine.playClick();
    model.assistMode = !model.assistMode;
    btnAssist.textContent = model.assistMode ? assistLabelOn : assistLabelOff;
    btnAssist.className = `btn btn-sm ${model.assistMode ? 'btn-success' : 'btn-amber'}`;
  });

  const btnGates = container.querySelector('#btn-sim-gates');
  btnGates.addEventListener('click', () => {
    soundEngine.playClick();
    showGates = !showGates;
    btnGates.className = `btn btn-sm ${showGates ? '' : 'btn-amber'}`;
  });

  const btnSlow = container.querySelector('#btn-sim-slow');
  btnSlow.addEventListener('click', () => {
    soundEngine.playClick();
    slowMo = !slowMo;
    btnSlow.className = `btn btn-sm ${slowMo ? 'btn-amber' : ''}`;
  });

  const btnPause = container.querySelector('#btn-sim-pause');
  const togglePause = () => {
    paused = !paused;
    btnPause.textContent = paused ? '▶️ 继续' : '⏸️ 暂停';
  };
  btnPause.addEventListener('click', () => { soundEngine.playClick(); togglePause(); });

  container.querySelector('#btn-sim-profile').addEventListener('click', () => {
    soundEngine.playClick();
    paused = true;
    btnPause.textContent = '▶️ 继续';
    showProfileOnly = true;
    renderModal();
  });

  container.querySelector('#btn-sim-reset').addEventListener('click', () => {
    soundEngine.playClick();
    loadMission(tracker.mission.id);
  });
  container.querySelector('#btn-sim-help').addEventListener('click', () => {
    soundEngine.playClick();
    showHelp = true;
    renderModal();
  });

  // 操纵台控件绑定
  const slThr = container.querySelector('#sim-sl-thr');
  const slCond = container.querySelector('#sim-sl-cond');
  const slProp = container.querySelector('#sim-sl-prop');
  const slMix = container.querySelector('#sim-sl-mix');
  const slTrim = container.querySelector('#sim-sl-trim');
  const slGill = container.querySelector('#sim-sl-gill');

  slThr?.addEventListener('input', () => { model.throttle = Number(slThr.value) / 100; });
  slCond?.addEventListener('input', () => { model.conditionLever = Number(slCond.value) / 100; });
  slProp?.addEventListener('input', () => { model.propPitch = Number(slProp.value) / 100; });
  slMix?.addEventListener('input', () => { model.mixture = Number(slMix.value) / 100; });
  slTrim?.addEventListener('input', () => { model.elevatorTrim = Number(slTrim.value) / 100; });
  slGill?.addEventListener('input', () => { model.gillShutter = Number(slGill.value) / 100; });

  container.querySelector('#btn-sim-gear')?.addEventListener('click', () => {
    model.toggleGear();
    if (caps.pneumaticSystem) soundEngine.playPneumaticHiss(0.4); else soundEngine.playClick();
  });
  container.querySelector('#btn-sim-flap')?.addEventListener('click', () => {
    model.toggleFlaps();
    if (caps.pneumaticSystem) soundEngine.playPneumaticHiss(0.35); else soundEngine.playClick();
  });
  container.querySelector('#btn-sim-sb')?.addEventListener('click', () => {
    model.toggleSpeedbrake();
    soundEngine.playClick();
  });
  container.querySelector('#btn-sim-rev')?.addEventListener('click', () => {
    const active = model.toggleReverser();
    if (active) soundEngine.playPneumaticHiss(0.5); else soundEngine.playClick();
  });
  container.querySelector('#btn-sim-pbrk')?.addEventListener('click', () => {
    if (model.onGround) {
      model.propBrakeOn = !model.propBrakeOn;
      soundEngine.playPneumaticHiss(0.3);
    }
  });
  container.querySelector('#btn-sim-emergair')?.addEventListener('click', () => {
    model.emergencyAirOn = !model.emergencyAirOn;
    if (model.emergencyAirOn) soundEngine.playPneumaticHiss(0.7); else soundEngine.playClick();
  });

  let mouseBrake = false;
  const brakeBtn = container.querySelector('#btn-sim-brake');
  brakeBtn.addEventListener('mousedown', () => {
    mouseBrake = true;
    if (caps.brakeType === 'pneumatic') soundEngine.playPneumaticHiss(0.2);
  });
  brakeBtn.addEventListener('mouseup', () => { mouseBrake = false; });
  brakeBtn.addEventListener('mouseleave', () => { mouseBrake = false; });

  // 初始化 HiDPI 3D 视窗与 6 块仪表画布
  const worldCanvas = container.querySelector('#sim-world-canvas');
  const worldCtx = setupHiDPICanvas(worldCanvas, 960, 440);
  const gAsi = setupHiDPICanvas(container.querySelector('#sg-asi'), 120, 120);
  const gAi = setupHiDPICanvas(container.querySelector('#sg-ai'), 120, 120);
  const gAlt = setupHiDPICanvas(container.querySelector('#sg-alt'), 120, 120);
  const gVsi = setupHiDPICanvas(container.querySelector('#sg-vsi'), 120, 120);
  const gTurn = setupHiDPICanvas(container.querySelector('#sg-turn'), 120, 120);
  const gHdg = setupHiDPICanvas(container.querySelector('#sg-hdg'), 120, 120);

  // 鼠标 / 触控虚拟驾驶杆绑定在 3D 画面上
  const updateDragStick = (clientX, clientY) => {
    const dx = clientX - mouseStick.startX;
    const dy = clientY - mouseStick.startY;
    mouseStick.roll = Math.max(-1, Math.min(1, dx / 95));
    mouseStick.pitch = Math.max(-1, Math.min(1, dy / 85)); // 向下拉 (dy > 0) = 拉杆抬头 (pitch > 0)
  };

  worldCanvas.addEventListener('mousedown', (e) => {
    mouseStick.dragging = true;
    mouseStick.startX = e.clientX;
    mouseStick.startY = e.clientY;
    mouseStick.roll = 0;
    mouseStick.pitch = 0;
  });

  const onMouseMove = (e) => {
    if (!mouseStick.dragging) return;
    updateDragStick(e.clientX, e.clientY);
  };
  const onMouseUp = () => {
    mouseStick.dragging = false;
  };
  window.addEventListener('mousemove', onMouseMove);
  window.addEventListener('mouseup', onMouseUp);

  worldCanvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      mouseStick.dragging = true;
      mouseStick.startX = e.touches[0].clientX;
      mouseStick.startY = e.touches[0].clientY;
    }
  }, { passive: true });
  worldCanvas.addEventListener('touchmove', (e) => {
    if (mouseStick.dragging && e.touches.length === 1) {
      e.preventDefault();
      updateDragStick(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: false });
  worldCanvas.addEventListener('touchend', () => { mouseStick.dragging = false; });

  // 键盘事件
  const onKeyDown = (e) => {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
      e.preventDefault();
    }
    if (e.repeat && ['KeyG', 'KeyV', 'KeyP', 'KeyC', 'KeyH', 'KeyT', 'Space'].includes(e.code)) return;
    keys.add(e.code);

    if (e.code === 'KeyG' && caps.retractableGear) {
      model.toggleGear();
      if (caps.pneumaticSystem) soundEngine.playPneumaticHiss(0.4); else soundEngine.playClick();
    } else if (e.code === 'KeyV') {
      model.toggleFlaps();
      if (caps.pneumaticSystem) soundEngine.playPneumaticHiss(0.35); else soundEngine.playClick();
    } else if (e.code === 'KeyH' && caps.speedbrake) {
      model.toggleSpeedbrake();
      soundEngine.playClick();
    } else if (e.code === 'KeyT' && caps.reverseThrust) {
      const active = model.toggleReverser();
      if (active) soundEngine.playPneumaticHiss(0.5); else soundEngine.playClick();
    } else if (e.code === 'KeyC') {
      soundEngine.playClick();
      toggleCamera();
    } else if (e.code === 'KeyP' || e.code === 'Space') {
      togglePause();
    }
  };
  const onKeyUp = (e) => { keys.delete(e.code); };

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  function pollInputs(dt) {
    let pCmd = 0;
    let rCmd = 0;
    let yCmd = 0;
    if (keys.has('KeyS') || keys.has('ArrowDown')) pCmd += 1;
    if (keys.has('KeyW') || keys.has('ArrowUp')) pCmd -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) rCmd += 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) rCmd -= 1;
    if (keys.has('KeyE')) yCmd += 1;
    if (keys.has('KeyQ')) yCmd -= 1;

    // 鼠标拖拽虚拟摇杆叠加/自动回中
    if (!mouseStick.dragging) {
      mouseStick.pitch *= Math.max(0, 1 - dt * 8);
      mouseStick.roll *= Math.max(0, 1 - dt * 8);
    }
    if (mouseStick.dragging || Math.abs(mouseStick.pitch) > 0.02 || Math.abs(mouseStick.roll) > 0.02) {
      if (pCmd === 0) pCmd = mouseStick.pitch;
      if (rCmd === 0) rCmd = mouseStick.roll;
    }

    let gpActive = false;
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const gp = pads && Array.from(pads).find((g) => g && g.connected);
    if (gp) {
      gpActive = true;
      const dz = (v) => (Math.abs(v) < 0.08 ? 0 : v);
      if (Math.abs(dz(gp.axes[0] || 0)) > 0) rCmd = dz(gp.axes[0]);
      if (Math.abs(dz(gp.axes[1] || 0)) > 0) pCmd = dz(gp.axes[1]);
      if (gp.axes.length > 2 && Math.abs(dz(gp.axes[2] || 0)) > 0) yCmd = dz(gp.axes[2]);
    }
    const gpBadge = container.querySelector('#sim-gamepad-badge');
    if (gpBadge) {
      gpBadge.textContent = gpActive ? '🎮 摇杆已连接' : (mouseStick.dragging ? '🖱️ 鼠标控杆中' : '🖱️ 拖拽画面 / 键盘');
    }

    const rate = 6.0 * dt;
    stick.pitch += (pCmd - stick.pitch) * Math.min(1, rate);
    stick.roll += (rCmd - stick.roll) * Math.min(1, rate);
    stick.yaw += (yCmd - stick.yaw) * Math.min(1, rate);

    if (keys.has('ShiftLeft') || keys.has('ShiftRight') || keys.has('Equal')) {
      model.throttle = Math.min(1, model.throttle + 0.45 * dt);
      if (slThr) slThr.value = String(Math.round(model.throttle * 100));
    }
    if (keys.has('ControlLeft') || keys.has('ControlRight') || keys.has('Minus')) {
      model.throttle = Math.max(0, model.throttle - 0.45 * dt);
      if (slThr) slThr.value = String(Math.round(model.throttle * 100));
    }
    if (caps.constantSpeedProp && keys.has('KeyR')) {
      model.propPitch = Math.min(1, model.propPitch + 0.5 * dt);
      if (slProp) slProp.value = String(Math.round(model.propPitch * 100));
    }
    if (caps.constantSpeedProp && keys.has('KeyF')) {
      model.propPitch = Math.max(0, model.propPitch - 0.5 * dt);
      if (slProp) slProp.value = String(Math.round(model.propPitch * 100));
    }
    if (keys.has('BracketRight')) {
      model.elevatorTrim = Math.min(1, model.elevatorTrim + 0.35 * dt);
      if (slTrim) slTrim.value = String(Math.round(model.elevatorTrim * 100));
    }
    if (keys.has('BracketLeft')) {
      model.elevatorTrim = Math.max(-1, model.elevatorTrim - 0.35 * dt);
      if (slTrim) slTrim.value = String(Math.round(model.elevatorTrim * 100));
    }

    return { pitch: stick.pitch, roll: stick.roll, yaw: stick.yaw, brake: (keys.has('KeyB') || mouseBrake) ? 1.0 : 0.0 };
  }

  function loop(ts) {
    if (!lastTs) lastTs = ts;
    const rawDt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    if (!paused && !showHelp && !showProfileOnly) {
      const simDt = slowMo ? rawDt * 0.5 : rawDt;
      const inputs = pollInputs(simDt);
      model.step(simDt, inputs);

      logSampleAccum += simDt;
      if (logSampleAccum >= 0.4) {
        logSampleAccum = 0;
        flightLog.push({ x: model.x, y: model.y, z: model.z, ias: model.iasKmh });
        if (flightLog.length > 600) flightLog.shift();
      }

      flightTimeAccum += simDt;
      if (flightTimeAccum >= 5) {
        app.addFlightTime(flightTimeAccum);
        flightTimeAccum = 0;
      }

      const evs = model.consumeEvents();
      if (evs.includes('gear_lock') || evs.includes('touchdown')) soundEngine.playThump();
      if (evs.includes('crash')) soundEngine.playChime(false);
      if (model.stalling) soundEngine.playStallBeep();

      soundEngine.updateEngine(model.rpm, model.throttle, model.engineRunning, pack.specs.maxRpm);

      const mRes = tracker.update(model, simDt);
      if (mRes?.event === 'waypoint') {
        soundEngine.playChime(true);
      } else if (mRes?.event === 'completed' || mRes?.event === 'failed') {
        soundEngine.playChime(mRes.event === 'completed');
        if (mRes.event === 'completed') {
          app.recordMissionGrade(tracker.mission.id, mRes.report.grade);
          renderMissionTabs();
        }
        debriefReport = mRes.report;
        renderModal();
      }
    }

    renderWorldView(worldCtx, 960, 440, model, tracker, {
      showGates,
      cameraMode,
      mouseStick: {
        enabled: true,
        dragging: mouseStick.dragging,
        pitch: stick.pitch,
        roll: stick.roll,
      },
    });

    const tel = model.getTelemetry();
    const gaugeState = { ...tel, r: model.r };
    renderGauge(gAsi, 'asi', gaugeState, pack);
    renderGauge(gAi, 'ai', gaugeState, pack);
    renderGauge(gAlt, 'alt', gaugeState, pack);
    renderGauge(gVsi, 'vsi', gaugeState, pack);
    renderGauge(gTurn, 'turn', gaugeState, pack);
    renderGauge(gHdg, 'hdg', gaugeState, pack);

    container.querySelector('#gv-asi').textContent = formatSpeed(tel.iasKmh, u.speed);
    container.querySelector('#gv-ai').textContent = `${tel.pitchDeg.toFixed(0)}° / ${tel.rollDeg.toFixed(0)}°`;
    container.querySelector('#gv-alt').textContent = formatAlt(tel.y, u.altitude);
    container.querySelector('#gv-vsi').textContent = formatVS(tel.vsMs, u.vs);
    container.querySelector('#gv-turn').textContent = `侧滑 ${tel.betaDeg.toFixed(0)}°`;
    container.querySelector('#gv-hdg').textContent = `${Math.round(tel.headingDeg).toString().padStart(3, '0')}°`;

    const setTxt = (id, t) => { const el = container.querySelector(id); if (el) el.textContent = t; };
    setTxt('#sim-v-thr', `${Math.round(model.throttle * 100)}%`);
    setTxt('#sim-v-cond', `${Math.round(model.conditionLever * 100)}%`);
    setTxt('#sim-v-prop', `${Math.round(model.propPitch * 100)}%`);
    setTxt('#sim-v-mix', `${Math.round(model.mixture * 100)}%`);
    setTxt('#sim-v-trim', `${Math.round(model.elevatorTrim * 100)}%`);
    if (caps.fbwProtection && model.assistMode && slTrim) {
      slTrim.value = String(Math.round(model.elevatorTrim * 100));
    }
    if (model.alphaFloorActive && slThr) {
      slThr.value = '100';
    }
    setTxt('#sim-v-gill', `${Math.round(model.gillShutter * 100)}%`);

    setTxt('#t-rpm', isJet ? `${tel.n1Pct.toFixed(0)}%` : (isTurboprop ? `${tel.tqPct.toFixed(0)}%` : `${Math.round(tel.rpm)}`));
    setTxt('#t-aux1', isJet ? `${Math.round(tel.egtC)}°C` : (isTurboprop ? (tel.propBrakeOn ? 'PROP BRK' : `${tel.npPct.toFixed(0)}%`) : (caps.constantSpeedProp ? formatMP(tel.manifoldMmHg, u.mp) : `${Math.round(tel.mixture * 100)}%`)));
    setTxt('#t-cht', isJet ? (tel.reverserActive ? '反推 REV!' : (tel.engineRunning ? '双发/涡扇正常' : '停车!')) : `${Math.round(isTurboprop ? tel.ittC : tel.chtC)}°C`);
    setTxt('#t-oil', formatPress(tel.oilPressKg, u.pressure));
    setTxt('#t-aux2', caps.pneumaticSystem ? `${Math.round(tel.mainAirKg)} kg` : `${Math.round(tel.fuelKg)} kg`);
    setTxt('#t-aoa', `${tel.aoaDeg.toFixed(1)}° / ${tel.gLoad.toFixed(1)}G`);

    const btnGear = container.querySelector('#btn-sim-gear');
    if (btnGear) {
      btnGear.textContent = `起落架 [G]: ${model.gearHandle === 1 ? '下' : '上'}`;
      btnGear.className = `btn btn-sm ${model.gearHandle === 1 ? 'btn-success' : ''}`;
    }

    const btnFlap = container.querySelector('#btn-sim-flap');
    if (btnFlap) {
      btnFlap.textContent = `襟翼 [V]: ${model.getFlapLabel()}`;
      btnFlap.className = `btn btn-sm ${model.flapDetentIdx > 0 ? 'btn-amber' : ''}`;
    }

    const btnSb = container.querySelector('#btn-sim-sb');
    if (btnSb) {
      btnSb.textContent = `扰流/减速板 [H]: ${model.speedbrake ? '展开 EXT' : '收起 RET'}`;
      btnSb.className = `btn btn-sm ${model.speedbrake ? 'btn-amber' : ''}`;
    }

    const btnRev = container.querySelector('#btn-sim-rev');
    if (btnRev) {
      btnRev.textContent = `反推装置 [T]: ${model.reverserActive ? '⚡ REV 反推开启!' : (model.onGround ? '关闭 (按T开启)' : '仅限地面解锁')}`;
      btnRev.className = `btn btn-sm ${model.reverserActive ? 'btn-amber' : ''}`;
    }

    const btnPbrk = container.querySelector('#btn-sim-pbrk');
    if (btnPbrk) {
      btnPbrk.textContent = `螺旋桨刹车 (PROP BRK): ${model.propBrakeOn ? '🔒 旅馆锁桨中' : '🔓 已解除'}`;
      btnPbrk.className = `btn btn-sm ${model.propBrakeOn ? 'btn-amber' : ''}`;
    }

    const btnEmerg = container.querySelector('#btn-sim-emergair');
    if (btnEmerg) {
      btnEmerg.textContent = `🚨 应急冷气放轮: ${model.emergencyAirOn ? '已释放!' : 'OFF'}`;
    }

    container.querySelectorAll('#sim-gear-lamps .gear-lamp').forEach((l) => {
      l.className = 'gear-lamp';
      if (model.gearPos >= 0.98) l.classList.add('green');
      else if (model.gearPos <= 0.02) l.classList.add('red');
      else l.classList.add('amber');
    });

    const hint = tracker.getInstructorHint(model);
    const bar = container.querySelector('#sim-instructor-bar');
    bar.className = `instructor-bar ${hint.level === 'info' ? '' : hint.level}`;
    container.querySelector('#sim-instructor-text').textContent = hint.text;

    rafId = requestAnimationFrame(loop);
  }

  renderMissionTabs();
  syncSliders();
  rafId = requestAnimationFrame(loop);

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('mouseup', onMouseUp);
    if (flightTimeAccum > 0) app.addFlightTime(flightTimeAccum);
    soundEngine.stopEngineLoop();
  };
}

import { soundEngine } from '../audio/soundEngine.js';
import { formatSpeed, formatAlt } from '../core/units.js';
import { setupHiDPICanvas } from '../core/canvasDpr.js';

export function renderTheoryView(container, app) {
  const pack = app.activeAircraft;
  const lessons = pack.lessons;
  let activeIdx = 0;
  let rafId = null;

  function stopAnim() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function render() {
    stopAnim();
    const lesson = lessons[activeIdx];
    const isDone = app.progress.lessonsDone.includes(lesson.id);

    container.innerHTML = `
      <div class="split-layout">
        <aside class="lesson-list">
          ${lessons.map((l, idx) => {
            const done = app.progress.lessonsDone.includes(l.id);
            return `
              <button class="lesson-tab ${idx === activeIdx ? 'active' : ''}" data-idx="${idx}">
                <div class="lesson-tab-head">
                  <span>LESSON ${l.number}</span>
                  <span>${done ? '✅ 已学' : l.duration}</span>
                </div>
                <div style="font-weight:700;font-size:13.5px;">${l.title}</div>
              </button>
            `;
          }).join('')}
        </aside>

        <article class="card lesson-content">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px;">
            <span class="badge badge-blue">${pack.meta.shortName} · 第 ${lesson.number} 课</span>
            <span class="badge ${isDone ? 'badge-green' : ''}">${isDone ? '✅ 已完成学习' : '学习中'}</span>
          </div>
          <h2>${lesson.title}</h2>
          <p class="lesson-lead">${lesson.subtitle}</p>

          ${lesson.sections.map((sec) => `
            <div class="lesson-section">
              <h3>${sec.heading}</h3>
              <ul>
                ${sec.points.map((pt) => `<li>${pt}</li>`).join('')}
              </ul>
            </div>
          `).join('')}

          <div class="demo-box" id="lesson-demo-box"></div>

          <div class="lesson-section" style="border-left:4px solid var(--accent-green);background:#10231b;">
            <strong style="color:#4ade80;">📌 本课核心口诀：</strong>
            <span>${lesson.takeaway}</span>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:16px;">
            <button class="btn" id="btn-prev-lesson" ${activeIdx === 0 ? 'disabled' : ''}>← 上一课</button>
            <div style="display:flex;gap:8px;">
              <button class="btn btn-success" id="btn-mark-done">${isDone ? '✅ 已标记掌握' : '✓ 标记本课已完成'}</button>
              ${activeIdx < lessons.length - 1
                ? `<button class="btn btn-primary" id="btn-next-lesson">下一课 →</button>`
                : `<button class="btn btn-primary" id="btn-go-cockpit">进入第二阶段：座舱认知 →</button>`}
            </div>
          </div>
        </article>
      </div>
    `;

    container.querySelectorAll('.lesson-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundEngine.playClick();
        activeIdx = Number(btn.dataset.idx);
        render();
      });
    });

    container.querySelector('#btn-prev-lesson')?.addEventListener('click', () => {
      if (activeIdx > 0) {
        soundEngine.playClick();
        activeIdx -= 1;
        render();
      }
    });

    container.querySelector('#btn-next-lesson')?.addEventListener('click', () => {
      app.markLessonDone(lesson.id);
      soundEngine.playClick();
      activeIdx += 1;
      render();
    });

    container.querySelector('#btn-mark-done')?.addEventListener('click', () => {
      app.markLessonDone(lesson.id);
      soundEngine.playChime(true);
      render();
    });

    container.querySelector('#btn-go-cockpit')?.addEventListener('click', () => {
      app.markLessonDone(lesson.id);
      soundEngine.playChime(true);
      app.navigate('cockpit');
    });

    mountInteractiveDemo(container.querySelector('#lesson-demo-box'), lesson.demoType);
  }

  function mountInteractiveDemo(box, type) {
    if (!box) return;
    const caps = pack.capabilities;
    const u = pack.units;
    const sp = pack.specs;

    if (type === 'overview') {
      box.innerHTML = `
        <div style="font-weight:700;margin-bottom:8px;color:#38bdf8;">🛠️ ${pack.meta.shortName} 核心系统特性一览</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;">
          <div class="spec-tile">
            <div class="spec-tile-label">起动方式</div>
            <div class="spec-tile-val" style="color:#4ade80;">${caps.starterType === 'pneumatic' ? '高压冷气冲转气缸' : '24V 蓄电池电起动马达'}</div>
            <div style="font-size:12px;color:var(--text-dim);">${caps.starterType === 'pneumatic' ? '不靠电起动马达，主冷气≥20即可起动' : '打开主电瓶、推满混合比即可电起动'}</div>
          </div>
          <div class="spec-tile">
            <div class="spec-tile-label">起落架 / 襟翼</div>
            <div class="spec-tile-val" style="color:#38bdf8;">${caps.retractableGear ? '可收放起落架' : '固定起落架'} · ${caps.flapDetents.length} 档襟翼</div>
            <div style="font-size:12px;color:var(--text-dim);">${caps.retractableGear ? '起飞收轮、着陆前须确认三绿灯' : '免去收放轮负荷，专注分段襟翼'}</div>
          </div>
          <div class="spec-tile">
            <div class="spec-tile-label">动力与仪表制式</div>
            <div class="spec-tile-val" style="color:#fbbf24;">${sp.powerHp} HP · ${u.speed === 'kt' ? '海里/英尺' : '公制 km/h'}</div>
            <div style="font-size:12px;color:var(--text-dim);">${caps.constantSpeedProp ? '自动变距螺旋桨 + 鱼鳞片散热' : '固定桨距螺旋桨 + 红头混合比'}</div>
          </div>
        </div>
      `;
      return;
    }

    if (type === 'axes') {
      const stallDeg = sp.aero.stallAoaDeg;
      box.innerHTML = `
        <div style="font-weight:700;margin-bottom:8px;color:#38bdf8;">🎮 互动实验室：拖动操纵杆与脚蹬，实时观察 ${pack.meta.shortName} 三轴运动与迎角</div>
        <canvas id="demo-axes-canvas" width="700" height="220" style="width:100%;height:220px;background:#081016;border-radius:8px;border:1px solid var(--border);"></canvas>
        <div class="demo-controls">
          <div class="slider-group">
            <label><span>驾驶杆前后（俯仰 Pitch）</span><strong id="val-pitch">0°</strong></label>
            <input type="range" id="sl-pitch" min="-20" max="22" value="0" />
          </div>
          <div class="slider-group">
            <label><span>驾驶杆左右（滚转 Roll）</span><strong id="val-roll">0°</strong></label>
            <input type="range" id="sl-roll" min="-45" max="45" value="0" />
          </div>
          <div class="slider-group">
            <label><span>方向舵脚蹬（偏航 Yaw）</span><strong id="val-yaw">0°</strong></label>
            <input type="range" id="sl-yaw" min="-25" max="25" value="0" />
          </div>
        </div>
      `;

      const canvas = box.querySelector('#demo-axes-canvas');
      const ctx = setupHiDPICanvas(canvas, 700, 220);
      const slPitch = box.querySelector('#sl-pitch');
      const slRoll = box.querySelector('#sl-roll');
      const slYaw = box.querySelector('#sl-yaw');
      const bodyColor = caps.airframeVisual === 'c172_high_wing_strut' ? '#3b82f6' : '#2f7d5f';

      function drawAxes() {
        const pitch = Number(slPitch.value);
        const roll = Number(slRoll.value);
        const yaw = Number(slYaw.value);
        box.querySelector('#val-pitch').textContent = `${pitch > 0 ? '+' : ''}${pitch}° ${pitch > stallDeg ? '⚠️失速!' : ''}`;
        box.querySelector('#val-roll').textContent = `${roll > 0 ? '右' : roll < 0 ? '左' : ''}${Math.abs(roll)}°`;
        box.querySelector('#val-yaw').textContent = `${yaw > 0 ? '右舵' : yaw < 0 ? '左舵' : '中立'} ${Math.abs(yaw)}°`;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const colW = canvas.width / 3;

        ctx.save();
        ctx.translate(colW * 0.5, 115);
        ctx.fillStyle = '#94a3b8';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('侧视图：升降舵 → 俯仰(Pitch)', 0, -90);
        ctx.strokeStyle = 'rgba(56,189,248,0.4)';
        ctx.beginPath();
        ctx.moveTo(-85, 0);
        ctx.lineTo(85, 0);
        ctx.stroke();

        ctx.rotate((-pitch * Math.PI) / 180);
        ctx.fillStyle = pitch > stallDeg ? '#ef4444' : bodyColor;
        ctx.beginPath();
        ctx.ellipse(0, 0, 58, 12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(-56, -24, 14, 24);
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-55, 0);
        ctx.lineTo(-74, -pitch * 0.6);
        ctx.stroke();
        ctx.restore();

        if (pitch > stallDeg) {
          ctx.fillStyle = '#f87171';
          ctx.font = 'bold 12px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(`⚠️ 迎角 > ${stallDeg}° 气流分离失速！请推杆低头`, colW * 0.5, 204);
        }

        ctx.save();
        ctx.translate(colW * 1.5, 115);
        ctx.fillStyle = '#94a3b8';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('后视图：副翼 → 滚转(Roll)', 0, -90);
        ctx.rotate((roll * Math.PI) / 180);
        ctx.fillStyle = bodyColor;
        const wingY = caps.airframeVisual === 'c172_high_wing_strut' ? -14 : -4;
        ctx.fillRect(-75, wingY, 150, 9);
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(-3, -32, 6, 30);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(-72, wingY + (roll > 0 ? 9 : -4), 26, 4);
        ctx.fillRect(46, wingY + (roll > 0 ? -4 : 9), 26, 4);
        ctx.restore();

        ctx.save();
        ctx.translate(colW * 2.5, 115);
        ctx.fillStyle = '#94a3b8';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('俯视图：方向舵 → 偏航(Yaw)', 0, -90);
        ctx.rotate((yaw * Math.PI) / 180);
        ctx.fillStyle = bodyColor;
        ctx.fillRect(-7, -55, 14, 105);
        ctx.fillRect(-62, -16, 124, 18);
        ctx.fillRect(-26, 34, 52, 10);
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, 48);
        ctx.lineTo(yaw * 0.7, 68);
        ctx.stroke();
        ctx.restore();
      }

      [slPitch, slRoll, slYaw].forEach((el) => el.addEventListener('input', drawAxes));
      drawAxes();
      return;
    }

    if (type === 'engine') {
      // 0. 双发涡桨支线客机实验室 (ATR 72: 功率杆 TQ% + 状态杆 NP% + 旅馆模式 PROP BRK)
      if (caps.propulsionType === 'turboprop') {
        box.innerHTML = `
          <div style="font-weight:700;margin-bottom:8px;color:#fb7185;">🌀 涡桨支线互动实验室：功率杆 (TQ%)、状态杆 (Condition) 与“旅馆模式”锁桨</div>
          <div class="demo-controls" style="margin-top:0;margin-bottom:12px;">
            <div class="slider-group">
              <label><span>双发功率杆 (Power Lever)</span><strong id="eng-thr-v">60%</strong></label>
              <input type="range" id="eng-thr" min="0" max="100" value="60" />
            </div>
            <div class="slider-group">
              <label><span>状态杆 (0=断油 · 45=顺桨 · 100=AUTO)</span><strong id="eng-cond-v">100%</strong></label>
              <input type="range" id="eng-cond" min="0" max="100" value="100" />
            </div>
            <div class="slider-group">
              <label><span>螺旋桨刹车 (Hotel Mode)</span><strong id="eng-pbrk-v">解除 (正常旋转)</strong></label>
              <input type="range" id="eng-pbrk" min="0" max="1" step="1" value="0" />
            </div>
          </div>
          <div class="spec-mini-grid" style="grid-template-columns:repeat(4,1fr);" id="eng-readout"></div>
        `;
        const updateTp = () => {
          const thr = Number(box.querySelector('#eng-thr').value) / 100;
          const cond = Number(box.querySelector('#eng-cond').value) / 100;
          const pbrk = Number(box.querySelector('#eng-pbrk').value) === 1;
          box.querySelector('#eng-thr-v').textContent = `${Math.round(thr * 100)}%`;
          box.querySelector('#eng-cond-v').textContent = cond < 0.25 ? '0% (FUEL SO 断油)' : (cond < 0.65 ? `${Math.round(cond * 100)}% (FTR 顺桨)` : '100% (AUTO)');
          box.querySelector('#eng-pbrk-v').textContent = pbrk ? '🔒 锁死 (旅馆模式)' : '🔓 解除 (正常旋转)';

          const running = cond >= 0.25;
          const np = !running ? 0 : (pbrk ? 0 : (cond < 0.65 ? 28 : 100));
          const tq = !running ? 0 : (pbrk ? 8 : Math.round(10 + thr * 90));
          const itt = !running ? 26 : Math.round(435 + (tq / 100) * 310);
          const status = !running
            ? '🔴 燃油切断停车'
            : pbrk
              ? (thr > 0.25 ? '⚠️ 锁桨严禁推大功率杆！' : '🟢 旅馆模式：涡轮供电，六叶桨静止！')
              : (cond < 0.65 ? '🟡 顺桨低阻状态' : '🟢 双发六叶涡桨满血输出');
          box.querySelector('#eng-readout').innerHTML = `
            <div class="spec-tile"><div class="spec-tile-label">输出轴扭矩 TQ</div><div class="spec-tile-val">${tq} %</div></div>
            <div class="spec-tile"><div class="spec-tile-label">六叶桨转速 NP</div><div class="spec-tile-val" style="color:${pbrk ? '#fbbf24' : '#38bdf8'}">${pbrk ? '0% (PROP BRK)' : `${np}%`}</div></div>
            <div class="spec-tile"><div class="spec-tile-label">涡轮温度 ITT</div><div class="spec-tile-val">${itt} °C</div></div>
            <div class="spec-tile"><div class="spec-tile-label">教员评估</div><div class="spec-tile-val" style="font-size:12px;">${status}</div></div>
          `;
        };
        ['#eng-thr', '#eng-cond', '#eng-pbrk'].forEach((id) => box.querySelector(id).addEventListener('input', updateTp));
        updateTp();
        return;
      }

      // 1. 涡扇喷气机互动实验室 (N1% + EGT + 减速板/扰流板)
      if (caps.propulsionType === 'jet') {
        box.innerHTML = `
          <div style="font-weight:700;margin-bottom:8px;color:#fb7185;">🔥 喷气机互动实验室：单杆油门、涡扇 N1% 推力与 EGT 温度监控</div>
          <div class="demo-controls" style="margin-top:0;margin-bottom:12px;">
            <div class="slider-group">
              <label><span>涡扇单杆油门 (Throttle)</span><strong id="eng-thr-v">65%</strong></label>
              <input type="range" id="eng-thr" min="0" max="100" value="65" />
            </div>
            <div class="slider-group">
              <label><span>机腹液压减速板 (Speedbrake)</span><strong id="eng-sb-v">收起</strong></label>
              <input type="range" id="eng-sb" min="0" max="1" step="1" value="0" />
            </div>
          </div>
          <div class="spec-mini-grid" style="grid-template-columns:repeat(4,1fr);" id="eng-readout"></div>
        `;
        const updateJet = () => {
          const thr = Number(box.querySelector('#eng-thr').value) / 100;
          const sb = Number(box.querySelector('#eng-sb').value);
          box.querySelector('#eng-thr-v').textContent = `${Math.round(thr * 100)}%`;
          box.querySelector('#eng-sb-v').textContent = sb ? '展开 (强阻力)' : '收起 (流线)';
          const n1 = Math.round(30 + thr * 70);
          const egt = Math.round(410 + thr * 268);
          const thrustKn = ((sp.maxThrustN || 16000) * (0.04 + 0.96 * Math.pow(thr, 1.65)) / 1000).toFixed(1);
          const status = (thr > 0.85 && sb)
            ? '🔴 推大油门时请收起减速板！'
            : (thr < 0.35 && !sb)
              ? '🟡 慢车区涡扇加速有迟滞，五边勿收死'
              : '🟢 涡扇工况平稳';
          box.querySelector('#eng-readout').innerHTML = `
            <div class="spec-tile"><div class="spec-tile-label">风扇转速 N1</div><div class="spec-tile-val">${n1} %</div></div>
            <div class="spec-tile"><div class="spec-tile-label">排气温度 EGT</div><div class="spec-tile-val" style="color:${egt > 700 ? '#fbbf24' : '#4ade80'}">${egt} °C</div></div>
            <div class="spec-tile"><div class="spec-tile-label">涡扇净推力</div><div class="spec-tile-val">${thrustKn} kN</div></div>
            <div class="spec-tile"><div class="spec-tile-label">教员评估</div><div class="spec-tile-val" style="font-size:12px;">${status}</div></div>
          `;
        };
        ['#eng-thr', '#eng-sb'].forEach((id) => box.querySelector(id).addEventListener('input', updateJet));
        updateJet();
        return;
      }

      // 2. 变距活塞机 vs 固定桨距混合比活塞机
      if (caps.constantSpeedProp) {
        box.innerHTML = `
          <div style="font-weight:700;margin-bottom:8px;color:#38bdf8;">⚙️ 互动实验室：油门杆、变距杆与鱼鳞片联动</div>
          <div class="demo-controls" style="margin-top:0;margin-bottom:12px;">
            <div class="slider-group">
              <label><span>油门杆 (Throttle)</span><strong id="eng-thr-v">70%</strong></label>
              <input type="range" id="eng-thr" min="0" max="100" value="70" />
            </div>
            <div class="slider-group">
              <label><span>变距杆 (100%=全小距)</span><strong id="eng-prop-v">100%</strong></label>
              <input type="range" id="eng-prop" min="0" max="100" value="100" />
            </div>
            <div class="slider-group">
              <label><span>鱼鳞片开度 (散热风门)</span><strong id="eng-gill-v">60%</strong></label>
              <input type="range" id="eng-gill" min="0" max="100" value="60" />
            </div>
          </div>
          <div class="spec-mini-grid" style="grid-template-columns:repeat(4,1fr);" id="eng-readout"></div>
        `;
        const updateEng = () => {
          const thr = Number(box.querySelector('#eng-thr').value) / 100;
          const prop = Number(box.querySelector('#eng-prop').value) / 100;
          const gill = Number(box.querySelector('#eng-gill').value) / 100;
          box.querySelector('#eng-thr-v').textContent = `${Math.round(thr * 100)}%`;
          box.querySelector('#eng-prop-v').textContent = `${Math.round(prop * 100)}%`;
          box.querySelector('#eng-gill-v').textContent = `${Math.round(gill * 100)}%`;
          const mp = Math.round(330 + thr * 505);
          const rpm = Math.round(sp.idleRpm + thr * (sp.maxRpm * 0.7 - sp.idleRpm + sp.maxRpm * 0.3 * prop));
          const cht = Math.round(115 + thr * 115 - gill * 50);
          const status = cht > sp.limits.chtMax ? '🔴 过热！请开大鱼鳞片' : (thr > 0.8 && prop < 0.5) ? '🟡 高压低转，建议推前变距杆' : '🟢 参数匹配良好';
          box.querySelector('#eng-readout').innerHTML = `
            <div class="spec-tile"><div class="spec-tile-label">进气压力</div><div class="spec-tile-val">${mp} mmHg</div></div>
            <div class="spec-tile"><div class="spec-tile-label">发动机转速</div><div class="spec-tile-val">${rpm} RPM</div></div>
            <div class="spec-tile"><div class="spec-tile-label">汽缸头温度</div><div class="spec-tile-val" style="color:${cht > sp.limits.chtMax ? '#f87171' : '#4ade80'}">${cht} °C</div></div>
            <div class="spec-tile"><div class="spec-tile-label">教员评估</div><div class="spec-tile-val" style="font-size:12px;">${status}</div></div>
          `;
        };
        ['#eng-thr', '#eng-prop', '#eng-gill'].forEach((id) => box.querySelector(id).addEventListener('input', updateEng));
        updateEng();
      } else {
        box.innerHTML = `
          <div style="font-weight:700;margin-bottom:8px;color:#38bdf8;">⚙️ 互动实验室：油门、红头混合比杆与飞行高度联动</div>
          <div class="demo-controls" style="margin-top:0;margin-bottom:12px;">
            <div class="slider-group">
              <label><span>黑头油门杆 (Throttle)</span><strong id="eng-thr-v">75%</strong></label>
              <input type="range" id="eng-thr" min="0" max="100" value="75" />
            </div>
            <div class="slider-group">
              <label><span>红头混合比 (100%=全富油)</span><strong id="eng-mix-v">100%</strong></label>
              <input type="range" id="eng-mix" min="0" max="100" value="100" />
            </div>
            <div class="slider-group">
              <label><span>巡航高度 (英尺)</span><strong id="eng-alt-v">1000 ft</strong></label>
              <input type="range" id="eng-alt" min="0" max="10000" step="500" value="1000" />
            </div>
          </div>
          <div class="spec-mini-grid" style="grid-template-columns:repeat(4,1fr);" id="eng-readout"></div>
        `;
        const updateMix = () => {
          const thr = Number(box.querySelector('#eng-thr').value) / 100;
          const mix = Number(box.querySelector('#eng-mix').value) / 100;
          const altFt = Number(box.querySelector('#eng-alt').value);
          box.querySelector('#eng-thr-v').textContent = `${Math.round(thr * 100)}%`;
          box.querySelector('#eng-mix-v').textContent = `${Math.round(mix * 100)}%`;
          box.querySelector('#eng-alt-v').textContent = `${altFt} ft`;

          const idealMix = Math.max(0.65, 1.0 - (altFt / 10000) * 0.28);
          const running = mix >= 0.15;
          const eff = running ? Math.max(0.75, 1 - Math.abs(mix - idealMix) * 0.4) : 0;
          const rpm = running ? Math.round((sp.idleRpm + thr * (sp.maxRpm - sp.idleRpm)) * eff) : 0;
          const status = !running
            ? '🔴 断油关车 (Idle Cut-Off)'
            : (altFt <= 3000 && mix < 0.9)
              ? '🟡 低空建议 100% 全富油'
              : (altFt >= 5000 && mix > 0.95)
                ? '🟡 高空偏富油，可适当贫油省油'
                : '🟢 油气混合比极佳';

          box.querySelector('#eng-readout').innerHTML = `
            <div class="spec-tile"><div class="spec-tile-label">发动机转速</div><div class="spec-tile-val">${rpm} RPM</div></div>
            <div class="spec-tile"><div class="spec-tile-label">当前高度推荐混合比</div><div class="spec-tile-val">${Math.round(idealMix * 100)}%</div></div>
            <div class="spec-tile"><div class="spec-tile-label">燃烧效率</div><div class="spec-tile-val" style="color:${running ? '#4ade80' : '#f87171'}">${Math.round(eff * 100)}%</div></div>
            <div class="spec-tile"><div class="spec-tile-label">教员评估</div><div class="spec-tile-val" style="font-size:12px;">${status}</div></div>
          `;
        };
        ['#eng-thr', '#eng-mix', '#eng-alt'].forEach((id) => box.querySelector(id).addEventListener('input', updateMix));
        updateMix();
      }
      return;
    }

    if (type === 'pattern') {
      box.innerHTML = `
        <div style="font-weight:700;margin-bottom:8px;color:#38bdf8;">🗺️ ${pack.meta.shortName} 标准矩形五边起落航线动态图解</div>
        <canvas id="demo-pattern-canvas" width="700" height="230" style="width:100%;height:230px;background:#091318;border-radius:8px;border:1px solid var(--border);"></canvas>
      `;
      const canvas = box.querySelector('#demo-pattern-canvas');
      const ctx = setupHiDPICanvas(canvas, 700, 230);
      let t = 0;

      const pts = [
        { x: 180, y: 175 }, { x: 520, y: 175 }, { x: 580, y: 120 },
        { x: 520, y: 55 }, { x: 180, y: 55 }, { x: 110, y: 115 }, { x: 180, y: 175 },
      ];

      const vLiftoff = formatSpeed(sp.speeds.liftoff, u.speed);
      const vClimb = formatSpeed(sp.speeds.bestClimb, u.speed);
      const vDown = formatSpeed(sp.speeds.downwind, u.speed);
      const vFlap = formatSpeed(sp.speeds.maxFlaps, u.speed);
      const vFinal = formatSpeed(sp.speeds.finalApproach, u.speed);
      const altPattern = formatAlt(305, u.altitude);

      function loop() {
        t = (t + 0.0025) % 1;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#334155';
        ctx.fillRect(210, 165, 260, 20);
        ctx.strokeStyle = '#f8fafc';
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.moveTo(220, 175);
        ctx.lineTo(460, 175);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#e2e8f0';
        ctx.font = 'bold 11px monospace';
        ctx.fillText('RWY 09 →', 310, 179);

        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.stroke();

        ctx.fillStyle = '#bae6fd';
        ctx.font = '12px sans-serif';
        ctx.fillText(`一边：${vLiftoff} 离地 → ${vClimb} 爬升${caps.retractableGear ? '并收轮' : ''}`, 250, 208);
        ctx.fillText(`二边：爬升至 ${altPattern}`, 548, 125);
        ctx.fillText(`三边(下风)：${altPattern} 改平 ${vDown} · ${caps.retractableGear ? '正切放轮查三绿' : '正切放第一档襟翼'}`, 165, 38);
        ctx.fillText(`四边：≤${vFlap} 放襟翼`, 10, 118);
        ctx.fillText(`五边：${vFinal} 进近拉平`, 28, 196);

        const segFloat = t * (pts.length - 1);
        const segIdx = Math.floor(segFloat);
        const segT = segFloat - segIdx;
        const a = pts[segIdx];
        const b = pts[(segIdx + 1) % pts.length];
        const ax = a.x + (b.x - a.x) * segT;
        const ay = a.y + (b.y - a.y) * segT;

        ctx.beginPath();
        ctx.arc(ax, ay, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#4ade80';
        ctx.shadowColor = '#4ade80';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;

        rafId = requestAnimationFrame(loop);
      }
      rafId = requestAnimationFrame(loop);
    }
  }

  render();
  return () => stopAnim();
}

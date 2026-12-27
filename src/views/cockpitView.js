import { soundEngine } from '../audio/soundEngine.js';
import { renderGauge } from '../sim/gaugesRenderer.js';
import { setupHiDPICanvas } from '../core/canvasDpr.js';

export function renderCockpitView(container, app) {
  const pack = app.activeAircraft;
  const items = pack.cockpit.items;
  const gauges = pack.cockpit.gauges;
  const controlItems = items.filter((i) => i.type !== 'gauge');

  let mode = 'explore';
  let selectedId = items[0]?.id || 'asi';
  let quizQuestions = [];
  let quizIdx = 0;
  let quizScore = 0;
  let quizFeedback = '';
  let showHint = false;

  function startQuiz() {
    const shuffled = [...items].sort(() => Math.random() - 0.5);
    quizQuestions = shuffled.slice(0, Math.min(10, shuffled.length));
    quizIdx = 0;
    quizScore = 0;
    quizFeedback = '';
    showHint = false;
    mode = 'quiz';
    render();
  }

  function drawAllStaticGauges() {
    const sample = pack.cockpit.exploreSampleState;
    gauges.forEach((g) => {
      const c = container.querySelector(`canvas[data-gauge="${g.id}"]`);
      if (c) {
        const ctx = setupHiDPICanvas(c, 140, 140);
        renderGauge(ctx, g, sample, pack);
      }
    });
  }

  function handleItemClick(id) {
    soundEngine.playClick();
    if (mode === 'explore') {
      selectedId = id;
      render();
      return;
    }
    if (quizIdx >= quizQuestions.length) return;
    const target = quizQuestions[quizIdx];
    if (id === target.id) {
      quizScore += 1;
      quizFeedback = `✅ 回答正确！这就是【${target.name}】。`;
      soundEngine.playChime(true);
      quizIdx += 1;
      showHint = false;
      if (quizIdx >= quizQuestions.length) {
        app.recordCockpitScore(quizScore);
      }
      render();
    } else {
      const clicked = items.find((x) => x.id === id);
      quizFeedback = `❌ 你点的是【${clicked?.name || id}】，再仔细找找！可点击“提示位置”。`;
      soundEngine.playChime(false);
      render();
    }
  }

  function render() {
    const selectedItem = items.find((i) => i.id === selectedId) || items[0];
    const currentQuizTarget = mode === 'quiz' && quizIdx < quizQuestions.length ? quizQuestions[quizIdx] : null;
    const hintId = showHint && currentQuizTarget ? currentQuizTarget.id : null;

    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:10px;">
        <div>
          <h2 style="font-size:19px;color:#fff;">第二阶段：${pack.meta.shortName} 座舱交互认知</h2>
          <div style="font-size:13px;color:var(--text-dim);">点击任意仪表或操纵开关，逐一掌握本机专属刻度、正常绿区与操作要点</div>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="btn ${mode === 'explore' ? 'btn-primary' : ''}" id="btn-mode-explore">🔍 自由认知模式</button>
          <button class="btn ${mode === 'quiz' ? 'btn-amber' : ''}" id="btn-mode-quiz">🎯 座舱找找看测验 (10题)</button>
        </div>
      </div>

      <div class="cockpit-layout">
        <div class="cockpit-panel-frame">
          <div class="cockpit-panel-header">
            <span style="font-weight:700;color:#d1fae5;">${pack.meta.name} 仪表板 (${pack.meta.badge} COCKPIT)</span>
            <span class="badge badge-green">点击任意部件查看详解</span>
          </div>

          <div class="gauges-grid">
            ${gauges.map((g) => `
              <div class="gauge-slot ${mode === 'explore' && selectedId === g.id ? 'selected' : ''} ${hintId === g.id ? 'highlight-target' : ''}" data-item-id="${g.id}">
                <canvas data-gauge="${g.id}" width="140" height="140"></canvas>
                <div class="gauge-caption">${g.label}</div>
              </div>
            `).join('')}
          </div>

          <div style="font-size:12px;color:#94a3b8;margin-bottom:8px;font-weight:600;">下方电气 / 燃油 / 系统开关与操纵台</div>
          <div class="controls-deck">
            ${controlItems.map((c) => `
              <div class="cockpit-ctrl ${mode === 'explore' && selectedId === c.id ? 'selected' : ''} ${hintId === c.id ? 'highlight-target' : ''}" data-item-id="${c.id}">
                <div class="ctrl-label">${c.name}</div>
                ${c.id === 'gearlights'
                  ? `<div class="gear-lights"><span class="gear-lamp green"></span><span class="gear-lamp green"></span><span class="gear-lamp green"></span></div>`
                  : `<div class="ctrl-state ${c.category === 'pneumatic' ? 'warn' : 'on'}">${c.enName.split(' ')[0]}</div>`}
              </div>
            `).join('')}
          </div>
        </div>

        <aside class="card" id="cockpit-sidebar">
          ${mode === 'explore' ? `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span class="badge badge-blue">${selectedItem.category.toUpperCase()}</span>
              <span style="font-family:var(--mono);font-size:11px;color:var(--text-muted);">${selectedItem.enName}</span>
            </div>
            <h3 style="font-size:20px;color:#fff;margin-bottom:10px;">${selectedItem.name}</h3>
            <p style="color:var(--text-main);margin-bottom:14px;">${selectedItem.summary}</p>

            <div class="lesson-section" style="margin-bottom:10px;">
              <h3 style="color:#4ade80;">✅ 正常绿区 / 标准操作</h3>
              <p style="font-size:13px;">${selectedItem.normalRange}</p>
            </div>
            <div class="lesson-section" style="margin-bottom:10px;">
              <h3 style="color:#fbbf24;">⚠️ 安全限制与红线</h3>
              <p style="font-size:13px;">${selectedItem.limits}</p>
            </div>
            <div class="lesson-section" style="border-left:3px solid var(--accent);background:#0f202b;">
              <h3 style="color:#38bdf8;">💡 ${pack.meta.shortName} 教员贴士</h3>
              <p style="font-size:13px;">${selectedItem.tip}</p>
            </div>

            <button class="btn btn-primary" style="width:100%;margin-top:8px;" id="btn-to-cpt">熟悉座舱了？进入第三阶段：程序演练 →</button>
          ` : currentQuizTarget ? `
            <div class="badge badge-amber" style="margin-bottom:10px;">座舱找找看 · 第 ${quizIdx + 1} / ${quizQuestions.length} 题</div>
            <h3 style="font-size:18px;margin-bottom:10px;">请在左侧座舱中点击：</h3>
            <div style="background:#102330;border:1px solid var(--accent);border-radius:10px;padding:14px;margin-bottom:12px;">
              <div style="font-size:20px;font-weight:800;color:#38bdf8;margin-bottom:6px;">【${currentQuizTarget.name}】</div>
              <div style="font-size:13px;color:var(--text-dim);">功能提示：${currentQuizTarget.summary}</div>
            </div>
            ${quizFeedback ? `<div class="lesson-section" style="padding:10px;margin-bottom:10px;">${quizFeedback}</div>` : ''}
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
              <span style="font-family:var(--mono);">当前得分：<strong>${quizScore}</strong></span>
              <button class="btn btn-sm" id="btn-quiz-hint">💡 高亮提示位置</button>
            </div>
          ` : `
            <div class="grade-circle">${quizScore >= 8 ? 'A' : 'B'}</div>
            <h3 style="text-align:center;margin-bottom:8px;">座舱定位测验完成！</h3>
            <p style="text-align:center;color:var(--text-dim);margin-bottom:16px;">
              本次答对 <strong>${quizScore} / ${quizQuestions.length}</strong> 题，本机历史最高 <strong>${app.progress.cockpitBestScore} / 10</strong> 题。
            </p>
            <div style="display:flex;flex-direction:column;gap:8px;">
              <button class="btn btn-primary" id="btn-quiz-retry">🔄 再测一次</button>
              <button class="btn btn-success" id="btn-to-cpt">进入第三阶段：标准程序演练 →</button>
            </div>
          `}
        </aside>
      </div>
    `;

    drawAllStaticGauges();

    container.querySelectorAll('[data-item-id]').forEach((el) => {
      el.addEventListener('click', () => handleItemClick(el.dataset.itemId));
    });
    container.querySelector('#btn-mode-explore')?.addEventListener('click', () => {
      soundEngine.playClick();
      mode = 'explore';
      render();
    });
    container.querySelector('#btn-mode-quiz')?.addEventListener('click', () => {
      soundEngine.playClick();
      startQuiz();
    });
    container.querySelector('#btn-quiz-hint')?.addEventListener('click', () => {
      soundEngine.playClick();
      showHint = true;
      render();
    });
    container.querySelector('#btn-quiz-retry')?.addEventListener('click', () => {
      soundEngine.playClick();
      startQuiz();
    });
    container.querySelector('#btn-to-cpt')?.addEventListener('click', () => app.navigate('cpt'));
  }

  render();
}

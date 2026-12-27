import { listAircraft } from '../aircraft/registry.js';
import { soundEngine } from '../audio/soundEngine.js';

export function renderExamView(container, app) {
  const pack = app.activeAircraft;
  const fullQuiz = pack.quiz;

  let examMode = 'full'; // 'full' | 'wrong'
  let activeQuestions = fullQuiz;
  let qIdx = 0;
  let score = 0;
  let answeredOpt = null;
  let finished = false;
  let showWrongDrawer = false;

  function startMode(nextMode) {
    examMode = nextMode;
    if (examMode === 'wrong') {
      const wrongSet = new Set(app.progress.wrongQuizIds || []);
      activeQuestions = fullQuiz.filter((q) => wrongSet.has(q.id));
      if (activeQuestions.length === 0) {
        examMode = 'full';
        activeQuestions = fullQuiz;
      }
    } else {
      activeQuestions = fullQuiz;
    }
    qIdx = 0;
    score = 0;
    answeredOpt = null;
    finished = false;
    render();
  }

  function render() {
    const stats = app.getOverallStats();
    const p = app.progress;
    const wrongCount = (p.wrongQuizIds || []).length;
    const wrongItems = fullQuiz.filter((item) => (p.wrongQuizIds || []).includes(item.id));
    const q = activeQuestions[qIdx];
    const passLine = Math.ceil(activeQuestions.length * 0.8);
    const fleet = listAircraft();
    const fleetSec = app.getTotalFleetFlightSec();

    container.innerHTML = `
      <div class="exam-grid">
        <section class="card">
          <div class="card-title" style="flex-wrap:wrap;">
            <span>🎓 第五阶段：${pack.meta.shortName} 放单理论考核</span>
            <div style="display:flex;gap:6px;align-items:center;">
              <button class="btn btn-sm ${examMode === 'full' ? 'btn-primary' : ''}" id="btn-mode-full">📝 标准全卷 (${fullQuiz.length})</button>
              <button class="btn btn-sm ${examMode === 'wrong' ? 'btn-amber' : ''}" id="btn-mode-wrong" ${wrongCount === 0 ? 'disabled' : ''}>
                📕 错题突破 (${wrongCount})
              </button>
            </div>
          </div>

          ${!finished && q ? `
            <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-dim);margin-bottom:8px;">
              <span>${examMode === 'wrong' ? '📕 错题重练（答对即自动移出错题本）' : '标准考核'} · 第 ${qIdx + 1} / ${activeQuestions.length} 题</span>
              <span>本次已答对：<strong>${score}</strong> 题</span>
            </div>
            <div class="progress-bar-track" style="margin-bottom:14px;">
              <div class="progress-bar-fill" style="width:${Math.round((qIdx / activeQuestions.length) * 100)}%"></div>
            </div>

            <h3 style="font-size:17px;color:#fff;margin-bottom:14px;">${q.question}</h3>

            <div>
              ${q.options.map((opt, idx) => {
                let cls = '';
                if (answeredOpt !== null) {
                  if (idx === q.answer) cls = 'correct';
                  else if (idx === answeredOpt) cls = 'wrong';
                }
                return `
                  <button class="quiz-option ${cls}" data-opt="${idx}" ${answeredOpt !== null ? 'disabled' : ''}>
                    <strong>${String.fromCharCode(65 + idx)}.</strong> ${opt}
                  </button>
                `;
              }).join('')}
            </div>

            ${answeredOpt !== null ? `
              <div class="lesson-section" style="margin-top:12px;border-left:4px solid ${answeredOpt === q.answer ? '#22c55e' : '#ef4444'};">
                <strong style="color:${answeredOpt === q.answer ? '#4ade80' : '#f87171'};">
                  ${answeredOpt === q.answer
                    ? (examMode === 'wrong' ? '✅ 回答正确！本题已从错题本移除！' : '✅ 回答正确！')
                    : '❌ 回答有误（已自动收录至本机错题本）'}
                </strong>
                <p style="margin-top:4px;font-size:13px;">${q.explanation}</p>
              </div>
              <button class="btn btn-primary" id="btn-next-q" style="width:100%;">
                ${qIdx < activeQuestions.length - 1 ? '下一题 →' : '查看考核成绩 →'}
              </button>
            ` : ''}
          ` : `
            <div style="text-align:center;padding:16px 0;">
              <div class="grade-circle" style="border-color:${score >= passLine ? '#22c55e' : '#f59e0b'};color:${score >= passLine ? '#4ade80' : '#fbbf24'};">
                ${score >= Math.ceil(activeQuestions.length * 0.92) ? 'S' : score >= passLine ? 'A' : score >= Math.ceil(activeQuestions.length * 0.6) ? 'B' : 'C'}
              </div>
              <h3 style="font-size:20px;margin-bottom:8px;">${examMode === 'wrong' ? '错题突破完成' : '考核结束'}！答对 ${score} / ${activeQuestions.length} 题</h3>
              <p style="color:var(--text-dim);margin-bottom:18px;">
                ${examMode === 'wrong'
                  ? (wrongCount === 0 ? '🎉 太棒了！你已清空本机型全部错题！' : `剩余 ${wrongCount} 道错题未攻克，可继续专项突破！`)
                  : (score >= passLine
                    ? `🎉 恭喜通过 ${pack.meta.shortName} 放单理论考核！`
                    : `距离放单合格线（${passLine} 题）还差一点，建议先点右上角【错题突破】消灭薄弱点！`)}
              </p>
              <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
                <button class="btn btn-primary" id="btn-retry-exam">🔄 重新标准考核</button>
                ${wrongCount > 0 ? `<button class="btn btn-amber" id="btn-go-wrong">📕 攻克剩余错题 (${wrongCount})</button>` : ''}
                <button class="btn btn-success" id="btn-exam-to-sim">✈️ 去模拟飞行实战</button>
              </div>
            </div>
          `}

          ${wrongItems.length > 0 ? `
            <div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--border);">
              <button class="btn btn-sm" id="btn-toggle-drawer" style="width:100%;">
                ${showWrongDrawer ? '▲ 收起错题解析本' : `📖 展开查看本机错题解析本（共 ${wrongItems.length} 题）`}
              </button>
              ${showWrongDrawer ? `
                <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;max-height:300px;overflow-y:auto;">
                  ${wrongItems.map((wi, idx) => `
                    <div class="lesson-section" style="margin-bottom:0;padding:10px 12px;">
                      <div style="font-weight:700;font-size:13px;color:#fef3c7;margin-bottom:4px;">${idx + 1}. ${wi.question}</div>
                      <div style="font-size:12.5px;color:#4ade80;margin-bottom:3px;">✓ 正确答案：${wi.options[wi.answer]}</div>
                      <div style="font-size:12px;color:var(--text-dim);">${wi.explanation}</div>
                    </div>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          ` : ''}
        </section>

        <aside class="card">
          <div class="card-title">
            <span>📒 飞行学员记录本 (LOGBOOK)</span>
            <span class="badge badge-green">${stats.rank}</span>
          </div>

          <div class="spec-mini-grid" style="margin-bottom:14px;">
            <div class="spec-tile"><div class="spec-tile-label">本机综合进度</div><div class="spec-tile-val" style="color:#38bdf8;">${stats.totalPct}%</div></div>
            <div class="spec-tile"><div class="spec-tile-label">全机队总飞行</div><div class="spec-tile-val">${Math.floor(fleetSec / 60)}m ${Math.round(fleetSec % 60)}s</div></div>
            <div class="spec-tile"><div class="spec-tile-label">理论课程</div><div class="spec-tile-val">${p.lessonsDone.length} / ${pack.lessons.length} 课</div></div>
            <div class="spec-tile"><div class="spec-tile-label">座舱找找看</div><div class="spec-tile-val">${p.cockpitBestScore} / 10 题</div></div>
            <div class="spec-tile"><div class="spec-tile-label">程序演练 CPT</div><div class="spec-tile-val">${p.cptDone.length} / ${pack.procedures.length} 科</div></div>
            <div class="spec-tile"><div class="spec-tile-label">考核最高 / 错题</div><div class="spec-tile-val">${p.examBestScore}/${fullQuiz.length} · <span style="color:${wrongCount > 0 ? '#fbbf24' : '#4ade80'}">${wrongCount}错</span></div></div>
          </div>

          <div style="font-size:13px;font-weight:700;margin-bottom:6px;color:#cbd5e1;">${pack.meta.shortName} 模拟飞行评级</div>
          <table class="table-clean" style="margin-bottom:14px;">
            <tbody>
              ${pack.missions.filter((m) => m.id !== 'free').map((m) => {
                const g = p.missionGrades[m.id];
                return `
                  <tr>
                    <td>${m.name}</td>
                    <td style="text-align:right;">
                      ${g ? `<span class="badge badge-green">评级 ${g}</span>` : `<span class="badge">未完成</span>`}
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>

          <div style="font-size:13px;font-weight:700;margin-bottom:6px;color:#cbd5e1;">全机队改装进度汇总</div>
          <table class="table-clean" style="margin-bottom:14px;">
            <tbody>
              ${fleet.map((pk) => {
                const st = app.getStatsFor(pk);
                return `
                  <tr>
                    <td><strong>${pk.meta.badge}</strong> ${pk.meta.shortName}</td>
                    <td style="text-align:right;"><span class="badge ${pk.id === pack.id ? 'badge-blue' : ''}">${st.totalPct}% · ${st.rank}</span></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>

          <button class="btn btn-danger btn-sm" id="btn-reset-all" style="width:100%;">🗑️ 清空【${pack.meta.shortName}】学习进度</button>
        </aside>
      </div>
    `;

    container.querySelector('#btn-mode-full')?.addEventListener('click', () => {
      soundEngine.playClick();
      startMode('full');
    });

    container.querySelector('#btn-mode-wrong')?.addEventListener('click', () => {
      soundEngine.playClick();
      startMode('wrong');
    });

    container.querySelector('#btn-go-wrong')?.addEventListener('click', () => {
      soundEngine.playClick();
      startMode('wrong');
    });

    container.querySelector('#btn-toggle-drawer')?.addEventListener('click', () => {
      soundEngine.playClick();
      showWrongDrawer = !showWrongDrawer;
      render();
    });

    container.querySelectorAll('[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answeredOpt !== null) return;
        answeredOpt = Number(btn.dataset.opt);
        const correct = answeredOpt === q.answer;
        if (correct) {
          score += 1;
          app.clearWrongQuestion(q.id);
        } else {
          app.recordWrongQuestion(q.id);
        }
        soundEngine.playChime(correct);
        render();
      });
    });

    container.querySelector('#btn-next-q')?.addEventListener('click', () => {
      soundEngine.playClick();
      if (qIdx < activeQuestions.length - 1) {
        qIdx += 1;
        answeredOpt = null;
      } else {
        finished = true;
        if (examMode === 'full') {
          app.recordExamScore(score);
        }
      }
      render();
    });

    container.querySelector('#btn-retry-exam')?.addEventListener('click', () => {
      soundEngine.playClick();
      startMode('full');
    });

    container.querySelector('#btn-exam-to-sim')?.addEventListener('click', () => app.navigate('sim'));

    container.querySelector('#btn-reset-all')?.addEventListener('click', () => {
      if (window.confirm(`确定要清空【${pack.meta.name}】的课程、模拟飞行评级、错题本和考核成绩吗？（不影响其他机型进度）`)) {
        app.resetProgress();
        startMode('full');
      }
    });
  }

  render();
}

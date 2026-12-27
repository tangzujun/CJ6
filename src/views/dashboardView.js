export function renderDashboardView(container, app) {
  const pack = app.activeAircraft;
  const stats = app.getOverallStats();
  const p = app.progress;

  container.innerHTML = `
    <section class="hero-banner">
      <div>
        <div class="badge badge-green" style="margin-bottom:10px;">${pack.meta.category} · 零基础 → 单飞放行</div>
        <h1>从零学会操纵 ${pack.meta.name}（${pack.meta.badge}）</h1>
        <p>${pack.meta.description}</p>
        <div class="hero-actions">
          <button class="btn btn-primary" id="btn-start-theory">🚀 从第一课零基础开始</button>
          <button class="btn btn-success" id="btn-jump-sim">✈️ 直接进入模拟飞行</button>
          <button class="btn" id="btn-jump-cpt">🔧 体验冷舱开车程序</button>
        </div>
      </div>

      <div class="spec-mini-grid">
        ${pack.specs.heroStats.map((item) => `
          <div class="spec-tile">
            <div class="spec-tile-label">${item.label}</div>
            <div class="spec-tile-val">${item.value}</div>
          </div>
        `).join('')}
        <div class="spec-tile">
          <div class="spec-tile-label">当前机型等级</div>
          <div class="spec-tile-val" style="color:#4ade80;">${stats.rank}</div>
        </div>
        <div class="spec-tile">
          <div class="spec-tile-label">本机模拟飞行时长</div>
          <div class="spec-tile-val">${Math.floor(p.totalFlightSec / 60)} 分 ${Math.round(p.totalFlightSec % 60)} 秒</div>
        </div>
      </div>
    </section>

    <h2 style="font-size:17px;margin-bottom:12px;color:#e2e8f0;">📚 ${pack.meta.shortName} 零基础五阶段放单路线图</h2>
    <div class="roadmap-grid">
      <div class="stage-card">
        <div>
          <div class="stage-num">STAGE 01 · 理论打底</div>
          <div class="stage-title">1. 零基础飞行理论</div>
          <p class="stage-desc">${pack.lessons.length} 节专属互动课程：机体特性、三轴操纵与失速、动力管理、五边航线。</p>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-dim);margin-bottom:5px;">
            <span>已完成 ${p.lessonsDone.length} / ${pack.lessons.length} 课</span>
            <span>${stats.lessonPct}%</span>
          </div>
          <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${stats.lessonPct}%"></div></div>
          <button class="btn btn-sm" style="margin-top:10px;width:100%;" data-go="theory">进入理论学习</button>
        </div>
      </div>

      <div class="stage-card">
        <div>
          <div class="stage-num">STAGE 02 · 熟悉座舱</div>
          <div class="stage-title">2. 座舱交互认知</div>
          <p class="stage-desc">点击探索 ${pack.cockpit.items.length} 个本机真实仪表与开关，挑战“座舱找找看”互动测验。</p>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-dim);margin-bottom:5px;">
            <span>测验最高 ${p.cockpitBestScore} / 10 题</span>
            <span>${stats.cockpitPct}%</span>
          </div>
          <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${stats.cockpitPct}%"></div></div>
          <button class="btn btn-sm" style="margin-top:10px;width:100%;" data-go="cockpit">进入座舱认知</button>
        </div>
      </div>

      <div class="stage-card">
        <div>
          <div class="stage-num">STAGE 03 · 程序训练器</div>
          <div class="stage-title">3. 标准程序演练 (CPT)</div>
          <p class="stage-desc">亲手完成 ${pack.procedures.length} 套本机标准检查单（冷舱起动、试车、进近及特情处置）。</p>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-dim);margin-bottom:5px;">
            <span>已通过 ${p.cptDone.length} / ${pack.procedures.length} 科目</span>
            <span>${stats.cptPct}%</span>
          </div>
          <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${stats.cptPct}%"></div></div>
          <button class="btn btn-sm" style="margin-top:10px;width:100%;" data-go="cpt">进入程序演练</button>
        </div>
      </div>

      <div class="stage-card">
        <div>
          <div class="stage-num">STAGE 04 · 实飞体验</div>
          <div class="stage-title">4. 实时 3D 模拟飞行</div>
          <p class="stage-desc">专属 3D 座舱前视 + 自适应仪表 + 智能教员指导：起飞、转弯、着陆与完整五边。</p>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-dim);margin-bottom:5px;">
            <span>已通过 ${stats.simPassed} / ${stats.totalMissions} 科目</span>
            <span>${stats.simPct}%</span>
          </div>
          <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${stats.simPct}%"></div></div>
          <button class="btn btn-primary btn-sm" style="margin-top:10px;width:100%;" data-go="sim">启动模拟飞行</button>
        </div>
      </div>

      <div class="stage-card">
        <div>
          <div class="stage-num">STAGE 05 · 结业放单</div>
          <div class="stage-title">5. 理论考核与记录本</div>
          <p class="stage-desc">${pack.quiz.length} 道 ${pack.meta.shortName} 精选理论与特情考题，查看跨机型总飞行记录本。</p>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-dim);margin-bottom:5px;">
            <span>考核最高 ${p.examBestScore} / ${pack.quiz.length} 题</span>
            <span>${stats.examPct}%</span>
          </div>
          <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${stats.examPct}%"></div></div>
          <button class="btn btn-sm" style="margin-top:10px;width:100%;" data-go="exam">进入考核记录</button>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-title">
        <span>⚡ ${pack.meta.shortName} 关键速度与功率速查表</span>
        <span class="badge badge-blue">${pack.specs.powerHp} HP · ${pack.units.speed === 'kt' ? '海里/英尺制' : '公制仪表'}</span>
      </div>
      <table class="table-clean">
        <thead>
          <tr>
            <th>飞行阶段</th>
            <th>目标空速</th>
            <th>动力设置</th>
            <th>操纵要点</th>
          </tr>
        </thead>
        <tbody>
          ${pack.specs.quickTable.map((row) => `
            <tr>
              <td><strong>${row.phase}</strong></td>
              <td>${row.speed}</td>
              <td>${row.power}</td>
              <td>${row.note}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;

  container.querySelector('#btn-start-theory')?.addEventListener('click', () => app.navigate('theory'));
  container.querySelector('#btn-jump-sim')?.addEventListener('click', () => app.navigate('sim'));
  container.querySelector('#btn-jump-cpt')?.addEventListener('click', () => app.navigate('cpt'));
  container.querySelectorAll('[data-go]').forEach((btn) => {
    btn.addEventListener('click', () => app.navigate(btn.dataset.go));
  });
}

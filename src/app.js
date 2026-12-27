import { getAircraft, listAircraft, getDefaultAircraftId } from './aircraft/registry.js';
import { soundEngine } from './audio/soundEngine.js';
import { renderDashboardView } from './views/dashboardView.js';
import { renderTheoryView } from './views/theoryView.js';
import { renderCockpitView } from './views/cockpitView.js';
import { renderCptView } from './views/cptView.js';
import { renderSimView } from './views/simView.js';
import { renderExamView } from './views/examView.js';

const STORAGE_KEY_V2 = 'flight_academy_state_v2';
const LEGACY_KEY_V1 = 'cj6_academy_progress_v1';

function createEmptyAircraftProgress() {
  return {
    lessonsDone: [],
    cockpitBestScore: 0,
    cptDone: [],
    missionGrades: {},
    examBestScore: 0,
    wrongQuizIds: [],
    totalFlightSec: 0,
  };
}

function sanitizeRecord(raw) {
  return {
    ...createEmptyAircraftProgress(),
    ...(raw || {}),
    lessonsDone: Array.isArray(raw?.lessonsDone) ? raw.lessonsDone : [],
    cptDone: Array.isArray(raw?.cptDone) ? raw.cptDone : [],
    wrongQuizIds: Array.isArray(raw?.wrongQuizIds) ? raw.wrongQuizIds : [],
    missionGrades: raw?.missionGrades && typeof raw.missionGrades === 'object' ? raw.missionGrades : {},
  };
}

function loadStore() {
  try {
    const rawV2 = localStorage.getItem(STORAGE_KEY_V2);
    if (rawV2) {
      const parsed = JSON.parse(rawV2);
      const aircraftProgress = {};
      Object.entries(parsed.aircraftProgress || {}).forEach(([id, rec]) => {
        aircraftProgress[id] = sanitizeRecord(rec);
      });
      return {
        activeAircraftId: parsed.activeAircraftId || getDefaultAircraftId(),
        aircraftProgress,
      };
    }

    // 自动兼容迁移旧版单机型进度
    const legacy = localStorage.getItem(LEGACY_KEY_V1);
    if (legacy) {
      return {
        activeAircraftId: 'cj6a',
        aircraftProgress: { cj6a: sanitizeRecord(JSON.parse(legacy)) },
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    activeAircraftId: getDefaultAircraftId(),
    aircraftProgress: {},
  };
}

const store = loadStore();

export const appState = {
  currentRoute: 'dashboard',
  cleanupCurrentView: null,

  get activeAircraftId() {
    return store.activeAircraftId;
  },

  get activeAircraft() {
    return getAircraft(store.activeAircraftId);
  },

  get progress() {
    const id = this.activeAircraft.id;
    if (!store.aircraftProgress[id]) {
      store.aircraftProgress[id] = createEmptyAircraftProgress();
    }
    return store.aircraftProgress[id];
  },

  getProgressFor(aircraftId) {
    if (!store.aircraftProgress[aircraftId]) {
      store.aircraftProgress[aircraftId] = createEmptyAircraftProgress();
    }
    return store.aircraftProgress[aircraftId];
  },

  saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(store));
    } catch {
      // ignore quota error
    }
    this.updateTopbarStatus();
  },

  setAircraft(aircraftId) {
    const target = getAircraft(aircraftId);
    if (!target || target.id === store.activeAircraftId) return;
    store.activeAircraftId = target.id;
    this.saveStore();
    this.applyAircraftTheme();
    this.navigate(this.currentRoute);
  },

  resetProgress() {
    store.aircraftProgress[this.activeAircraft.id] = createEmptyAircraftProgress();
    this.saveStore();
  },

  markLessonDone(lessonId) {
    const p = this.progress;
    if (!p.lessonsDone.includes(lessonId)) {
      p.lessonsDone.push(lessonId);
      this.saveStore();
    }
  },

  recordCockpitScore(score) {
    const p = this.progress;
    if (score > p.cockpitBestScore) {
      p.cockpitBestScore = score;
      this.saveStore();
    }
  },

  markCptDone(procId) {
    const p = this.progress;
    if (!p.cptDone.includes(procId)) {
      p.cptDone.push(procId);
      this.saveStore();
    }
  },

  recordMissionGrade(missionId, grade) {
    const p = this.progress;
    const order = { S: 4, A: 3, B: 2, C: 1 };
    const prev = p.missionGrades[missionId];
    if (!prev || (order[grade] || 0) >= (order[prev] || 0)) {
      p.missionGrades[missionId] = grade;
      this.saveStore();
    }
  },

  recordExamScore(score) {
    const p = this.progress;
    if (score > p.examBestScore) {
      p.examBestScore = score;
      this.saveStore();
    }
  },

  recordWrongQuestion(questionId) {
    const p = this.progress;
    if (!p.wrongQuizIds.includes(questionId)) {
      p.wrongQuizIds.push(questionId);
      this.saveStore();
    }
  },

  clearWrongQuestion(questionId) {
    const p = this.progress;
    const idx = p.wrongQuizIds.indexOf(questionId);
    if (idx !== -1) {
      p.wrongQuizIds.splice(idx, 1);
      this.saveStore();
    }
  },

  addFlightTime(sec) {
    this.progress.totalFlightSec += sec;
    this.saveStore();
  },

  getStatsFor(pack) {
    const p = this.getProgressFor(pack.id);
    const totalLessons = Math.max(1, pack.lessons.length);
    const totalCpt = Math.max(1, pack.procedures.length);
    const gradedMissions = pack.missions.filter((m) => m.id !== 'free');
    const totalMissions = Math.max(1, gradedMissions.length);
    const quizPassTarget = Math.max(1, Math.ceil(pack.quiz.length * 0.8));

    const lessonPct = Math.min(1, p.lessonsDone.length / totalLessons);
    const cockpitPct = Math.min(1, p.cockpitBestScore / 8);
    const cptPct = Math.min(1, p.cptDone.length / totalCpt);
    const simPassed = gradedMissions.filter((m) => p.missionGrades[m.id]).length;
    const simPct = Math.min(1, simPassed / totalMissions);
    const examPct = Math.min(1, p.examBestScore / quizPassTarget);

    const totalPct = Math.round(((lessonPct + cockpitPct + cptPct + simPct + examPct) / 5) * 100);
    let rank = '地面学员';
    if (totalPct >= 90) rank = `${pack.meta.shortName} 优秀毕业生`;
    else if (totalPct >= 65) rank = '放单飞行员';
    else if (totalPct >= 30) rank = '带飞学员';

    return {
      totalPct,
      rank,
      lessonPct: Math.round(lessonPct * 100),
      cockpitPct: Math.round(cockpitPct * 100),
      cptPct: Math.round(cptPct * 100),
      simPct: Math.round(simPct * 100),
      examPct: Math.round(examPct * 100),
      simPassed,
      totalMissions,
    };
  },

  getOverallStats() {
    return this.getStatsFor(this.activeAircraft);
  },

  getTotalFleetFlightSec() {
    return listAircraft().reduce((sum, pk) => sum + (this.getProgressFor(pk.id).totalFlightSec || 0), 0);
  },

  applyAircraftTheme() {
    const pk = this.activeAircraft;
    const t = pk.meta.theme;
    const root = document.documentElement;
    root.style.setProperty('--bg-cockpit', t.cockpitBg);
    root.style.setProperty('--bg-cockpit-light', t.cockpitBgLight);
    root.style.setProperty('--accent', t.accent);

    const badge = document.getElementById('brand-badge');
    const title = document.getElementById('brand-title');
    const sub = document.getElementById('brand-sub');
    if (badge) {
      badge.textContent = pk.meta.badge;
      badge.style.background = t.badgeBg;
      badge.style.borderColor = t.badgeBorder;
    }
    if (title) title.textContent = `${pk.meta.shortName} 零基础飞行训练系统`;
    if (sub) sub.textContent = `${pk.meta.enName} · MULTI-AIRCRAFT ACADEMY`;
    document.title = `${pk.meta.name} · 零基础飞行训练系统`;

    const sel = document.getElementById('aircraft-selector');
    if (sel) sel.value = pk.id;

    soundEngine.setEngineProfile(pk.capabilities.engineSoundProfile);
  },

  updateTopbarStatus() {
    const stats = this.getOverallStats();
    const rankEl = document.getElementById('rank-label');
    const pctEl = document.getElementById('rank-pct');
    if (rankEl) rankEl.textContent = stats.rank;
    if (pctEl) pctEl.textContent = `${stats.totalPct}%`;
  },

  navigate(route, params = {}) {
    if (typeof this.cleanupCurrentView === 'function') {
      try {
        this.cleanupCurrentView();
      } catch (_) {
        // ignore cleanup errors
      }
      this.cleanupCurrentView = null;
    }
    soundEngine.stopEngineLoop();

    this.currentRoute = route;
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.route === route);
    });

    const mount = document.getElementById('app-view');
    if (!mount) return;
    mount.innerHTML = '';

    const views = {
      dashboard: renderDashboardView,
      theory: renderTheoryView,
      cockpit: renderCockpitView,
      cpt: renderCptView,
      sim: renderSimView,
      exam: renderExamView,
    };

    const renderFn = views[route] || renderDashboardView;
    const cleanup = renderFn(mount, this, params);
    if (typeof cleanup === 'function') {
      this.cleanupCurrentView = cleanup;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  },
};

function initApp() {
  // 初始化顶部机型切换下拉框
  const sel = document.getElementById('aircraft-selector');
  if (sel) {
    sel.innerHTML = listAircraft()
      .map((pk) => `<option value="${pk.id}">${pk.meta.badge} · ${pk.meta.shortName}</option>`)
      .join('');
    sel.value = appState.activeAircraft.id;
    sel.addEventListener('change', () => {
      soundEngine.playClick();
      appState.setAircraft(sel.value);
    });
  }

  document.getElementById('main-nav')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.nav-btn');
    if (!btn) return;
    soundEngine.playClick();
    appState.navigate(btn.dataset.route);
  });

  document.getElementById('brand-home')?.addEventListener('click', () => {
    soundEngine.playClick();
    appState.navigate('dashboard');
  });

  const audioBtn = document.getElementById('audio-toggle-btn');
  audioBtn?.addEventListener('click', () => {
    const muted = soundEngine.toggleMute();
    audioBtn.textContent = muted ? '🔇 已静音' : '🔊 音效开';
  });

  appState.applyAircraftTheme();
  appState.updateTopbarStatus();
  appState.navigate('dashboard');
}

document.addEventListener('DOMContentLoaded', initApp);

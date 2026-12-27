class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.profile = 'radial9'; // 'radial9' | 'flat4' | 'turbofan'
    this.engineActive = false;
    this.masterGain = null;
    this.engineGain = null;
    this.oscMain = null;
    this.oscSub = null;
    this.oscPulse = null;
    this.engineFilter = null;
    this.lastStallBeep = 0;
  }

  setEngineProfile(profile = 'radial9') {
    this.profile = profile;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.38;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.38, this.ctx.currentTime, 0.05);
    }
  }

  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }

  startEngineLoop() {
    const ctx = this.ensureContext();
    if (!ctx || this.engineActive) return;

    this.engineFilter = ctx.createBiquadFilter();
    this.engineFilter.type = 'lowpass';
    this.engineFilter.frequency.value = 260;

    this.engineGain = ctx.createGain();
    this.engineGain.gain.value = 0.0001;

    this.oscMain = ctx.createOscillator();
    this.oscMain.type = 'sawtooth';
    this.oscMain.frequency.value = 42;

    this.oscSub = ctx.createOscillator();
    this.oscSub.type = 'triangle';
    this.oscSub.frequency.value = 21;

    this.oscPulse = ctx.createOscillator();
    this.oscPulse.type = 'sine';
    this.oscPulse.frequency.value = 14;
    const pulseGain = ctx.createGain();
    pulseGain.gain.value = 10;

    this.oscPulse.connect(pulseGain);
    pulseGain.connect(this.oscMain.frequency);

    this.oscMain.connect(this.engineFilter);
    this.oscSub.connect(this.engineFilter);
    this.engineFilter.connect(this.engineGain);
    this.engineGain.connect(this.masterGain);

    this.oscMain.start();
    this.oscSub.start();
    this.oscPulse.start();
    this.engineActive = true;
  }

  updateEngine(rpm, throttle, running, maxRpm = 2350) {
    if (this.muted) return;
    const isJetLike = this.profile === 'turbofan' || this.profile === 'high_bypass_jet';
    const minActive = isJetLike ? 8 : 40;
    if (!running && rpm < minActive) {
      if (this.engineActive && this.engineGain && this.ctx) {
        this.engineGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.12);
      }
      return;
    }
    if (!this.engineActive) {
      this.startEngineLoop();
    }
    if (!this.engineActive || !this.ctx) return;

    const now = this.ctx.currentTime;
    const normRpm = Math.max(0, Math.min(1.2, rpm / Math.max(80, maxRpm)));

    if (this.profile === 'turbofan' || this.profile === 'high_bypass_jet') {
      // 战斗教练机高频涡扇啸叫 vs 干线大涵道比双发低沉风扇电锯音 (Buzzsaw)
      const isAirliner = this.profile === 'high_bypass_jet';
      this.oscMain.type = isAirliner ? 'triangle' : 'sine';
      this.oscSub.type = 'sawtooth';
      const whineFreq = isAirliner ? (135 + normRpm * 340) : (260 + normRpm * 620);
      this.oscMain.frequency.setTargetAtTime(whineFreq, now, 0.08);
      this.oscSub.frequency.setTargetAtTime(isAirliner ? (48 + normRpm * 95) : (65 + normRpm * 110), now, 0.08);
      this.oscPulse.frequency.setTargetAtTime(3 + normRpm * 7, now, 0.08);
      this.engineFilter.frequency.setTargetAtTime(420 + normRpm * 1450, now, 0.1);
      const vol = running ? 0.09 + normRpm * 0.17 : 0.04;
      this.engineGain.gain.setTargetAtTime(vol, now, 0.08);
      return;
    }

    if (this.profile === 'turboprop') {
      // 双发六叶复合材料涡桨浑厚低频共鸣 + 涡轮底音 (ATR 72)
      this.oscMain.type = 'sawtooth';
      this.oscSub.type = 'sine';
      const propFreq = 58 + normRpm * 68;
      this.oscMain.frequency.setTargetAtTime(propFreq, now, 0.08);
      this.oscSub.frequency.setTargetAtTime(190 + throttle * 210, now, 0.08);
      this.oscPulse.frequency.setTargetAtTime(9 + normRpm * 14, now, 0.08);
      this.engineFilter.frequency.setTargetAtTime(220 + throttle * 460 + normRpm * 200, now, 0.08);
      const vol = running ? 0.11 + throttle * 0.16 : 0.05;
      this.engineGain.gain.setTargetAtTime(vol, now, 0.08);
      return;
    }

    this.oscMain.type = 'sawtooth';
    this.oscSub.type = 'triangle';
    const isFlat4 = this.profile === 'flat4';
    const baseFreq = isFlat4 ? (38 + normRpm * 115) : (26 + normRpm * 92);
    this.oscMain.frequency.setTargetAtTime(baseFreq, now, 0.06);
    this.oscSub.frequency.setTargetAtTime(baseFreq * 0.5, now, 0.06);
    this.oscPulse.frequency.setTargetAtTime(isFlat4 ? (12 + normRpm * 34) : (7 + normRpm * 28), now, 0.06);
    const filterFreq = isFlat4 ? (240 + throttle * 620 + normRpm * 280) : (160 + throttle * 520 + normRpm * 240);
    this.engineFilter.frequency.setTargetAtTime(filterFreq, now, 0.08);
    const vol = running ? 0.11 + throttle * 0.17 + normRpm * 0.08 : 0.06;
    this.engineGain.gain.setTargetAtTime(vol, now, 0.08);
  }

  stopEngineLoop() {
    if (!this.engineActive || !this.ctx) return;
    try {
      this.engineGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.08);
    } catch (_) {
      // ignore
    }
  }

  playClick() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(900, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.035);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.045);
  }

  playError() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.setValueAtTime(145, now + 0.09);
    gain.gain.setValueAtTime(0.13, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.23);
  }

  playStarter(starterType = 'pneumatic') {
    if (starterType === 'pneumatic') {
      this.playPneumaticHiss(0.65);
      return;
    }
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = this.profile === 'turbofan' ? 'sine' : 'sawtooth';
    const f0 = this.profile === 'turbofan' ? 180 : 140;
    const f1 = this.profile === 'turbofan' ? 520 : 280;
    osc.frequency.setValueAtTime(f0, now);
    osc.frequency.linearRampToValueAtTime(f1, now + 0.65);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.74);
  }

  playPneumaticHiss(duration = 0.45) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.55));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 2400;
    filter.Q.value = 1.2;

    const gain = ctx.createGain();
    gain.gain.value = 0.22;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start();
  }

  playThump() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(115, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.14);
    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  playStallBeep() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    if (now - this.lastStallBeep < 0.35) return;
    this.lastStallBeep = now;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.value = 1150;
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  playChime(success = true) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = success ? [523.25, 659.25, 783.99] : [349.23, 277.18];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const t = now + idx * 0.09;
      gain.gain.setValueAtTime(0.16, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.26);
    });
  }
}

export const soundEngine = new SoundEngine();

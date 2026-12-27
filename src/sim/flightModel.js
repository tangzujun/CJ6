import { getAircraft, getDefaultAircraftId } from '../aircraft/registry.js';

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;
const G = 9.81;

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function wrapAngle(rad) {
  const twoPi = Math.PI * 2;
  return ((rad % twoPi) + twoPi) % twoPi;
}

export class FlightModel {
  constructor(aircraftPack = null) {
    this.pack = aircraftPack || getAircraft(getDefaultAircraftId());
    this.assistMode = true;
    this.weather = { windSpeedMs: 0, windDirDeg: 180, turbulence: 0 };
    this.failures = { engineOut: false, pneumaticLeak: false, electricalFail: false };
    this.reset('runway_ready');
  }

  setAircraftPack(aircraftPack, preset = 'runway_ready') {
    this.pack = aircraftPack;
    this.reset(preset);
  }

  setWeather({ windSpeedMs = 0, windDirDeg = 180, turbulence = 0 } = {}) {
    this.weather = {
      windSpeedMs: clamp(windSpeedMs, 0, 25),
      windDirDeg: ((windDirDeg % 360) + 360) % 360,
      turbulence: clamp(turbulence, 0, 1),
    };
  }

  setFailure(type, active = true) {
    if (type in this.failures) {
      this.failures[type] = Boolean(active);
      if (type === 'engineOut' && active) {
        this.engineRunning = false;
      }
      if (type === 'electricalFail' && active) {
        this.generatorOn = false;
      }
    }
  }

  clearFailures() {
    this.failures = { engineOut: false, pneumaticLeak: false, electricalFail: false };
  }

  reset(preset = 'runway_ready') {
    const sp = this.pack.specs;
    const caps = this.pack.capabilities;
    const pType = caps.propulsionType;

    this.x = 60;
    this.y = 0;
    this.z = 0;
    this.vx = 0;
    this.vy = 0;
    this.vz = 0;

    this.psi = Math.PI / 2;
    this.theta = 0;
    this.phi = 0;

    this.p = 0;
    this.q = 0;
    this.r = 0;

    this.iasKmh = 0;
    this.tasMs = 0;
    this.vsMs = 0;
    this.aoaDeg = 0;
    this.betaDeg = 0;
    this.gLoad = 1.0;
    this.stalling = false;
    this.overspeed = false;
    this.alphaFloorActive = false;
    this.onGround = true;
    this.crashed = false;
    this.crashReason = '';
    this.lastTouchdown = null;
    this.propAngle = 0;

    // 电气、APU、冷气与发动机开关状态
    this.batteryOn = true;
    this.generatorOn = true;
    this.apuOn = caps.apuSupported;
    this.propBrakeOn = false; // ATR 72 旅馆模式螺旋桨刹车
    this.conditionLever = 1.0; // ATR 72 状态杆 (0=断油, 0.35=顺桨, 1.0=飞行自动位)
    this.fuelValveOn = true;
    this.mainAirValveOn = caps.pneumaticSystem;
    this.emergencyAirOn = false;
    this.magneto = 3;
    this.starterPressed = false;
    this.engineRunning = true;

    this.throttle = 0.08;
    this.reverserActive = false;
    this.propPitch = 1.0;
    this.mixture = 1.0;
    this.gillShutter = caps.cowlFlaps ? 0.6 : 0.5;
    this.elevatorTrim = 0.0;

    this.speedbrake = 0;
    this.speedbrakePos = 0.0;
    this.gearHandle = 1;
    this.gearPos = 1.0;
    this.flapDetentIdx = 0;
    this.flapHandle = 0;
    this.flapPos = 0.0;
    this.brake = 0.0;

    this.n1Pct = pType === 'jet' ? 24 : 0;
    this.egtC = pType === 'jet' ? 415 : 145;
    this.tqPct = pType === 'turboprop' ? 12 : 0;
    this.npPct = pType === 'turboprop' ? 82 : 0;
    this.ittC = pType === 'turboprop' ? 440 : 145;
    this.rpm = pType === 'jet' ? 24 : (pType === 'turboprop' ? 1050 : (sp.idleRpm + 30));
    this.manifoldMmHg = 360;
    this.chtC = pType === 'jet' ? 415 : (pType === 'turboprop' ? 440 : 145);
    this.oilTempC = 55;
    this.oilPressKg = 4.6;
    this.fuelPressKg = 0.35;
    this.mainAirKg = caps.pneumaticSystem ? 48 : 0;
    this.emergAirKg = caps.emergencyGearAir ? 50 : 0;
    this.fuelKg = sp.fuelCapacityKg * 0.65;

    this.flightTimeSec = 0;
    this.events = [];
    this.clearFailures();

    this.applyPreset(preset);
  }

  applyPreset(presetName) {
    const presetObj = this.pack.presets?.[presetName] || this.pack.presets?.runway_ready;
    if (presetObj) {
      Object.entries(presetObj).forEach(([k, v]) => {
        if (v !== undefined) this[k] = v;
      });
    }
    if (!this.pack.capabilities.retractableGear) {
      this.gearHandle = 1;
      this.gearPos = 1.0;
    }
    this.speedbrakePos = this.speedbrake ? 1.0 : 0.0;
    this.flapHandle = this.flapDetentIdx > 0 ? 1 : 0;
  }

  getFlapTarget() {
    const detents = this.pack.capabilities.flapDetents || [0, 1];
    return detents[clamp(this.flapDetentIdx, 0, detents.length - 1)];
  }

  getFlapLabel() {
    const labels = this.pack.capabilities.flapLabels || ['收上', '放下'];
    return labels[clamp(this.flapDetentIdx, 0, labels.length - 1)];
  }

  toggleGear() {
    if (!this.pack.capabilities.retractableGear) {
      this.gearHandle = 1;
      this.gearPos = 1.0;
      return 1;
    }
    this.gearHandle = this.gearHandle === 1 ? 0 : 1;
    this.events.push(this.pack.capabilities.pneumaticSystem ? 'pneumatic' : 'click');
    return this.gearHandle;
  }

  toggleSpeedbrake() {
    if (!this.pack.capabilities.speedbrake) return 0;
    this.speedbrake = this.speedbrake ? 0 : 1;
    this.events.push('click');
    return this.speedbrake;
  }

  toggleReverser() {
    if (!this.pack.capabilities.reverseThrust) return false;
    if (!this.onGround || !this.engineRunning) {
      this.reverserActive = false;
      return false;
    }
    this.reverserActive = !this.reverserActive;
    if (this.reverserActive) {
      this.throttle = 0;
      this.events.push('pneumatic');
    } else {
      this.events.push('click');
    }
    return this.reverserActive;
  }

  setFlapDetent(idx) {
    const detents = this.pack.capabilities.flapDetents || [0, 1];
    this.flapDetentIdx = clamp(idx, 0, detents.length - 1);
    this.flapHandle = this.flapDetentIdx > 0 ? 1 : 0;
    this.events.push(this.pack.capabilities.pneumaticSystem ? 'pneumatic' : 'click');
    return this.flapDetentIdx;
  }

  stepFlaps(delta = 1) {
    return this.setFlapDetent(this.flapDetentIdx + delta);
  }

  toggleFlaps() {
    const detents = this.pack.capabilities.flapDetents || [0, 1];
    const next = (this.flapDetentIdx + 1) % detents.length;
    return this.setFlapDetent(next);
  }

  consumeEvents() {
    const out = this.events.slice();
    this.events.length = 0;
    return out;
  }

  getWindVector() {
    const wSpd = this.weather.windSpeedMs || 0;
    if (wSpd <= 0.01) return { wx: 0, wz: 0 };
    const fromRad = this.weather.windDirDeg * DEG2RAD;
    const toRad = fromRad + Math.PI;
    const altScale = 0.55 + 0.45 * clamp(this.y / 60, 0, 1);
    return {
      wx: Math.sin(toRad) * wSpd * altScale,
      wz: -Math.cos(toRad) * wSpd * altScale,
    };
  }

  step(dt, inputs = {}) {
    const clampedDt = clamp(dt, 0.001, 0.05);
    if (this.crashed) return;

    const sp = this.pack.specs;
    const aero = sp.aero;
    const caps = this.pack.capabilities;

    this.flightTimeSec += clampedDt;
    let pitchIn = clamp(inputs.pitch ?? 0, -1, 1);
    let rollIn = clamp(inputs.roll ?? 0, -1, 1);
    const yawIn = clamp(inputs.yaw ?? 0, -1, 1);
    if (typeof inputs.brake === 'number') {
      this.brake = clamp(inputs.brake, 0, 1);
    }

    // 离地或推大油门时自动收起反推
    if (this.reverserActive && (!this.onGround || this.throttle > 0.18)) {
      this.reverserActive = false;
    }

    const rho = 1.225 * Math.exp(-Math.max(0, this.y) / 8500);
    const densityRatio = rho / 1.225;

    // 1. 辅助系统更新
    this.updatePneumaticsAndSurfaces(clampedDt);

    // 2. 空客电传操纵 Alpha-Floor 迎角保护自动触发 TOGA 推力
    if (caps.fbwProtection && this.assistMode && !this.onGround && !this.failures.engineOut) {
      if (this.aoaDeg > aero.stallAoaDeg - 2.2) {
        this.alphaFloorActive = true;
        this.throttle = 1.0;
        pitchIn = Math.min(pitchIn, -0.25); // 电传计算机自动抑制继续抬头防失速
      } else if (this.alphaFloorActive && this.aoaDeg < aero.stallAoaDeg - 5.0) {
        this.alphaFloorActive = false;
      }
    } else {
      this.alphaFloorActive = false;
    }

    // 3. 动力系统更新（活塞 / 涡桨 / 涡扇）
    let thrustN = 0;
    if (caps.propulsionType === 'jet') {
      thrustN = this.updateJetEngine(clampedDt, densityRatio);
    } else if (caps.propulsionType === 'turboprop') {
      thrustN = this.updateTurbopropEngine(clampedDt, densityRatio);
    } else {
      thrustN = this.updatePistonEngine(clampedDt, densityRatio);
    }

    // 4. 螺旋桨旋转动画角（ATR 72 旅馆模式锁桨时螺旋桨静止！）
    const visualRpm = (caps.hotelModePropBrake && this.propBrakeOn) ? 0 : this.rpm;
    this.propAngle = (this.propAngle + (visualRpm / 60) * Math.PI * 2 * clampedDt) % (Math.PI * 2);

    // 5. 气动计算
    const { wx, wz } = this.getWindVector();
    const airVx = this.vx - wx;
    const airVz = this.vz - wz;

    const fwdX = Math.sin(this.psi);
    const fwdZ = -Math.cos(this.psi);
    const rightX = Math.cos(this.psi);
    const rightZ = Math.sin(this.psi);

    const vGroundForward = this.vx * fwdX + this.vz * fwdZ;
    const vAirForward = airVx * fwdX + airVz * fwdZ;
    const vAirSide = airVx * rightX + airVz * rightZ;
    const vTotalAir = Math.hypot(airVx, this.vy, airVz);

    this.tasMs = vTotalAir;
    this.iasKmh = Math.max(0, vAirForward > -5 ? vTotalAir : 0) * 3.6 * Math.sqrt(densityRatio);
    this.overspeed = this.iasKmh > sp.speeds.vne;

    const qDyn = 0.5 * rho * vTotalAir * vTotalAir;
    const S = sp.wingAreaM2;
    const mass = sp.massKg;
    const weight = mass * G;

    const gamma = vTotalAir > 5 ? Math.atan2(this.vy, Math.max(1, vAirForward)) : 0;
    const aoaRad = this.onGround ? this.theta : clamp(this.theta - gamma, -0.5, 0.55);
    this.aoaDeg = aoaRad * RAD2DEG;
    this.betaDeg = vTotalAir > 8 ? clamp(Math.atan2(vAirSide, Math.max(1, vAirForward)) * RAD2DEG, -30, 30) : 0;

    const stallAoaDeg = aero.stallAoaDeg;
    const flapCL = aero.flapCl * this.flapPos;
    let cl;
    if (this.aoaDeg <= stallAoaDeg) {
      cl = aero.cl0 + aero.clAlpha * aoaRad + flapCL;
      this.stalling = false;
    } else {
      const over = this.aoaDeg - stallAoaDeg;
      const clPeak = aero.cl0 + aero.clAlpha * (stallAoaDeg * DEG2RAD) + flapCL;
      cl = Math.max(0.45, clPeak - over * 0.085);
      this.stalling = !this.onGround && vTotalAir > 11;
    }

    const cdGear = caps.retractableGear ? aero.cdGear * this.gearPos : 0;
    const cdFlap = aero.cdFlap * this.flapPos;
    const cdSpeedbrake = caps.speedbrake ? 0.072 * this.speedbrakePos : 0;
    const cdInduced = aero.inducedK * cl * cl;
    const cdStall = this.stalling ? 0.08 : 0;
    const cd = aero.cd0 + cdGear + cdFlap + cdSpeedbrake + cdInduced + cdStall;

    const liftN = qDyn * S * cl;
    const dragN = qDyn * S * cd;
    this.gLoad = this.onGround ? 1.0 : clamp(liftN / weight, -2.0, 6.5);

    if (this.onGround) {
      this.stepGroundPhysics(clampedDt, {
        pitchIn, rollIn, yawIn, thrustN, liftN, dragN, weight, mass, vForward: vGroundForward,
      });
    } else {
      this.stepAirPhysics(clampedDt, {
        pitchIn, rollIn, yawIn, thrustN, liftN, dragN, weight, mass,
        vTotal: vTotalAir, gamma, wx, wz,
      });
    }

    this.vsMs = this.vy;
    this.psi = wrapAngle(this.psi);
  }

  updatePneumaticsAndSurfaces(dt) {
    const caps = this.pack.capabilities;
    const lim = this.pack.specs.limits;

    if (this.failures.pneumaticLeak && caps.pneumaticSystem) {
      this.mainAirKg = Math.max(0, this.mainAirKg - 18.0 * dt);
    } else if (caps.pneumaticSystem && this.engineRunning && this.rpm > 450 && this.mainAirValveOn && this.mainAirKg > 0.1) {
      this.mainAirKg = Math.min(lim.mainAirFull || 50, this.mainAirKg + 0.65 * dt);
    }

    if (this.failures.electricalFail) {
      this.generatorOn = false;
    }

    if (caps.speedbrake) {
      const sbTarget = this.speedbrake ? 1.0 : 0.0;
      if (Math.abs(this.speedbrakePos - sbTarget) > 0.001) {
        const sbStep = 1.4 * dt;
        this.speedbrakePos = this.speedbrakePos < sbTarget
          ? Math.min(sbTarget, this.speedbrakePos + sbStep)
          : Math.max(sbTarget, this.speedbrakePos - sbStep);
      }
    } else {
      this.speedbrake = 0;
      this.speedbrakePos = 0;
    }

    if (caps.retractableGear) {
      const gearTarget = this.gearHandle === 1 ? 1.0 : 0.0;
      if (Math.abs(this.gearPos - gearTarget) > 0.001) {
        const canUseMain = caps.pneumaticSystem
          ? (this.mainAirValveOn && this.mainAirKg >= 5)
          : (this.batteryOn || this.apuOn || this.generatorOn);
        const canUseEmerg = caps.emergencyGearAir && this.emergencyAirOn && gearTarget === 1.0 && this.emergAirKg >= 5;
        if (canUseMain || canUseEmerg) {
          const speedRate = this.iasKmh > (this.pack.specs.speeds.maxGear + 25) ? 0.15 : 0.38;
          const step = speedRate * dt;
          const prev = this.gearPos;
          this.gearPos = this.gearPos < gearTarget
            ? Math.min(gearTarget, this.gearPos + step)
            : Math.max(gearTarget, this.gearPos - step);

          if (caps.pneumaticSystem && canUseMain) {
            this.mainAirKg = Math.max(0, this.mainAirKg - 2.2 * dt);
          } else if (canUseEmerg) {
            this.emergAirKg = Math.max(0, this.emergAirKg - 11.0 * dt);
          }
          if ((prev < 0.99 && this.gearPos >= 0.99) || (prev > 0.01 && this.gearPos <= 0.01)) {
            this.events.push('gear_lock');
          }
        }
      }
    } else {
      this.gearHandle = 1;
      this.gearPos = 1.0;
    }

    const flapTarget = this.getFlapTarget();
    if (Math.abs(this.flapPos - flapTarget) > 0.001) {
      const powered = caps.pneumaticSystem
        ? (this.mainAirValveOn && this.mainAirKg >= 4)
        : (this.batteryOn || this.apuOn);
      if (powered) {
        const rate = caps.pneumaticSystem ? 0.65 : 0.32;
        const step = rate * dt;
        this.flapPos = this.flapPos < flapTarget
          ? Math.min(flapTarget, this.flapPos + step)
          : Math.max(flapTarget, this.flapPos - step);
        if (caps.pneumaticSystem) {
          this.mainAirKg = Math.max(0, this.mainAirKg - 1.2 * dt);
        }
      }
    }
  }

  updateTurbopropEngine(dt, densityRatio) {
    const sp = this.pack.specs;
    const caps = this.pack.capabilities;
    const condOk = !caps.conditionLever || this.conditionLever >= 0.25;

    if (this.failures.engineOut) {
      this.engineRunning = false;
    }
    if (this.engineRunning && (!this.fuelValveOn || !condOk || this.fuelKg <= 0)) {
      this.engineRunning = false;
    }

    // 涡桨电起动（允许螺旋桨刹车锁死状态下先起动核心机进入 ATR 72 旅馆模式！）
    if (!this.engineRunning && !this.failures.engineOut && this.starterPressed && this.batteryOn) {
      this.ittC += (320 - this.ittC) * Math.min(1, dt * 1.6);
      this.tqPct = Math.min(10, this.tqPct + 12 * dt);
      if (this.fuelValveOn && condOk && this.magneto > 0 && this.tqPct >= 5) {
        this.engineRunning = true;
        this.ittC = 540;
        this.events.push('engine_start');
      }
    }

    let thrustN = 0;
    if (this.engineRunning) {
      const isFeathered = caps.conditionLever && this.conditionLever < 0.6;
      const isPropLocked = caps.hotelModePropBrake && this.propBrakeOn && this.onGround;
      const effThrottle = this.reverserActive ? 0.68 : this.throttle;

      // 螺旋桨转速 NP%
      const targetNp = isPropLocked ? 0 : (isFeathered ? 28 : (76 + Math.max(this.conditionLever, 0.7) * 24));
      this.npPct += (targetNp - this.npPct) * Math.min(1, dt * 1.8);
      this.rpm = (this.npPct / 100) * (sp.maxRpm || 1200);

      // 扭矩 TQ% 与涡轮温度 ITT
      const targetTq = isPropLocked ? 8 : (10 + effThrottle * 90);
      this.tqPct += (targetTq - this.tqPct) * Math.min(1, dt * 1.5);

      const targetItt = 435 + (this.tqPct / 100) * 310;
      this.ittC += (targetItt - this.ittC) * Math.min(1, dt * 1.6);
      this.chtC = this.ittC;

      this.fuelKg = Math.max(0, this.fuelKg - (0.06 + (this.tqPct / 100) * 0.24) * dt);
      this.oilPressKg += (4.6 - this.oilPressKg) * Math.min(1, dt * 2.5);
      this.oilTempC += (68 - this.oilTempC) * Math.min(1, dt * 0.08);

      if (!isPropLocked && !isFeathered) {
        const pwrW = sp.powerWatts * (this.tqPct / 100) * densityRatio * 0.80;
        const effSpeed = Math.max(25, this.tasMs);
        const magThrust = Math.min(sp.staticThrustCapN, pwrW / effSpeed);
        if (this.reverserActive && this.onGround) {
          thrustN = -magThrust * 0.42;
        } else {
          thrustN = this.throttle < 0.04 ? magThrust * 0.15 : magThrust;
        }
      }
    } else {
      if (!this.starterPressed) {
        this.tqPct = Math.max(0, this.tqPct - 25 * dt);
        this.npPct = Math.max(0, this.npPct - 30 * dt);
      }
      this.rpm = (this.npPct / 100) * (sp.maxRpm || 1200);
      this.ittC += (28 - this.ittC) * Math.min(1, dt * 0.4);
      this.chtC = this.ittC;
      this.oilPressKg = Math.max(0, this.oilPressKg - 2.5 * dt);
    }

    return thrustN;
  }

  updateJetEngine(dt, densityRatio) {
    const sp = this.pack.specs;
    const caps = this.pack.capabilities;

    if (this.failures.engineOut) {
      this.engineRunning = false;
    }
    if (this.engineRunning && (!this.fuelValveOn || this.fuelKg <= 0)) {
      this.engineRunning = false;
    }

    // 干线客机需先起动 APU 提供引气才能起动大涵道比涡扇（教-8 无须 APU）
    const bleedReady = !caps.apuSupported || this.apuOn;
    if (!this.engineRunning && !this.failures.engineOut && this.starterPressed && this.batteryOn && bleedReady) {
      this.n1Pct = Math.min(25, this.n1Pct + 16 * dt);
      this.egtC += (240 - this.egtC) * Math.min(1, dt * 1.5);
      const minThr = caps.apuSupported ? 0.0 : 0.05; // 客机慢车手柄即可自动FADEC/提起手柄点火
      if (this.fuelValveOn && this.magneto > 0 && this.throttle >= minThr && this.n1Pct >= 13) {
        this.engineRunning = true;
        this.n1Pct = Math.max(this.n1Pct, 23);
        this.egtC = 515;
        this.events.push('engine_start');
      }
    }

    let thrustN = 0;
    if (this.engineRunning) {
      const idleN1 = caps.engineCount >= 2 ? 22 : 30;
      const effThrottle = this.reverserActive ? 0.86 : this.throttle;
      const targetN1 = idleN1 + effThrottle * (100 - idleN1);
      const spoolRate = (this.reverserActive || this.n1Pct >= 48) ? 1.28 : 0.58;
      this.n1Pct += (targetN1 - this.n1Pct) * Math.min(1, dt * spoolRate);
      this.rpm = this.n1Pct;

      const targetEgt = 405 + ((this.n1Pct - idleN1) / (100 - idleN1)) * 275;
      this.egtC += (targetEgt - this.egtC) * Math.min(1, dt * 1.8);
      this.chtC = this.egtC;

      const fuelRate = (caps.engineCount || 1) * (0.05 + (this.n1Pct / 100) * 0.35);
      this.fuelKg = Math.max(0, this.fuelKg - fuelRate * dt);

      const norm = clamp((this.n1Pct - (idleN1 - 2)) / (102 - idleN1), 0, 1.05);
      const thrustCurve = 0.03 + 0.97 * Math.pow(norm, 1.6);
      const magThrust = (sp.maxThrustN || 16000) * thrustCurve * Math.pow(densityRatio, 0.7);
      thrustN = (this.reverserActive && this.onGround) ? -magThrust * 0.48 : magThrust;

      this.oilPressKg += (4.5 - this.oilPressKg) * Math.min(1, dt * 2.5);
      this.oilTempC += ((54 + norm * 24) - this.oilTempC) * Math.min(1, dt * 0.08);
    } else {
      if (!this.starterPressed) {
        const windmillN1 = this.onGround ? 0 : clamp(this.iasKmh / 35, 0, 14);
        this.n1Pct += (windmillN1 - this.n1Pct) * Math.min(1, dt * 0.8);
      }
      this.rpm = this.n1Pct;
      this.egtC += (28 - this.egtC) * Math.min(1, dt * 0.35);
      this.chtC = this.egtC;
      this.oilPressKg = Math.max(0, this.oilPressKg - 2.5 * dt);
    }

    return thrustN;
  }

  updatePistonEngine(dt, densityRatio) {
    const sp = this.pack.specs;
    const caps = this.pack.capabilities;
    const mixtureOk = !caps.mixtureControl || this.mixture >= 0.15;

    if (this.failures.engineOut) {
      this.engineRunning = false;
    }
    if (this.engineRunning) {
      if (!this.fuelValveOn || this.magneto === 0 || this.fuelKg <= 0 || !mixtureOk) {
        this.engineRunning = false;
      }
    }

    if (!this.engineRunning && !this.failures.engineOut && this.starterPressed) {
      let canCrank = false;
      if (caps.starterType === 'pneumatic') {
        if (this.mainAirValveOn && this.mainAirKg >= 15) {
          this.mainAirKg = Math.max(0, this.mainAirKg - 3.5 * dt);
          canCrank = true;
        }
      } else if (this.batteryOn) {
        canCrank = true;
      }

      if (canCrank) {
        this.rpm = Math.min(360, this.rpm + 270 * dt);
        if (this.fuelValveOn && this.magneto > 0 && mixtureOk && this.throttle >= 0.05 && this.rpm >= 190) {
          this.engineRunning = true;
          this.rpm = sp.idleRpm + 70;
          this.events.push('engine_start');
        }
      }
    }

    let thrustN = 0;
    if (this.engineRunning) {
      const magEff = this.magneto === 3 ? 1.0 : 0.955;
      const mixEff = caps.mixtureControl
        ? clamp(1.0 - Math.abs(this.mixture - Math.max(0.65, densityRatio)) * 0.25, 0.72, 1.02)
        : 1.0;

      let targetRpm;
      if (caps.constantSpeedProp) {
        const minGov = sp.maxRpm * 0.7;
        const maxGovRpm = minGov + (sp.maxRpm - minGov) * this.propPitch;
        targetRpm = (sp.idleRpm + this.throttle * (maxGovRpm - sp.idleRpm)) * magEff * mixEff;
      } else {
        const speedUnloading = 0.93 + 0.07 * clamp(this.iasKmh / 200, 0, 1);
        targetRpm = (sp.idleRpm + this.throttle * (sp.maxRpm - sp.idleRpm) * speedUnloading) * magEff * mixEff;
      }
      this.rpm += (targetRpm - this.rpm) * Math.min(1, dt * 3.5);

      const targetMp = (330 + this.throttle * 505) * (0.45 + 0.55 * densityRatio);
      this.manifoldMmHg += (targetMp - this.manifoldMmHg) * Math.min(1, dt * 4.0);

      this.fuelKg = Math.max(0, this.fuelKg - (0.0018 + this.throttle * 0.009) * dt);

      const powerFraction = clamp((this.throttle * 0.85 + 0.15 * (this.rpm / sp.maxRpm)) * magEff * mixEff, 0, 1.05);
      const propMatch = caps.constantSpeedProp
        ? (0.74 + 0.08 * (1 - Math.abs(this.propPitch - (this.iasKmh > 190 ? 0.65 : 1.0))))
        : 0.76;
      const powerW = sp.powerWatts * powerFraction * densityRatio * propMatch;
      const effSpeed = Math.max(22, this.tasMs);
      thrustN = Math.min(sp.staticThrustCapN, powerW / effSpeed);
      if (this.throttle < 0.04) thrustN *= 0.25;

      const targetOilPress = clamp(2.8 + (this.rpm / sp.maxRpm) * 2.8, 0, 6.2);
      this.oilPressKg += (targetOilPress - this.oilPressKg) * Math.min(1, dt * 2.5);
      this.fuelPressKg += (0.36 - this.fuelPressKg) * Math.min(1, dt * 3.0);

      const effectiveGill = caps.cowlFlaps ? this.gillShutter : 0.65;
      const heatGen = 95 + this.throttle * 125;
      const airflowCool = (this.iasKmh / 220) * 55 * (0.35 + 0.65 * effectiveGill) + effectiveGill * 28;
      const targetCht = clamp(heatGen - airflowCool + 60, 70, 235);
      this.chtC += (targetCht - this.chtC) * Math.min(1, dt * 0.08);

      const targetOilTemp = clamp(32 + this.throttle * 42 + (1 - effectiveGill) * 14 - (this.iasKmh / 260) * 10, 28, 95);
      this.oilTempC += (targetOilTemp - this.oilTempC) * Math.min(1, dt * 0.05);
    } else {
      if (!this.starterPressed) {
        this.rpm = Math.max(0, this.rpm - 350 * dt);
      }
      this.manifoldMmHg += (760 * densityRatio - this.manifoldMmHg) * Math.min(1, dt * 3.0);
      this.oilPressKg = Math.max(0, this.oilPressKg - 3.0 * dt);
      this.fuelPressKg = Math.max(0, this.fuelPressKg - 0.5 * dt);
      this.chtC += (25 - this.chtC) * Math.min(1, dt * 0.05);
      this.oilTempC += (22 - this.oilTempC) * Math.min(1, dt * 0.04);
    }

    return thrustN;
  }

  stepGroundPhysics(dt, ctx) {
    const { pitchIn, yawIn, thrustN, liftN, dragN, weight, mass, vForward } = ctx;
    const caps = this.pack.capabilities;
    const sp = this.pack.specs;

    let effectiveBrake = 0;
    if (this.brake > 0.05) {
      if (caps.brakeType === 'pneumatic') {
        if (this.mainAirValveOn && this.mainAirKg > 3) {
          effectiveBrake = this.brake;
          if (vForward > 1) this.mainAirKg = Math.max(0, this.mainAirKg - 0.9 * dt);
        }
      } else {
        effectiveBrake = this.brake;
      }
    }

    const normalForce = Math.max(0, weight - liftN);
    const onPavedRunway = this.x >= -20 && this.x <= sp.runway.lengthM + 20 && Math.abs(this.z) <= sp.runway.widthM * 0.65;
    const rollMu = onPavedRunway ? 0.018 : 0.065;
    const brakeMu = 0.46 * effectiveBrake;
    const frictionN = normalForce * (rollMu + brakeMu);

    const netForwardN = thrustN - dragN - (vForward > 0.1 ? frictionN : 0);
    let nextSpeed = vForward + (netForwardN / mass) * dt;
    if (vForward <= 0.4 && thrustN <= frictionN) {
      nextSpeed = 0;
    } else if (nextSpeed < 0) {
      nextSpeed = 0;
    }

    const steerAuthority = clamp(nextSpeed / 6, 0, 1) * (1 - clamp(nextSpeed / 65, 0, 0.55));
    const hasPropTorque = caps.propulsionType === 'piston' && caps.engineCount === 1;
    const propTorqueYaw = (this.assistMode || !hasPropTorque) ? 0 : -0.05 * this.throttle * clamp(nextSpeed / 25, 0, 1);
    this.psi += (yawIn * 0.55 * steerAuthority + propTorqueYaw) * dt;

    const minElevKmh = sp.speeds.rotate * 0.65;
    const elevAuthority = clamp((this.iasKmh - minElevKmh) / (sp.speeds.rotate * 0.35), 0, 1);
    const maxGroundPitchDeg = mass > 15000 ? 10.5 : 12.5; // 大型客机防擦尾限制
    const targetTheta = clamp((pitchIn + this.elevatorTrim * 0.4) * maxGroundPitchDeg * DEG2RAD * elevAuthority, -1 * DEG2RAD, maxGroundPitchDeg * DEG2RAD);
    this.theta += (targetTheta - this.theta) * Math.min(1, dt * 4.0);
    this.phi *= Math.max(0, 1 - dt * 8);

    const nfX = Math.sin(this.psi);
    const nfZ = -Math.cos(this.psi);
    this.vx = nfX * nextSpeed;
    this.vz = nfZ * nextSpeed;
    this.vy = 0;

    this.x += this.vx * dt;
    this.z += this.vz * dt;
    this.y = 0;

    const minLiftoffMs = (sp.speeds.stallClean * 0.88) / 3.6;
    if (liftN > weight * 1.015 && nextSpeed > minLiftoffMs) {
      this.onGround = false;
      this.vy = Math.max(0.8, (liftN - weight) / mass * dt + nextSpeed * Math.sin(Math.max(0.03, this.theta)) * 0.38);
      this.y = 0.15;
    }
  }

  stepAirPhysics(dt, ctx) {
    const { pitchIn, rollIn, yawIn, thrustN, liftN, dragN, weight, mass, vTotal, gamma, wx, wz } = ctx;
    const caps = this.pack.capabilities;
    const turb = this.weather.turbulence || 0;

    // 质量惯量缩放：支线/干线客机操纵厚重稳健，轻型教练机灵巧敏锐
    const inertiaScale = clamp(Math.pow(1500 / Math.max(1000, mass), 0.18), 0.52, 1.0);

    const gustPitch = turb > 0 ? Math.sin(this.flightTimeSec * 4.3) * Math.cos(this.flightTimeSec * 7.1) * 0.22 * turb * inertiaScale : 0;
    const gustRoll = turb > 0 ? Math.sin(this.flightTimeSec * 3.7 + 1.2) * 0.45 * turb * inertiaScale : 0;

    const ctrlScale = clamp(vTotal / 38, 0.25, 1.30) * inertiaScale;

    // 空客 A320 电传正常法则 (Normal Law)：松杆自动配平保持航迹 + 坡度角保护
    if (caps.fbwProtection && this.assistMode) {
      if (Math.abs(pitchIn) > 0.05) {
        this.elevatorTrim = clamp(this.elevatorTrim + pitchIn * 0.12 * dt, -0.8, 0.8);
      } else {
        const neededTrim = clamp((gamma - this.theta + 0.04) * 0.8, -0.6, 0.6);
        this.elevatorTrim += (neededTrim - this.elevatorTrim) * Math.min(1, dt * 1.2);
      }
    }

    const pitchCmd = (pitchIn + this.elevatorTrim * 0.45) * 0.78 * ctrlScale + gustPitch;
    const stallNoseDrop = this.stalling ? -0.45 : 0;
    const flapPitchMoment = -0.032 * this.flapPos;
    const naturalPitchStab = this.assistMode ? -0.18 * (this.theta - gamma - 0.05) : -0.06 * (this.theta - gamma);
    const targetQ = pitchCmd + stallNoseDrop + flapPitchMoment + naturalPitchStab;
    this.q += (targetQ - this.q) * Math.min(1, dt * 5.5);
    const maxPitch = (caps.fbwProtection && this.assistMode) ? 30 * DEG2RAD : 65 * DEG2RAD;
    const minPitch = (caps.fbwProtection && this.assistMode) ? -15 * DEG2RAD : -65 * DEG2RAD;
    this.theta = clamp(this.theta + this.q * dt, minPitch, maxPitch);

    const rollCmd = rollIn * 1.35 * ctrlScale + gustRoll;
    let rollStab = this.assistMode && Math.abs(rollIn) < 0.05 ? -0.35 * this.phi : -0.04 * this.phi;
    if (caps.fbwProtection && this.assistMode && Math.abs(rollIn) < 0.05 && Math.abs(this.phi) > 33 * DEG2RAD) {
      // 空客超过 33° 坡度松杆自动回退至 33°
      rollStab = -0.9 * (this.phi - Math.sign(this.phi) * 33 * DEG2RAD);
    }
    const targetP = rollCmd + rollStab;
    this.p += (targetP - this.p) * Math.min(1, dt * 7.0);
    const maxBank = (caps.fbwProtection && this.assistMode) ? 66 * DEG2RAD : 80 * DEG2RAD;
    this.phi = clamp(this.phi + this.p * dt, -maxBank, maxBank);

    const turnRateFromBank = (vTotal > 16) ? (G * Math.tan(clamp(this.phi, -1.1, 1.1)) / Math.max(22, vTotal)) : 0;
    const hasPropTorque = caps.propulsionType === 'piston' && caps.engineCount === 1;
    const propYaw = (this.assistMode || !hasPropTorque) ? 0 : -0.06 * this.throttle;
    const yawRate = turnRateFromBank + yawIn * 0.42 * ctrlScale + propYaw;
    this.r = yawRate;
    this.psi += yawRate * dt;

    const cosG = Math.cos(gamma);
    const sinG = Math.sin(gamma);
    const cosPhi = Math.cos(this.phi);
    const sinPhi = Math.sin(this.phi);

    const thrustFwd = thrustN * Math.cos(this.theta);
    const thrustUp = thrustN * Math.sin(this.theta);
    const dragFwd = -dragN * cosG;
    const dragUp = -dragN * sinG;
    const liftUp = liftN * cosPhi * cosG;
    const liftFwd = -liftN * cosPhi * sinG;

    const accelFwd = (thrustFwd + dragFwd + liftFwd) / mass;
    const accelUp = (thrustUp + dragUp + liftUp - weight) / mass;

    const curAirHoriz = Math.hypot(this.vx - wx, this.vz - wz);
    const nextAirHoriz = Math.max(12, curAirHoriz + accelFwd * dt);
    const sideSlipSpeed = this.assistMode ? yawIn * 4.0 : (yawIn * 7.5 - sinPhi * 2.5);

    const nfX = Math.sin(this.psi);
    const nfZ = -Math.cos(this.psi);
    const nrX = Math.cos(this.psi);
    const nrZ = Math.sin(this.psi);

    this.vx = nfX * nextAirHoriz + nrX * sideSlipSpeed + wx;
    this.vz = nfZ * nextAirHoriz + nrZ * sideSlipSpeed + wz;
    this.vy = clamp(this.vy + accelUp * dt, -40, 35);

    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.z += this.vz * dt;

    if (this.y <= 0) {
      this.handleTouchdown();
    }
  }

  handleTouchdown() {
    const sp = this.pack.specs;
    const descentRate = Math.max(0, -this.vy);
    const onRunway = this.x >= -20 && this.x <= sp.runway.lengthM + 20 && Math.abs(this.z) <= sp.runway.widthM * 0.55;

    this.y = 0;
    this.vy = 0;
    this.onGround = true;

    this.lastTouchdown = {
      vsMs: descentRate,
      iasKmh: this.iasKmh,
      offsetZ: this.z,
      x: this.x,
      onRunway,
      gearDown: this.gearPos >= 0.85,
    };

    if (this.pack.capabilities.retractableGear && this.gearPos < 0.85) {
      this.crashed = true;
      this.crashReason = '起落架未放下锁定（未见三绿灯），机腹擦地迫降！';
      this.events.push('crash');
      return;
    }

    if (Math.abs(this.phi) > 20 * DEG2RAD) {
      this.crashed = true;
      this.crashReason = '接地时坡度过大，翼尖/发动机吊舱擦地失控！';
      this.events.push('crash');
      return;
    }

    if (descentRate > 5.5) {
      this.crashed = true;
      this.crashReason = `接地过重（下降率 ${descentRate.toFixed(1)} m/s），起落架结构受损！请记得在接地前柔和拉平。`;
      this.events.push('crash');
      return;
    }

    this.phi = 0;
    this.theta = clamp(this.theta, 0, 8 * DEG2RAD);
    this.events.push('touchdown');
  }

  getTelemetry() {
    return {
      x: this.x,
      y: this.y,
      z: this.z,
      headingDeg: (this.psi * RAD2DEG + 360) % 360,
      pitchDeg: this.theta * RAD2DEG,
      rollDeg: this.phi * RAD2DEG,
      iasKmh: this.iasKmh,
      vsMs: this.vsMs,
      aoaDeg: this.aoaDeg,
      betaDeg: this.betaDeg,
      gLoad: this.gLoad,
      rpm: this.rpm,
      n1Pct: this.n1Pct,
      egtC: this.egtC,
      tqPct: this.tqPct,
      npPct: this.npPct,
      ittC: this.ittC,
      apuOn: this.apuOn,
      propBrakeOn: this.propBrakeOn,
      conditionLever: this.conditionLever,
      reverserActive: this.reverserActive,
      alphaFloorActive: this.alphaFloorActive,
      manifoldMmHg: this.manifoldMmHg,
      chtC: this.chtC,
      oilTempC: this.oilTempC,
      oilPressKg: this.oilPressKg,
      fuelPressKg: this.fuelPressKg,
      mainAirKg: this.mainAirKg,
      emergAirKg: this.emergAirKg,
      fuelKg: this.fuelKg,
      mixture: this.mixture,
      speedbrake: this.speedbrake,
      speedbrakePos: this.speedbrakePos,
      gearPos: this.gearPos,
      flapPos: this.flapPos,
      flapDetentIdx: this.flapDetentIdx,
      onGround: this.onGround,
      stalling: this.stalling,
      overspeed: this.overspeed,
      crashed: this.crashed,
      crashReason: this.crashReason,
      engineRunning: this.engineRunning,
      batteryOn: this.batteryOn,
      generatorOn: this.generatorOn,
    };
  }
}

export { FlightModel as CJ6FlightModel };

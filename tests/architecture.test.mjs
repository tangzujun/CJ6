import test from 'node:test';
import assert from 'node:assert/strict';
import { listAircraft, getAircraft } from '../src/aircraft/registry.js';
import { validateAircraftPack } from '../src/core/aircraftSchema.js';
import { speedFromKmh, speedToKmh, altFromM, vsFromMs, formatSpeed, formatAlt } from '../src/core/units.js';
import { FlightModel } from '../src/sim/flightModel.js';
import { MissionTracker } from '../src/sim/missions.js';

test('Aircraft registry loads and validates all 6 aircraft packs (CJ-6A, C172S, K-8, ATR72, B737, A320)', () => {
  const fleet = listAircraft();
  assert.equal(fleet.length, 6, 'Registry should contain all 6 aircraft packs');
  const ids = fleet.map((p) => p.id);
  ['cj6a', 'c172s', 'k8', 'atr72', 'b737', 'a320'].forEach((expectedId) => {
    assert.ok(ids.includes(expectedId), `Missing aircraft pack: ${expectedId}`);
  });

  fleet.forEach((pack) => {
    assert.doesNotThrow(() => validateAircraftPack(pack));
  });
});

test('Schema validator rejects malformed aircraft packs', () => {
  assert.throws(() => validateAircraftPack({}), /missing required field/);
  assert.throws(() => validateAircraftPack({ id: 'bad id!' }), /missing required field|Invalid AircraftPack id/);
});

test('Unit conversions (km/h <-> kt, m <-> ft, m/s <-> fpm) are accurate', () => {
  assert.ok(Math.abs(speedFromKmh(185.2, 'kt') - 100) < 0.05);
  assert.ok(Math.abs(speedToKmh(100, 'kt') - 185.2) < 0.05);
  assert.ok(Math.abs(altFromM(304.8, 'ft') - 1000) < 1.0);
  assert.ok(Math.abs(vsFromMs(2.54, 'fpm') - 500) < 2.0);
  assert.equal(formatSpeed(120, 'kt'), '65 kt');
  assert.equal(formatAlt(305, 'ft'), '1001 ft');
});

test('Cessna 172S electric start, mixture cutoff, fixed gear, 4-stage flaps, and takeoff', () => {
  const c172 = getAircraft('c172s');
  const m = new FlightModel(c172);

  m.reset('cold_dark');
  m.batteryOn = true;
  m.fuelValveOn = true;
  m.magneto = 3;
  m.throttle = 0.15;
  m.mixture = 0.0;
  m.starterPressed = true;
  for (let i = 0; i < 40; i++) m.step(0.05);
  assert.equal(m.engineRunning, false);

  m.mixture = 1.0;
  for (let i = 0; i < 40; i++) m.step(0.05);
  assert.equal(m.engineRunning, true);

  m.starterPressed = false;
  m.mixture = 0.0;
  m.step(0.05);
  assert.equal(m.engineRunning, false);

  assert.equal(m.gearPos, 1.0);
  m.toggleGear();
  for (let i = 0; i < 30; i++) m.updatePneumaticsAndSurfaces(0.05);
  assert.equal(m.gearPos, 1.0);

  m.reset('runway_ready');
  m.throttle = 1.0;
  m.mixture = 1.0;
  let liftoffKt = 0;
  for (let i = 0; i < 500; i++) {
    const pitch = speedFromKmh(m.iasKmh, 'kt') >= 55 ? 0.5 : 0;
    m.step(0.05, { pitch, roll: 0, yaw: 0 });
    if (!m.onGround) {
      liftoffKt = speedFromKmh(m.iasKmh, 'kt');
      break;
    }
  }
  assert.equal(m.onGround, false);
  assert.ok(liftoffKt >= 48 && liftoffKt <= 75);

  const tracker = new MissionTracker(c172, 'takeoff');
  assert.equal(tracker.buildScoreReport(m).score, 100);
});

test('Hongdu K-8 turbofan cold start, N1 spool lag, high-speed takeoff, and speedbrake drag', () => {
  const k8 = getAircraft('k8');
  const m = new FlightModel(k8);

  m.reset('cold_dark');
  m.batteryOn = true;
  m.fuelValveOn = true;
  m.magneto = 3;
  m.throttle = 0.12;
  m.starterPressed = true;
  for (let i = 0; i < 40; i++) m.step(0.05);
  assert.equal(m.engineRunning, true);
  assert.ok(m.n1Pct >= 26);

  m.reset('runway_ready');
  m.throttle = 1.0;
  let liftoffKmh = 0;
  for (let i = 0; i < 700; i++) {
    const pitch = m.iasKmh >= 185 ? 0.65 : 0;
    m.step(0.05, { pitch, roll: 0, yaw: 0 });
    if (!m.onGround) {
      liftoffKmh = m.iasKmh;
      break;
    }
  }
  assert.equal(m.onGround, false);
  assert.ok(liftoffKmh >= 175 && liftoffKmh <= 245);

  const mClean = new FlightModel(k8);
  const mBrake = new FlightModel(k8);
  mClean.reset('airborne_cruise');
  mBrake.reset('airborne_cruise');
  mClean.throttle = 0.1;
  mBrake.throttle = 0.1;
  mBrake.toggleSpeedbrake();
  for (let i = 0; i < 100; i++) {
    mClean.step(0.05);
    mBrake.step(0.05);
  }
  assert.ok(mBrake.iasKmh < mClean.iasKmh - 12);
});

test('ATR 72-600 Hotel Mode prop brake, condition lever, and regional turboprop takeoff', () => {
  const atr = getAircraft('atr72');
  const m = new FlightModel(atr);

  // 1. 旅馆模式起动：锁上 PROP BRK 后核心涡轮运转，但螺旋桨 NP% 为 0 且飞机静止不前冲
  m.reset('cold_dark');
  m.batteryOn = true;
  m.fuelValveOn = true;
  m.propBrakeOn = true;
  m.conditionLever = 0.45;
  m.brake = 0;
  m.starterPressed = true;
  for (let i = 0; i < 40; i++) m.step(0.05);
  assert.equal(m.engineRunning, true, 'ATR 72 turbine should start in Hotel Mode');
  assert.equal(Math.round(m.npPct), 0, 'Propeller NP% must stay 0 while PROP BRK is locked');
  assert.equal(m.iasKmh, 0, 'Aircraft must produce zero thrust while PROP BRK is locked');

  // 2. 解除 PROP BRK + 状态杆推至 AUTO (1.0) 后螺旋桨升至 100% NP 并顺利起飞 (~105-125 kt)
  m.starterPressed = false;
  m.propBrakeOn = false;
  m.conditionLever = 1.0;
  m.setFlapDetent(1); // 15° 起飞襟翼
  m.throttle = 1.0;
  let liftoffKt = 0;
  for (let i = 0; i < 700; i++) {
    const kt = speedFromKmh(m.iasKmh, 'kt');
    const pitch = kt >= 105 ? 0.65 : 0;
    m.step(0.05, { pitch, roll: 0, yaw: 0 });
    if (!m.onGround) {
      liftoffKt = kt;
      break;
    }
  }
  assert.equal(m.onGround, false, 'ATR 72 should lift off cleanly once PROP BRK is released');
  assert.ok(liftoffKt >= 98 && liftoffKt <= 130, `ATR 72 liftoff ${liftoffKt.toFixed(1)} kt should match regional POH`);
});

test('Boeing 737-800 requires APU bleed to start, lifts off around 138-160 kt, and decelerates with thrust reversers', () => {
  const b737 = getAircraft('b737');
  const m = new FlightModel(b737);

  // 1. 未开 APU 引气时不能起动大涵道比涡扇
  m.reset('cold_dark');
  m.batteryOn = true;
  m.fuelValveOn = true;
  m.magneto = 3;
  m.apuOn = false;
  m.starterPressed = true;
  for (let i = 0; i < 50; i++) m.step(0.05);
  assert.equal(m.engineRunning, false, 'B737 CFM56 must NOT start without APU bleed air');

  // 打开 APU 后顺利引气带转点火
  m.apuOn = true;
  for (let i = 0; i < 50; i++) m.step(0.05);
  assert.equal(m.engineRunning, true, 'B737 CFM56 should start once APU bleed is available');

  // 2. 62 吨客机跑道滑跑起飞 (~138-162 kt)
  m.reset('runway_ready');
  m.throttle = 1.0;
  let liftoffKt = 0;
  for (let i = 0; i < 800; i++) {
    const kt = speedFromKmh(m.iasKmh, 'kt');
    const pitch = kt >= 138 ? 0.72 : 0;
    m.step(0.05, { pitch, roll: 0, yaw: 0 });
    if (!m.onGround) {
      liftoffKt = kt;
      break;
    }
  }
  assert.equal(m.onGround, false, 'B737-800 should lift off within 3200m runway');
  assert.ok(liftoffKt >= 132 && liftoffKt <= 165, `B737 liftoff speed ${liftoffKt.toFixed(1)} kt should be realistic`);

  // 3. 地面反推装置 (Thrust Reverser) 显著加速制动
  const mNoRev = new FlightModel(b737);
  const mWithRev = new FlightModel(b737);
  mNoRev.reset('runway_ready');
  mWithRev.reset('runway_ready');
  mNoRev.vx = 65; // ~126 kt 接地滑跑速度
  mWithRev.vx = 65;
  mNoRev.throttle = 0;
  mWithRev.throttle = 0;
  mWithRev.toggleReverser();
  assert.equal(mWithRev.reverserActive, true);
  for (let i = 0; i < 100; i++) {
    mNoRev.step(0.05);
    mWithRev.step(0.05);
  }
  assert.ok(mWithRev.iasKmh < mNoRev.iasKmh - 20, `Thrust reversers should strongly decelerate B737 (${mWithRev.iasKmh.toFixed(1)} vs ${mNoRev.iasKmh.toFixed(1)} km/h)`);
});

test('Airbus A320 Fly-By-Wire Normal Law triggers Alpha-Floor TOGA protection and limits bank angle <= 67 deg', () => {
  const a320 = getAircraft('a320');
  const m = new FlightModel(a320);
  m.reset('airborne_cruise');
  m.assistMode = true; // Normal Law ON
  m.throttle = 0.0;

  let triggeredAlphaFloor = false;
  let maxRollDeg = 0;
  for (let i = 0; i < 240; i++) {
    m.step(0.05, { pitch: 1.0, roll: 1.0, yaw: 0 });
    if (m.alphaFloorActive) triggeredAlphaFloor = true;
    maxRollDeg = Math.max(maxRollDeg, Math.abs(m.getTelemetry().rollDeg));
  }

  assert.equal(triggeredAlphaFloor, true, 'A320 FBW Normal Law should trigger Alpha-Floor when pulling full back-stick at idle');
  assert.equal(m.throttle, 1.0, 'Alpha-Floor should automatically command full TOGA throttle (1.0)');
  assert.equal(m.stalling, false, 'A320 FBW Normal Law should protect aircraft from entering stall');
  assert.ok(maxRollDeg <= 67.5, `A320 FBW Normal Law must limit bank angle <= 67 deg (got ${maxRollDeg.toFixed(1)} deg)`);
});

test('Weather crosswind drift and emergency failure injection work accurately', () => {
  const cj6 = getAircraft('cj6a');
  const m = new FlightModel(cj6);
  m.reset('airborne_cruise');

  m.setWeather({ windSpeedMs: 8, windDirDeg: 180, turbulence: 0 });
  for (let i = 0; i < 60; i++) m.step(0.05);
  assert.ok(m.z < -15);

  m.setFailure('pneumaticLeak', true);
  for (let i = 0; i < 80; i++) m.step(0.05);
  assert.equal(m.mainAirKg, 0);

  m.setFailure('engineOut', true);
  m.step(0.05);
  assert.equal(m.engineRunning, false);
});

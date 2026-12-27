import test from 'node:test';
import assert from 'node:assert/strict';
import { CJ6FlightModel } from '../src/sim/flightModel.js';

test('Cold-and-dark start fails without Main Air, succeeds with full CJ-6 sequence', () => {
  const m = new CJ6FlightModel();
  m.reset('cold_dark');

  // 未开主冷气时按起动按钮不能着车
  m.batteryOn = true;
  m.fuelValveOn = true;
  m.magneto = 3;
  m.throttle = 0.15;
  m.starterPressed = true;
  for (let i = 0; i < 60; i++) m.step(0.05);
  assert.equal(m.engineRunning, false, 'Engine should NOT start with Main Air valve OFF');

  // 打开主冷气总开关后顺利冲转着车
  m.mainAirValveOn = true;
  for (let i = 0; i < 40; i++) m.step(0.05);
  assert.equal(m.engineRunning, true, 'Engine should start once Main Air + Fuel + Mag + Throttle are set');
  assert.ok(m.rpm > 500, `Expected idle RPM > 500, got ${m.rpm}`);
  assert.ok(m.mainAirKg < 48, 'Pneumatic start should consume main air pressure');
});

test('Takeoff roll lifts off at authentic CJ-6 speed and distance, then climbs cleanly', () => {
  const m = new CJ6FlightModel();
  m.reset('runway_ready');
  m.throttle = 1.0;
  m.propPitch = 1.0;
  m.brake = 0;

  let liftoffSpeed = 0;
  let liftoffX = 0;
  for (let i = 0; i < 500; i++) {
    const pitch = m.iasKmh >= 112 ? 0.55 : 0;
    m.step(0.05, { pitch, roll: 0, yaw: 0 });
    if (!m.onGround) {
      liftoffSpeed = m.iasKmh;
      liftoffX = m.x - 50; // 距起始位置滑跑距离
      break;
    }
  }

  assert.equal(m.onGround, false, 'Aircraft should lift off during takeoff roll');
  assert.ok(liftoffSpeed >= 110 && liftoffSpeed <= 155, `Liftoff speed ${liftoffSpeed.toFixed(1)} km/h should be realistic`);
  assert.ok(liftoffX >= 150 && liftoffX <= 500, `Takeoff roll ${liftoffX.toFixed(1)}m should be realistic`);

  // 收轮后持续爬升 8 秒
  m.toggleGear();
  for (let i = 0; i < 160; i++) {
    const pitch = m.theta < 0.16 ? 0.25 : 0;
    m.step(0.05, { pitch, roll: 0, yaw: 0 });
  }
  assert.ok(m.y > 25, `Expected climb altitude > 25m, got ${m.y.toFixed(1)}m`);
  assert.ok(m.vsMs > 1.5, `Expected positive climb rate, got ${m.vsMs.toFixed(2)} m/s`);
  assert.ok(m.gearPos < 0.05, 'Gear should retract cleanly after takeoff');
});

test('High AoA triggers stall warning and pushing nose down recovers', () => {
  const m = new CJ6FlightModel();
  m.reset('airborne_cruise');
  m.throttle = 0.0;

  let stalled = false;
  for (let i = 0; i < 200; i++) {
    m.step(0.05, { pitch: 0.9, roll: 0, yaw: 0 });
    if (m.stalling) {
      stalled = true;
      break;
    }
  }
  assert.equal(stalled, true, 'Pulling nose up at idle power should trigger stall');

  // 失速改出：推杆 + 满油门
  m.throttle = 1.0;
  for (let i = 0; i < 120; i++) {
    m.step(0.05, { pitch: -0.6, roll: 0, yaw: 0 });
  }
  assert.equal(m.stalling, false, 'Pushing nose down with full throttle should recover from stall');
});

test('Emergency pneumatic air extends gear when main air tank is empty', () => {
  const m = new CJ6FlightModel();
  m.reset('cpt_emergency_air');
  assert.equal(m.mainAirKg, 0);
  assert.equal(m.gearPos, 0);

  // 仅打起落架手柄，主冷气为 0 无法放下
  m.gearHandle = 1;
  for (let i = 0; i < 40; i++) m.updatePneumaticsAndSurfaces(0.05);
  assert.equal(m.gearPos, 0, 'Gear must not move when main air is 0 and emergency air is OFF');

  // 打开应急冷气开关
  m.emergencyAirOn = true;
  for (let i = 0; i < 80; i++) m.updatePneumaticsAndSurfaces(0.05);
  assert.ok(m.gearPos >= 0.99, `Emergency air should extend gear fully, got ${m.gearPos}`);
  assert.ok(m.emergAirKg < 50, 'Emergency air bottle pressure should drop after deployment');
});

test('Touchdown evaluates soft landing vs gear-up belly crash', () => {
  // 1. 轻柔接地（起落架已放）
  const soft = new CJ6FlightModel();
  soft.reset('final_approach');
  soft.x = 250;
  soft.y = 0.4;
  soft.z = 2;
  soft.vx = 34; // ~122 km/h 接地速度
  soft.vy = -1.1;
  soft.throttle = 0;
  soft.gearPos = 1.0;
  for (let i = 0; i < 20 && !soft.onGround; i++) {
    soft.step(0.05, { pitch: 0.05, roll: 0, yaw: 0 });
  }
  assert.equal(soft.crashed, false, 'Soft touchdown with gear down should not crash');
  assert.ok(soft.lastTouchdown && soft.lastTouchdown.onRunway, 'Touchdown should register on runway');

  // 2. 起落架未放接地应判为机腹擦地坠毁
  const belly = new CJ6FlightModel();
  belly.reset('final_approach');
  belly.x = 250;
  belly.y = 0.4;
  belly.z = 0;
  belly.vx = 34;
  belly.vy = -1.4;
  belly.throttle = 0;
  belly.gearHandle = 0;
  belly.gearPos = 0.0;
  for (let i = 0; i < 20 && !belly.onGround; i++) {
    belly.step(0.05, { pitch: 0, roll: 0, yaw: 0 });
  }
  assert.equal(belly.crashed, true, 'Gear-up touchdown must trigger crash');
});

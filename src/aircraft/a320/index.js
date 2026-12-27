import { A320_LESSONS, A320_COCKPIT_ITEMS, A320_PROCEDURES, A320_QUIZ } from './content.js';

export const A320_PACK = {
  id: 'a320',
  meta: {
    badge: 'A320',
    name: '空客 A320 电传干线客机',
    shortName: '空客 A320',
    enName: 'AIRBUS A320 FLY-BY-WIRE AIRLINER',
    nickname: '数字电传侧杆民航革命者',
    category: '双发涡扇电传窄体干线客机',
    tagline: '数字电传FBW包线保护 · 侧杆自动配平 · Alpha-Floor防失速 · FADEC一键开车',
    description: '与波音 737 分庭抗礼的现代民航标杆！亲身体验空客侧杆“松手自动配平锁航迹”、67° 坡度限制、Alpha-Floor 大迎角自动 TOGA 救场、暗舱 FADEC 一键开车与 CONF 1+F/2/3/FULL 标准进近。',
    theme: {
      cockpitBg: '#192633',
      cockpitBgLight: '#233446',
      accent: '#38bdf8',
      badgeBg: 'linear-gradient(135deg, #0284c7, #0e7490)',
      badgeBorder: '#7dd3fc',
    },
  },

  units: {
    speed: 'kt',
    altitude: 'ft',
    vs: 'fpm',
    mp: 'inHg',
    pressure: 'psi',
  },

  capabilities: {
    propulsionType: 'jet',
    engineCount: 2,
    apuSupported: true,
    hotelModePropBrake: false,
    conditionLever: false,
    reverseThrust: true,
    fbwProtection: true,
    speedbrake: true,
    retractableGear: true,
    wingGearPins: false,
    pneumaticSystem: false,
    emergencyGearAir: false,
    constantSpeedProp: false,
    mixtureControl: false,
    cowlFlaps: false,
    flapDetents: [0, 0.32, 0.58, 0.80, 1.0],
    flapLabels: ['0 (干净)', '1+F (起飞)', '2 (进近)', '3 (着陆)', 'FULL (全襟翼)'],
    starterType: 'electric',
    brakeType: 'hydraulic',
    engineSoundProfile: 'high_bypass_jet',
    airframeVisual: 'a320_airliner',
  },

  specs: {
    engine: '2 × CFM56-5B / LEAP-1A 大涵道比涡扇发动机 (2×120 kN)',
    powerHp: 32800,
    powerWatts: 24500000,
    maxThrustN: 240000,
    propeller: '双发翼下高涵道比涡扇（FADEC 全权限数字控制 + 反推）',
    massKg: 61000,
    wingAreaM2: 122.6,
    fuelCapacityKg: 19000,
    maxRpm: 100,
    idleRpm: 21,
    staticThrustCapN: 240000,
    aero: {
      cl0: 0.29,
      clAlpha: 5.25,
      stallAoaDeg: 15.0,
      flapCl: 0.74,
      cd0: 0.021,
      cdGear: 0.025,
      cdFlap: 0.055,
      inducedK: 0.045,
    },
    // 内部统一 km/h，UI 自动换算为节 (kt)
    speeds: {
      stallFlaps: 190,    // 103 kt
      stallClean: 233,    // 126 kt
      rotate: 252,        // 136 kt Vr
      liftoff: 265,       // 143 kt
      bestClimb: 407,     // 220 kt
      cruiseMin: 463,     // 250 kt
      cruiseMax: 583,     // 315 kt
      maxLevel: 611,      // 330 kt
      maxFlaps: 398,      // 215 kt (CONF 1)
      maxGear: 463,       // 250 kt (Vlo)
      downwind: 380,      // 205 kt
      base: 306,          // 165 kt
      finalApproach: 256, // 138 kt Vapp
      touchdown: 237,     // 128 kt
      vne: 648,           // 350 kt Vmo
    },
    limits: {
      chtNormalMin: 390,
      chtNormalMax: 695,
      chtMax: 725,
      oilTempMinTakeoff: 30,
      oilTempNormalMin: 50,
      oilTempNormalMax: 105,
      oilTempMax: 125,
      oilPressMin: 3.0,
      oilPressMax: 6.0,
    },
    quickTable: [
      { phase: '起飞 (CONF 1+F)', speed: '136 抬头 / 143 离地 kt', power: '50% N1 稳定 → FLX / TOGA', note: '柔和拉侧杆至 +12° 松手即锁姿态，正爬升收轮' },
      { phase: '爬升与电传巡航', speed: '220 → 290 kt', power: 'CL 爬升卡位 (~85% N1)', note: '正常法则全程自动俯仰配平，无需手动摇配平轮' },
      { phase: '三边下高消速', speed: '205 → 180 kt', power: '减速板 [H] + CONF 1 → 2', note: '≤215 kt 放 CONF 1，≤200 kt 放 CONF 2' },
      { phase: '四边建立着陆构型', speed: '165 → 138 kt', power: '放起落架 → CONF 3 → FULL', note: '收起减速板，确认三绿三角与五边 138 kt 稳定下滑' },
      { phase: '20ft RETARD 与反推', speed: '138 进近 / 128 接地 kt', power: '20ft 收 IDLE → 接地 [T] 反推', note: '30 ft 轻带侧杆拉平，接地按 [T] 反推 + [B] 刹车停稳' },
    ],
    heroStats: [
      { label: '动力装置', value: '2×LEAP/CFM56 (240kN)' },
      { label: '飞控核心', value: '电传侧杆 · 自动配平' },
      { label: '起飞抬头 / 爬升', value: '136 / 220 kt' },
      { label: '五边进近 / 限速', value: '138 / 350 kt' },
    ],
    runway: {
      headingDeg: 90,
      lengthM: 3200,
      widthM: 60,
      elevationM: 0,
    },
  },

  presets: {
    cold_dark: {
      onGround: true, x: 80, y: 0, z: 0, psi: Math.PI / 2,
      batteryOn: false, generatorOn: false, apuOn: false, fuelValveOn: false,
      magneto: 0, engineRunning: false, throttle: 0.0, reverserActive: false,
      speedbrake: 0, gearHandle: 1, gearPos: 1, flapDetentIdx: 0, flapPos: 0,
      n1Pct: 0, egtC: 26, rpm: 0, oilTempC: 25, oilPressKg: 0, brake: 1.0,
    },
    runup_ready: {
      onGround: true, x: 80, y: 0, z: 0, psi: Math.PI / 2,
      apuOn: true, brake: 0.0, throttle: 0.05, speedbrake: 1, magneto: 3,
      gearHandle: 1, gearPos: 1, flapDetentIdx: 0, flapPos: 0,
      n1Pct: 21, egtC: 405, oilTempC: 62,
    },
    cpt_approach: {
      onGround: false, x: -4200, y: 520, z: 0, psi: Math.PI / 2,
      vx: 126, iasKmh: 454, speedbrake: 0, gearHandle: 0, gearPos: 0,
      flapDetentIdx: 0, flapPos: 0, throttle: 0.62, n1Pct: 72, egtC: 545, oilTempC: 75,
    },
    airborne_cruise: {
      onGround: false, x: 250, y: 610, z: 0, psi: Math.PI / 2,
      vx: 124, vy: 0, vz: 0, iasKmh: 445, speedbrake: 0,
      gearHandle: 0, gearPos: 0, flapDetentIdx: 0, flapPos: 0,
      throttle: 0.64, n1Pct: 75, egtC: 560, oilTempC: 76, elevatorTrim: 0.04,
    },
    final_approach: {
      onGround: false, x: -3400, y: 235, z: 0, psi: Math.PI / 2,
      vx: 74, vy: -3.1, vz: 0, iasKmh: 266, speedbrake: 0,
      gearHandle: 1, gearPos: 1, flapDetentIdx: 3, flapPos: 0.80,
      throttle: 0.54, n1Pct: 56, egtC: 505, oilTempC: 72,
    },
    runway_ready: {
      onGround: true, x: 80, y: 0, z: 0, psi: Math.PI / 2,
      apuOn: true, throttle: 0.05, speedbrake: 0, gearHandle: 1, gearPos: 1,
      flapDetentIdx: 1, flapPos: 0.32, n1Pct: 21, egtC: 405, brake: 0,
    },
  },

  cockpit: {
    gauges: [
      { id: 'asi', type: 'asi', label: 'PFD 空速表 (0-400 kt)' },
      { id: 'ai', type: 'ai', label: '电传姿态仪 (FBW PFD)' },
      { id: 'alt', type: 'alt', label: '气压高度表 (ft)' },
      { id: 'vsi', type: 'vsi', label: '垂直速度表 (fpm)' },
      { id: 'turn', type: 'turn', label: 'Beta 侧滑协调仪' },
      { id: 'hdg', type: 'hdg', label: '导航罗盘 (ND)' },
      { id: 'n1', type: 'n1', label: 'ECAM 双发 N1 (%)' },
      { id: 'egt', type: 'egt', label: 'ECAM 排气温度 EGT' },
      { id: 'fuel_oil', type: 'fuel_oil', label: '机上总油量 FOB' },
      { id: 'volts_amps', type: 'volts_amps', label: 'BAT 1+2 / 交流电网' },
    ],
    cptGauges: [
      { id: 'asi', type: 'asi', label: '空速表 (kt)' },
      { id: 'n1', type: 'n1', label: 'ECAM N1 (%)' },
      { id: 'egt', type: 'egt', label: 'ECAM EGT (°C)' },
      { id: 'volts_amps', type: 'volts_amps', label: '电网电压 (V)' },
    ],
    controls: [
      { id: 'battery', kind: 'toggle', field: 'batteryOn', label: '头顶双电瓶 (BAT 1+2)', onText: 'AUTO/ON', offText: 'OFF' },
      { id: 'apu', kind: 'toggle', field: 'apuOn', label: 'APU 主电门与引气', onText: 'AVAIL+BLD', offText: 'OFF', sound: 'pneumatic' },
      { id: 'generator', kind: 'toggle', field: 'generatorOn', label: '双发发电并网 (GEN)', onText: 'NORM', offText: 'FAULT' },
      { id: 'fuelvalve', kind: 'toggle', field: 'fuelValveOn', label: '6台大翼燃油泵', onText: 'NORM(暗舱)', offText: 'OFF' },
      { id: 'magneto', kind: 'cycle', field: 'magneto', label: 'ENG MODE 方式旋钮', labels: ['NORM', 'CRANK', 'NORM', 'IGN/START'] },
      { id: 'starter', kind: 'hold', field: 'starterPressed', label: 'ENG MASTER 1&2 主电门', activeText: 'FADEC自动起动', idleText: '合上起动双发', sound: 'starter' },
      { id: 'speedbrake', kind: 'toggleNumber', field: 'speedbrake', label: '减速板手柄 [H]', onText: 'FULL EXT', offText: 'RET 收起', onStyle: 'warn' },
      { id: 'brake', kind: 'toggleNumber', field: 'brake', label: '停机刹车手柄', onText: 'PARK ON', offText: 'OFF', onStyle: 'warn' },
      { id: 'gearflap', domId: 'gear', kind: 'gear', label: '起落架手柄 (L/G)' },
      { id: 'gearflap', domId: 'flap', kind: 'flap', label: '襟翼卡槽 (0/1+F/2/3/FULL)' },
      { id: 'gearlights', kind: 'gearLights', label: 'ECAM 起落架三绿指示' },
    ],
    sliders: [
      { id: 'throttle', field: 'throttle', label: '卡位推力手柄 (0=IDLE · 75=CL · 90=FLX · 100=TOGA)' },
    ],
    items: A320_COCKPIT_ITEMS,
    exploreSampleState: {
      iasKmh: 470, pitchDeg: 2.5, rollDeg: 15, y: 1850, vsMs: 3.0, r: 0.04, betaDeg: 0,
      headingDeg: 90, n1Pct: 83, egtC: 568, oilTempC: 77, oilPressKg: 4.5,
      fuelKg: 12800, batteryOn: true, apuOn: false, generatorOn: true, engineRunning: true,
    },
  },

  lessons: A320_LESSONS,
  procedures: A320_PROCEDURES,
  quiz: A320_QUIZ,

  missions: [
    {
      id: 'takeoff',
      name: '1. 电传起飞与自动配平',
      shortDesc: 'CONF 1+F 推 TOGA → 136 kt 轻拉侧杆离地(松手即锁姿态) → 收轮爬升至 2000 ft',
      preset: 'runway_ready',
      waypoints: [
        { x: 2050, y: 95, z: 0, r: 95, label: '正爬升收轮' },
        { x: 3750, y: 320, z: 0, r: 115, label: '220kt 收襟翼' },
        { x: 5500, y: 610, z: 0, r: 130, label: '2000ft 改平' },
      ],
    },
    {
      id: 'turns',
      name: '2. 电传包线保护与协调机动',
      shortDesc: '体验空客侧杆松手自动保持高度航迹，以及 33°/67° 坡度保护与 Alpha-Floor 防失速',
      preset: 'airborne_cruise',
      waypoints: [
        { x: 1800, y: 610, z: 0, r: 115, label: '松杆保持2000ft' },
        { x: 3400, y: 610, z: -900, r: 125, label: '侧杆左转 28°' },
        { x: 2800, y: 610, z: -2300, r: 125, label: '自动配平高度' },
        { x: 1100, y: 610, z: -2350, r: 125, label: '回中锁航向' },
      ],
    },
    {
      id: 'landing',
      name: '3. CONF FULL 五边与 RETARD 反推着陆',
      shortDesc: '放全襟翼 FULL，稳定 138 kt 下滑，20 ft 收 IDLE 慢车接地并按 [T] 开启反推刹停！',
      preset: 'final_approach',
      requiresLanding: true,
      waypoints: [
        { x: -2150, y: 162, z: 0, r: 90, label: 'CONF FULL · 138kt' },
        { x: -980, y: 78, z: 0, r: 75, label: '稳定下滑道' },
        { x: 120, y: 18, z: 0, r: 55, label: 'RETARD+按[T]反推' },
      ],
    },
    {
      id: 'pattern',
      name: '4. 空客大五边标准起降',
      shortDesc: 'CONF 1+F 起飞 → 2000 ft 三边减速 CONF 1/2 → 四边放轮 CONF 3/FULL → 138 kt 反推落地',
      preset: 'runway_ready',
      requiresLanding: true,
      waypoints: [
        { x: 2550, y: 200, z: 0, r: 110, label: '一边收轮爬升' },
        { x: 3750, y: 420, z: -1200, r: 130, label: '二边左转' },
        { x: 1950, y: 610, z: -2100, r: 135, label: '三边 2000ft' },
        { x: 150, y: 535, z: -2100, r: 135, label: 'CONF 1/2 消速' },
        { x: -2250, y: 335, z: -1250, r: 130, label: '放轮 CONF FULL' },
        { x: -1750, y: 135, z: 0, r: 95, label: '五边 138kt' },
        { x: 120, y: 18, z: 0, r: 60, label: 'RETARD 反推刹停' },
      ],
    },
    {
      id: 'free',
      name: '5. 电传包线极限测试 / 自由飞行',
      shortDesc: '试试在【正常法则】下把侧杆拉死看 Alpha-Floor 自动推满 TOGA 救场，或切【直接法则】纯手动挑战！',
      preset: 'runway_ready',
      waypoints: [],
    },
  ],
};

import { B737_LESSONS, B737_COCKPIT_ITEMS, B737_PROCEDURES, B737_QUIZ } from './content.js';

export const B737_PACK = {
  id: 'b737',
  meta: {
    badge: 'B737',
    name: '波音 737-800 干线客机',
    shortName: '波音 737',
    enName: 'BOEING 737-800 NEXT GENERATION',
    nickname: '全球保有量之王窄体干线客机',
    category: '双发涡扇窄体干线客机',
    tagline: '双发CFM56 234kN · 联动中央驾驶盘 · APU引气起动 · 多档富勒襟翼 · 反推/扰流板',
    description: '62 吨级民航干线绝对主力！体验波音“飞行员主导”的经典中央驾驶盘手感、翼下大推力抬头耦合、APU 引气起动、40% N1 稳定起飞 SOP、飞行扰流板消速与双发反推着陆。',
    theme: {
      cockpitBg: '#23201e',
      cockpitBgLight: '#302b28',
      accent: '#38bdf8',
      badgeBg: 'linear-gradient(135deg, #1e40af, #1d4ed8)',
      badgeBorder: '#93c5fd',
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
    fbwProtection: false,
    speedbrake: true,
    retractableGear: true,
    wingGearPins: false,
    pneumaticSystem: false,
    emergencyGearAir: false,
    constantSpeedProp: false,
    mixtureControl: false,
    cowlFlaps: false,
    flapDetents: [0, 0.35, 0.65, 0.88, 1.0],
    flapLabels: ['0° (收上)', '5° (标准起飞)', '15° (进近)', '30° (标准着陆)', '40° (全襟翼)'],
    starterType: 'electric',
    brakeType: 'hydraulic',
    engineSoundProfile: 'high_bypass_jet',
    airframeVisual: 'b737_airliner',
  },

  specs: {
    engine: '2 × CFM56-7B26 大涵道比涡扇发动机 (2×117 kN)',
    powerHp: 32000,
    powerWatts: 24000000,
    maxThrustN: 234000,
    propeller: '双发翼下高涵道比涡扇（配平移套筒反推装置）',
    massKg: 62000,
    wingAreaM2: 124.6,
    fuelCapacityKg: 20800,
    maxRpm: 100,
    idleRpm: 22,
    staticThrustCapN: 234000,
    aero: {
      cl0: 0.28,
      clAlpha: 5.2,
      stallAoaDeg: 15.0,
      flapCl: 0.72,
      cd0: 0.022,
      cdGear: 0.026,
      cdFlap: 0.056,
      inducedK: 0.046,
    },
    // 内部统一 km/h，UI 自动换算为节 (kt)
    speeds: {
      stallFlaps: 196,    // 106 kt
      stallClean: 237,    // 128 kt
      rotate: 256,        // 138 kt Vr
      liftoff: 268,       // 145 kt
      bestClimb: 407,     // 220 kt
      cruiseMin: 463,     // 250 kt (<10000ft)
      cruiseMax: 574,     // 310 kt
      maxLevel: 600,      // 324 kt
      maxFlaps: 426,      // 230 kt
      maxGear: 500,       // 270 kt
      downwind: 389,      // 210 kt
      base: 315,          // 170 kt
      finalApproach: 263, // 142 kt (Vref+5)
      touchdown: 244,     // 132 kt
      vne: 630,           // 340 kt Vmo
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
      { phase: '起飞 (Flaps 5°)', speed: '138 抬头 / 145 离地 kt', power: '40% N1 稳定 → TO/GA (~98%)', note: '柔和带盘每秒 2.5° 勿超 10° 防擦尾，正爬升收轮' },
      { phase: '初始爬升 (<10000ft)', speed: '220 – 245 kt', power: '88% – 94% N1', note: '分档收光襟翼，注意大推力抬头力矩主动打配平' },
      { phase: '三边下高消速', speed: '210 → 180 kt', power: '慢车 + 飞行扰流板 [H]', note: '≤230 kt 放襟翼 5°，正切着陆点放轮查三绿' },
      { phase: '四边切入五边', speed: '170 → 142 kt', power: '襟翼 15° → 30° · 收扰流板', note: '补油门至 ~56% N1 克服涡扇迟滞，稳定下滑道' },
      { phase: '30ft 拉平与反推', speed: '142 进近 / 132 接地 kt', power: '接地按 [T] 反推 + [H] 扰流板', note: '30 ft 微带盘 2°、20 ft 收慢车，接地反推+刹车停稳' },
    ],
    heroStats: [
      { label: '动力装置', value: '2×CFM56-7B (234kN)' },
      { label: '操纵流派', value: '联动中央盘 · 人工配平' },
      { label: '起飞抬头 / 爬升', value: '138 / 220 kt' },
      { label: '五边进近 / 限速', value: '142 / 340 kt' },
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
      magneto: 3, engineRunning: false, throttle: 0.0, reverserActive: false,
      speedbrake: 0, gearHandle: 1, gearPos: 1, flapDetentIdx: 0, flapPos: 0,
      n1Pct: 0, egtC: 26, rpm: 0, oilTempC: 25, oilPressKg: 0, brake: 1.0,
    },
    runup_ready: {
      onGround: true, x: 80, y: 0, z: 0, psi: Math.PI / 2,
      apuOn: true, brake: 0.0, throttle: 0.05, speedbrake: 1,
      gearHandle: 1, gearPos: 1, flapDetentIdx: 0, flapPos: 0,
      n1Pct: 22, egtC: 415, oilTempC: 62,
    },
    cpt_approach: {
      onGround: false, x: -4200, y: 520, z: 0, psi: Math.PI / 2,
      vx: 126, iasKmh: 454, speedbrake: 0, gearHandle: 0, gearPos: 0,
      flapDetentIdx: 0, flapPos: 0, throttle: 0.62, n1Pct: 72, egtC: 550, oilTempC: 75,
    },
    airborne_cruise: {
      onGround: false, x: 250, y: 610, z: 0, psi: Math.PI / 2,
      vx: 124, vy: 0, vz: 0, iasKmh: 445, speedbrake: 0,
      gearHandle: 0, gearPos: 0, flapDetentIdx: 0, flapPos: 0,
      throttle: 0.64, n1Pct: 75, egtC: 565, oilTempC: 76, elevatorTrim: 0.05,
    },
    final_approach: {
      onGround: false, x: -3400, y: 240, z: 0, psi: Math.PI / 2,
      vx: 76, vy: -3.2, vz: 0, iasKmh: 274, speedbrake: 0,
      gearHandle: 1, gearPos: 1, flapDetentIdx: 2, flapPos: 0.65,
      throttle: 0.54, n1Pct: 58, egtC: 510, oilTempC: 72,
    },
    runway_ready: {
      onGround: true, x: 80, y: 0, z: 0, psi: Math.PI / 2,
      apuOn: true, throttle: 0.05, speedbrake: 0, gearHandle: 1, gearPos: 1,
      flapDetentIdx: 1, flapPos: 0.35, n1Pct: 22, egtC: 415, brake: 0,
    },
  },

  cockpit: {
    gauges: [
      { id: 'asi', type: 'asi', label: '空速表 (0-400 kt)' },
      { id: 'ai', type: 'ai', label: '主飞行姿态仪 (PFD)' },
      { id: 'alt', type: 'alt', label: '气压高度表 (ft)' },
      { id: 'vsi', type: 'vsi', label: '垂直速度表 (fpm)' },
      { id: 'turn', type: 'turn', label: '偏航侧滑协调仪' },
      { id: 'hdg', type: 'hdg', label: '导航罗盘 (ND)' },
      { id: 'n1', type: 'n1', label: 'CFM56 双发 N1 (%)' },
      { id: 'egt', type: 'egt', label: '排气温度 EGT (°C)' },
      { id: 'fuel_oil', type: 'fuel_oil', label: '航煤油箱与滑油表' },
      { id: 'volts_amps', type: 'volts_amps', label: '顶板交直流电源表' },
    ],
    cptGauges: [
      { id: 'asi', type: 'asi', label: '空速表 (kt)' },
      { id: 'n1', type: 'n1', label: '双发风扇 N1 (%)' },
      { id: 'egt', type: 'egt', label: '排气温度 EGT (°C)' },
      { id: 'volts_amps', type: 'volts_amps', label: '汇流条电源 (V)' },
    ],
    controls: [
      { id: 'battery', kind: 'toggle', field: 'batteryOn', label: '顶板主电瓶 (BAT)', onText: 'ON', offText: 'OFF' },
      { id: 'apu', kind: 'toggle', field: 'apuOn', label: 'APU 起动与引气', onText: 'BLEED ON', offText: 'OFF', sound: 'pneumatic' },
      { id: 'generator', kind: 'toggle', field: 'generatorOn', label: '双发交流发电 (GEN)', onText: 'ON BUS', offText: 'OFF' },
      { id: 'fuelvalve', kind: 'toggle', field: 'fuelValveOn', label: '电动燃油增压泵', onText: 'PUMPS ON', offText: 'OFF' },
      { id: 'magneto', kind: 'cycle', field: 'magneto', label: '点火选择电门', labels: ['OFF', 'IGN L', 'IGN R', 'BOTH CONT'] },
      { id: 'starter', kind: 'hold', field: 'starterPressed', label: '起动电门 GND + 提手柄', activeText: '引气起动中...', idleText: '点击起动双发', sound: 'starter' },
      { id: 'speedbrake', kind: 'toggleNumber', field: 'speedbrake', label: '飞行扰流板 [H]', onText: 'FLIGHT DET', offText: 'DOWN', onStyle: 'warn' },
      { id: 'brake', kind: 'toggleNumber', field: 'brake', label: '停机刹车 (PARK BRK)', onText: 'SET', offText: 'RELEASED', onStyle: 'warn' },
      { id: 'gearflap', domId: 'gear', kind: 'gear', label: '大型起落架手柄' },
      { id: 'gearflap', domId: 'flap', kind: 'flap', label: '富勒襟翼 (0/5/15/30/40)' },
      { id: 'gearlights', kind: 'gearLights', label: '顶置三绿信号灯' },
    ],
    sliders: [
      { id: 'throttle', field: 'throttle', label: '双发自动油门推力杆 (Thrust Levers)' },
    ],
    items: B737_COCKPIT_ITEMS,
    exploreSampleState: {
      iasKmh: 460, pitchDeg: 3, rollDeg: -10, y: 1800, vsMs: 4.0, r: -0.03, betaDeg: 0,
      headingDeg: 90, n1Pct: 82, egtC: 575, oilTempC: 78, oilPressKg: 4.5,
      fuelKg: 13500, batteryOn: true, apuOn: false, generatorOn: true, engineRunning: true,
    },
  },

  lessons: B737_LESSONS,
  procedures: B737_PROCEDURES,
  quiz: B737_QUIZ,

  missions: [
    {
      id: 'takeoff',
      name: '1. 干线起飞与防擦尾离地',
      shortDesc: '襟翼 5° 推 TO/GA → 138 kt 柔和抬头(≤10°) → 收轮收襟翼 → 220 kt 爬升至 2000 ft',
      preset: 'runway_ready',
      waypoints: [
        { x: 2100, y: 95, z: 0, r: 95, label: '正爬升收轮' },
        { x: 3800, y: 320, z: 0, r: 115, label: '220kt 收襟翼' },
        { x: 5600, y: 610, z: 0, r: 130, label: '2000ft 改平' },
      ],
    },
    {
      id: 'turns',
      name: '2. 航线 240kt 稳定机动',
      shortDesc: '保持 2000 ft 与 240 kt，柔和打配平完成标准航路协调转向',
      preset: 'airborne_cruise',
      waypoints: [
        { x: 1800, y: 610, z: 0, r: 115, label: '稳住 2000ft' },
        { x: 3400, y: 610, z: -900, r: 125, label: '左转 25°' },
        { x: 2800, y: 610, z: -2300, r: 125, label: '保持高度' },
        { x: 1100, y: 610, z: -2350, r: 125, label: '提前改平' },
      ],
    },
    {
      id: 'landing',
      name: '3. ILS/PAPI 五边与反推着陆',
      shortDesc: '放着陆襟翼 30°，稳定 142 kt 下滑，30 ft 拉平接地并按 [T] 开启双发反推刹停！',
      preset: 'final_approach',
      requiresLanding: true,
      waypoints: [
        { x: -2200, y: 165, z: 0, r: 90, label: '襟翼30° · 142kt' },
        { x: -1000, y: 80, z: 0, r: 75, label: '咬住 PAPI' },
        { x: 120, y: 18, z: 0, r: 55, label: '接地开[T]反推' },
      ],
    },
    {
      id: 'pattern',
      name: '4. 干线大五边完整起降',
      shortDesc: '3200m 跑道起飞 → 2000 ft 三边扰流板消速 → 襟翼 30° 142 kt 五边反推落地',
      preset: 'runway_ready',
      requiresLanding: true,
      waypoints: [
        { x: 2600, y: 200, z: 0, r: 110, label: '一边收轮爬升' },
        { x: 3800, y: 420, z: -1200, r: 130, label: '二边左转' },
        { x: 2000, y: 610, z: -2100, r: 135, label: '三边 2000ft' },
        { x: 150, y: 540, z: -2100, r: 135, label: '开扰流板放轮' },
        { x: -2300, y: 340, z: -1250, r: 130, label: '四边放襟翼30°' },
        { x: -1800, y: 135, z: 0, r: 95, label: '五边 142kt' },
        { x: 120, y: 18, z: 0, r: 60, label: '拉平反推刹停' },
      ],
    },
    {
      id: 'free',
      name: '5. 自由干线飞行',
      shortDesc: '自由练习波音 737 手动配平、侧风偏流修正进近与双发失效滑翔迫降',
      preset: 'runway_ready',
      waypoints: [],
    },
  ],
};

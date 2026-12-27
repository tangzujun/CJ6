import { ATR72_LESSONS, ATR72_COCKPIT_ITEMS, ATR72_PROCEDURES, ATR72_QUIZ } from './content.js';

export const ATR72_PACK = {
  id: 'atr72',
  meta: {
    badge: 'ATR72',
    name: 'ATR 72-600 双发涡桨客机',
    shortName: 'ATR 72',
    enName: 'ATR 72-600 REGIONAL TURBOPROP',
    nickname: '全球支线涡桨之王',
    category: '双发涡轮螺旋桨支线客机',
    tagline: '双发PW127M涡桨 · 独创“旅馆模式”锁桨供电 · 状态杆/扭矩TQ% · 反桨短距着陆',
    description: '70 座级世界支线霸主！配备双发六叶复合材料涡轮螺旋桨、独特的右发螺旋桨刹车“旅馆模式（Hotel Mode）”、扭矩/状态杆双杆系统与强悍的反桨短跑道着陆性能。',
    theme: {
      cockpitBg: '#19232c',
      cockpitBgLight: '#23313d',
      accent: '#fb7185',
      badgeBg: 'linear-gradient(135deg, #e11d48, #be123c)',
      badgeBorder: '#fda4af',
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
    propulsionType: 'turboprop',
    engineCount: 2,
    apuSupported: false,
    hotelModePropBrake: true,
    conditionLever: true,
    reverseThrust: true,
    fbwProtection: false,
    speedbrake: false,
    retractableGear: true,
    wingGearPins: false,
    pneumaticSystem: false,
    emergencyGearAir: false,
    constantSpeedProp: false,
    mixtureControl: false,
    cowlFlaps: false,
    flapDetents: [0, 0.5, 1.0],
    flapLabels: ['0° (收上)', '15° (起飞/进近)', '30° (着陆)'],
    starterType: 'electric',
    brakeType: 'hydraulic',
    engineSoundProfile: 'turboprop',
    airframeVisual: 'atr72_turboprop',
  },

  specs: {
    engine: '2 × 普惠 PW127M 涡轮螺旋桨发动机 (2×2750 轴马力)',
    powerHp: 5500,
    powerWatts: 4101350,
    propeller: '汉密尔顿 568F 六叶复合材料恒速反桨螺旋桨',
    massKg: 20000,
    wingAreaM2: 61.0,
    fuelCapacityKg: 5000,
    maxRpm: 1200,
    idleRpm: 980,
    staticThrustCapN: 68000,
    aero: {
      cl0: 0.34,
      clAlpha: 5.3,
      stallAoaDeg: 15.0,
      flapCl: 0.68,
      cd0: 0.028,
      cdGear: 0.026,
      cdFlap: 0.058,
      inducedK: 0.048,
    },
    // 内部统一 km/h，UI 自动换算为节 (kt)
    speeds: {
      stallFlaps: 156,    // 84 kt
      stallClean: 185,    // 100 kt
      rotate: 194,        // 105 kt
      liftoff: 207,       // 112 kt
      bestClimb: 296,     // 160 kt
      cruiseMin: 407,     // 220 kt
      cruiseMax: 463,     // 250 kt
      maxLevel: 455,      // 246 kt
      maxFlaps: 342,      // 185 kt (15°)
      maxGear: 370,       // 200 kt
      downwind: 315,      // 170 kt
      base: 250,          // 135 kt
      finalApproach: 213, // 115 kt
      touchdown: 189,     // 102 kt
      vne: 463,           // 250 kt Vmo
    },
    limits: {
      chtNormalMin: 400,
      chtNormalMax: 760,
      chtMax: 800,
      oilTempMinTakeoff: 35,
      oilTempNormalMin: 50,
      oilTempNormalMax: 95,
      oilTempMax: 115,
      oilPressMin: 3.2,
      oilPressMax: 5.8,
    },
    quickTable: [
      { phase: '旅馆模式 / 滑出', speed: '地面静止 → 滑行 15 kt', power: '解除 PROP BRK · 状态杆 AUTO', note: '确认六叶桨解锁旋转，设起飞襟翼 15°' },
      { phase: '起飞滑跑 / 离地', speed: '105 抬头 / 112 离地 kt', power: 'TQ ~92% / NP 100%', note: '正爬升率收起落架，过 400 ft 加速至 160 kt 收襟翼' },
      { phase: '爬升 / 支线巡航', speed: '160 爬升 / 240 巡航 kt', power: 'TQ 75%–82% / ITT < 760°C', note: '上单翼 T 尾巡航极其省油平稳' },
      { phase: '三边 / 四边进近', speed: '170 → 135 kt', power: 'TQ 25%–35%', note: '≤185 kt 放襟翼 15°；≤160 kt 放起落架并放襟翼 30°' },
      { phase: '五边着陆与反桨', speed: '115 进近 / 102 接地 kt', power: '接地按 [T] 开启螺旋桨反推', note: '20 ft 柔和拉平，接地开反桨 + 刹车迅速停稳' },
    ],
    heroStats: [
      { label: '动力装置', value: '双发 PW127M 5500HP' },
      { label: '独有系统', value: 'Hotel Mode 螺旋桨刹' },
      { label: '起飞抬头 / 爬升', value: '105 / 160 kt' },
      { label: '五边进近 / 极速', value: '115 / 250 kt' },
    ],
    runway: {
      headingDeg: 90,
      lengthM: 2200,
      widthM: 45,
      elevationM: 0,
    },
  },

  presets: {
    cold_dark: {
      onGround: true, x: 70, y: 0, z: 0, psi: Math.PI / 2,
      batteryOn: false, generatorOn: false, fuelValveOn: false,
      propBrakeOn: false, conditionLever: 0.0, magneto: 3,
      engineRunning: false, throttle: 0.0, reverserActive: false,
      gearHandle: 1, gearPos: 1, flapDetentIdx: 0, flapPos: 0,
      tqPct: 0, npPct: 0, ittC: 26, rpm: 0, oilTempC: 24, oilPressKg: 0, brake: 1.0,
    },
    runup_ready: {
      onGround: true, x: 70, y: 0, z: 0, psi: Math.PI / 2,
      brake: 0.0, throttle: 0.08, propBrakeOn: false, conditionLever: 1.0,
      gearHandle: 1, gearPos: 1, flapDetentIdx: 0, flapPos: 0,
      tqPct: 12, npPct: 100, ittC: 455, oilTempC: 62,
    },
    cpt_approach: {
      onGround: false, x: -3400, y: 460, z: 0, psi: Math.PI / 2,
      vx: 102, iasKmh: 368, propBrakeOn: false, conditionLever: 1.0,
      gearHandle: 0, gearPos: 0, flapDetentIdx: 0, flapPos: 0,
      throttle: 0.60, tqPct: 62, npPct: 86, ittC: 620, oilTempC: 72,
    },
    airborne_cruise: {
      onGround: false, x: 200, y: 460, z: 0, psi: Math.PI / 2,
      vx: 108, vy: 0, vz: 0, iasKmh: 390, propBrakeOn: false, conditionLever: 1.0,
      gearHandle: 0, gearPos: 0, flapDetentIdx: 0, flapPos: 0,
      throttle: 0.72, tqPct: 74, npPct: 86, ittC: 645, oilTempC: 74, elevatorTrim: 0.04,
    },
    final_approach: {
      onGround: false, x: -2800, y: 215, z: 0, psi: Math.PI / 2,
      vx: 64, vy: -2.4, vz: 0, iasKmh: 232, propBrakeOn: false, conditionLever: 1.0,
      gearHandle: 1, gearPos: 1, flapDetentIdx: 1, flapPos: 0.5,
      throttle: 0.34, tqPct: 32, npPct: 100, ittC: 535, oilTempC: 68,
    },
    runway_ready: {
      onGround: true, x: 65, y: 0, z: 0, psi: Math.PI / 2,
      throttle: 0.08, propBrakeOn: false, conditionLever: 1.0,
      gearHandle: 1, gearPos: 1, flapDetentIdx: 1, flapPos: 0.5,
      tqPct: 12, npPct: 100, ittC: 455, brake: 0,
    },
  },

  cockpit: {
    gauges: [
      { id: 'asi', type: 'asi', label: '空速表 (0-280 kt)' },
      { id: 'ai', type: 'ai', label: '主飞行姿态仪' },
      { id: 'alt', type: 'alt', label: '气压高度表 (ft)' },
      { id: 'vsi', type: 'vsi', label: '垂直速度表 (fpm)' },
      { id: 'turn', type: 'turn', label: '转弯协调仪' },
      { id: 'hdg', type: 'hdg', label: '航向罗盘 (ND)' },
      { id: 'tq', type: 'tq', label: '扭矩 TQ% / 桨速 NP%' },
      { id: 'itt', type: 'itt', label: '涡轮温度 ITT (°C)' },
      { id: 'fuel_oil', type: 'fuel_oil', label: '航煤与齿轮箱滑油' },
      { id: 'volts_amps', type: 'volts_amps', label: '主直流/交流电源' },
    ],
    cptGauges: [
      { id: 'asi', type: 'asi', label: '空速表 (kt)' },
      { id: 'tq', type: 'tq', label: '扭矩 TQ% / 桨速 NP%' },
      { id: 'itt', type: 'itt', label: '涡轮温度 ITT (°C)' },
      { id: 'volts_amps', type: 'volts_amps', label: '主电源总线 (V)' },
    ],
    controls: [
      { id: 'battery', kind: 'toggle', field: 'batteryOn', label: '主电瓶电门 (BATT)', onText: 'ON', offText: 'OFF' },
      { id: 'generator', kind: 'toggle', field: 'generatorOn', label: '主发并网供电 (GEN)', onText: 'ON', offText: 'OFF' },
      { id: 'fuelvalve', kind: 'toggle', field: 'fuelValveOn', label: '机翼燃油增压泵', onText: 'ON', offText: 'OFF' },
      { id: 'propbrake', kind: 'toggle', field: 'propBrakeOn', label: '螺旋桨刹车 (PROP BRK)', onText: 'LOCKED 旅馆', offText: 'RELEASED', onStyle: 'warn', sound: 'pneumatic' },
      { id: 'starter', kind: 'hold', field: 'starterPressed', label: '涡桨电起动 (START)', activeText: '核心机点火...', idleText: '点击起动', sound: 'starter' },
      { id: 'brake', kind: 'toggleNumber', field: 'brake', label: '停机液压刹车', onText: 'PARK BRK', offText: '松开', onStyle: 'warn' },
      { id: 'gearflap', domId: 'gear', kind: 'gear', label: '起落架控制手柄' },
      { id: 'gearflap', domId: 'flap', kind: 'flap', label: '3 档液压襟翼 (0/15/30)' },
      { id: 'gearlights', kind: 'gearLights', label: '起落架三绿指示灯' },
    ],
    sliders: [
      { id: 'throttle', field: 'throttle', label: '双发功率杆 (Power Levers)' },
      { id: 'cond', field: 'conditionLever', label: '状态杆 (0=断油 · 50=顺桨 · 100=AUTO)' },
    ],
    items: ATR72_COCKPIT_ITEMS,
    exploreSampleState: {
      iasKmh: 430, pitchDeg: 2, rollDeg: 8, y: 1500, vsMs: 0.5, r: 0.02, betaDeg: 0,
      headingDeg: 90, tqPct: 76, npPct: 82, ittC: 645, oilTempC: 74, oilPressKg: 4.5,
      fuelKg: 3800, batteryOn: true, generatorOn: true, engineRunning: true, propBrakeOn: false,
    },
  },

  lessons: ATR72_LESSONS,
  procedures: ATR72_PROCEDURES,
  quiz: ATR72_QUIZ,

  missions: [
    {
      id: 'takeoff',
      name: '1. 支线起飞与爬升',
      shortDesc: '襟翼 15° 满扭矩滑跑 → 105 kt 抬头离地 → 收轮 → 160 kt 爬升至 1500 ft',
      preset: 'runway_ready',
      waypoints: [
        { x: 1350, y: 75, z: 0, r: 80, label: '离地收轮' },
        { x: 2550, y: 240, z: 0, r: 95, label: '160kt 收襟翼' },
        { x: 3900, y: 460, z: 0, r: 110, label: '1500ft 改平' },
      ],
    },
    {
      id: 'turns',
      name: '2. 航线平飞与舒适转弯',
      shortDesc: '保持 1500 ft 与 210 kt，以 25° 舒适坡度完成支线航路转向',
      preset: 'airborne_cruise',
      waypoints: [
        { x: 1500, y: 460, z: 0, r: 100, label: '保持 1500ft' },
        { x: 2700, y: 460, z: -700, r: 110, label: '左转 25°' },
        { x: 2200, y: 460, z: -1800, r: 110, label: '稳定高度' },
        { x: 800, y: 460, z: -1850, r: 110, label: '航向改平' },
      ],
    },
    {
      id: 'landing',
      name: '3. 短跑道进近与反桨着陆',
      shortDesc: '放襟翼 30°，保持 115 kt 五边下滑，接地后按 [T] 开启反推迅速停稳！',
      preset: 'final_approach',
      requiresLanding: true,
      waypoints: [
        { x: -1800, y: 145, z: 0, r: 80, label: '襟翼30° · 115kt' },
        { x: -850, y: 72, z: 0, r: 65, label: '对准 PAPI' },
        { x: 80, y: 18, z: 0, r: 50, label: '接地按[T]反推' },
      ],
    },
    {
      id: 'pattern',
      name: '4. 支线客机完整五边',
      shortDesc: '起飞爬升 1500 ft → 三边减速放襟翼 15° → 四边放轮与全襟翼 → 五边反推着陆',
      preset: 'runway_ready',
      requiresLanding: true,
      waypoints: [
        { x: 1950, y: 170, z: 0, r: 95, label: '一边收轮爬升' },
        { x: 2800, y: 340, z: -950, r: 115, label: '二边左转' },
        { x: 1550, y: 460, z: -1700, r: 120, label: '三边 1500ft' },
        { x: 100, y: 430, z: -1700, r: 120, label: '减速放襟翼15°' },
        { x: -1850, y: 290, z: -1000, r: 115, label: '放轮+襟翼30°' },
        { x: -1450, y: 125, z: 0, r: 85, label: '五边 115kt' },
        { x: 85, y: 18, z: 0, r: 55, label: '拉平反推刹停' },
      ],
    },
    {
      id: 'free',
      name: '5. 自由支线飞行',
      shortDesc: '自由体验双发涡桨支线巡航、侧风短跑道进近与单发失效迫降演练',
      preset: 'runway_ready',
      waypoints: [],
    },
  ],
};

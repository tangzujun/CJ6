import { C172S_LESSONS, C172S_COCKPIT_ITEMS, C172S_PROCEDURES, C172S_QUIZ } from './content.js';

export const C172S_PACK = {
  id: 'c172s',
  meta: {
    badge: 'C172S',
    name: '塞斯纳 172S 天鹰',
    shortName: '塞斯纳 172S',
    enName: 'CESSNA 172S SKYHAWK',
    nickname: '全球销量之王民航初教机',
    category: '民用初级教练机',
    tagline: '上单翼极稳 · 全电起动 · 混合比调节 · 4档电动襟翼 · 固定起落架',
    description: '配装 180 马力莱康明 IO-360 水平对置四缸电喷引擎与固定桨距螺旋桨，采用海里/英尺国际民航仪表、全电起动与固定前三点起落架，是零基础通航私照入门首选。',
    theme: {
      cockpitBg: '#1a222d',
      cockpitBgLight: '#243040',
      accent: '#60a5fa',
      badgeBg: 'linear-gradient(135deg, #1d4ed8, #0369a1)',
      badgeBorder: '#60a5fa',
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
    retractableGear: false,
    wingGearPins: false,
    pneumaticSystem: false,
    emergencyGearAir: false,
    constantSpeedProp: false,
    mixtureControl: true,
    cowlFlaps: false,
    flapDetents: [0, 0.33, 0.67, 1.0],
    flapLabels: ['0° (收上)', '10° (进近)', '20° (四边)', '30° (着陆)'],
    starterType: 'electric',
    brakeType: 'hydraulic',
    engineSoundProfile: 'flat4',
    airframeVisual: 'c172_high_wing_strut',
  },

  specs: {
    engine: '莱康明 IO-360-L2A 4缸水平对置电喷发动机',
    powerHp: 180,
    powerWatts: 134226,
    propeller: '麦考利双叶固定桨距金属螺旋桨',
    massKg: 1080,
    wingAreaM2: 16.2,
    fuelCapacityKg: 145,
    maxRpm: 2700,
    rpmGaugeMax: 3500,
    rpmGreenRange: [2100, 2700],
    rpmRedline: 2700,
    idleRpm: 650,
    staticThrustCapN: 3900,
    aero: {
      cl0: 0.32,
      clAlpha: 5.1,
      stallAoaDeg: 15.5,
      flapCl: 0.52,
      cd0: 0.036,
      cdGear: 0.0, // 固定起落架阻力已计入 cd0
      cdFlap: 0.062,
      inducedK: 0.052,
    },
    // 内部统一 km/h 存储，UI 按 units.speed = 'kt' 自动换算显示！
    speeds: {
      stallFlaps: 74,     // 40 kt
      stallClean: 89,     // 48 kt
      rotate: 102,        // 55 kt
      liftoff: 111,       // 60 kt
      bestClimb: 137,     // 74 kt
      cruiseMin: 195,     // 105 kt
      cruiseMax: 222,     // 120 kt
      maxLevel: 235,      // 127 kt
      maxFlaps: 157,      // 85 kt
      maxGear: 302,       // 固定起落架无放轮限速
      downwind: 167,      // 90 kt
      base: 139,          // 75 kt
      finalApproach: 120, // 65 kt
      touchdown: 96,      // 52 kt
      vne: 302,           // 163 kt
    },
    limits: {
      mainAirFull: 0,
      mainAirMinStart: 0,
      emergAirFull: 0,
      chtNormalMin: 110,
      chtNormalMax: 190,
      chtMax: 225,
      oilTempMinTakeoff: 35,
      oilTempNormalMin: 45,
      oilTempNormalMax: 85,
      oilTempMax: 105,
      oilPressMin: 3.5,
      oilPressMax: 6.2,
    },
    quickTable: [
      { phase: '起飞滑跑 / 离地', speed: '55 抬头 / 60 离地 kt', power: '满油门 2550–2700 RPM / 全富油', note: '固定起落架免收轮，保持中线柔和拉杆' },
      { phase: '最佳爬升 (Vy)', speed: '74 kt', power: '满油门 / 全富油 100%', note: '爬升率约 +700 fpm，视线越过机头观察净空' },
      { phase: '经济巡航', speed: '105 – 115 kt', power: '2350 RPM / 高空适度贫油', note: '配平手轮调至松杆平飞，飞行极其安稳' },
      { phase: '三边下风 / 四边', speed: '90 / 75 kt', power: '约 1500 – 1700 RPM', note: '≤85 kt 白弧区依次放 10° → 20° 电动襟翼' },
      { phase: '五边进近 / 接地', speed: '65 / 52 接地 kt', power: '全富油 · 30° 襟翼', note: '看 PAPI 两白两红，高度 20 ft 收油门拉平轻柔接地' },
    ],
    heroStats: [
      { label: '动力装置', value: '莱康明 IO-360 180HP' },
      { label: '起动与起落架', value: '全电起动 · 固定轮' },
      { label: '起飞抬头 / 爬升', value: '55 / 74 kt' },
      { label: '五边进近 / 失速', value: '65 / 40 kt' },
    ],
    runway: {
      headingDeg: 90,
      lengthM: 1500,
      widthM: 45,
      elevationM: 0,
    },
  },

  presets: {
    cold_dark: {
      onGround: true, x: 60, y: 0, z: 0, psi: Math.PI / 2,
      batteryOn: false, generatorOn: false, fuelValveOn: false,
      mainAirValveOn: false, emergencyAirOn: false, magneto: 0,
      engineRunning: false, throttle: 0.0, propPitch: 1.0, gillShutter: 0.5,
      mixture: 0.0, gearHandle: 1, gearPos: 1, flapDetentIdx: 0, flapPos: 0,
      rpm: 0, manifoldMmHg: 760, chtC: 25, oilTempC: 22, oilPressKg: 0, fuelPressKg: 0,
      mainAirKg: 0, emergAirKg: 0, brake: 1.0,
    },
    runup_ready: {
      onGround: true, x: 60, y: 0, z: 0, psi: Math.PI / 2,
      brake: 0.0, throttle: 0.12, mixture: 1.0, propPitch: 1.0,
      chtC: 135, oilTempC: 50,
    },
    cpt_approach: {
      onGround: false, x: -2400, y: 305, z: 0, psi: Math.PI / 2,
      vx: 51, iasKmh: 185, gearHandle: 1, gearPos: 1, flapDetentIdx: 0, flapPos: 0,
      throttle: 0.65, mixture: 1.0, rpm: 2250, chtC: 155, oilTempC: 60,
    },
    airborne_cruise: {
      onGround: false, x: 200, y: 305, z: 0, psi: Math.PI / 2,
      vx: 53, vy: 0, vz: 0, iasKmh: 192, gearHandle: 1, gearPos: 1,
      flapDetentIdx: 0, flapPos: 0, throttle: 0.72, mixture: 1.0,
      rpm: 2350, chtC: 160, oilTempC: 62, elevatorTrim: 0.04,
    },
    final_approach: {
      onGround: false, x: -2000, y: 170, z: 0, psi: Math.PI / 2,
      vx: 38, vy: -1.6, vz: 0, iasKmh: 138, gearHandle: 1, gearPos: 1,
      flapDetentIdx: 1, flapPos: 0.33, throttle: 0.36, mixture: 1.0,
      rpm: 1750, chtC: 145, oilTempC: 56,
    },
    runway_ready: {
      onGround: true, x: 50, y: 0, z: 0, psi: Math.PI / 2,
      throttle: 0.08, mixture: 1.0, gearHandle: 1, gearPos: 1,
      flapDetentIdx: 0, flapPos: 0, brake: 0,
    },
  },

  cockpit: {
    gauges: [
      { id: 'asi', type: 'asi', label: '空速表 (kt)' },
      { id: 'ai', type: 'ai', label: '姿态地平仪' },
      { id: 'alt', type: 'alt', label: '高度表 (ft)' },
      { id: 'vsi', type: 'vsi', label: '垂直速度表 (fpm)' },
      { id: 'turn', type: 'turn', label: '转弯协调仪' },
      { id: 'hdg', type: 'hdg', label: '航向陀螺仪' },
      { id: 'rpm', type: 'rpm', label: '发动机转速表' },
      { id: 'fuel_oil', type: 'fuel_oil', label: '燃油与滑油仪表' },
      { id: 'volts_amps', type: 'volts_amps', label: '电压电流表' },
    ],
    cptGauges: [
      { id: 'asi', type: 'asi', label: '空速表 (kt)' },
      { id: 'rpm', type: 'rpm', label: '转速表 (RPM)' },
      { id: 'fuel_oil', type: 'fuel_oil', label: '燃油与滑油' },
      { id: 'volts_amps', type: 'volts_amps', label: '电源总线 (V/A)' },
    ],
    controls: [
      { id: 'battery', kind: 'toggle', field: 'batteryOn', label: '主电瓶 (MASTER BAT)', onText: 'ON', offText: 'OFF' },
      { id: 'generator', kind: 'toggle', field: 'generatorOn', label: '交流发电机 (ALT)', onText: 'ON', offText: 'OFF' },
      { id: 'fuelvalve', kind: 'toggle', field: 'fuelValveOn', label: '燃油选择阀', onText: 'BOTH', offText: 'OFF' },
      { id: 'magneto', kind: 'cycle', field: 'magneto', label: '点火磁电机钥匙', labels: ['OFF', 'R (单)', 'L (单)', 'BOTH (双)'] },
      { id: 'starter', kind: 'hold', field: 'starterPressed', label: '电起动 (START)', activeText: '电起动中...', idleText: '点击起动', sound: 'starter' },
      { id: 'brake', kind: 'toggleNumber', field: 'brake', label: '液压刹车', onText: '已刹住', offText: '松开', onStyle: 'warn' },
      { id: 'flap', domId: 'flap', kind: 'flap', label: '4 档电动襟翼' },
    ],
    sliders: [
      { id: 'throttle', field: 'throttle', label: '黑头油门杆 (Throttle)' },
      { id: 'mixture', field: 'mixture', label: '红头混合比杆 (100%=全富油)' },
    ],
    items: C172S_COCKPIT_ITEMS,
    exploreSampleState: {
      iasKmh: 195, pitchDeg: 2, rollDeg: 10, y: 305, vsMs: 2.0, r: 0.04, betaDeg: 0,
      headingDeg: 90, manifoldMmHg: 620, rpm: 2350, chtC: 155, oilTempC: 60, oilPressKg: 4.5,
      fuelPressKg: 0.35, mainAirKg: 0, emergAirKg: 0, fuelKg: 120, batteryOn: true, generatorOn: true,
    },
  },

  lessons: C172S_LESSONS,
  procedures: C172S_PROCEDURES,
  quiz: C172S_QUIZ,

  missions: [
    {
      id: 'takeoff',
      name: '1. 起飞与爬升',
      shortDesc: '满油门滑跑 → 55 kt 柔和抬头离地 → 74 kt 爬升至 1000 ft 改平',
      preset: 'runway_ready',
      waypoints: [
        { x: 950, y: 60, z: 0, r: 65, label: '离地 74kt 爬升' },
        { x: 1850, y: 180, z: 0, r: 75, label: '稳定爬升' },
        { x: 2900, y: 305, z: 0, r: 85, label: '1000ft 改平' },
      ],
    },
    {
      id: 'turns',
      name: '2. 平飞与协调转弯',
      shortDesc: '保持 1000 ft 与 105 kt，柔和压坡度穿越空中引导环',
      preset: 'airborne_cruise',
      waypoints: [
        { x: 1000, y: 305, z: 0, r: 75, label: '保持 1000ft' },
        { x: 1800, y: 305, z: -450, r: 80, label: '左转 20°' },
        { x: 1500, y: 305, z: -1150, r: 85, label: '保持高度' },
        { x: 650, y: 305, z: -1200, r: 85, label: '改平对准' },
        { x: -150, y: 305, z: -850, r: 85, label: '完成科目' },
      ],
    },
    {
      id: 'landing',
      name: '3. 五边着陆',
      shortDesc: '减速入白弧放 30° 襟翼，保持 65 kt 对准 PAPI 灯光拉平接地',
      preset: 'final_approach',
      requiresLanding: true,
      waypoints: [
        { x: -1300, y: 115, z: 0, r: 65, label: '放20°-30°襟翼' },
        { x: -600, y: 60, z: 0, r: 55, label: '保持 65kt' },
        { x: 60, y: 18, z: 0, r: 45, label: '柔和拉平' },
      ],
    },
    {
      id: 'pattern',
      name: '4. 完整五边单飞',
      shortDesc: '起飞 → 1000 ft 三边 → 分段放襟翼 → 65 kt 五边黄油落地',
      preset: 'runway_ready',
      requiresLanding: true,
      waypoints: [
        { x: 1450, y: 135, z: 0, r: 80, label: '一边 74kt 爬升' },
        { x: 2050, y: 245, z: -700, r: 95, label: '二边左转' },
        { x: 1200, y: 305, z: -1200, r: 95, label: '三边 1000ft 改平' },
        { x: 50, y: 305, z: -1200, r: 95, label: '正切放10°襟翼' },
        { x: -1350, y: 215, z: -750, r: 95, label: '四边放20°襟翼' },
        { x: -1150, y: 105, z: 0, r: 75, label: '五边30° · 65kt' },
        { x: 80, y: 18, z: 0, r: 50, label: '拉平接地' },
      ],
    },
    {
      id: 'free',
      name: '5. 自由飞行',
      shortDesc: '自由体验塞斯纳 172S 巡航、高空混合比调节与多档襟翼起降',
      preset: 'runway_ready',
      waypoints: [],
    },
  ],
};

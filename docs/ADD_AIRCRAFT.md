# 如何扩展新机型（Aircraft Pack 开发指南）

本训练系统采用**声明式机型包（Aircraft Pack）插件架构**：所有核心模块（飞行物理引擎 `FlightModel`、单位换算 `units.js`、仪表库 `gaugesRenderer.js`、3D 渲染器 `worldRenderer.js`、任务追踪器 `MissionTracker`、以及全部 6 个前端界面）均与具体机型解耦。

添加一款全新机型（例如 钻石 DA40、教-8、运-5、西锐 SR20）**无需修改任何核心引擎或视图代码**，只需 3 步：

---

## 第 1 步：新建机型目录
在 `src/aircraft/` 下创建一个新目录，例如 `src/aircraft/da40/`，导出一个符合 `src/core/aircraftSchema.js` 契约的机型对象：

```js
export const DA40_PACK = {
  id: 'da40',
  meta: {
    badge: 'DA40',
    name: '钻石 DA40 钻石之星',
    shortName: 'DA40',
    enName: 'DIAMOND DA40',
    category: '现代复合材料初教机',
    tagline: '下单翼 · 全电起动 · 固定起落架 · 航油引擎',
    description: '...',
    theme: { cockpitBg: '#1b2029', cockpitBgLight: '#252d3a', accent: '#38bdf8' },
  },
  units: { speed: 'kt', altitude: 'ft', vs: 'fpm', mp: 'inHg', pressure: 'psi' },
  capabilities: {
    retractableGear: false,
    wingGearPins: false,
    pneumaticSystem: false,
    emergencyGearAir: false,
    constantSpeedProp: true,
    mixtureControl: false,
    cowlFlaps: false,
    flapDetents: [0, 0.5, 1.0],
    flapLabels: ['UP (0°)', 'T/O (20°)', 'LDG (42°)'],
    starterType: 'electric',        // 'pneumatic' | 'electric'
    brakeType: 'hydraulic',         // 'pneumatic' | 'hydraulic'
    engineSoundProfile: 'flat4',    // 'radial9' | 'flat4'
    airframeVisual: 'cj6_low_wing_radial', // 或 'c172_high_wing_strut'
  },
  specs: { /* 质量、翼面积、功率、气动系数、km/h 内部基准速度、跑道 */ },
  presets: { /* cold_dark, runup_ready, runway_ready, airborne_cruise, final_approach */ },
  cockpit: { /* gauges, cptGauges, controls, sliders, items, exploreSampleState */ },
  lessons: [ /* 理论课程数组 */ ],
  procedures: [ /* CPT 检查单数组 */ ],
  missions: [ /* 模拟飞行任务数组 */ ],
  quiz: [ /* 考核题库数组 */ ],
};
```

## 第 2 步：在机型注册表中注册一行
打开 `src/aircraft/registry.js`，引入并注册你的新机型：

```js
import { DA40_PACK } from './da40/index.js';
registerAircraft(DA40_PACK);
```

系统启动时会自动调用 `validateAircraftPack()` 校验字段完整性，并自动将其加入顶栏下拉切换器、首页机库卡片与跨机型飞行记录本！

## 第 3 步：运行自动化测试验证
在终端运行：
```bash
node --test tests/*.test.mjs
```
即可一键校验新机型的 Schema 合法性与物理起降性能。

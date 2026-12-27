export const ATR72_LESSONS = [
  {
    id: 'atr-lesson-1',
    number: '01',
    title: '认识 ATR 72-600：全球支线涡桨客机之王',
    subtitle: '什么是涡轮螺旋桨（Turboprop）？为什么 ATR 72 没有独立 APU 却能地面发电吹空调？',
    duration: '约 6 分钟',
    demoType: 'overview',
    sections: [
      {
        heading: '喷气核心 + 六叶弯刀螺旋桨的省油王者',
        points: [
          'ATR 72 系列由法国/意大利合资研制，是全球销量最高的 70 座级双发涡桨支线客机，在短跑道、海岛与山区航线拥有无与伦比的经济性与短距起降能力。',
          '配装两台 <strong>普惠 PW127M 涡轮螺旋桨发动机（单台 2,750 轴马力）</strong>，驱动两具六叶复合材料恒速螺旋桨——核心是燃气涡轮喷气机，但把 90% 的能量用来带动高效螺旋桨！',
        ],
      },
      {
        heading: '独门绝技：没有尾部 APU 的“旅馆模式（Hotel Mode）”',
        points: [
          '普通客机机尾都有一台小辅助动力装置（APU），而 ATR 72 为了减重省油取消了独立 APU，发明了著名的<strong>右发螺旋桨刹车（PROP BRK / Hotel Mode）</strong>！',
          '飞机停在廊桥上下客时，飞行员<strong>锁住 2 号（右侧）发动机的螺旋桨刹车</strong>，然后起动右发核心涡轮——<strong>燃气涡轮正常运转供气发电，但外面的六叶大螺旋桨纹丝不动</strong>，地勤与旅客在机坪上下机绝对安全！滑出前松开螺旋桨刹车，六叶桨瞬间柔和旋转，即可继续起动左发滑行！',
        ],
      },
    ],
    takeaway: '记住 ATR 72 三大标志：上单翼 T 型尾翼、双发六叶弯刀涡桨（PW127M）、独一无二的右发“旅馆模式（PROP BRK 锁桨供电）”。',
  },
  {
    id: 'atr-lesson-2',
    number: '02',
    title: '上单翼 T 尾气动特性与 20 吨级客机三轴操纵',
    subtitle: '从 1 吨教练机跃升到 20 吨支线客机：理解惯量提前量与 T 型尾翼防深失速',
    duration: '约 7 分钟',
    demoType: 'axes',
    sections: [
      {
        heading: '20 吨级支线客机的操纵手感与提前量',
        points: [
          'ATR 72 训练全重约 <strong>20,000 kg</strong>，操纵反应沉稳厚重，压坡度和拉平都需要比小飞机<strong>提前 1–2 秒</strong>柔和输入并及时回杆制止惯性。',
          '采用<strong>高置 T 型水平尾翼</strong>：避开了机翼与六叶大螺旋桨的强烈下洗气流，俯仰舵效干净稳定，但严禁大迎角失速（>15°），以防机翼尾流遮蔽高平尾！',
        ],
      },
    ],
    takeaway: '大飞机操纵口诀：柔和输入、提前回杆、宁早勿猛；失速警报响起立即推杆加满功率杆！',
  },
  {
    id: 'atr-lesson-3',
    number: '03',
    title: '涡桨双杆逻辑：功率杆（TQ% 扭矩）与状态杆（Condition Lever）',
    subtitle: '彻底搞懂涡桨客机的扭矩表（TQ%）、桨转速（NP%）与顺桨断油杆',
    duration: '约 7 分钟',
    demoType: 'engine',
    sections: [
      {
        heading: '功率杆（Power Lever）与状态杆（Condition Lever）',
        points: [
          '<strong>功率杆（Power Lever）→ 扭矩表（TQ %）</strong>：涡桨客机不看进气压力，也不看 N1%，而是看<strong>输出轴扭矩百分比（TQ%，起飞约 90–100%）</strong>以及<strong>涡轮级间温度（ITT °C，红线 800°C）</strong>。',
          '<strong>状态杆（Condition Lever）→ 桨转速（NP %）与燃油/顺桨</strong>：',
          '• <strong>0%（FUEL SO 断油位）</strong>：切断燃油关车；',
          '• <strong>35%–50%（FTR 顺桨位）</strong>：桨叶顺着气流切风减小阻力（用于地面旅馆模式或空中单发失效顺桨）；',
          '• <strong>100%（AUTO 自动飞行位）</strong>：电子调速器自动将六叶螺旋桨稳定在最佳转速（起飞 100% NP，巡航 82% NP 静音省油）！',
        ],
      },
    ],
    takeaway: '涡桨开车先推状态杆到顺桨位点火，滑出前解开 PROP BRK 并将状态杆推至 AUTO（100%）；落地滑跑按 [T] 键开启螺旋桨反桨（Reverse）强力减速！',
  },
  {
    id: 'atr-lesson-4',
    number: '04',
    title: '支线客机标准五边与短跑道反桨着陆',
    subtitle: '掌握 ATR 72 关键海里速度：105 抬头、160 爬升、115 五边进近与接地反推',
    duration: '约 6 分钟',
    demoType: 'pattern',
    sections: [
      {
        heading: 'ATR 72 标准航线操作（海里 kt / 英尺 ft）',
        points: [
          '<strong>起飞（襟翼 15°）</strong>：确认螺旋桨刹车已解除、状态杆 100% AUTO，推满功率杆；<strong>105 kt（Vr）</strong> 柔和抬头至 +8°~+10°，<strong>112 kt</strong> 离地；正爬升收起落架，加速至 <strong>160 kt</strong> 收襟翼至 0°。',
          '<strong>三边 / 四边减速</strong>：收小功率杆，空速低于 <strong>185 kt</strong> 放 <strong>襟翼 15°</strong>，低于 <strong>160 kt</strong> 放下起落架查三绿并放全<strong>着陆襟翼 30°</strong>。',
          '<strong>五边进近与反推刹停</strong>：稳定保持 <strong>115 kt（Vapp）</strong> 对准 PAPI 两白两红，距地 20–30 ft 柔和带杆拉平收慢车，主轮接地后立刻按 <strong>[T] 键开启螺旋桨反推（REV）</strong> 配合液压刹车，短短几百米即可稳稳停住！',
        ],
      },
    ],
    takeaway: '背熟 ATR 72 核心海里速度：105 抬头 → 160 爬升 → 185 以下放襟翼15° → 115 五边进近 → 102 接地开 [T] 反推！',
  },
];

export const ATR72_COCKPIT_ITEMS = [
  {
    id: 'asi', type: 'gauge', category: 'flight', name: '支线客机空速表 (0-280kt)', enName: 'Airspeed Indicator (kt)',
    summary: '量程 0–280 节（kt）的涡桨支线客机海里空速表。',
    normalRange: '抬头 105 kt | 爬升 160 kt | 巡航 240 kt | 五边 115 kt',
    limits: '最大操作速度 Vmo 250 kt | 全襟翼限速 150–185 kt',
    tip: 'ATR 72 的进近速度（115 kt）比喷气客机慢 25 kt，能轻松降落在短小的海岛机场！',
  },
  {
    id: 'ai', type: 'gauge', category: 'flight', name: '主飞行姿态仪 (PFD ADI)', enName: 'Primary Attitude Display',
    summary: '指示客机俯仰与坡度，商业航班载客转弯坡度通常严格限制在 25°–30° 以内保证乘客舒适。',
    normalRange: '起飞仰角 +8°~+10°；巡航约 +1°~+2°；转弯 ≤ 25° 坡度',
    limits: '接地仰角切勿超过 +10° 以防机尾擦地',
    tip: '民航客机讲究“八平八稳”，动作越柔和乘客越舒适！',
  },
  {
    id: 'alt', type: 'gauge', category: 'flight', name: '气压高度表 (ft)', enName: 'Barometric Altimeter (ft)',
    summary: '国际民航标准英尺高度表，起落航线标准高度 1500 ft AGL（约 450 米）。',
    normalRange: '本场五边航线 1500 ft；支线巡航 FL160–FL220',
    limits: '低于 500 ft 必须建立稳定进近（构型、速度、下滑道全部到位）',
    tip: '民航铁律：500 ft 未稳定进近必须果断复飞（Go-Around）！',
  },
  {
    id: 'vsi', type: 'gauge', category: 'flight', name: '垂直速度表 (fpm)', enName: 'Vertical Speed (×100 fpm)',
    summary: '显示每分钟爬升或下降英尺数。',
    normalRange: '爬升 +1200 ~ +1800 fpm；五边 3° 下滑约 -600 fpm',
    limits: '五边下降率严禁超过 -1000 fpm（触发 GPWS SINK RATE 警告）',
    tip: '115 kt 五边速度乘以 5 ≈ 575 fpm，这就是民航飞行员心算 3° 下滑率的秘诀！',
  },
  {
    id: 'turn', type: 'gauge', category: 'flight', name: '转弯侧滑协调仪', enName: 'Slip / Skid Indicator',
    summary: '监测双发推力对称性与转弯协调度。',
    normalRange: '侧滑标始终居中',
    limits: '若单发失效需立即踩死工作发一侧方向舵（Dead foot, dead engine）并顺桨',
    tip: '双发正常运转时侧滑非常小。',
  },
  {
    id: 'hdg', type: 'gauge', category: 'flight', name: '水平状态航向罗盘 (ND)', enName: 'Navigation Heading Compass',
    summary: '指示客机当前磁航向与跑道对准角。',
    normalRange: '09 跑道对准 090°',
    limits: '侧风进近用偏流角抵消风漂，接地前柔和蹬正对准跑道',
    tip: '提前 15° 开始柔和回杆改出转弯。',
  },
  {
    id: 'tq', type: 'gauge', category: 'engine', name: '涡桨扭矩与桨速表 (TQ/NP%)', enName: 'Torque (TQ%) & Prop RPM (NP%)',
    summary: 'ATR 72 最核心的动力仪表！蓝针指示输出轴扭矩 TQ%，黄短针指示六叶螺旋桨转速 NP%。',
    normalRange: '起飞 TQ ~90–100% / NP 100%；巡航 NP 82%；旅馆模式锁桨 NP 0% (PROP BRK)',
    limits: '持续扭矩不超过 100% 红线；PROP BRK 锁死时严禁推大功率杆！',
    tip: '在旅馆模式（Hotel Mode）下你会看到涡轮在转但 NP=0% 且显示 PROP BRK！',
  },
  {
    id: 'itt', type: 'gauge', category: 'engine', name: '涡轮级间温度表 (ITT °C)', enName: 'Interstage Turbine Temp (°C)',
    summary: '监测 PW127M 燃气涡轮内部温度，防止起动超温和爬升过载烧蚀涡轮。',
    normalRange: '旅馆慢车 ~440°C | 巡航 ~650°C | 起飞满功率 ~745°C',
    limits: '起动与连续运行严禁超过 800°C 红线',
    tip: '冷舱点火瞬间盯紧 ITT，升温平顺回落至 ~450°C 即起动成功。',
  },
  {
    id: 'fuel_oil', type: 'gauge', category: 'engine', name: '航煤油量与滑油表', enName: 'Fuel Qty & Oil Press/Temp',
    summary: '监测最大 5,000 kg 机翼航煤油箱余量与涡桨减速齿轮箱滑油压力。',
    normalRange: '滑油压 45–65 psi；油温 50–90°C',
    limits: '涡桨减速器承受巨大扭矩，滑油压力异常必须立刻顺桨关车',
    tip: 'ATR 72 百公里油耗比同座级喷气支线机低约 40%！',
  },
  {
    id: 'volts_amps', type: 'gauge', category: 'controls', name: '主直流/交流电源表', enName: 'DC / AC Wild-Freq Bus',
    summary: '监测 28V 主直流电瓶与右发旅馆模式发电并网电压。',
    normalRange: '电瓶 24.4V；右发旅馆模式或双发发电 28.1V',
    limits: '冷舱开车必须先接通主电瓶 BATT ON',
    tip: '只要在旅馆模式起动了右发核心机，打开主发电机就能为整架客机供电吹空调！',
  },
  {
    id: 'propbrake', type: 'control', category: 'controls', name: '螺旋桨刹车 (PROP BRK)', enName: 'Hotel Mode Propeller Brake',
    summary: 'ATR 72 灵魂开关！在地面锁死螺旋桨轴，使发动机作为“无桨旋转的 APU”安全发电供气。',
    normalRange: '停机坪过站锁上（LOCKED）；滑出起飞前必须解除（RELEASED）！',
    limits: '锁死状态下绝对不能滑行或推起飞油门！',
    tip: '在第三阶段冷舱程序里你将亲手体验：锁上 PROP BRK → 点火进入旅馆模式 → 滑出前松开 PROP BRK 看六叶桨优雅旋转！',
  },
  {
    id: 'cond', type: 'control', category: 'engine', name: '状态杆 (Condition Lever)', enName: 'Condition Lever (SO/FTR/AUTO)',
    summary: '控制涡桨供油通断、顺桨（Feather）与自动恒速调速（AUTO 100%）。',
    normalRange: '关车 0% (断油) → 旅馆起动 40% (顺桨位) → 滑行与飞行 100% (AUTO)',
    limits: '拉回低于 25% 将立即切断燃油关车！',
    tip: '记住先推状态杆到顺桨区供油点火，滑出解开桨刹后再推满到 100% AUTO。',
  },
  {
    id: 'reverser', type: 'control', category: 'controls', name: '螺旋桨反推 [T]', enName: 'Propeller Reverse Thrust',
    summary: '落地主轮接地后改变六叶螺旋桨桨叶角为负迎角，向前喷风产生强大反向制动力！',
    normalRange: '仅限接地滑跑开启（REV），速度降至 40 kt 以下退出反推',
    limits: '空中严禁且系统机械联锁禁止进入反桨区',
    tip: '在模拟飞行接地瞬间按键盘 [T] 键，感受涡桨支线王极短的着陆滑跑距离！',
  },
];

export const ATR72_PROCEDURES = [
  {
    id: 'atr-hotel-start',
    title: '科目 3.1：招牌“旅馆模式”冷舱起动与解桨滑出',
    subtitle: '体验全球独一份的 ATR 72 开车流程：电瓶→锁死螺旋桨刹车→状态杆顺桨位→起动核心机供电→解除桨刹推满 AUTO！',
    preset: 'cold_dark',
    steps: [
      {
        id: 'bat', target: 'battery', title: '打开主电瓶电门（BATT ON）',
        detail: '接通全机 24V 直流应急与起动汇流条电源。',
        check: (s) => s.batteryOn === true,
      },
      {
        id: 'fuel', target: 'fuelvalve', title: '打开机翼燃油增压泵（Fuel Pumps ON）',
        detail: '为 PW127M 涡桨发动机建立低压供油。',
        check: (s) => s.fuelValveOn === true,
      },
      {
        id: 'pbrk_lock', target: 'propbrake', title: '确认/锁上【螺旋桨刹车 PROP BRK】（进入旅馆模式准备）',
        detail: '锁死螺旋桨轴，确保地面旅客登机时起动涡轮而外部六叶桨静止不转！',
        check: (s) => s.propBrakeOn === true,
      },
      {
        id: 'cond_ftr', target: 'cond', title: '将【状态杆 Condition】推至顺桨供油区（35% – 65%）',
        detail: '离开 0% 断油位进入 FTR 顺桨供油位，准备点火。',
        check: (s) => s.conditionLever >= 0.30 && s.conditionLever <= 0.70,
      },
      {
        id: 'start_hotel', target: 'starter', title: '点击【涡桨电起动 START】点燃核心机（进入 Hotel Mode）',
        detail: '观察 ITT 升温稳定在 ~440°C，此时核心机已运转，而扭矩表显示 PROP BRK（NP = 0% 桨叶不转）！',
        check: (s) => s.engineRunning === true && s.propBrakeOn === true,
      },
      {
        id: 'gen_on', target: 'generator', title: '接通主直流/交流发电机（DC/AC GEN ON）',
        detail: '完美！此时 ATR 72 正在“旅馆模式”下为客舱空调和航电供电！接下来旅客登机完毕准备滑出。',
        check: (s) => s.engineRunning && s.generatorOn === true,
      },
      {
        id: 'pbrk_rel', target: 'propbrake', title: '旅客登机完毕：解除【螺旋桨刹车 PROP BRK】释放六叶桨',
        detail: '点击解除 PROP BRK，观察扭矩表黄针 NP% 从 0% 平稳升起旋转！',
        check: (s) => s.engineRunning && s.propBrakeOn === false && s.npPct >= 30,
      },
      {
        id: 'cond_auto', target: 'cond', title: '将【状态杆 Condition】推满至 100% AUTO 飞行位',
        detail: 'NP% 升至标准恒速工作状态，全机具备滑行与起飞动力！',
        check: (s) => s.engineRunning && !s.propBrakeOn && s.conditionLever >= 0.95 && s.npPct >= 85,
      },
    ],
  },
  {
    id: 'atr-takeoff-cfg',
    title: '科目 3.2：起飞构型建立与扭矩测试',
    subtitle: '进跑道前标准检查：起飞襟翼 15°、状态杆 AUTO、无螺旋桨刹车、踩刹车验证扭矩响应',
    preset: 'runup_ready',
    steps: [
      {
        id: 'flap15', target: 'gearflap', title: '设置襟翼至起飞位：15°',
        detail: '点击襟翼开关切至第一档“起飞 (15°)”。',
        check: (s) => s.flapDetentIdx === 1,
      },
      {
        id: 'brk', target: 'brake', title: '踩紧液压机轮刹车',
        detail: '固定机身检查 PW127M 涡桨扭矩建立是否平顺。',
        check: (s) => s.brake >= 0.8,
      },
      {
        id: 'tq50', target: 'throttle', title: '柔和推功率杆，观察扭矩 TQ% 升至 55% 以上',
        detail: '确认 TQ% 与 ITT 温度响应正常、NP 稳定 100%。',
        check: (s) => s.brake >= 0.8 && s.tqPct >= 55,
      },
      {
        id: 'idle', target: 'throttle', title: '收功率杆回地面慢车（≤ 15%），确认三绿灯',
        detail: '起飞前检查单完成（Takeoff Config OK），随时可放行起飞！',
        check: (s) => s.throttle <= 0.15 && s.flapDetentIdx === 1 && s.gearPos >= 0.99 && !s.propBrakeOn,
      },
    ],
  },
  {
    id: 'atr-approach',
    title: '科目 3.3：支线客机进近着陆构型建立',
    subtitle: '按限速分段放襟翼 15° → 放起落架查三绿 → 放全襟翼 30° → 状态杆 100% 备复飞',
    preset: 'cpt_approach',
    steps: [
      {
        id: 'slow180', target: 'throttle', title: '收小功率杆（≤ 30%）减速至 180 kt 以下',
        detail: '当前巡航下高速度偏快，请先减速至襟翼 15° 限速（185 kt）以内。',
        check: (s) => s.iasKmh <= 333, // 180 kt
      },
      {
        id: 'flap15', target: 'gearflap', title: '放下第一档进近襟翼：15°',
        detail: '增加机翼弯度，帮助客机平稳降速。',
        check: (s) => s.flapDetentIdx >= 1,
      },
      {
        id: 'gear_dn', target: 'gearflap', title: '放下起落架，等待三绿灯锁定',
        detail: '点击起落架手柄放下机身主轮与前轮。',
        check: (s) => s.gearHandle === 1 && s.gearPos >= 0.99,
      },
      {
        id: 'flap30', target: 'gearflap', title: '空速低于 150 kt 后，放全着陆襟翼：30° 并确认状态杆 100%',
        detail: '状态杆 100% AUTO 确保最大复飞桨速，稳定 115 kt 五边进近！',
        check: (s) => s.iasKmh <= 278 && s.flapDetentIdx === 2 && s.conditionLever >= 0.95,
      },
    ],
  },
];

export const ATR72_QUIZ = [
  {
    id: 'atrq1',
    question: 'ATR 72 系列没有机尾独立 APU，它是如何在停机坪地面安全发电供空调同时不伤及地勤人员的？',
    options: [
      '靠太阳能机翼发电',
      '利用右发“旅馆模式（Hotel Mode）”：锁死螺旋桨刹车（PROP BRK），只让燃气涡轮核心机运转供电供气而螺旋桨静止不转',
      '让两侧大螺旋桨在登机时高速旋转',
      '地面完全无法供电',
    ],
    answer: 1,
    explanation: 'Hotel Mode（螺旋桨刹车锁桨运行右发核心机）是 ATR 72 最著名的工程巧思，省去了独立 APU 的重量与维护成本。',
  },
  {
    id: 'atrq2',
    question: '在 ATR 72 涡桨客机上，用来直接反映发动机输出功率大小的核心表盘指标是？',
    options: ['汽化器负压表', '输出轴扭矩百分比（TQ %）', '冷气瓶气压表', '混合比浓度表'],
    answer: 1,
    explanation: '涡桨发动机通过减速齿轮箱驱动恒速螺旋桨，飞行员主要依据轴扭矩百分比（TQ%）和涡轮级间温度（ITT）设定推力。',
  },
  {
    id: 'atrq3',
    question: 'ATR 72 中央操纵台上的“状态杆（Condition Lever）”拉到 0% 最底端（FUEL SO）会起什么作用？',
    options: ['打开加力燃烧室', '切断燃油关停发动机并顺桨', '放下应急起落架', '开启自动驾驶'],
    answer: 1,
    explanation: '状态杆集成了燃油关断（FUEL SO）、顺桨（FTR）和自动桨速控制（AUTO 100%）三大功能。',
  },
  {
    id: 'atrq4',
    question: 'ATR 72-600 标准起飞襟翼档位以及典型的抬头速度（Vr）大约是多少？',
    options: ['襟翼 0°，抬头 55 kt', '襟翼 15°，抬头约 105 kt', '襟翼 45°，抬头 220 kt', '无襟翼，抬头 180 kt'],
    answer: 1,
    explanation: 'ATR 72 标准起飞使用 15° 襟翼，典型训练重量下 V1/Vr 约 105 kt，112 kt 左右轻盈离地。',
  },
  {
    id: 'atrq5',
    question: '滑出停机位准备进入跑道起飞前，关于螺旋桨刹车（PROP BRK）必须确认什么？',
    options: [
      '必须已完全解除（RELEASED），且状态杆推至 AUTO 位使双发 NP% 达到正常飞行转速',
      '必须全程锁死起飞以节省燃油',
      '起飞离地后再松开螺旋桨刹车',
      '无所谓',
    ],
    answer: 0,
    explanation: '锁着 PROP BRK 时螺旋桨不转完全没有拉力，滑出前必须解除 PROP BRK 并推状态杆至 AUTO。',
  },
  {
    id: 'atrq6',
    question: 'ATR 72 采用高置 T 型水平尾翼设计，为什么更要严格避免大迎角深度失速？',
    options: [
      '因为 T 型尾翼在大迎角失速时可能进入主翼和发动机短舱的紊乱尾流区，导致升降舵效率下降',
      '因为 T 型尾翼没有升降舵',
      '因为 T 型尾翼不能配平',
      '因为 T 型尾翼只能向右转弯',
    ],
    answer: 0,
    explanation: 'T 型尾翼平时远离螺旋桨滑流非常平稳，但装备推杆器/抖杆器严防超大迎角失速遮蔽平尾。',
  },
  {
    id: 'atrq7',
    question: 'ATR 72 五边着陆主轮接地后，如何利用六叶恒速螺旋桨实现极短距离快速刹停？',
    options: [
      '开启反推/反桨模式（快捷键 T），让桨叶变为负桨距向前推风产生强大气动制动力，配合机轮液压刹车',
      '立即在高速滑跑中锁死旅馆模式螺旋桨刹车',
      '直接拉断油关车不踩刹车',
      '收起起落架用机腹摩擦减速',
    ],
    answer: 0,
    explanation: '涡桨飞机的反桨（Beta/Reverse）响应极快、制动效果极强，是 ATR 72 征服 1200 米短跑道的法宝。',
  },
  {
    id: 'atrq8',
    question: '在全襟翼（30°）构型下，ATR 72-600 稳定的五边最后进近速度（Vapp）大约是多少？',
    options: ['65 kt', '115 kt', '185 kt', '250 kt'],
    answer: 1,
    explanation: 'ATR 72 标准五边进近速度约 115 kt（接地约 100–105 kt），对应 3° 下滑道下降率约 -580 fpm。',
  },
];

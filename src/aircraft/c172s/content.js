export const C172S_LESSONS = [
  {
    id: 'c172-lesson-1',
    number: '01',
    title: '认识塞斯纳 172S：全球最经典民航初教机',
    subtitle: '零基础对比：为什么塞斯纳 172S 和初教-6 在操纵逻辑上截然不同？',
    duration: '约 5 分钟',
    demoType: 'overview',
    sections: [
      {
        heading: '上单翼并列四座布局与极高静稳定性',
        points: [
          '塞斯纳 172S（Skyhawk 天鹰）是人类历史上产量最大的飞机（超 45,000 架），也是全球民航私照/商照（PPL/CPL）最主流的入门教练机。',
          '采用<strong>上单翼带翼撑杆（High-Wing with Struts）</strong>结构：重心在机翼下方，天然具备极佳的滚转自稳性，对地面观察视野也极好。',
          '采用<strong>国际民航英制/海里仪表</strong>：空速看<strong>节（kt）</strong>，高度看<strong>英尺（ft）</strong>，升降速度看<strong>英尺/分（fpm）</strong>。',
        ],
      },
      {
        heading: '动力系统：莱康明 IO-360 180马力电喷引擎',
        points: [
          '水平对置 4 缸气冷燃油直喷发动机（180 马力），配<strong>固定桨距螺旋桨</strong>——没有变距杆，油门直接决定功率与转速，大幅减轻零基础学员工作负荷。',
          '<strong>全电起动 + 固定起落架 + 电动多档襟翼 + 液压刹车</strong>：完全不需要冷气瓶！打开主电瓶、推满混合比、拧动点火钥匙即可像开汽车一样轻松着车。',
        ],
      },
    ],
    takeaway: '塞斯纳 172S 的三大标签：上单翼极稳、固定起落架免收放、电起动 + 混合比 + 4 档电动襟翼（0°/10°/20°/30°）。',
  },
  {
    id: 'c172-lesson-2',
    number: '02',
    title: '飞行原理与三轴操纵',
    subtitle: '四大作用力、上单翼稳定性与 40–48 kt 低速失速改出',
    duration: '约 7 分钟',
    demoType: 'axes',
    sections: [
      {
        heading: '三轴操纵与飞行四大作用力',
        points: [
          '无论军机还是民航机，空气动力学完全相通：<strong>升力对抗重力，拉力对抗阻力</strong>。',
          '<strong>拉杆/推杆（Pitch）</strong>控制升降舵抬头/低头；<strong>左压/右压（Roll）</strong>控制副翼倾转；<strong>左右脚蹬（Yaw）</strong>控制方向舵与前轮转向。',
          '塞斯纳 172S 翼载荷很轻，干净失速速度仅约 <strong>48 kt</strong>，放下 30° 襟翼后更低至 <strong>40 kt</strong>，失速改出非常温和：柔和推杆低头 + 加满油门即可瞬间恢复！',
        ],
      },
    ],
    takeaway: '口诀不变：拉杆抬头、推杆低头；转弯踩球居中；遇失速立刻推杆低头加满油门！',
  },
  {
    id: 'c172-lesson-3',
    number: '03',
    title: '动力管理：油门、固定桨距与红头混合比杆',
    subtitle: '没有变距杆和鱼鳞片，但必须掌握高空“贫油调节”与断油停车',
    duration: '约 6 分钟',
    demoType: 'engine',
    sections: [
      {
        heading: '黑头油门杆 vs 红头混合比杆（Mixture）',
        points: [
          '<strong>油门杆（Throttle，黑色）</strong>：因为是固定桨距螺旋桨，油门直接控制转速（起飞满油门约 2500–2700 RPM，巡航约 2300–2400 RPM）。',
          '<strong>混合比杆（Mixture，红色）</strong>：控制进入气缸的燃油与空气比例。',
          '<strong>低空起飞与着陆：必须全推到底（Full Rich 100%）</strong>，确保最大功率与充分燃油冷却；',
          '<strong>高空巡航（> 3000 ft）</strong>：空气变稀薄，适当向后拉出一点混合比（约 70%–85% 贫油）可省油并提升效率；',
          '<strong>关车断油</strong>：塞斯纳停车不是直接拧关钥匙，而是<strong>将红头混合比杆完全拉出至 0%（Idle Cut-Off）</strong>断油熄火，再关磁电机！',
        ],
      },
    ],
    takeaway: '记住口诀：低空起降全富油（100%），高空巡航适度贫油，关车先拉混合比断油再关钥匙！',
  },
  {
    id: 'c172-lesson-4',
    number: '04',
    title: '民航标准五边航线与多档电动襟翼（0°→10°→20°→30°）',
    subtitle: '掌握英制海里（kt）/ 英尺（ft）五边起落速度与分段放襟翼技巧',
    duration: '约 7 分钟',
    demoType: 'pattern',
    sections: [
      {
        heading: '塞斯纳 172S 标准五边起落流程（航线高度 1000 ft）',
        points: [
          '<strong>一边起飞</strong>：满油门滑跑，<strong>55 kt</strong> 柔和拉杆抬头，<strong>60 kt</strong> 离地，保持 <strong>74 kt（Vy 最佳爬升率速度）</strong> 稳健爬升（固定起落架无需收轮！）。',
          '<strong>三边下风（1000 ft AGL）</strong>：改平保持 90–95 kt；正切着陆点时收油门至约 1500 RPM，空速低于 <strong>85 kt（白弧区）</strong> 放 <strong>10° 襟翼</strong>。',
          '<strong>四边底边</strong>：左转切入四边，保持 75 kt，放 <strong>20° 襟翼</strong>。',
          '<strong>五边最后进近</strong>：对准跑道中心线，放 <strong>30° 着陆襟翼</strong>，稳定保持 <strong>65 kt</strong> 对准 PAPI 两白两红下滑；距地约 15–20 ft 柔和拉平收光油门，约 <strong>52 kt</strong> 轻柔主轮接地！',
        ],
      },
    ],
    takeaway: '背熟 172S 核心海里速度：55 抬头、74 爬升、85 以下放襟翼、65 五边进近、52 轻柔接地！',
  },
];

export const C172S_COCKPIT_ITEMS = [
  {
    id: 'asi', type: 'gauge', category: 'flight', name: '空速表 (海里)', enName: 'Airspeed Indicator (kt)',
    summary: '民航标准海里空速表，单位为节（Knots, 1 kt ≈ 1.852 km/h）。白弧代表允许放襟翼速度区。',
    normalRange: '抬头 55 kt | 爬升 74 kt | 巡航 105–120 kt | 五边 65 kt',
    limits: '失速 40–48 kt | 白弧放襟翼 ≤85 kt | 红线 Vne 163 kt',
    tip: '牢记“进了白弧才放襟翼”（85 kt 以下），这是民航私照考试高频考点！',
  },
  {
    id: 'ai', type: 'gauge', category: 'flight', name: '姿态地平仪', enName: 'Attitude Indicator',
    summary: '直观展示俯仰与滚转坡度，帮助在云中或平飞时保持精准姿态。',
    normalRange: '平飞 0° 俯仰；标准率转弯坡度约 15°–20°',
    limits: '常规目视飞行坡度不超过 45°',
    tip: '起飞离地后将机头保持在地平线上方约 7°–8°，空速就会自然稳在 74 kt！',
  },
  {
    id: 'alt', type: 'gauge', category: 'flight', name: '高度表 (英尺)', enName: 'Altimeter (ft)',
    summary: '国际通用英尺高度表，长针每圈 1000 英尺，短针指示千英尺。',
    normalRange: '标准五边起落航线高度：1000 ft AGL（约 305 米）',
    limits: '低空目视飞行注意净空安全',
    tip: '1000 ft 约等于 305 米，与初教-6 的 300 米五边高度几乎完全一致！',
  },
  {
    id: 'vsi', type: 'gauge', category: 'flight', name: '垂直速度表 (fpm)', enName: 'Vertical Speed (×100 fpm)',
    summary: '显示每分钟上升或下降的英尺数（Feet Per Minute）。',
    normalRange: '标准爬升 +600 ~ +800 fpm；五边下滑 -450 ~ -550 fpm',
    limits: '接地瞬间应控制在 -250 fpm 以内实现“黄油落地”',
    tip: '五边保持 65 kt 与 -500 fpm 下滑率，正好吻合 3° 精密进近下滑道！',
  },
  {
    id: 'turn', type: 'gauge', category: 'flight', name: '转弯协调仪', enName: 'Turn Coordinator',
    summary: '上方小飞机显示转弯率，下方黑色侧滑球指示是否协调转弯。',
    normalRange: '侧滑球始终保持在中央两线之间',
    limits: '起飞爬升时受螺旋桨左偏影响需略踩右舵居中',
    tip: '同样适用“踩球”口诀：球偏哪边就踩哪边脚蹬！',
  },
  {
    id: 'hdg', type: 'gauge', category: 'flight', name: '航向陀螺仪', enName: 'Heading Indicator',
    summary: '指示磁航向，090° 为正东（09 跑道方向），270° 为正西（三边下风方向）。',
    normalRange: '五边航线 090° → 000° → 270° → 180° → 090°',
    limits: '真实飞行中每 15 分钟需对照磁罗盘校准陀螺漂移',
    tip: '上单翼飞机转弯前记得先抬头观察内侧盲区净空。',
  },
  {
    id: 'rpm', type: 'gauge', category: 'engine', name: '发动机转速表', enName: 'Tachometer (RPM)',
    summary: '莱康明 IO-360 固定桨距发动机的核心功率表，直接反映输出功率。',
    normalRange: '怠速 650–700 | 试车 1700 | 巡航 2300–2450 | 起飞满油 2500–2700 RPM',
    limits: '最大连续红线 2700 RPM',
    tip: '没有进气压力表，看转速表就能一目了然掌握推力大小！',
  },
  {
    id: 'fuel_oil', type: 'gauge', category: 'engine', name: '燃油与滑油仪表', enName: 'Fuel Qty / Oil Temp & Press',
    summary: '监测机翼油箱剩余油量以及发动机滑油温度与滑油压力（psi）。',
    normalRange: '滑油压 50–90 psi（绿区）；滑油温 40–85°C',
    limits: '着车后 30 秒内若滑油压未进入绿区必须立即拉混合比停车！',
    tip: 'C172S 满油可续航超 4 小时，非常适合长途转场训练。',
  },
  {
    id: 'volts_amps', type: 'gauge', category: 'controls', name: '电压电流表', enName: 'Volts / Ammeter',
    summary: '监测 28V 直流主总线电压与交流发电机（ALT）充电状态。',
    normalRange: '仅开电瓶约 24V；打开 ALT 发电机后升至 28V 正充电',
    limits: '电压跌破 24V 表示发电机失效，仅靠电瓶应急供电',
    tip: '冷舱起动后检查电压升至 28V 即证明交流发电机工作正常。',
  },
  {
    id: 'battery', type: 'control', category: 'controls', name: '主电瓶开关 (MASTER BAT)', enName: 'Master Battery Switch',
    summary: '红色双联总开关右侧，接通全机 24V 电瓶电源并给电动起动机与电动襟翼供电。',
    normalRange: '开车前打开（ON）',
    limits: 'C172S 为全电起动，不开电瓶无法起动也无法放襟翼！',
    tip: '与初教-6 不同，C172S 起动完全依赖蓄电池而非冷气瓶。',
  },
  {
    id: 'generator', type: 'control', category: 'controls', name: '交流发电机 (MASTER ALT)', enName: 'Master Alternator Switch',
    summary: '红色双联总开关左侧，发动机运转后向全机供电并为电瓶充电。',
    normalRange: '开车前与主电瓶一同打开，或着车后确认接通',
    limits: '若空中电流表异常过载可单独关闭 ALT',
    tip: '接通后总线电压应稳定在 28V 左右。',
  },
  {
    id: 'fuelvalve', type: 'control', category: 'engine', name: '燃油选择阀 (BOTH)', enName: 'Fuel Selector (OFF / BOTH)',
    summary: '位于两座椅之间地板上，控制左右机翼油箱重力供油。',
    normalRange: '正常飞行全程置于 BOTH（双箱同时供油）',
    limits: '关闭状态下发动机很快耗尽管路余油熄火',
    tip: '上单翼重力供油非常可靠，只需记住开车前确认已打到 BOTH！',
  },
  {
    id: 'magneto', type: 'control', category: 'engine', name: '点火磁电机钥匙', enName: 'Ignition Key (OFF/R/L/BOTH)',
    summary: '类似汽车钥匙的四位点火开关，控制左右双磁电机。',
    normalRange: '正常运转位于 BOTH；起飞前 1700 RPM 试车逐一检查 R 与 L',
    limits: '单磁电机掉转不超过 125 RPM，左右差值不超过 50 RPM',
    tip: '确认双磁电机都工作良好，提供独立双点火安全冗余。',
  },
  {
    id: 'starter', type: 'control', category: 'controls', name: '电起动按钮 (START)', enName: 'Electric Starter',
    summary: '模拟拧动钥匙至 START 位，接通蓄电池直流起动马达带动螺旋桨旋转点火。',
    normalRange: '确认螺旋桨净空、混合比全富油后点击起动',
    limits: '必须打开主电瓶开关（MASTER BAT）才能驱动起动马达',
    tip: '听听它的声音——与初教-6 的高压冷气“嗤嗤”声完全不同，是清脆的电动马达声！',
  },
  {
    id: 'mixture', type: 'control', category: 'engine', name: '红头混合比杆 (Mixture)', enName: 'Mixture Control Lever',
    summary: '控制油气混合浓度：推到底（100%）为全富油，拉出到底（0%）为断油关车。',
    normalRange: '起动/起飞/着陆 100% 全富油；高空巡航可适当贫油至 75–85%',
    limits: '低于 15% 将导致燃油切断熄火！',
    tip: '冷舱开车如果忘记把红头混合比杆推到头，起动马达只会空转绝不着车。',
  },
  {
    id: 'flap', type: 'control', category: 'controls', name: '4 档电动襟翼开关', enName: 'Electric Flaps (0°/10°/20°/30°)',
    summary: '分 4 档逐级放下（0° → 10° → 20° → 30°），比初教-6 的两档冷气襟翼更细腻。',
    normalRange: '三边 10° → 四边 20° → 五边 30°；空速须 ≤ 85 kt',
    limits: '超速放襟翼会损伤襟翼作动筒',
    tip: '固定起落架无需操作起落架手柄，把全部精力放在分段襟翼与空速控制上！',
  },
];

export const C172S_PROCEDURES = [
  {
    id: 'c172-cold-start',
    title: '科目 3.1：全电冷舱起动与暖机',
    subtitle: '体验民航 172S 标准冷舱流程：电瓶→供油→全富油混合比→电起动→发电机检查',
    preset: 'cold_dark',
    steps: [
      {
        id: 'bat', target: 'battery', title: '打开主电瓶开关（MASTER BAT ON）',
        detail: '接通 24V 蓄电池电源，为电动起动马达和仪表供电。',
        check: (s) => s.batteryOn === true,
      },
      {
        id: 'fuel', target: 'fuelvalve', title: '确认燃油选择阀置于 BOTH（双箱供油）',
        detail: '接通左右上单翼重力供油管路。',
        check: (s) => s.fuelValveOn === true,
      },
      {
        id: 'mix', target: 'mixture', title: '将红头混合比杆推至全富油（≥ 95%）',
        detail: '冷舱停车时混合比在 0% 断油位，起动前必须推至 100% 全富油！',
        check: (s) => s.mixture >= 0.95,
      },
      {
        id: 'thr', target: 'throttle', title: '微开油门至 10% – 20%',
        detail: '推开约 1/4 英寸油门，保证着车后转速平稳在 800–1000 RPM。',
        check: (s) => s.throttle >= 0.08 && s.throttle <= 0.25,
      },
      {
        id: 'mag', target: 'magneto', title: '将点火钥匙拧至 BOTH（双磁电机）',
        detail: '确认螺旋桨前方净空，喊出“Clear Prop!”准备点火。',
        check: (s) => s.magneto === 3,
      },
      {
        id: 'start', target: 'starter', title: '按下电起动按钮（START）着车',
        detail: '电动起动机带动 4 缸莱康明发动机旋转着车！',
        check: (s) => s.engineRunning === true,
      },
      {
        id: 'alt', target: 'generator', title: '打开交流发电机（MASTER ALT ON）并检查滑油压',
        detail: '确认电压升至 28V、滑油压力进入绿区，准备滑出起飞！',
        check: (s) => s.engineRunning && s.generatorOn === true && s.oilPressKg >= 2.8,
      },
    ],
  },
  {
    id: 'c172-runup',
    title: '科目 3.2：1700 RPM 试车与磁电机检查',
    subtitle: '跑道外等待点标准试车：踩刹车→1700 RPM→左右磁电机单双检查→收怠速',
    preset: 'runup_ready',
    steps: [
      {
        id: 'brake', target: 'brake', title: '踩住液压刹车（Brake ON）',
        detail: '确保大油门试车时飞机纹丝不动。',
        check: (s) => s.brake >= 0.8,
      },
      {
        id: 'rpm1700', target: 'throttle', title: '推油门至转速 1650 – 1850 RPM',
        detail: '观察转速表达到标准试车转速 1700 RPM。',
        check: (s) => s.brake >= 0.8 && s.rpm >= 1650 && s.rpm <= 1850,
      },
      {
        id: 'mag1', target: 'magneto', title: '切至单磁电机 R（位置 1）',
        detail: '检查转速轻微下降且运转平稳（掉转 ≤ 125 RPM）。',
        check: (s) => s.magneto === 1 && s.rpm >= 1500,
      },
      {
        id: 'mag2', target: 'magneto', title: '切至单磁电机 L（位置 2）',
        detail: '检查另一套磁电机工作正常。',
        check: (s) => s.magneto === 2 && s.rpm >= 1500,
      },
      {
        id: 'magboth', target: 'magneto', title: '拧回 BOTH 双磁电机位',
        detail: '转速恢复 1700 RPM。',
        check: (s) => s.magneto === 3 && s.rpm >= 1600,
      },
      {
        id: 'idle', target: 'throttle', title: '收油门至怠速（≤ 15%）完成试车',
        detail: '一切正常，确认混合比全富油、襟翼 0°，准备进跑道起飞！',
        check: (s) => s.throttle <= 0.15 && s.mixture >= 0.95,
      },
    ],
  },
  {
    id: 'c172-approach',
    title: '科目 3.3：五边多档电动襟翼进近构型',
    subtitle: '练习民航最核心的减速分段放襟翼流程：减速入白弧（≤85 kt）→ 10° → 20° → 30°',
    preset: 'cpt_approach',
    steps: [
      {
        id: 'slow85', target: 'throttle', title: '收油门（≤ 35%）使空速降至 85 kt 白弧以内',
        detail: '当前空速约 100 kt 超出放襟翼限速，请先柔和收油门减速！',
        check: (s) => s.iasKmh <= 157,
      },
      {
        id: 'flap10', target: 'flap', title: '放下第一档襟翼：10°',
        detail: '点击电动襟翼开关切至 10°，开始建立三边减速构型。',
        check: (s) => s.flapDetentIdx >= 1,
      },
      {
        id: 'flap20', target: 'flap', title: '转入四边，放下第二档襟翼：20°',
        detail: '继续点击电动襟翼切至 20°，增大升力与阻力。',
        check: (s) => s.flapDetentIdx >= 2,
      },
      {
        id: 'flap30', target: 'flap', title: '对准五边，放下全着陆襟翼：30° 并确认全富油',
        detail: '放至 30° 着陆襟翼并确保混合比 100% 全富油，稳定 65 kt 准备着陆！',
        check: (s) => s.flapDetentIdx === 3 && s.mixture >= 0.95,
      },
    ],
  },
];

export const C172S_QUIZ = [
  {
    id: 'cq1',
    question: '塞斯纳 172S（Skyhawk）采用哪种起落架与襟翼驱动方式？',
    options: [
      '固定前三点式起落架 + 4 档电动襟翼（0°/10°/20°/30°）',
      '冷气收放式起落架 + 两档冷气襟翼',
      '后三点式尾轮起落架 + 无襟翼',
      '液压收放式起落架 + 液压襟翼',
    ],
    answer: 0,
    explanation: '塞斯纳 172S 采用结构简单可靠的固定前三点起落架和 4 档电动襟翼，无需冷气系统。',
  },
  {
    id: 'cq2',
    question: '塞斯纳 172S 起飞时，标准的抬头速度（Rotate）和最佳爬升率速度（Vy）分别是多少节（kt）？',
    options: [
      '抬头 55 kt，最佳爬升 74 kt',
      '抬头 115 kt，最佳爬升 170 kt',
      '抬头 35 kt，最佳爬升 50 kt',
      '抬头 85 kt，最佳爬升 120 kt',
    ],
    answer: 0,
    explanation: '172S 典型速度为 55 kt 柔和拉杆抬头、60 kt 离地、74 kt 最佳爬升率爬升（注意单位是海里 kt，不是 km/h）。',
  },
  {
    id: 'cq3',
    question: '在塞斯纳 172S 上放下着陆襟翼前，空速必须降至空速表白弧区多少节以下？',
    options: ['163 kt', '120 kt', '85 kt（全襟翼限速 Vfe）', '40 kt'],
    answer: 2,
    explanation: '白弧上限为 85 kt（Vfe），超速放襟翼会损伤电动襟翼机构。',
  },
  {
    id: 'cq4',
    question: '塞斯纳 172S 正常落地后，关闭发动机的标准动作是什么？',
    options: [
      '直接关闭主电瓶开关',
      '将红头混合比杆完全拉出至 0%（Idle Cut-Off）断油熄火，再关点火钥匙与电瓶',
      '将油门推到底然后拧关钥匙',
      '关闭冷气总开关',
    ],
    answer: 1,
    explanation: '活塞飞机标准关车是先拉混合比断油（防止气缸残留高温油气自燃爆震），待螺旋桨停稳后再关磁电机钥匙与总电源。',
  },
  {
    id: 'cq5',
    question: '五边进近准备着陆前，红头混合比杆（Mixture）应置于什么位置？',
    options: ['全贫油（0%）', '中间 50%', '全富油（100% Full Rich）', '无所谓'],
    answer: 2,
    explanation: '低空进近必须全富油（Full Rich），确保一旦需要复飞推满油门时发动机能瞬间输出满额 180 马力且不爆震。',
  },
  {
    id: 'cq6',
    question: '与初教-6 相比，塞斯纳 172S 冷舱起动的最大区别在于？',
    options: [
      '172S 使用 24V 蓄电池驱动电起动马达，不依赖高压冷气瓶',
      '172S 需要手摇曲轴起动',
      '172S 必须先打开应急冷气开关',
      '172S 必须先将变距杆推至全小距',
    ],
    answer: 0,
    explanation: 'C172S 是全电起动+固定桨距螺旋桨，没有冷气系统也没有变距杆。',
  },
  {
    id: 'cq7',
    question: '塞斯纳 172S 放下 30° 襟翼后的五边标准进近速度大约是？',
    options: ['40 kt', '65 kt', '100 kt', '150 kt'],
    answer: 1,
    explanation: '172S 带 30° 襟翼失速速度约 40 kt，五边标准进近速度为 65 kt（约 1.3 倍失速速度），安全裕度充足。',
  },
  {
    id: 'cq8',
    question: '塞斯纳 172S 起飞离地爬升通过安全高度后，关于起落架的正确操作是？',
    options: [
      '立即按 G 键收起起落架',
      '无需操作——172S 为固定式起落架，不能收放',
      '打开应急冷气锁紧起落架',
      '观察机翼红黄杆是否缩回',
    ],
    answer: 1,
    explanation: '塞斯纳 172S 配备固定前三点起落架，简化了初级学员的操纵程序，也彻底消除了忘记放轮的风险。',
  },
  {
    id: 'cq9',
    question: '在 172S 上进行 1700 RPM 试车检查磁电机时，主要为了确认什么？',
    options: [
      '主冷气瓶是否漏气',
      '左右两套独立高压点火磁电机均能正常工作，提供双点火冗余',
      '检查电动襟翼是否卡滞',
      '测试刹车温度',
    ],
    answer: 1,
    explanation: '逐一切换 R 和 L 单磁电机，确认掉转在允许范围内且运转平稳，证明两套点火系统均完好。',
  },
  {
    id: 'cq10',
    question: '飞行中遇到失速警告（机头抖动、空速接近 45 kt）时，172S 的标准改出动作是？',
    options: [
      '继续死命拉杆保高度',
      '柔和推杆低头减小迎角，同时加满油门（确认混合比全富油）恢复空速',
      '立刻关闭主电瓶',
      '把混合比拉到 0%',
    ],
    answer: 1,
    explanation: '任何固定翼飞机的失速改出第一原则都是：柔和推杆减小迎角 + 加满油门恢复空速。',
  },
];

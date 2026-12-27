export const B737_LESSONS = [
  {
    id: 'b737-lesson-1',
    number: '01',
    title: '认识波音 737 系列（737-800）：经典驾驶盘与飞行员主导哲学',
    subtitle: '零基础读懂波音与空客的最大分水岭：机械联动操纵盘、随动自动油门与水平安定面配平轮',
    duration: '约 6 分钟',
    demoType: 'overview',
    sections: [
      {
        heading: '全球民航主力窄体干线客机（62 吨级 · 双发 CFM56）',
        points: [
          '波音 737 系列自 1967 年首飞以来累计交付逾万架，其中 <strong>737NG（737-800）</strong> 是世界各大航空公司最核心的中短程干线机型（约 160–189 座）。',
          '翼下吊装两台 <strong>CFM56-7B 大涵道比涡轮风扇发动机（总推力 234 kN / 约 24 吨推力）</strong>，发动机整流罩底部呈标志性的<strong>“扁平仓鼠嘴”</strong>造型，以适应 737 短小精悍的起落架离地间隙！',
        ],
      },
      {
        heading: '波音驾驶哲学：“飞行员拥有最终机械控制权”',
        points: [
          '<strong>中央驾驶盘（Control Yoke）随动</strong>：正副驾驶面前的 U 型驾驶盘刚性联动，自动驾驶动作时驾驶盘与油门杆都会<strong>真实同步移动</strong>，飞行员一眼就能感知飞机当前状态！',
          '<strong>标志性黑白条纹配平大轮（Stabilizer Trim Wheel）</strong>：位于油门台两侧，俯仰配平时大轮快速旋转发出清脆声响——波音需要飞行员随速度和构型变化主动打配平！',
        ],
      },
    ],
    takeaway: '记住波音 737 三大特征：扁底 CFM56 双发短舱、联动中央驾驶盘 + 随动油门、飞行员主动安定面配平！',
  },
  {
    id: 'b737-lesson-2',
    number: '02',
    title: '62 吨重型干线客机气动特性、翼下推力俯仰力矩与防擦尾',
    subtitle: '为什么 737 一推大油门机头会自动上仰？起飞抬头为什么严禁超过 11°？',
    duration: '约 7 分钟',
    demoType: 'axes',
    sections: [
      {
        heading: '翼下吊挂发动机的“推力抬头耦合效应”',
        points: [
          '波音 737 两台强悍的 CFM56 发动机吊挂在<strong>机翼重心下方</strong>：当你猛推油门（如五边复飞）时，强大的下方推力会产生明显的<strong>抬头力矩（Pitch-Up Moment）</strong>，飞行员必须提前柔和顶杆并打低头配平，防止迎角突增失速！',
          '反之，收小油门时机头会自然下沉。理解这种推力与俯仰的耦合是驾驶干线客机的基本功！',
        ],
      },
      {
        heading: '机身防擦尾（Tailstrike）黄金纪律',
        points: [
          '737-800 机身修长（39.5 米），在跑道滑跑离地前，若机头仰角超过 <strong>11°</strong> 后机身尾撬就会擦碰跑道！',
          '标准起飞动作：达到 <strong>138 kt（Vr）</strong> 后，以每秒约 2.5° 的均匀速率柔和带杆至 <strong>8°–10°</strong> 等待飞机稳稳离地，离地后再抬至 15° 爬升姿态！',
        ],
      },
    ],
    takeaway: '波音 737 操纵铁律：加油门防猛抬头、收油门托住机头；起飞拉杆每秒 2.5° 不超 10° 防擦尾！',
  },
  {
    id: 'b737-lesson-3',
    number: '03',
    title: 'APU 引气起动与 CFM56 大涵道比涡扇管理',
    subtitle: '搞懂为什么干线客机必须先起动尾部 APU，才能吹转巨大的 CFM56 涡扇发动机',
    duration: '约 7 分钟',
    demoType: 'engine',
    sections: [
      {
        heading: '尾部 APU（辅助动力装置）的关键作用',
        points: [
          'CFM56 风扇直径达 1.55 米，普通 24V 电瓶根本带不动它的起动机！因此冷舱开车第一步是打开电瓶，<strong>起动机身尾部的微型燃气轮机——APU</strong>。',
          'APU 运转后不仅向全机提供 115V 交流电，更重要的是输出<strong>高压引气（APU Bleed Air）</strong>吹动主发动机气动涡轮起动机！',
        ],
      },
      {
        heading: '波音经典两步式发动机起动（GND → 25% N2 → IDLE 点火）',
        points: [
          '1. 确认 APU 引气接通、燃油泵打开，将顶板发动机起动电门拧至 <strong>GND（地面起动位）</strong>；',
          '2. 高压空气吹转高压转子，待核心转速达到点火转速后，<strong>向上提起节流阀台下的起动手柄（IDLE Cut-off Lever）喷油点火</strong>，死盯 EGT 不超 <strong>725°C</strong>，稳定至 ~22% N1 慢车！',
        ],
      },
    ],
    takeaway: '737 冷舱起动顺序：主电瓶 → 起动 APU 供引气 → 燃油泵 → 起动器带转点火盯 EGT → 双发发电机并网！',
  },
  {
    id: 'b737-lesson-4',
    number: '04',
    title: '干线客机多档富勒襟翼（1°/5°/15°/30°）、扰流板与反推着陆',
    subtitle: '掌握 737-800 标准进近速度：250 kt 限制、襟翼 5° 起飞、襟翼 30° 142 kt 五边与反推减速',
    duration: '约 7 分钟',
    demoType: 'pattern',
    sections: [
      {
        heading: '波音 737 进近减速“能量管理”艺术',
        points: [
          '<strong>起飞（Flaps 5°）</strong>：设起飞襟翼 5°，推力升至 40% N1 稳定后再推满 TO/GA（~96–100% N1）；<strong>138 kt</strong> 柔和抬头，<strong>145 kt</strong> 离地收轮，爬升加速分档收光襟翼至 <strong>220–250 kt</strong>（10,000 ft 以下法规限速 250 kt）。',
          '<strong>三边消速与翼上扰流板 [H]</strong>：737 气动效率极高，“下高又减速”很难同时做到！若速度偏快（>230 kt），拉起<strong>飞行扰流板（Speedbrake [H]）</strong>消速至 220 kt 以下依次放襟翼 5° → 15°。',
          '<strong>四边 / 五边（Flaps 30° · Vref+5 = 142 kt）</strong>：放起落架查三绿，放着陆襟翼 30°，收起扰流板，带约 <strong>55–60% N1</strong> 稳定保持 <strong>142 kt</strong> 对准 PAPI 两白两红。',
          '<strong>30 ft 拉平与反推 [T]</strong>：无线电高度 30 ft 开始柔和拉平 2°–3°、20 ft 慢收油门至慢车，约 <strong>132 kt</strong> 主轮接地！立刻按 <strong>[T] 开启双发反推（REV）</strong> + <strong>[H] 升起地面扰流板</strong> + 刹车停稳！',
        ],
      },
    ],
    takeaway: '牢记 737-800 关键海里速度：襟翼5°起飞 · 138 抬头 · 220 爬升 · 142 五边进近（襟翼30°）· 30ft 拉平接地开 [T] 反推！',
  },
];

export const B737_COCKPIT_ITEMS = [
  {
    id: 'asi', type: 'gauge', category: 'flight', name: '干线客机空速表 (0-400kt)', enName: 'Airspeed Indicator (0-400 kt)',
    summary: '量程高达 400 节（kt）的干线喷气客机海里空速表。',
    normalRange: 'Vr 138 kt | 10000ft以下 ≤250 kt | 巡航 280–320 kt | 五边 142 kt',
    limits: '最大操作速度 Vmo 340 kt | 襟翼限速 ≤230 kt | 放轮 ≤270 kt',
    tip: '全球民航法规：高度 10,000 英尺（3000米）以下指示空速一般不得超过 250 kt！',
  },
  {
    id: 'ai', type: 'gauge', category: 'flight', name: '主姿态指引仪 (PFD ADI)', enName: 'Flight Director Attitude Display',
    summary: '波音标志性蓝天棕地主飞行姿态显示，配合洋红色飞行指引（FD）引导精准俯仰与坡度。',
    normalRange: '起飞初始 +15° 爬升；五边 3° 下滑时姿态约 +2.5° 微微昂头！',
    limits: '接地前仰角严禁超过 +10° 防擦尾',
    tip: '注意：737 放襟翼 30° 保持 142 kt 在五边下滑时，机头并非朝下，而是约 +2.5° 微抬头！',
  },
  {
    id: 'alt', type: 'gauge', category: 'flight', name: '气压高度表 (ft)', enName: 'Barometric Altimeter (ft)',
    summary: '英尺气压高度表，干线客机标准大五边训练高度为 1500–2000 ft AGL。',
    normalRange: '五边航线 1500 ft（约 460 米）；航线巡航 FL310–FL390',
    limits: '1000 ft AGL 建立稳定进近，否则复飞',
    tip: '62 吨客机惯性大，改平高度务必提前 100–150 ft 柔和推杆收推力。',
  },
  {
    id: 'vsi', type: 'gauge', category: 'flight', name: '垂直速度表 (fpm)', enName: 'Vertical Speed (×100 fpm)',
    summary: '显示每分钟上升/下降英尺数，737 轻载起飞爬升率可轻松超过 +2500 fpm。',
    normalRange: '爬升 +1500 ~ +2800 fpm；五边 142 kt 标准 3° 下滑约 -700 fpm',
    limits: '最后 1000 ft 下降率不得大于 -1000 fpm',
    tip: '心算公式：142 kt × 5 ≈ 710 fpm，五边盯住 -700 fpm 就能稳稳咬住 PAPI 两白两红！',
  },
  {
    id: 'turn', type: 'gauge', category: 'flight', name: '侧滑与转弯指示', enName: 'Slip / Turn Indicator',
    summary: '内置阻尼偏航器（Yaw Damper）自动消除荷兰滚，保持客舱平稳。',
    normalRange: '侧滑标居中；航线转弯坡度 25°',
    limits: '侧风着陆接地瞬间柔和蹬舵对准跑道中线（De-crab）',
    tip: '高速转弯半径极大，切入五边必须提前约 1.5 海里开始转弯！',
  },
  {
    id: 'hdg', type: 'gauge', category: 'flight', name: '导航罗盘 (ND Compass)', enName: 'Navigation Display Compass',
    summary: '显示磁航向与跑道延长线方位。',
    normalRange: '09 跑道航向 090°，三边 270°',
    limits: '大角度转弯提前 15° 回盘',
    tip: '配合右上角航迹图可轻松完成宽阔的标准仪表五边。',
  },
  {
    id: 'n1', type: 'gauge', category: 'engine', name: 'CFM56 双发 N1% 转速表', enName: 'CFM56 Fan Speed N1 (%)',
    summary: '波音 737 主推力设定表，显示大直径前风扇转速百分比。',
    normalRange: '地面慢车 ~22% | 五边进近 55–60% | 爬升 88–94% | 起飞 TOGA ~98%',
    limits: '起飞前先推至 40% N1 确认双发对称稳定，再推至起飞推力（波音标准 SOP！）',
    tip: '记住波音起飞口诀：“40% N1 稳定，推 TO/GA！”——防止双发加速不同步引发跑道偏航。',
  },
  {
    id: 'egt', type: 'gauge', category: 'engine', name: '排气温度表 (EGT °C)', enName: 'Exhaust Gas Temp (°C)',
    summary: '监测 CFM56 低压涡轮出口温度，冷舱点火最核心的安全红线表。',
    normalRange: '慢车 ~410°C | 巡航 ~580°C | 起飞 ~680°C',
    limits: '起动红线 725°C！超温须立即切断起动手柄（Cutoff）',
    tip: '起动发动机时副驾驶报数核心就是监控 EGT 峰值平稳回落。',
  },
  {
    id: 'fuel_oil', type: 'gauge', category: 'engine', name: '中央/机翼油箱与滑油表', enName: 'Fuel Tanks & Engine Oil',
    summary: '监测最大 20.8 吨航空煤油储量及发动机滑油压力/温度。',
    normalRange: '油压 40–65 psi；先用中央油箱再用左右主油箱',
    limits: '最低备份油量警戒',
    tip: '737-800 满油航程可达 5,400 公里。',
  },
  {
    id: 'volts_amps', type: 'gauge', category: 'controls', name: '顶板交直流电源表', enName: '28V DC / 115V AC Bus',
    summary: '显示电瓶、APU 发电机与双发 IDG 整体供电状态。',
    normalRange: '仅电瓶 24.4V；APU 或主发供电后 28.1V',
    limits: '无 APU 且无地面电源车时仅靠电瓶撑不过 60 分钟',
    tip: '起动 APU 后总线电压立即升至 28.1V 满载状态。',
  },
  {
    id: 'apu', type: 'control', category: 'controls', name: '尾部 APU 电门与引气', enName: 'APU Master & Bleed Air',
    summary: '起动机身尾部辅助动力装置（APU），为客舱空调、整机供电及起动 CFM56 主发动机提供高压引气！',
    normalRange: '冷舱开车打开电瓶后第一时间起动 APU（ON）；双发并网后可关闭 APU 省油',
    limits: '未起动 APU 时无高压引气，无法吹转主发动机起动涡轮！',
    tip: '试着不开 APU 直接按发动机起动，看看教员诊断系统会给你什么提示！',
  },
  {
    id: 'speedbrake', type: 'control', category: 'controls', name: '飞行/地面扰流板 [H]', enName: 'Speedbrake / Flight Spoilers',
    summary: '机翼上表面多块液压折流板：空中升起增加阻力下高消速，接地升起破坏机翼残余升力压紧机轮提高刹车效率！',
    normalRange: '三边高速下高时打开；放全襟翼后收起；接地滑跑升起辅助制动',
    limits: '波音手册不建议在襟翼 15° 以上大开飞行扰流板以防抖振',
    tip: '模拟飞行按 [H] 键即可操控扰流板，切到机外视角 [C] 可看到机翼上方金色扰流板升起！',
  },
  {
    id: 'reverser', type: 'control', category: 'controls', name: '双发反推装置 [T]', enName: 'CFM56 Thrust Reversers',
    summary: '主轮接地后向后滑开发动机外涵道平移套筒，将风扇气流折向斜前方喷出，强力制动 62 吨机身！',
    normalRange: '主轮接地立刻按 [T] 开启（REV），减速至 60 kt 以下按 [T] 收回慢车',
    limits: '机械空地电门保护，仅限地面开启',
    tip: '接地后“开反推 [T] + 开扰流板 [H] + 踩刹车 [B]”是波音飞行员最爽快的三连招！',
  },
];

export const B737_PROCEDURES = [
  {
    id: 'b737-cold-start',
    title: '科目 3.1：波音 737 顶板冷舱起动（APU 引气开车法）',
    subtitle: '掌握干线客机标准开车逻辑：主电瓶 → 起动 APU 供电供引气 → 电动燃油增压泵 → 起动 CFM56 双发 → 发电机并网',
    preset: 'cold_dark',
    steps: [
      {
        id: 'bat', target: 'battery', title: '盖下护盖，接通顶板【主电瓶电门 BAT ON】',
        detail: '接通 24V 直流汇流条，点亮驾驶舱基础显示与起落架三绿灯。',
        check: (s) => s.batteryOn === true,
      },
      {
        id: 'apu_on', target: 'apu', title: '起动尾部【APU 辅助动力与引气电门 ON】',
        detail: 'CFM56 巨型涡扇必须依靠 APU 输出的高压引气（Bleed Air）才能吹转起动机！',
        check: (s) => s.apuOn === true,
      },
      {
        id: 'fuel_pumps', target: 'fuelvalve', title: '打开顶板【机翼燃油增压泵 Fuel Pumps ON】',
        detail: '建立燃油总管供油压力。',
        check: (s) => s.fuelValveOn === true,
      },
      {
        id: 'ign_both', target: 'magneto', title: '确认点火器置于【双路点火 L+R / CONT】',
        detail: '若不在双路点火位请点击切换至双路点火。',
        check: (s) => s.magneto === 3,
      },
      {
        id: 'start_cfm', target: 'starter', title: '拧动【发动机起动电门 GND】引气带转并提手柄点火',
        detail: '高压引气吹转 N2 转子并喷油点火，观察 EGT 平稳上升不超 725°C、N1 稳定在 ~22% 地面慢车！',
        check: (s) => s.engineRunning === true && s.n1Pct >= 19,
      },
      {
        id: 'gen_bus', target: 'generator', title: '接通【双发交流发电机 GEN 1 & 2 ON】',
        detail: '将整机电网从 APU 切换至主发动机 IDG 发电机供电，波音 737 开车完毕！',
        check: (s) => s.engineRunning && s.generatorOn === true,
      },
    ],
  },
  {
    id: 'b737-before-takeoff',
    title: '科目 3.2：波音起飞构型（Flaps 5°）与“40% N1 稳定”规程',
    subtitle: '演练波音 737 最经典的起飞前检查：收扰流板、设襟翼 5°、踩刹车验证 40% N1 双发对称稳定！',
    preset: 'runup_ready',
    steps: [
      {
        id: 'sb_down', target: 'speedbrake', title: '确认/收起飞行扰流板手柄（Speedbrake DOWN）',
        detail: '起飞构型警告会检查扰流板是否完全收妥。',
        check: (s) => s.speedbrake === 0,
      },
      {
        id: 'flaps_5', target: 'gearflap', title: '放下前缘缝翼与后缘襟翼至【起飞位 5°】',
        detail: '点击多档襟翼开关切至“5° (标准起飞)”。',
        check: (s) => s.flapDetentIdx === 1,
      },
      {
        id: 'park_brk', target: 'brake', title: '踩住液压停机刹车（Parking Brake SET）',
        detail: '进跑道对正中线，准备做波音标准 40% N1 稳定推力检查。',
        check: (s) => s.brake >= 0.8,
      },
      {
        id: 'n1_40', target: 'throttle', title: '推油门使 N1 稳定在 40% – 55% 区间',
        detail: '波音 SOP 精髓：低转区涡扇加速有差异，先在 40% N1 稳定对称后再按 TO/GA！',
        check: (s) => s.brake >= 0.8 && s.n1Pct >= 38 && s.n1Pct <= 60,
      },
      {
        id: 'idle_ok', target: 'throttle', title: '确认发动机仪表全绿，收油门回慢车（≤ 12%）准备起飞',
        detail: 'Takeoff Config 正常，松刹车即可推满 TO/GA 在 138 kt 拉起升空！',
        check: (s) => s.throttle <= 0.12 && s.flapDetentIdx === 1 && s.speedbrake === 0 && s.gearPos >= 0.99,
      },
    ],
  },
  {
    id: 'b737-approach-cfg',
    title: '科目 3.3：干线高速下高扰流板消速与 Flaps 30° 进近构型',
    subtitle: '模拟 245 kt 切入三边：拉扰流板消速 → 襟翼 5° → 放起落架查三绿 → 襟翼 15°/30° → 收扰流板带 55% N1 进近',
    preset: 'cpt_approach',
    steps: [
      {
        id: 'deploy_sb', target: 'speedbrake', title: '拉起【飞行扰流板 Speedbrake】并收油门至 ≤ 25%',
        detail: '62 吨客机流线惯性大，拉起机翼扰流板快速从 245 kt 消速！',
        check: (s) => s.speedbrake === 1 && s.throttle <= 0.25,
      },
      {
        id: 'flaps_app5', target: 'gearflap', title: '空速低于 225 kt 后，先放【襟翼 5°】',
        detail: '前缘缝翼伸出，机翼进入中低速增升构型。',
        check: (s) => s.iasKmh <= 416 && s.flapDetentIdx >= 1,
      },
      {
        id: 'gear_down', target: 'gearflap', title: '放下起落架（Gear DOWN），确认三绿灯锁定',
        detail: '起落架阻力将进一步帮助飞机稳定减速。',
        check: (s) => s.gearHandle === 1 && s.gearPos >= 0.99,
      },
      {
        id: 'flaps_30', target: 'gearflap', title: '空速低于 185 kt 后，依次切至【着陆襟翼 30°】',
        detail: '连续点击襟翼开关切至“30° (标准着陆)”。',
        check: (s) => s.iasKmh <= 343 && s.flapDetentIdx === 3,
      },
      {
        id: 'stow_sb_pwr', target: 'speedbrake', title: '收起扰流板，补油门至 50%–65% 维持稳定五边推力',
        detail: '切记着陆前收起飞行扰流板并带约 58% N1 推力，建立 142 kt 稳定五边！',
        check: (s) => s.speedbrake === 0 && s.throttle >= 0.45 && s.throttle <= 0.70 && s.flapDetentIdx === 3,
      },
    ],
  },
];

export const B737_QUIZ = [
  {
    id: 'bq1',
    question: '为什么波音 737 系列翼下的 CFM56 发动机进气口下半部呈独特的“扁平仓鼠嘴”形状？',
    options: [
      '为了好看',
      '因为 737 早期设计起落架较短，换装大直径大涵道比涡扇后将短舱底部压扁以保证安全离地间隙并防止吸入跑道异物',
      '为了在水面滑行',
      '因为里面装的是水平对置活塞机',
    ],
    answer: 1,
    explanation: '扁底发动机整流罩与附件机匣侧移是波音 737 家族最具辨识度的工程设计经典。',
  },
  {
    id: 'bq2',
    question: '波音 737 冷舱起动 CFM56 主发动机前，为什么通常必须先起动机身尾部的 APU（或接地面气源车）？',
    options: [
      '因为大涵道比涡扇转子巨大，需要 APU 输出高压引气（Bleed Air）驱动气动涡轮起动机才能吹转核心机',
      '因为 APU 用来给轮胎打气',
      '因为没有 APU 方向舵就动不了',
      '只是为了给厨房烧开水',
    ],
    answer: 0,
    explanation: '干线客机主发动机普遍采用高压空气涡轮起动机（Air Turbine Starter），由尾部 APU 引气驱动。',
  },
  {
    id: 'bq3',
    question: '波音 737 起飞松刹车推油门的标准操作程序（SOP）为什么强调“先推至 40% N1 稳定，再推起飞推力（TO/GA）”？',
    options: [
      '为了省油',
      '因为涡扇低转速区加速快慢可能不一致，先在 40% N1 稳定能确保左右双发同步加速，防止单侧猛增推力导致跑道偏航',
      '因为超过 40% 会触发警报',
      '为了热身机轮刹车',
    ],
    answer: 1,
    explanation: '双发翼下吊挂距离机身中线较远，不对称推力会产生巨大的偏航力矩，“40% N1 稳定后再按 TO/GA”是波音飞行员铁律。',
  },
  {
    id: 'bq4',
    question: '由于 737 两台发动机吊挂在机翼重心下方，飞行中突然猛推满油门（如五边复飞）时飞机会产生什么自然趋势？',
    options: [
      '强烈的机头上仰（抬头 Pitch-Up）力矩，需飞行员柔和顶盘控制姿态防失速',
      '强烈的机头下俯力矩',
      '剧烈向右滚转',
      '没有任何姿态变化',
    ],
    answer: 0,
    explanation: '翼下推力线位于飞机重心下方，推力猛增会产生显著抬头力矩，复飞时必须一手推油门一手稳住驾驶盘防仰角过大！',
  },
  {
    id: 'bq5',
    question: '波音 737-800 机身较长，起飞滑跑在 138 kt 拉杆抬头（Rotate）时，离地前机头仰角必须严格控制在多少度以内以防擦尾（Tailstrike）？',
    options: ['控制在 8°–10°（严禁超过 11° 擦尾极限角）', '直接猛拉到 25°', '保持 -5° 负迎角', '30°'],
    answer: 0,
    explanation: '737-800 主轮未离地时几何擦尾角约 11°，标准操作是以 2.5°/秒速率柔和抬头至 8°–10° 待升力托起离地后再抬至 15°。',
  },
  {
    id: 'bq6',
    question: '在标准着陆构型（Flaps 30°）下，62 吨级波音 737-800 五边最后进近速度（Vref+5）与对应 3° 下滑率大约是？',
    options: [
      '65 kt / -300 fpm',
      '约 142 kt / 下降率约 -700 fpm（机头微昂约 +2.5°）',
      '250 kt / -2000 fpm',
      '90 kt / 0 fpm',
    ],
    answer: 1,
    explanation: '737-800 Flaps 30° 典型五边速度约 140–145 kt，按“地速×5”法则对应约 -700 fpm 下滑率。',
  },
  {
    id: 'bq7',
    question: '波音 737 与空客 A320 在驾驶舱操纵界面上最直观的两大区别是什么？',
    options: [
      '737 采用联动中央驾驶盘（Yoke）+ 随动自动油门杆；A320 采用侧杆（Sidestick）+ 固定卡位不随动推力手柄',
      '737 没有方向舵脚蹬，A320 有四个脚蹬',
      '737 是单发飞机，A320 是四发飞机',
      '737 用公制 km/h，A320 用英里 mph',
    ],
    answer: 0,
    explanation: '波音坚持直观机械随动回馈，空客采用电传侧杆与推力卡位（CL/FLX/TOGA），代表了当代民航两大巅峰设计流派。',
  },
  {
    id: 'bq8',
    question: '737 主轮接地滑跑瞬间，为了在湿滑或有限跑道内安全高效制动，标准的减速组合动作是？',
    options: [
      '升起机翼地面扰流板 [H] 卸除升力压实机轮 + 开启双发反推 [T] + 机轮刹车 [B]',
      '立刻放手不管滑到跑道尽头',
      '接地后立刻把襟翼收光并关掉主电瓶',
      '拉杆继续让前轮悬空滑完整个跑道',
    ],
    answer: 0,
    explanation: '扰流板卸升力（把飞机重量压在主轮上提升刹车摩擦力）+ 反推气动制动 + 自动/人工液压刹车是现代喷气客机着陆三要素。',
  },
];

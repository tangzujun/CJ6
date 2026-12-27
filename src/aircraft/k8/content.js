export const K8_LESSONS = [
  {
    id: 'k8-lesson-1',
    number: '01',
    title: '从初教-6 到 教-8：迈入喷气式涡扇时代',
    subtitle: '完成初级螺旋桨飞行后，空军飞行学员改装的第一架喷气机！',
    duration: '约 6 分钟',
    demoType: 'overview',
    sections: [
      {
        heading: '洪都 教-8（JL-8 / K-8）：中国喷气飞行员的进阶阶梯',
        points: [
          '在真实航校训练体系中，学员从<strong>初教-6</strong>（活塞螺旋桨初级教练机）放单毕业后，下一步就是改装同为南昌洪都研制的<strong>教-8（JL-8 / K-8）涡扇喷气基础教练机</strong>！',
          '采用<strong>下单翼微后掠角、两侧进气道、阶梯式串列双座气泡座舱</strong>（后座教员视野高出前座，无遮挡观察跑道），最大平飞速度突破 <strong>800 km/h</strong>！',
        ],
      },
      {
        heading: '喷气机与螺旋桨飞机的三大操纵巨变',
        points: [
          '<strong>1. 没有螺旋桨扭转力矩</strong>：涡扇发动机喷出对称高速燃气，起飞和加油门时几乎没有初教-6那种强烈的左偏趋势，滚转和俯仰极其纯粹干净。',
          '<strong>2. 涡扇“推力迟滞（Spool Lag）”</strong>：活塞机一推油门马上有拉力，而涡扇转子（N1%）从低转速慢车加速到 100% 需要 <strong>1.5–3 秒</strong>！因此五边进近严禁把油门收死到慢车，必须带约 55–65% N1 功率下滑。',
          '<strong>3. 极低机体阻力与减速板（Speedbrake）</strong>：喷气机没有大圆盘螺旋桨的风阻刹车效应，收油门也很难慢下来，必须善用机腹<strong>液压减速板（快捷键 H）</strong>快速消速！',
        ],
      },
    ],
    takeaway: '记住喷气机改装三要素：推力有迟滞（提前预判推油门）、无桨盘风阻（靠 H 键减速板消速）、全段空速比初教-6 快近一倍！',
  },
  {
    id: 'k8-lesson-2',
    number: '02',
    title: '高速空气动力学与后掠翼失速特性',
    subtitle: '翼载荷翻倍（3700 kg）：理解更高的失速速度与大迎角能量管理',
    duration: '约 7 分钟',
    demoType: 'axes',
    sections: [
      {
        heading: '高翼载荷下的速度与能量意识',
        points: [
          '教-8 正常训练重量约 <strong>3700 kg</strong>（是初教-6 的 2.6 倍），但机翼面积同样为 <strong>17 m²</strong>！这意味着必须靠更高的空速才能产生足够升力。',
          '干净构型失速速度约 <strong>175 km/h</strong>（初教-6 已经处于最佳爬升速度了！），放全襟翼失速速度约 <strong>155 km/h</strong>。',
          '高速大坡度急转弯时过载（G 值）迅速飙升，失速速度随过载平方根急剧增大，务必关注迎角（AoA < 15°）与 G 值！',
        ],
      },
    ],
    takeaway: '教-8 的生命线是能量（空速+高度）：五边绝不低于 200 km/h，转弯压坡度同时适当补油门维持能量！',
  },
  {
    id: 'k8-lesson-3',
    number: '03',
    title: '涡扇发动机监控：N1% 转速、EGT 排气温度与减速板',
    subtitle: '告别进气压力与变距杆，读懂现代喷气发动机的双核心指标',
    duration: '约 6 分钟',
    demoType: 'engine',
    sections: [
      {
        heading: '涡扇发动机只需一根油门杆（单杆操纵）',
        points: [
          '<strong>N1 风扇转速表（0 – 105%）</strong>：涡扇前端大风扇的转速百分比，直接对应喷气推力大小。地面慢车约 <strong>30%</strong>，巡航 <strong>78–85%</strong>，起飞满推力 <strong>100%</strong>。',
          '<strong>EGT 排气温度表（°C）</strong>：涡轮后燃气温度，是喷气机的“体温计”。正常范围 <strong>420–680°C</strong>，起动瞬间或超负荷不得超过 <strong>735°C 红线</strong>（谨防热起动烧毁涡轮叶片）！',
          '<strong>液压减速板（Speedbrake）</strong>：位于机腹，打开后不改变升力但大幅增加阻力，是下高、三边消速至 350 km/h 放轮限速的神器；五边复飞时务必记得收起！',
        ],
      },
    ],
    takeaway: '喷气机看表口诀：推力大小看 N1%，安全红线盯 EGT，快了开减速板（H），复飞先收减速板！',
  },
  {
    id: 'k8-lesson-4',
    number: '04',
    title: '喷气机高速起落航线（600 米航线高度）',
    subtitle: '掌握教-8 关键速度节点：185 抬头、320 爬升、开减速板消速、215 五边进近',
    duration: '约 7 分钟',
    demoType: 'pattern',
    sections: [
      {
        heading: '教-8 标准五边起落程序',
        points: [
          '<strong>一边起飞</strong>：确认减速板收起、起飞襟翼 15°，推满油门至 <strong>100% N1</strong>；滑跑至 <strong>185 km/h</strong> 柔和拉杆抬头，<strong>200 km/h</strong> 离地；正爬升立刻收轮、收襟翼，加速至 <strong>320 km/h</strong> 强劲爬升！',
          '<strong>三边下风（350–450 km/h → 消速）</strong>：收小油门至 55% N1，若空速高于 350 km/h 可<strong>打开减速板 [H]</strong> 消速；低于 <strong>350 km/h</strong> 放下起落架查三绿。',
          '<strong>四边底边</strong>：空速低于 <strong>300 km/h</strong> 放下着陆襟翼（35°），保持约 <strong>250 km/h</strong> 转入五边。',
          '<strong>五边最后进近</strong>：收起减速板，带约 60% N1 油门保持 <strong>215 km/h</strong> 稳定对准 PAPI 两白两红（切忌收死油门以防涡扇迟滞！）；距地 5–8 米柔和拉平收慢车，约 <strong>180 km/h</strong> 主轮接地并刹停！',
        ],
      },
    ],
    takeaway: '牢记教-8 速度链：185 抬头 → 200 离地 → 320 爬升 → 350 以下放轮 → 300 以下放襟翼 → 215 五边带油门进近 → 180 接地！',
  },
];

export const K8_COCKPIT_ITEMS = [
  {
    id: 'asi', type: 'gauge', category: 'flight', name: '高速空速表 (0-850)', enName: 'High-Speed ASI (km/h)',
    summary: '量程高达 850 km/h 的喷气教练机公制空速表。',
    normalRange: '离地 200 | 爬升 320 | 巡航 450–550 | 五边 215 km/h',
    limits: '失速 155–175 | 放襟翼 ≤300 | 放轮 ≤350 | 红线 Vne 800 km/h',
    tip: '所有速度都比初教-6 快了近 70–200 km/h，切忌按螺旋桨飞机的慢速习惯拉平！',
  },
  {
    id: 'ai', type: 'gauge', category: 'flight', name: '全姿态地平仪', enName: 'Adi Attitude Director',
    summary: '大视野喷气机姿态指引地平仪，支持大坡度机动与特技飞行姿态判读。',
    normalRange: '起飞初始仰角 +10°~+12°；高速转弯坡度 30°~45°',
    limits: '五边进近仰角约 +3°~+5°，严防低空擦尾',
    tip: '教-8 推重比大，起飞拉起后可稳定保持 10° 以上仰角快速爬升。',
  },
  {
    id: 'alt', type: 'gauge', category: 'flight', name: '气压高度表 (m)', enName: 'Barometric Altimeter (m)',
    summary: '公制高度表，教-8 爬升率极快，几秒钟就能爬升上百米，需密集扫视！',
    normalRange: '训练起落航线 300–600 米；空域特技 2000–5000 米',
    limits: '高速俯冲时严密监控高度余量',
    tip: '改平动作要比初教-6 提前 30–50 米柔和推杆收油门，否则极易冲高！',
  },
  {
    id: 'vsi', type: 'gauge', category: 'flight', name: '升降速度表 (m/s)', enName: 'Vertical Speed (m/s)',
    summary: '监测垂直爬升与下滑速率，喷气机满推力初始爬升率可达 +25 m/s 以上！',
    normalRange: '爬升 +12 ~ +25 m/s；五边下滑 -3.5 ~ -5 m/s',
    limits: '接地下降率控制在 -1.8 m/s 以内',
    tip: '五边速度大，相同 3° 下滑角对应的下降率（约 -3.8 m/s）略大于初教-6。',
  },
  {
    id: 'turn', type: 'gauge', category: 'flight', name: '转弯侧滑仪', enName: 'Turn & Slip Coordinator',
    summary: '监测协调转弯与侧滑角；喷气机无螺旋桨滑流，侧滑球天生更稳。',
    normalRange: '侧滑球居中',
    limits: '侧风进近修正偏流时注意接地前蹬正机头',
    tip: '喷气机高速转弯半径很大，入弯时机要比螺旋桨飞机提前！',
  },
  {
    id: 'hdg', type: 'gauge', category: 'flight', name: '航向罗盘', enName: 'HSI Heading Compass',
    summary: '指示磁航向，帮助在大半径高速五边航线中精准卡住三边/四边切入角。',
    normalRange: '09 跑道起飞航向 090°，三边下风 270°',
    limits: '每次 90° 转弯提前 10°–15° 改出坡度',
    tip: '速度越快转弯惯性越大，提前回杆才能精准卡住航向。',
  },
  {
    id: 'n1', type: 'gauge', category: 'engine', name: '涡扇 N1% 转速表', enName: 'Turbofan N1 RPM (%)',
    summary: '喷气发动机最核心的推力表，显示低压风扇转子占额定满转速的百分比。',
    normalRange: '地面慢车 28–32% | 进近 55–65% | 巡航 78–85% | 起飞 100%',
    limits: '红线 102%；注意低转速区（<50%）推油门有约 2 秒加速迟滞',
    tip: '五边进近保持 N1 在 55% 以上，万一复飞推满油门才能在 1 秒内响应！',
  },
  {
    id: 'egt', type: 'gauge', category: 'engine', name: '排气温度表 (EGT)', enName: 'Exhaust Gas Temp (°C)',
    summary: '监测涡轮后高温燃气温度，开车点火与满推力爬升时必须重点监控。',
    normalRange: '慢车 ~410°C | 巡航 540–610°C | 起飞满推力 ~675°C',
    limits: '红线 735°C！冷舱起动若未达点火转速提前供油会引发“热起动”超温',
    tip: '喷气机飞行员开车时眼睛死盯 EGT，一旦异常飙升必须立刻切断高压燃油阀！',
  },
  {
    id: 'fuel_oil', type: 'gauge', category: 'engine', name: '燃油量与滑油压力表', enName: 'Fuel & Oil Pressure',
    summary: '显示机内航空煤油剩余百分比与涡扇轴承润滑油压。',
    normalRange: '滑油压正常绿区；航煤余量 ≥ 20% 返航',
    limits: '涡扇耗油率远高于活塞机，时刻关注余油',
    tip: '教-8 内油约 780 kg，使用 3 号喷气燃料（航空煤油）而非航空汽油。',
  },
  {
    id: 'volts_amps', type: 'gauge', category: 'controls', name: '直流汇流条电源表', enName: '28V DC Bus Meter',
    summary: '监测 28V 电瓶与主发电机供电电压，保障起动电机与航电液压阀工作。',
    normalRange: '电瓶 24V；发电机并网 28V',
    limits: '低于 22V 无法驱动涡扇电起动器',
    tip: '开车第一步先接通主电瓶检查汇流条电压 ≥ 24V。',
  },
  {
    id: 'battery', type: 'control', category: 'controls', name: '主电瓶开关', enName: 'Master Battery Switch',
    summary: '接通全机 24V 蓄电池电源，点亮座舱仪表与起落架信号灯。',
    normalRange: '冷舱开车第一步打开（ON）',
    limits: '关车离机后关闭',
    tip: '涡扇冷舱电起动必须先接通主电瓶。',
  },
  {
    id: 'fuelvalve', type: 'control', category: 'engine', name: '高压燃油关断阀', enName: 'HP Fuel Shutoff Cock',
    summary: '控制向涡扇燃烧室喷射高压航空煤油的总阀门。',
    normalRange: '起动与飞行全程打开（OPEN）',
    limits: '发动机火警或关车时关闭（CUTOFF）立即断油熄火',
    tip: '配合高能点火电嘴开关将雾化航煤在燃烧室内点燃。',
  },
  {
    id: 'magneto', type: 'control', category: 'engine', name: '高能点火电嘴开关', enName: 'High-Energy Igniters',
    summary: '喷气机没有活塞磁电机，而是使用双路高能电火花塞在起动和恶劣天气下持续打火。',
    normalRange: '开车前打到双路点火（A+B）；空中停车重起动时必须接通',
    limits: '置于 OFF 位时无法冷舱起动点燃燃烧室',
    tip: '点击切换至双路点火（A+B）后再按涡扇起动按钮。',
  },
  {
    id: 'speedbrake', type: 'control', category: 'controls', name: '机腹液压减速板 [H]', enName: 'Hydraulic Speedbrake',
    summary: '喷气教练机专属气动减速利器！向下张开阻流板快速消耗多余空速。',
    normalRange: '下高与三边消速时打开（EXTEND）；起飞与五边复飞必须收起（RETRACT）',
    limits: '带着减速板强行起飞会严重恶化爬升性能！',
    tip: '模拟飞行中按键盘 [H] 键或点击右侧按钮即可秒开/秒收减速板！',
  },
];

export const K8_PROCEDURES = [
  {
    id: 'k8-cold-start',
    title: '科目 3.1：涡扇发动机冷舱起动程序',
    subtitle: '掌握喷气机标准开车流程：主电瓶→高压燃油阀→双路高能点火→起动机带转监控 EGT→并网发电',
    preset: 'cold_dark',
    steps: [
      {
        id: 'bat', target: 'battery', title: '打开主电瓶开关（Battery ON）',
        detail: '接通 24V 直流汇流条，确认起落架三绿灯亮、电压表正常。',
        check: (s) => s.batteryOn === true,
      },
      {
        id: 'fuel', target: 'fuelvalve', title: '打开高压燃油关断阀（HP Fuel OPEN）',
        detail: '接通航空煤油增压供油管路。',
        check: (s) => s.fuelValveOn === true,
      },
      {
        id: 'ign', target: 'magneto', title: '接通双路高能点火器（切至 A+B 双点火）',
        detail: '连续点击点火开关切至 A+B 双路高能打火状态。',
        check: (s) => s.magneto === 3,
      },
      {
        id: 'idle_thr', target: 'throttle', title: '油门杆推至慢车点火位（8% – 18%）',
        detail: '切勿推太大油门以防“热起动”导致 EGT 超温！保持 10–15% 即可。',
        check: (s) => s.throttle >= 0.08 && s.throttle <= 0.22,
      },
      {
        id: 'start', target: 'starter', title: '按下涡扇电起动按钮（START），监控 N1% 与 EGT',
        detail: '起动电机带动转子加速，燃烧室点火轰鸣，观察 N1 稳定至 ~30% 慢车且 EGT 不超 735°C！',
        check: (s) => s.engineRunning === true && s.n1Pct >= 24,
      },
      {
        id: 'gen', target: 'generator', title: '打开主直流发电机（Generator ON）',
        detail: '确认汇流条电压升至 28.1V，涡扇冷舱开车圆满完成！',
        check: (s) => s.engineRunning && s.generatorOn === true,
      },
    ],
  },
  {
    id: 'k8-takeoff-cfg',
    title: '科目 3.2：喷气机起飞前构型与大推力试车',
    subtitle: '进跑道前铁律：确认减速板收起、设起飞襟翼 15°、踩刹车检查 85% N1 推力与 EGT',
    preset: 'runup_ready',
    steps: [
      {
        id: 'sb_retract', target: 'speedbrake', title: '收起机腹液压减速板（Speedbrake RETRACT）',
        detail: '当前地面检查后减速板仍在展开位，起飞前必须收起！',
        check: (s) => s.speedbrake === 0,
      },
      {
        id: 'flap_to', target: 'gearflap', title: '设置襟翼至第一档：起飞位（15°）',
        detail: '点击着陆襟翼开关切至“起飞 (15°)”，缩短喷气机起飞滑跑距离。',
        check: (s) => s.flapDetentIdx === 1,
      },
      {
        id: 'brake_hold', target: 'brake', title: '踩紧液压刹车（Brake ON）',
        detail: '准备执行喷气机静态大推力试车。',
        check: (s) => s.brake >= 0.8,
      },
      {
        id: 'spool_85', target: 'throttle', title: '推油门检查涡扇响应：N1 达到 80% 以上',
        detail: '体会涡扇转子约 1.8 秒的加速过程，确认 EGT 处于绿区。',
        check: (s) => s.brake >= 0.8 && s.n1Pct >= 80,
      },
      {
        id: 'back_idle', target: 'throttle', title: '收油门回慢车（≤ 15%），确认三绿灯',
        detail: '试车合格，松刹车即可推满 100% N1 呼啸升空！',
        check: (s) => s.throttle <= 0.15 && s.gearPos >= 0.99 && s.flapDetentIdx === 1 && s.speedbrake === 0,
      },
    ],
  },
  {
    id: 'k8-fast-approach',
    title: '科目 3.3：高速下风消速与着陆构型建立',
    subtitle: '模拟 430 km/h 高速切入三边：收油门+开减速板消速→350以下放轮→300以下全襟翼→收减速板备复飞',
    preset: 'cpt_approach',
    steps: [
      {
        id: 'open_sb', target: 'speedbrake', title: '打开机腹减速板（Speedbrake EXTEND）并收小油门',
        detail: '当前空速高达 430 km/h 远超放轮限速（350 km/h），立刻开减速板并把油门收至 ≤ 35%！',
        check: (s) => s.speedbrake === 1 && s.throttle <= 0.35,
      },
      {
        id: 'wait_345', target: 'throttle', title: '等待空速消减至 345 km/h 以下',
        detail: '观察空速表在减速板强大气动阻力下迅速回落至安全放轮速度内。',
        check: (s) => s.iasKmh <= 345,
      },
      {
        id: 'gear_dn', target: 'gearflap', title: '放下起落架，确认三绿灯全亮',
        detail: '点击起落架手柄放下主轮与前轮，等待锁定。',
        check: (s) => s.gearHandle === 1 && s.gearPos >= 0.99,
      },
      {
        id: 'flaps_ldg', target: 'gearflap', title: '空速低于 295 km/h 后，将襟翼切至着陆位（35°）',
        detail: '连续点击襟翼开关切至“着陆 (35°)”。',
        check: (s) => s.iasKmh <= 295 && s.flapDetentIdx === 2,
      },
      {
        id: 'close_sb_55', target: 'speedbrake', title: '收起减速板，补油门至 50%–65% 建立稳定五边推力',
        detail: '关键习惯：五边收起减速板并保持约 55–60% 油门，克服涡扇加速迟滞随时准备复飞！',
        check: (s) => s.speedbrake === 0 && s.throttle >= 0.45 && s.throttle <= 0.72 && s.gearPos >= 0.99,
      },
    ],
  },
];

export const K8_QUIZ = [
  {
    id: 'kq1',
    question: '在空军飞行员培养体系中，从初教-6 改装到教-8（K-8）最核心的动力跨越是？',
    options: [
      '从活塞螺旋桨发动机跨越到涡轮风扇（Turbofan）喷气发动机',
      '从单发活塞机跨越到四发重型轰炸机',
      '从喷气机倒退回人力滑翔机',
      '动力系统完全一样，只是涂装变了',
    ],
    answer: 0,
    explanation: '教-8 配装涡轮风扇喷气发动机，让学员掌握高速气动、涡扇推力迟滞管理与减速板使用。',
  },
  {
    id: 'kq2',
    question: '为什么喷气式教练机在五边最后进近时，严禁长期把油门完全收死在慢车位？',
    options: [
      '因为收慢车会导致无线电断电',
      '因为涡扇转子从慢车（~30% N1）加速到满推力有 1.5–3 秒“推力迟滞”，遇紧急复飞或下沉来不及救场',
      '因为收慢车会自动弹出减速伞',
      '因为慢车会导致起落架自动收起',
    ],
    answer: 1,
    explanation: '涡扇发动机低转速区加速较慢，保持 55–65% N1 带功率下滑能让发动机在需要复飞时 1 秒内迅速爆发推力。',
  },
  {
    id: 'kq3',
    question: '教-8 座舱仪表板上用来直接指示涡扇发动机推力大小的核心仪表是？',
    options: ['进气压力表（mmHg）', 'N1 风扇转速百分比表（0–105%）', '冷气双针压力表', '鱼鳞片开度表'],
    answer: 1,
    explanation: '涡扇发动机没有活塞进气歧管压力表，主要通过低压风扇转速百分比（N1%）直接反映推力。',
  },
  {
    id: 'kq4',
    question: '冷舱起动涡扇发动机时，飞行员必须死盯哪块温度表，防止“热起动（Hot Start）”烧毁涡轮叶片？',
    options: ['汽化器温度表', '座舱空调温度表', 'EGT（排气温度表，红线 735°C）', '轮胎温度表'],
    answer: 2,
    explanation: 'EGT（Exhaust Gas Temperature）反映涡轮后燃气温度，若起动时供油过猛导致超温必须立即切断高压燃油阀。',
  },
  {
    id: 'kq5',
    question: '教-8 以 430 km/h 高速进入三边下风边，需要快速降速至 350 km/h 放起落架限速以下，最有效的操作是？',
    options: [
      '收小油门并打开机腹液压减速板（Speedbrake [H]）',
      '直接超速强行放起落架和全襟翼',
      '关掉发动机空中滑翔',
      '打开座舱盖兜风减速',
    ],
    answer: 0,
    explanation: '喷气机机体极其流线干净、缺少螺旋桨桨盘风阻，机腹液压减速板是安全快速消速的标准装备。',
  },
  {
    id: 'kq6',
    question: '与初教-6（离地约 128 km/h，五边 150 km/h）相比，教-8 典型的离地速度与五边进近速度约为？',
    options: [
      '离地 80 km/h，五边 90 km/h',
      '离地约 200 km/h，五边进近约 215 km/h',
      '离地 500 km/h，五边 600 km/h',
      '与初教-6 完全相同',
    ],
    answer: 1,
    explanation: '教-8 翼载荷是初教-6 的 2.6 倍，185 km/h 抬头、200 km/h 离地、215 km/h 五边进近、180 km/h 接地。',
  },
  {
    id: 'kq7',
    question: '在教-8 上加油门起飞滑跑时，方向舵脚蹬的感觉与初教-6 相比有什么显著差异？',
    options: [
      '没有螺旋桨滑流和反扭力矩，机头直线保持更纯粹平稳',
      '向左偏航力矩比初教-6 大十倍',
      '喷气机起飞不能用脚蹬',
      '必须全程踩死左刹车滑跑',
    ],
    answer: 0,
    explanation: '涡扇喷气发动机消除螺旋桨左偏效应（P-factor 与滑流扭转），直线加速非常稳定。',
  },
  {
    id: 'kq8',
    question: '教-8 放下起落架与放下襟翼的最大允许速度（限速）分别是？',
    options: [
      '放轮 ≤ 350 km/h，放襟翼 ≤ 300 km/h',
      '放轮 ≤ 150 km/h，放襟翼 ≤ 120 km/h',
      '放轮 ≤ 800 km/h，放襟翼 ≤ 800 km/h',
      '固定起落架无须放轮',
    ],
    answer: 0,
    explanation: '三边消速至 350 km/h 以下放起落架查三绿，300 km/h 以下分档放襟翼。',
  },
  {
    id: 'kq9',
    question: '五边进近一旦决定复飞（Go-Around），除了柔和推满油门至 100% N1 并建立爬升姿态外，还必须立刻确认什么？',
    options: [
      '立刻确认机腹减速板已收起（RETRACT），正爬升后收轮收襟翼',
      '立刻打开减速板增加阻力',
      '立刻关闭主发电机',
      '立刻切断高压燃油阀',
    ],
    answer: 0,
    explanation: '带着张开的减速板复飞会严重损失爬升率，复飞推满油门同时必须第一时间收起减速板！',
  },
  {
    id: 'kq10',
    question: '万一在教-8 高空飞行中遭遇发动机空中停车特情，飞行员的第一反应应当是？',
    options: [
      '死命拉杆把空速拉到 100 km/h',
      '立即推杆维持最佳滑翔空速（约 250–270 km/h）保住升力与能量，对准跑道或尝试空中重起动',
      '打开减速板尽快掉高度',
      '关闭主电瓶放弃操纵',
    ],
    answer: 1,
    explanation: '喷气机滑翔比虽不如滑翔机，但只要第一时间收起减速板、维持 260 km/h 最佳滑翔速度，仍拥有可观的无动力滑翔迫降距离！',
  },
];

export const A320_LESSONS = [
  {
    id: 'a320-lesson-1',
    number: '01',
    title: '认识空客 A320 系列：数字电传操纵（FBW）与侧杆革命',
    subtitle: '零基础读懂空客如何改写民航历史：面前没有驾驶盘、可以放开小桌板吃饭的现代驾驶舱！',
    duration: '约 6 分钟',
    demoType: 'overview',
    sections: [
      {
        heading: '改变民航格局的数字电传先锋（61 吨级 · A320ceo / A320neo）',
        points: [
          '空客 A320 系列是人类第一款全面采用<strong>数字电传操纵（Digital Fly-By-Wire, FBW）</strong>的民航干线客机，与波音 737 并称全球单通道干线双雄！',
          '取消了笨重的中央机械驾驶盘，改为正副驾驶外侧扶手处的<strong>电子侧杆（Sidestick）</strong>——飞行员推拉侧杆并不是直接拉钢索，而是向飞行控制计算机（ELAC/SEC）发送<strong>“我想要多少过载（G）或滚转率”</strong>的指令！',
        ],
      },
      {
        heading: '正常法则（Normal Law）下的三大神级安全保护',
        points: [
          '<strong>1. 全程自动俯仰配平（Auto-Trim）</strong>：无论加减油门还是收放襟翼，只要你松开侧杆，计算机<strong>自动调节水平安定面保持当前航迹稳定</strong>，飞行员平时根本不需要动手打配平轮！',
          '<strong>2. 坡度角保护（Bank Protection）</strong>：松杆最多保持 <strong>33°</strong> 坡度；即便把侧杆死推到底，飞机最大坡度也被严格锁定在 <strong>67°</strong> 绝不会扣翻！',
          '<strong>3. 迎角与 Alpha-Floor 防失速保护</strong>：在正常法则下，即便你把侧杆拉死到底，计算机也绝不允许迎角越过失速红线，还会自动触发 <strong>A.FLOOR（自动输出满额 TOGA 复飞推力）</strong>救起飞机！',
        ],
      },
    ],
    takeaway: '在本系统模拟飞行中，开启【辅助:开】即可真实体验空客 A320 正常法则（自动配平 + Alpha-Floor 自动满推力防失速）；关闭则切入【直接法则 Direct Law】纯手动飞行！',
  },
  {
    id: 'a320-lesson-2',
    number: '02',
    title: '侧杆“松杆即保持航迹”操纵法则与直接法则对比',
    subtitle: '改掉开小飞机和波音“一直拉着杆”的习惯：学会空客“点到即止”的精准指尖操控',
    duration: '约 7 分钟',
    demoType: 'axes',
    sections: [
      {
        heading: '如何正确使用空客侧杆（Sidestick）？',
        points: [
          '<strong>俯仰是“1G 航迹保持”</strong>：把机头放到想要的仰角（如 +5°）后<strong>立刻松手回中</strong>，飞控计算机会自动对抗气流和速度变化，帮你死死钉在 +5° 轨迹上！只有降落到 <strong>50 ft 以下进入拉平法则（Flare Mode）</strong>时，计算机才会轻微下压机头，让你找回传统飞机柔和向后带杆接地的手感！',
          '<strong>双侧杆不机械联动</strong>：注意左座机长和右座副驾驶不能同时乱扳侧杆（会触发“DUAL INPUT 双重输入”语音警告），必须按侧杆红色接管按钮明确操纵权！',
        ],
      },
    ],
    takeaway: '空客侧杆秘诀：推拉到位就松手，计算机自动帮你配平锁姿态；50 ft 以下听到“RETARD”再柔和带杆拉平收油门！',
  },
  {
    id: 'a320-lesson-3',
    number: '03',
    title: '暗舱原则、FADEC 一键全自动开车与卡位推力手柄',
    subtitle: '为什么空客飞行员飞全程几乎不用推拉油门杆？揭秘 IDLE / CL / FLX / TOGA 四大卡位',
    duration: '约 7 分钟',
    demoType: 'engine',
    sections: [
      {
        heading: '头顶板“暗舱原则（Dark Cockpit）”与 FADEC 全自动起动',
        points: [
          '空客头顶板所有正常接通的按钮都是<strong>全黑熄灭</strong>的——“没有白灯/琥珀灯亮就代表全机一切正常”！',
          '<strong>FADEC 一键傻瓜式开车</strong>：相比波音 737 需要手动看 N2 转速提手柄点火，空客起动好尾部 APU 后，只需把发动机方式旋钮拧到 <strong>IGN/START</strong>，再直接合上<strong>主电门（ENG MASTER ON）</strong>——FADEC 电脑全程自动控制引气、点火、防超温保护！',
        ],
      },
      {
        heading: '不随动的卡位推力手柄（Thrust Detents）',
        points: [
          '空客油门杆在自动油门（A/THR）工作时<strong>不会自己前后移动</strong>，而是固定在几个机械卡槽（Detents）里：',
          '• <strong>0%（IDLE 慢车位）</strong>：着陆拉平听到经典的<strong>“RETARD! RETARD!”</strong>语音提示时拉回此位；',
          '• <strong>75%（CL 爬升/自动油门工作卡位）</strong>：起飞爬升过减推力高度后拉回 CL 卡位，此后<strong>全程巡航和五边进近都不再碰油门杆</strong>，由 A/THR 自动控速；',
          '• <strong>90%（FLX/MCT 灵活减推力起飞位）</strong> & <strong>100%（TOGA 最大起飞/复飞位）</strong>！',
        ],
      },
    ],
    takeaway: '空客动力哲学：APU 引气 + FADEC 全自动点火；起飞推 FLX/TOGA，升空拉回 CL 卡位，落地听见 RETARD 收回 IDLE 开 [T] 反推！',
  },
  {
    id: 'a320-lesson-4',
    number: '04',
    title: '空客襟翼构型（1+F / 2 / 3 / FULL）与“RETARD”标准着陆',
    subtitle: '掌握 A320 核心海里速度：136 抬头、CONF 1+F 起飞、CONF FULL 138 kt 五边与反推刹停',
    duration: '约 6 分钟',
    demoType: 'pattern',
    sections: [
      {
        heading: 'A320 标准五边构型顺序',
        points: [
          '<strong>起飞（CONF 1+F）</strong>：设起飞构型 1+F，先推至 50% N1 稳定，再推入 <strong>FLX 或 TOGA（100%）</strong>；<strong>136 kt（Vr）</strong> 柔和拉侧杆至 +12°~+15° 离地，正爬升收起落架，加速过 S 速度收光襟翼至 <strong>CONF 0（220–250 kt）</strong>。',
          '<strong>三边下高消速（减速板 [H]）</strong>：空速低于 215 kt 放 <strong>CONF 1</strong>，低于 200 kt 放 <strong>CONF 2</strong>。',
          '<strong>四边 / 五边（放轮 → CONF 3 → CONF FULL · 138 kt）</strong>：放下起落架确认三绿三角，依次放至 <strong>CONF FULL（全襟翼）</strong>，保持 <strong>138 kt（Vapp）</strong> 稳定切入 3° PAPI 下滑道。',
          '<strong>20 ft “RETARD”与反推 [T]</strong>：距地约 30 ft 柔和微带侧杆减小下降率，20 ft 将推力手柄完全拉回 IDLE 慢车，<strong>128 kt</strong> 主轮接地！立即按 <strong>[T] 开启反推（REV GREEN）</strong> 与 <strong>[H] 地面扰流板</strong> 稳稳刹停！',
        ],
      },
    ],
    takeaway: '牢记空客 A320 关键节点：CONF 1+F 起飞 → 136 kt 抬头 → 三边 CONF 1/2 → 四边放轮 CONF 3/FULL → 五边 138 kt → 20ft 收慢车接地开 [T] 反推！',
  },
];

export const A320_COCKPIT_ITEMS = [
  {
    id: 'asi', type: 'gauge', category: 'flight', name: 'PFD 空速带 / 空速表 (0-400kt)', enName: 'Airspeed Scale (0-400 kt)',
    summary: '指示海里空速及保护边界（Vls 最小可选速度、Alpha Prot 迎角保护带、Vmo 350 kt 红黑格线）。',
    normalRange: 'Vr 136 kt | 爬升 220–250 kt | 巡航 290–320 kt | 五边 138 kt',
    limits: '最大操作速度 Vmo 350 kt | 放轮 ≤250 kt | 襟翼 ≤215 kt',
    tip: '在空客正常法则下，若速度掉进大迎角保护区，系统会自动激活 A.FLOOR 推满 TOGA 推力防失速！',
  },
  {
    id: 'ai', type: 'gauge', category: 'flight', name: '电传姿态与包线指示 (PFD)', enName: 'FBW Attitude & Flight Path',
    summary: '显示俯仰、滚转坡度及飞行路径矢量（俗称“小鸟 Bird / FPV”）。表盘边缘有绿色的 = 号代表 ±67° 坡度保护极限。',
    normalRange: '松杆保持 ≤33° 坡度；俯仰保护范围 -15° ~ +30°',
    limits: '正常法则下飞控计算机自动阻止超过包线边界',
    tip: '把侧杆松开回中，观察飞机如何靠自动配平稳稳锁住当前姿态！',
  },
  {
    id: 'alt', type: 'gauge', category: 'flight', name: '气压高度表 (ft)', enName: 'Barometric Altimeter (ft)',
    summary: '英尺气压高度表，最后进近阶段联动无线电高度表触发 50/40/30/20/RETARD 语音报高。',
    normalRange: '本场五边训练 1500–2000 ft AGL',
    limits: '1000 ft 建立稳定进近着陆构型',
    tip: '20 ft 是空客飞行员把推力手柄拉回 IDLE 慢车的标志性高度。',
  },
  {
    id: 'vsi', type: 'gauge', category: 'flight', name: '垂直速度表 (fpm)', enName: 'Vertical Speed (×100 fpm)',
    summary: '监测爬升与下降率，超速下沉时会变琥珀色提醒飞行员修正。',
    normalRange: '起飞爬升 +1800 ~ +2800 fpm；五边 138 kt 标准下滑约 -680 fpm',
    limits: '低空下降率严禁超过 -1000 fpm',
    tip: '138 kt × 5 ≈ 690 fpm，配合 PAPI 两白两红非常容易稳住下滑道。',
  },
  {
    id: 'turn', type: 'gauge', category: 'flight', name: '侧滑标 (Beta Target)', enName: 'Sideslip / Beta Indicator',
    summary: '空客电传方向舵自动协调转弯，正常双发飞行时几乎无需踩脚蹬（脚放地板上即可）！',
    normalRange: '全程自动协调居中',
    limits: '仅在地面滑行、起飞滑跑及侧风接地脱偏流（De-crab）时使用脚蹬',
    tip: '这就是空客飞行员常说的：“离地收轮后双脚退回地板，直到短五边拉平前才踩回脚蹬！”',
  },
  {
    id: 'hdg', type: 'gauge', category: 'flight', name: '导航显示罗盘 (ND)', enName: 'Navigation Display Compass',
    summary: '指示磁航向与航路点方位。',
    normalRange: '09 跑道航向 090°',
    limits: '标准航线坡度 25°',
    tip: '电传滚转率恒定干脆，卡航向非常精准。',
  },
  {
    id: 'n1', type: 'gauge', category: 'engine', name: 'ECAM 双发 N1% 推力表', enName: 'ECAM Engine N1 (%)',
    summary: '上 ECAM 显示屏核心推力参数（CFM56-5B / LEAP-1A 风扇转速百分比）。',
    normalRange: '慢车 ~21% | 五边 ~55% | CL 爬升 ~88% | TOGA ~100%',
    limits: 'FADEC 全权限数字电子控制自动防止超转（N1 绝不会越过红线！）',
    tip: '起飞口诀：“50% N1 稳定，推 FLX / TOGA！”',
  },
  {
    id: 'egt', type: 'gauge', category: 'engine', name: 'ECAM 排气温度表 (EGT)', enName: 'ECAM Exhaust Gas Temp (°C)',
    summary: '监测涡轮排气温度；冷舱自动起动时 FADEC 若检测到 EGT 异常升温会自动断油重起保护涡轮！',
    normalRange: '慢车 ~400°C | 巡航 ~570°C | TOGA ~690°C',
    limits: '起动红线 725°C',
    tip: '即使 FADEC 有自动保护，飞行员在开车时仍需履行交叉监控职责。',
  },
  {
    id: 'fuel_oil', type: 'gauge', category: 'engine', name: '机翼航煤与滑油监控', enName: 'ECAM Fuel On Board (FOB)',
    summary: '实时显示机上总燃油（FOB）百分比与发动机滑油压力/温度。',
    normalRange: '最大载油约 19 吨，油压绿区正常',
    limits: '低油量触发 ECAM 琥珀色警戒',
    tip: 'A320neo 换装新一代大涵道比发动机与鲨鱼鳍小翼后比早期型省油 15% 以上。',
  },
  {
    id: 'volts_amps', type: 'gauge', category: 'controls', name: '头顶板双电瓶与电网表', enName: 'BAT 1+2 / AC Bus',
    summary: '监测 BAT 1 & 2（28V DC）以及 APU GEN / ENG GEN（115V AC）供电状态。',
    normalRange: '电瓶 ≥25.5V；APU 或双发供电 28.1V',
    limits: '遵循头顶板“暗舱原则”，全黑无故障灯即为正常',
    tip: '冷舱第一步：接通 BAT 1 & 2，随后起动 APU MASTER + APU START。',
  },
  {
    id: 'apu', type: 'control', category: 'controls', name: 'APU 主电门与引气 (APU BLEED)', enName: 'APU Master, Start & Bleed',
    summary: '一键起动尾部 APU 并接通 APU BLEED 引气，为客舱空调和 FADEC 主发自动起动提供气源与电源。',
    normalRange: '冷舱开车打开电瓶后开启（AVAIL & BLEED ON）',
    limits: '未开启 APU 引气时主发无法干冷转点火',
    tip: '等待 APU AVAIL 绿灯亮起并打开引气后，即可一键自动起动双发！',
  },
  {
    id: 'speedbrake', type: 'control', category: 'controls', name: '减速板 / 地面扰流板 [H]', enName: 'Speedbrake & Ground Spoilers',
    summary: '空中拉出一半至全开用于快速下高减速；着陆前预位后主轮接地瞬间全部弹起刹住飞机！',
    normalRange: '高空/三边消速展开；CONF FULL 全襟翼时空客逻辑自动限制/禁止飞行减速板！',
    limits: '带减速板加油门时上 ECAM 会闪烁琥珀色 SPEED BRK 提醒收起',
    tip: '按 [H] 键即可切换减速板，配合机外视角 [C] 清晰可见翼上扰流板动作。',
  },
  {
    id: 'reverser', type: 'control', category: 'controls', name: '反推卡位 [T] (REV)', enName: 'Thrust Reversers (REV GREEN)',
    summary: '落地拉回 IDLE 后拉起反推锁扣进入 REV 最大反推，将外涵道气流向前折返强力减速。',
    normalRange: '主轮接地按 [T] 开启（REV），70 kt 开始收小，滑行速度退出反推',
    limits: '仅限主轮压缩减震支柱接地后解锁开启',
    tip: '结合 [T] 反推与 [B] 自动/人工刹车，61 吨客机也能稳稳停在跑道中段！',
  },
];

export const A320_PROCEDURES = [
  {
    id: 'a320-fadec-start',
    title: '科目 3.1：空客 A320 暗舱通电与 FADEC 全自动开车',
    subtitle: '对比波音 737 手动提手柄，体验空客现代化的电瓶 → APU 引气 → ENG MODE IGN/START → 一键全自动点火！',
    preset: 'cold_dark',
    steps: [
      {
        id: 'bat12', target: 'battery', title: '按入头顶板【BAT 1 & BAT 2 双电瓶电门 ON】',
        detail: '接通 28V 直流汇流条，唤醒 ECAM 显示器。',
        check: (s) => s.batteryOn === true,
      },
      {
        id: 'apu_avail', target: 'apu', title: '开启【APU 主电门与 APU BLEED 引气】',
        detail: '尾部 APU 自动点火供电，并输出高压引气至主发动机起动管路。',
        check: (s) => s.apuOn === true,
      },
      {
        id: 'tk_pumps', target: 'fuelvalve', title: '按入头顶板全部 6 台【燃油泵 FUEL PUMPS ON】（暗舱熄灯）',
        detail: '接通中央与左右大翼供油增压泵。',
        check: (s) => s.fuelValveOn === true,
      },
      {
        id: 'mode_ign', target: 'magneto', title: '将中央台【发动机方式选择电门拧至 IGN/START】',
        detail: '通知 FADEC 电脑进入自动起动逻辑，下 ECAM 自动切换至发动机页面。',
        check: (s) => s.magneto === 3,
      },
      {
        id: 'eng_master', target: 'starter', title: '合上【ENG MASTER 1 & 2 主电门】触发 FADEC 全自动起动',
        detail: '无需手动干预供油时机！FADEC 自动引气带转、22% N2 喷油点火、监控 EGT 稳定至 ~21% N1 慢车！',
        check: (s) => s.engineRunning === true && s.n1Pct >= 19,
      },
      {
        id: 'gen_norm', target: 'generator', title: '确认【双发交流发电机 GEN 1 & 2 在线供电】',
        detail: '头顶板实现完美“暗舱（无白灯/琥珀灯）”，空客 A320 已准备好滑出！',
        check: (s) => s.engineRunning && s.generatorOn === true,
      },
    ],
  },
  {
    id: 'a320-takeoff-cfg',
    title: '科目 3.2：空客起飞构型（CONF 1+F）与“50% N1 → FLX/TOGA”',
    subtitle: '演练空客起飞前 ECAM T.O CONFIG 检查：收减速板、设襟翼 1+F、踩刹车验证 50% N1 对称加速',
    preset: 'runup_ready',
    steps: [
      {
        id: 'sb_ret', target: 'speedbrake', title: '确认减速板手柄推回【RET 收起位】',
        detail: '消除 ECAM 起飞构型琥珀色告警。',
        check: (s) => s.speedbrake === 0,
      },
      {
        id: 'conf_1f', target: 'gearflap', title: '将襟翼手柄拉入第一卡槽：【CONF 1+F（标准起飞）】',
        detail: '点击襟翼开关切至“1+F (标准起飞)”。',
        check: (s) => s.flapDetentIdx === 1,
      },
      {
        id: 'park_on', target: 'brake', title: '旋紧停机刹车手柄（PARK BRK ON）',
        detail: '对准跑道中线执行起飞推力对称性预检。',
        check: (s) => s.brake >= 0.8,
      },
      {
        id: 'n1_50', target: 'throttle', title: '推油门至 50% N1 稳定区间（45% – 62%）',
        detail: '空客 SOP（与波音 40% 略有不同）：空客规定先推至 50% N1 稳定对称，再推入 FLX 或 TOGA 卡位！',
        check: (s) => s.brake >= 0.8 && s.n1Pct >= 45 && s.n1Pct <= 65,
      },
      {
        id: 'to_cfg_ok', target: 'throttle', title: '测试通过（T.O CONFIG NORMAL），收手柄回 IDLE（≤ 12%）',
        detail: '松开停机刹车即可推入 TOGA 卡位，在 136 kt 轻拉侧杆优雅升空！',
        check: (s) => s.throttle <= 0.12 && s.flapDetentIdx === 1 && s.speedbrake === 0 && s.gearPos >= 0.99,
      },
    ],
  },
  {
    id: 'a320-approach',
    title: '科目 3.3：空客消速进近（CONF 1 → 2 → 放轮 → 3 → FULL）',
    subtitle: '严格按空客标准进近顺序建立着陆构型，体会电传自动配平带来的从容稳定',
    preset: 'cpt_approach',
    steps: [
      {
        id: 'sb_decel', target: 'speedbrake', title: '拉出【减速板 Speedbrake】并收小推力（≤ 25%）',
        detail: '从 245 kt 巡航下降速度快速减向绿点速度（Green Dot）！',
        check: (s) => s.speedbrake === 1 && s.throttle <= 0.25,
      },
      {
        id: 'conf_1_2', target: 'gearflap', title: '空速低于 210 kt 后，依次放到【CONF 2】',
        detail: '连续点击襟翼开关切至“CONF 2 (进近)”。',
        check: (s) => s.iasKmh <= 389 && s.flapDetentIdx >= 2,
      },
      {
        id: 'gear_dn', target: 'gearflap', title: '截获下滑道前：放下起落架，确认 ECAM 三绿三角全亮',
        detail: '空客标准动作：CONF 2 → Gear Down → CONF 3 → CONF FULL！',
        check: (s) => s.gearHandle === 1 && s.gearPos >= 0.99,
      },
      {
        id: 'conf_full', target: 'gearflap', title: '空速低于 180 kt 后，切至全着陆构型【CONF FULL】',
        detail: '点击襟翼切至“FULL (全襟翼着陆)”。',
        check: (s) => s.iasKmh <= 333 && s.flapDetentIdx === 4,
      },
      {
        id: 'stow_cl', target: 'speedbrake', title: '收起减速板，将推力手柄置于管理推力区（50%–68%）',
        detail: '着陆检查单全部绿项完成（LDG NO BLUE），稳定 138 kt 五边准备听“RETARD”接地！',
        check: (s) => s.speedbrake === 0 && s.throttle >= 0.45 && s.throttle <= 0.70 && s.flapDetentIdx === 4,
      },
    ],
  },
];

export const A320_QUIZ = [
  {
    id: 'aq1',
    question: '在空客 A320 电传操纵系统（FBW）的“正常法则（Normal Law）”下，飞行员在巡航或转弯后松开侧杆回中，飞机会怎样？',
    options: [
      '立刻失控低头俯冲',
      '飞控计算机自动调节水平安定面完成自动配平（Auto-Trim），稳稳保持当前俯仰航迹与坡度（≤33°）',
      '必须立刻用手去摇配平大轮否则无法平飞',
      '自动关闭两台发动机',
    ],
    answer: 1,
    explanation: '正常法则下侧杆是过载（1G 航迹）与滚转率指令系统，松杆即自动配平锁定轨迹，彻底解放了手动配平工作量。',
  },
  {
    id: 'aq2',
    question: '空客 A320 著名的“Alpha-Floor（迎角平台保护）”在什么情况下触发？触发后会自动做什么？',
    options: [
      '地面停机时自动锁死机轮',
      '空中迎角过大逼近失速边界时自动触发，无论油门杆在什么位置，FADEC 都会自动输出满额 TOGA 复飞推力并抑制抬头防止失速！',
      '巡航超速时自动关掉发动机',
      '自动放下应急氧气面罩',
    ],
    answer: 1,
    explanation: 'Alpha-Floor + 高迎角保护是空客电传安全包线的王牌保护，在本系统开启【辅助:开】拉大迎角时你就能亲眼看到 HUD 弹出 [A.FLOOR!] 自动满推力救场！',
  },
  {
    id: 'aq3',
    question: '空客 A320 头顶面板著名的“暗舱原则（Dark Cockpit Philosophy）”是什么意思？',
    options: [
      '夜间飞行必须关掉所有仪表显示器摸黑盲飞',
      '正常飞行状态下头顶板所有开关按钮均熄灭不亮灯；只有出现异常、断开或需注意时才亮起琥珀色/白色灯光',
      '座舱窗户全部涂黑不看外面',
      '电瓶没电了所以灯不亮',
    ],
    answer: 1,
    explanation: '“无光即正常”让飞行员一眼扫过头顶板就能在 0.5 秒内发现任何异常亮起的故障电门。',
  },
  {
    id: 'aq4',
    question: '在正常法则下，如果飞行员把空客 A320 侧杆向左或向右推死到底不松手，飞机最大滚转坡度会被限制在多少度？松手后会回退到多少度？',
    options: [
      '无限制直接 360° 滚转',
      '最大坡度严格限制在 67°，松手后自动柔和回退并保持在 33°',
      '最大只能压 10° 坡度',
      '最大 90° 刀锋飞行',
    ],
    answer: 1,
    explanation: '67° 极限坡度（对应 2.5G 载荷限制）与 33° 自动回退坡度是空客私照/机型改装必考经典数字！',
  },
  {
    id: 'aq5',
    question: '为什么空客 A320 五边着陆快接地（约 20 英尺高度）时，驾驶舱会响起标志性的“RETARD! RETARD!”语音喊话？',
    options: [
      '表扬飞行员飞得好',
      '提醒飞行员将固定在 CL 卡槽里的推力手柄完全拉回 IDLE（慢车）卡位，以便断开自动推力并允许接地扰流板和反推工作！',
      '提示飞机轮胎没放下来',
      '要求立刻推满油门复飞',
    ],
    answer: 1,
    explanation: '因为空客推力手柄在自动推力模式下一直停在 CL 爬升卡槽不动，20 ft 的“RETARD（收油门）”语音是提醒人工拉回慢车的关键指令！',
  },
  {
    id: 'aq6',
    question: '与波音 737 起飞“先稳定 40% N1”相比，空客 A320 标准起飞程序规定松刹车后先推到多少 N1 稳定，再推入 FLX 或 TOGA 卡槽？',
    options: ['10% N1', '50% N1 稳定对称后再推 FLX / TOGA', '99% N1', '无需稳定直接猛砸到底'],
    answer: 1,
    explanation: '空客 SOP 规定起飞先推至约 50% N1 确认左右双发对称加速后再推入 FLX/MCT 或 TOGA 卡槽。',
  },
  {
    id: 'aq7',
    question: '空客 A320 标准五边进近全襟翼构型（CONF FULL）下的典型进近空速（Vapp）大约是多少节？',
    options: ['65 kt', '138 kt', '240 kt', '320 kt'],
    answer: 1,
    explanation: '61 吨级 A320 CONF FULL 典型进近速度约 136–140 kt（接地约 128 kt）。',
  },
  {
    id: 'aq8',
    question: '空客 A320 冷舱起动主发动机时，为什么比早期传统客机操作步骤更简洁不易出错？',
    options: [
      '因为采用了 FADEC（全权限数字电子发动机控制）：接通 APU 引气并将方式电门置 IGN/START 后，合上主电门即可全自动完成吹转、供油点火与防超温保护',
      '因为靠太阳能自动旋转',
      '因为不需要燃油',
      '因为飞行员要下飞机手摇螺旋桨',
    ],
    answer: 0,
    explanation: 'FADEC 全自动管理起动序列，若检测到热起动或悬挂起动风险会自动切断燃油并重新吹转冷却燃烧室。',
  },
];

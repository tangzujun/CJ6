export const LESSONS = [
  {
    id: 'lesson-1',
    number: '01',
    title: '认识初教-6：中国飞行员的摇篮',
    subtitle: '零基础入门：为什么初教-6与普通民航小飞机如此不同？',
    duration: '约 5 分钟',
    demoType: 'overview',
    sections: [
      {
        heading: '传奇教练机与串列双座布局',
        points: [
          '初教-6（CJ-6）由中国南昌飞机制造厂自主研制，自 1962 年服役以来培养了数以万计的空军与民航飞行员，以操纵品质极佳、容错度高、结构皮实著称。',
          '采用<strong>串列双座布局</strong>：前座舱为学员座舱（本程序主视角），后座舱为教员座舱，两者均配备完整的驾驶杆、脚蹬与核心操纵机构。',
          '全机采用<strong>公制仪表</strong>：速度看千米/小时（km/h），高度看米（m），升降速度看米/秒（m/s），进气压力看毫米汞柱（mmHg），对中文学习者非常直观！',
        ],
      },
      {
        heading: '心脏：活塞-6甲（HS-6A）9缸星形发动机',
        points: [
          '机头标志性的圆形整流罩内是一台 <strong>285 马力 9 缸星形气冷发动机</strong>，通过机头正面的可调百叶窗——俗称<strong>“鱼鳞片”</strong>控制进风散热。',
          '配备 <strong>双叶自动变距螺旋桨</strong>，可以根据飞行阶段调节桨叶角度，在起飞时发挥最大拉力，巡航时兼顾速度与省油。',
        ],
      },
      {
        heading: '初教-6 最具特色的“冷气系统”（压缩空气）',
        points: [
          '绝大多数民航小飞机（如塞斯纳 172）用蓄电池马达起动、液压刹车；而初教-6 独具苏式军机血统——<strong>发动机起动、起落架收放、襟翼收放、机轮刹车全部由高压压缩空气（冷气）驱动！</strong>',
          '机内配有主冷气瓶（满压 50 kg/cm²，起动至少需 20 kg/cm²）与应急冷气瓶（主系统失效时一次性强制放下起落架）。开车后发动机自带压缩机会自动为气瓶补气。',
          '前三点式起落架放好锁定后，除了座舱内<strong>三颗绿色信号灯</strong>外，两侧机翼上表面还会弹出两根红黄相间的<strong>机械指示杆</strong>，飞行员扭头就能肉眼二次确认！',
        ],
      },
    ],
    takeaway: '记住初教-6 的三大标签：公制仪表、9缸星形发动机（带鱼鳞片散热）、全机冷气（压缩空气）驱动系统。',
  },
  {
    id: 'lesson-2',
    number: '02',
    title: '飞行原理与三轴操纵',
    subtitle: '升力如何产生？拉杆、压杆、蹬舵分别控制飞机的什么运动？',
    duration: '约 8 分钟',
    demoType: 'axes',
    sections: [
      {
        heading: '飞行中的四大作用力',
        points: [
          '<strong>升力（Lift）</strong>：空气流过弯曲机翼时上下表面产生气压差，向上托起飞机。速度越快、迎角越大（在失速前），升力越大。',
          '<strong>重力（Weight）</strong>：地球对 1400 kg 飞机的向下引力。平飞时升力等于重力。',
          '<strong>推力/拉力（Thrust）</strong>：螺旋桨旋转向后推空气，产生向前的拉力。',
          '<strong>阻力（Drag）</strong>：空气对机身、机翼、放下的起落架和襟翼的阻碍作用。',
        ],
      },
      {
        heading: '三轴操纵：手脚如何配合？',
        points: [
          '<strong>俯仰（Pitch，前后动驾驶杆）</strong>：控制尾翼的<strong>升降舵</strong>。向后<strong>拉杆</strong>→机头上仰；向前<strong>推杆</strong>→机头下俯。',
          '<strong>滚转（Roll，左右动驾驶杆）</strong>：控制机翼外侧的<strong>副翼</strong>。向左<strong>压杆</strong>→左坡度转弯；向右<strong>压杆</strong>→右坡度转弯。',
          '<strong>偏航（Yaw，踩左右脚蹬）</strong>：控制垂尾的<strong>方向舵</strong>。踩左舵→机头向左偏；踩右舵→机头向右偏。地面滑行时同样靠脚蹬配合刹车转弯！',
        ],
      },
      {
        heading: '迎角与失速（Stall）——零基础必懂的安全红线',
        points: [
          '<strong>迎角（AoA）</strong>是机翼迎着相对气流的角度。迎角越大升力越大，但超过临界迎角（约 15°）后，机翼上表面气流分离，升力骤降——这就是<strong>失速</strong>。',
          '初教-6 干净构型失速速度约 <strong>100 km/h</strong>，放襟翼后降至约 <strong>88 km/h</strong>。',
          '<strong>失速改出口诀（牢记！）</strong>：一旦听见失速警报或机头抖动，立刻<strong>柔和推杆低头</strong>减小迎角，同时<strong>加满油门</strong>恢复速度，切忌继续死命拉杆！',
        ],
      },
    ],
    takeaway: '口诀：拉杆抬头、推杆低头；左压左倾、右压右倾；失速不慌、推杆加油！请在下方互动演示器亲手试一试。',
  },
  {
    id: 'lesson-3',
    number: '03',
    title: '动力管理：油门、变距杆与鱼鳞片',
    subtitle: '把飞机发动机想象成一台带变速箱的山地自行车',
    duration: '约 6 分钟',
    demoType: 'engine',
    sections: [
      {
        heading: '油门杆 vs 变距杆（零基础通俗类比）',
        points: [
          '<strong>油门杆（Throttle）→ 进气压力表（mmHg）</strong>：相当于骑自行车时你<strong>腿上使多大力气</strong>。推油门增大进气量，发动机扭矩增大。',
          '<strong>变距杆（Propeller Pitch）→ 转速表（RPM）</strong>：相当于自行车的<strong>变速档位</strong>。往前推到头叫<strong>“全小距”</strong>（像低速爬坡档，桨叶切风角度小、阻力小，发动机轻松拉到 2350 转高转速，爆发最大拉力，用于<strong>起飞和着陆备复飞</strong>）。',
          '往后拉叫<strong>“大距”</strong>（像高速巡航档，桨叶咬风角度大，发动机保持 2000 转低转速省油，飞机依然能飞得很快）。',
        ],
      },
      {
        heading: '加减功率的黄金顺序（防发动机爆震损伤）',
        points: [
          '<strong>增加功率时：先推变距杆（升转速），再推油门杆（增进气压力）</strong>——就像上坡前先换低速档再猛踩踏板！',
          '<strong>减小功率时：先收油门杆（降进气压力），再拉变距杆（降转速）</strong>——反过来操作即可保护星形发动机的连杆和气缸。',
        ],
      },
      {
        heading: '鱼鳞片（散热风门）与汽缸头温度（CHT）',
        points: [
          '活塞-6甲是气冷发动机，全靠迎面气流降温。地面滑行和大功率爬升时速度慢、产热大，必须<strong>打开鱼鳞片</strong>防止汽缸头温度超过 <strong>215°C</strong> 红线。',
          '高空巡航或下滑收油门时，如果温度过低（低于 140°C）会导致发动机过冷熄火或热冲击，此时应<strong>关小鱼鳞片</strong>保温。',
        ],
      },
    ],
    takeaway: '记住核心配合：起飞 2350 RPM / 830 mmHg；爬升 2250 RPM / 750 mmHg；巡航 2000 RPM / 650 mmHg；加功先变距后油门，减功先油门后变距。',
  },
  {
    id: 'lesson-4',
    number: '04',
    title: '起落航线（五边飞行）与关键速度',
    subtitle: '每一位飞行学员的第一个单飞科目：标准矩形起落航线',
    duration: '约 7 分钟',
    demoType: 'pattern',
    sections: [
      {
        heading: '什么是“五边”起落航线？',
        points: [
          '<strong>一边（起飞离地边）</strong>：对准跑道加油门，115 km/h 柔和拉杆抬头，125–130 km/h 离地。高度过 30 米确认正爬升率后<strong>收起落架</strong>，保持 <strong>170 km/h</strong> 爬升至 150 米左转。',
          '<strong>二边（侧风爬升边）</strong>：继续以 170 km/h 爬升至航线高度 <strong>300 米</strong>，左转进入三边。',
          '<strong>三边（下风边，与跑道反向平行）</strong>：300 米改平，速度保持 <strong>180 km/h</strong>。当正切跑道着陆点时，确认空速 <strong>< 250 km/h</strong>，<strong>放下起落架</strong>并确认座舱<strong>三绿灯亮</strong>！',
          '<strong>四边（底边，垂直跑道）</strong>：收油门建立下滑，空速降至 <strong>< 200 km/h</strong> 时<strong>放下襟翼</strong>，保持 <strong>170 km/h</strong> 转入五边。',
          '<strong>五边（最后进近与着陆）</strong>：对准跑道中心线，变距杆推至全小距（随时准备复飞），保持 <strong>150 km/h</strong> 稳定下滑；高度约 5–8 米开始柔和拉平，收光油门，以 <strong>115–120 km/h</strong> 主轮轻柔接地！',
        ],
      },
      {
        heading: '如何看跑道旁的 PAPI 精密进近灯？',
        points: [
          '跑道入口左侧有 4 盏水平排列的灯光，帮你判断下滑高度是否刚刚好（3° 标准下滑道）：',
          '<strong>两白两红（⚪⚪🔴🔴）</strong>：完美！高度正合适。',
          '<strong>三白一红 / 四白（⚪⚪⚪⚪）</strong>：偏高了，稍微收点油门增大下滑率。',
          '<strong>一白三红 / 四红（🔴🔴🔴🔴）</strong>：偏低了！立即柔和加油门稳住高度，切勿拉大迎角失速。',
        ],
      },
    ],
    takeaway: '背熟这组数字：115 抬头、130 离地、170 爬升、250 以下放轮、200 以下放襟翼、150 五边进近、118 轻柔接地！',
  },
];


import { Category, Course, Event, Product, DigitalItem } from './types';

export const COURSES: Course[] = [
  // 1.0 艺术素养入口 (Entry Level)
  {
    id: 'c1_1',
    category: Category.COURSE,
    title: '城市艺术漫步：周末看展攻略',
    price: 99,
    image: 'https://picsum.photos/seed/art_map/800/600',
    description: '含城市联名版地图与可打印打卡手册，5分钟短视频艺术盲盒导览。',
    instructor: 'ArtVenture 策展团队',
    duration: '随需访问',
    level: '入门', // 对应思维导图 1.0
    startDate: '即时开启'
  },
  {
    id: 'c1_2',
    category: Category.COURSE,
    title: '艺术IP联名小课包',
    price: 199,
    image: 'https://picsum.photos/seed/coffee_art/800/600',
    description: '咖啡/书店场景联动，扫码即学的艺术入门通识，碎片化时间的高效提升。',
    instructor: '特邀青年艺术家',
    duration: '10课时',
    level: '入门', // 对应思维导图 1.0
    startDate: '长期有效'
  },

  // 2.0 艺术成长系统 (Growth System)
  {
    id: 'c2_1',
    category: Category.COURSE,
    title: '双轨通识：跨学科PBL艺术史',
    price: 3800,
    image: 'https://picsum.photos/seed/pbl_class/800/600',
    description: '将兴趣转化为技能。结合历史与跨学科项目制学习(PBL)，构建独特的艺术世界观。',
    instructor: '全球Top30院校导师',
    duration: '12周',
    level: '进阶', // 对应思维导图 2.0
    startDate: '2024年11月1日'
  },
  {
    id: 'c2_2',
    category: Category.COURSE,
    title: '实践工坊：数字绘画与策展',
    price: 4500,
    image: 'https://picsum.photos/seed/curation_workshop/800/600',
    description: '双师模式教学，线上大咖直播+本地助教辅导，产出属于你的策展作品。',
    instructor: '马库斯·索恩',
    duration: '8周',
    level: '进阶', // 对应思维导图 2.0
    startDate: '2024年11月15日'
  },
  {
    id: 'c2_3',
    category: Category.COURSE,
    title: '艺术留学全案：背景提升营',
    price: 12000,
    image: 'https://picsum.photos/seed/portfolio/800/600',
    description: '包含夏校申请、推荐信指导及顶尖画廊策展实习机会，专为艺术考生打造。',
    instructor: '国际招生官团队',
    duration: '6个月',
    level: '专业', // 对应思维导图 2.0
    startDate: '预约面试'
  },

  // 3.0 艺术资产与圈层 (Assets & Circle)
  {
    id: 'c3_1',
    category: Category.COURSE,
    title: '[Art Board] 艺术资产私董会',
    price: 58000,
    image: 'https://picsum.photos/seed/private_board/800/600',
    description: '专为高净值人群设计。深入学习艺术资产配置、税务规划及家族信托管理。',
    instructor: '苏富比/佳士得前高管',
    duration: '年度会员制',
    level: '尊享', // 对应思维导图 3.0
    startDate: '仅限邀请'
  },
  {
    id: 'c3_2',
    category: Category.COURSE,
    title: '家族艺术传承：二代沉浸式实战',
    price: 88000,
    image: 'https://picsum.photos/seed/auction_hammer/800/600',
    description: '从拍卖实战到藏品管理，培养家族二代的艺术品位与财富传承智慧。',
    instructor: '私人银行艺术顾问',
    duration: '2周封闭式',
    level: '尊享', // 对应思维导图 3.0
    startDate: '2025年1月'
  }
];

export const EVENTS: Event[] = [
  {
    id: 'e1',
    category: Category.EVENT,
    title: '秋季拍卖预展：大师之夜',
    price: 50,
    image: 'https://picsum.photos/seed/auction/800/600',
    description: '印象派与现代艺术晚间拍卖的独家预展。',
    location: '纽约大礼堂',
    date: '2024年10月10日',
    time: '18:00 - 21:00'
  },
  {
    id: 'e2',
    category: Category.EVENT,
    title: '研讨会：数字艺术与NFT',
    price: 120,
    image: 'https://picsum.photos/seed/digital/800/600',
    description: '与领先的数字艺术家和加密收藏家的小组讨论。',
    location: '伦敦A礼堂',
    date: '2024年10月24日',
    time: '14:00 - 17:00'
  },
  {
    id: 'e3',
    category: Category.EVENT,
    title: '私人收藏导览：米勒庄园',
    price: 350,
    image: 'https://picsum.photos/seed/estate/800/600',
    description: '难得的机会，参观20世纪雕塑最重要的私人收藏之一。',
    location: '康涅狄格州米勒庄园',
    date: '2024年11月5日',
    time: '11:00 - 14:00'
  },
  // New Experience Space Tickets
  {
    id: 'e4',
    category: Category.EVENT,
    title: 'UCCA Edge：马蒂斯的马蒂斯',
    price: 180,
    image: 'https://picsum.photos/seed/matisse/800/600',
    description: '中国迄今为止最大规模的马蒂斯个展，280余件真迹，通过画廊专属通道入场。',
    location: 'UCCA Edge 美术馆',
    date: '常设展览',
    time: '10:00 - 19:00'
  },
  {
    id: 'e5',
    category: Category.EVENT,
    title: 'TeamLab：无界 (Vip Access)',
    price: 260,
    image: 'https://picsum.photos/seed/teamlab/800/600',
    description: '沉浸式光影艺术体验，包含VIP休息室权益与免排队服务。',
    location: 'EPSON teamLab 无界美术馆',
    date: '需提前预约',
    time: '10:30 - 20:00'
  },
  {
    id: 'e6',
    category: Category.EVENT,
    title: '浦东美术馆：卡拉瓦乔与巴洛克奇迹',
    price: 150,
    image: 'https://picsum.photos/seed/baroque/800/600',
    description: '与罗马博尔盖塞美术馆合作，呈现巴洛克巅峰时期的光影杰作。',
    location: 'MAP 浦东美术馆',
    date: '2024年12月截止',
    time: '10:00 - 21:00'
  },
  {
    id: 'e7',
    category: Category.EVENT,
    title: 'Fotografiska：影像艺术中心通票',
    price: 120,
    image: 'https://picsum.photos/seed/photo_museum/800/600',
    description: '全球顶级影像艺术殿堂，通票包含当季四大展览及顶楼露台酒水一杯。',
    location: '苏州河畔',
    date: '周末通用',
    time: '10:30 - 23:00'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    category: Category.PRODUCT,
    title: 'BE@RBRICK x 梵高《星月夜》 1000%',
    price: 850,
    image: 'https://picsum.photos/seed/bearbrick_gogh/600/600',
    description: 'Medicom Toy 官方联名，致敬后印象派大师杰作。',
    type: 'IP联名'
  },
  {
    id: 'p2',
    category: Category.PRODUCT,
    title: '苏富比 2024 全球艺术市场年报 (精装版)',
    price: 180,
    image: 'https://picsum.photos/seed/art_report/600/600',
    description: '行业权威数据分析，藏家必备的投资指南。',
    type: '书本杂志'
  },
  {
    id: 'p3',
    category: Category.PRODUCT,
    title: '草间弥生：无限网波点南瓜 (镇纸)',
    price: 320,
    image: 'https://picsum.photos/seed/kusama_pumpkin/600/600',
    description: '官方授权衍生品，高透树脂工艺，包含原厂证书。',
    type: '衍生品'
  },
  {
    id: 'p4',
    category: Category.PRODUCT,
    title: 'MoMA Design：蒙德里安几何花瓶',
    price: 125,
    image: 'https://picsum.photos/seed/mondrian_vase/600/600',
    description: '致敬风格派运动，现代家居的艺术点缀。',
    type: '艺术周边'
  },
  {
    id: 'p5',
    category: Category.PRODUCT,
    title: 'KAWS: COMPANION (FLAYED) 典藏公仔',
    price: 450,
    image: 'https://picsum.photos/seed/kaws_figure/600/600',
    description: '潮流艺术标杆之作，解剖造型，极具升值潜力。',
    type: 'IP联名'
  },
  {
    id: 'p6',
    category: Category.PRODUCT,
    title: 'TASCHEN 收藏家系列：大卫·霍克尼',
    price: 2500,
    image: 'https://picsum.photos/seed/hockney_book/600/600',
    description: '带有艺术家亲笔签名的限量版巨型画册 (SUMO)。',
    type: '书本杂志'
  },
  {
    id: 'p7',
    category: Category.PRODUCT,
    title: '杰夫·昆斯：气球狗 (金属光泽复刻)',
    price: 580,
    image: 'https://picsum.photos/seed/koons_dog/600/600',
    description: '法国 Bernardaud 瓷器厂监制，限量发行。',
    type: '衍生品'
  },
  {
    id: 'p8',
    category: Category.PRODUCT,
    title: '大英博物馆：罗塞塔石碑 扩香石',
    price: 65,
    image: 'https://picsum.photos/seed/rosetta_stone/600/600',
    description: '将历史文物融入嗅觉体验，附赠尼罗河花园精油。',
    type: '艺术周边'
  }
];

export const DIGITAL_ITEMS: DigitalItem[] = [
  // Badges
  {
    id: 'd_b1',
    type: 'BADGE',
    title: '艺术通识课：结业徽章',
    image: 'https://picsum.photos/seed/badge_art_101/400/400',
    subtitle: '2024.09.15 获得',
    meta: 'Level 1',
    status: '已拥有'
  },
  {
    id: 'd_b2',
    type: 'BADGE',
    title: '秋季拍卖会：特邀嘉宾',
    image: 'https://picsum.photos/seed/badge_vip/400/400',
    subtitle: '2024.10.10 获得',
    meta: 'Event Exclusive',
    status: '已拥有'
  },
  {
    id: 'd_b3',
    type: 'BADGE',
    title: '策展人训练营：优秀学员',
    image: 'https://picsum.photos/seed/badge_curator/400/400',
    subtitle: '2024.08.20 获得',
    meta: 'Level 2',
    status: '已拥有'
  },
  // Tickets
  {
    id: 'd_t1',
    type: 'TICKET',
    title: 'UCCA Edge：马蒂斯个展',
    image: 'https://picsum.photos/seed/ticket_matisse/600/300', 
    subtitle: '2024.11.05 14:00',
    meta: 'VIP Access',
    status: '未使用'
  },
  {
    id: 'd_t2',
    type: 'TICKET',
    title: 'TeamLab 无界美术馆',
    image: 'https://picsum.photos/seed/ticket_teamlab/600/300',
    subtitle: '2024.12.01 10:30',
    meta: '免排队通道',
    status: '已预约'
  },
  // Figures
  {
    id: 'd_f1',
    type: 'FIGURE',
    title: 'BE@RBRICK 1000%：星月夜 (数字版)',
    image: 'https://picsum.photos/seed/bearbrick_gogh/400/600',
    subtitle: 'Digital Twin #882',
    meta: 'AR 可查看',
    status: '已存证'
  },
  {
    id: 'd_f2',
    type: 'FIGURE',
    title: 'KAWS: COMPANION (FLAYED)',
    image: 'https://picsum.photos/seed/kaws_figure/400/600',
    subtitle: '区块链数字藏品',
    meta: '3D Model',
    status: '已存证'
  },
  // Books
  {
    id: 'd_k1',
    type: 'BOOK',
    title: '2024 全球艺术市场年报',
    image: 'https://picsum.photos/seed/art_report/300/400',
    subtitle: '苏富比出品',
    meta: 'PDF',
    status: '已订阅'
  },
  {
    id: 'd_k2',
    type: 'BOOK',
    title: '西方美术史：口袋指南',
    image: 'https://picsum.photos/seed/art_history_book/300/400',
    subtitle: 'ArtVenture 独家',
    meta: 'EPUB',
    status: '已订阅'
  }
];

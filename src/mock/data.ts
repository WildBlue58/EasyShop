import type { UserInfo } from '@/api/auth'
import type { Banner, Category, ProductDetail } from '@/api/product'
import type { Order, OrderDetail } from '@/api/order'
import type { Address } from '@/api/user'

export interface MockUser extends UserInfo {
  password: string
  createTime: string
}

export interface MockOrder extends Order {
  items: OrderDetail['items']
  address: OrderDetail['address']
  remark?: string
}

const artwork = (emoji: string, from: string, to: string) => {
  const svg = [
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">',
    '<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">',
    `<stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/>`,
    '</linearGradient></defs>',
    '<rect width="800" height="800" fill="url(#bg)"/>',
    '<circle cx="400" cy="390" r="240" fill="rgba(255,255,255,0.16)"/>',
    `<text x="400" y="482" font-size="260" text-anchor="middle" font-family="'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif">${emoji}</text>`,
    '</svg>',
  ].join('')
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

export const MOCK_CATEGORIES: Category[] = [
  { id: 'digital', name: '数码', icon: '🎧', color: '#3f6f5e', sort: 1 },
  { id: 'home', name: '家居', icon: '🕯️', color: '#c98a4b', sort: 2 },
  { id: 'fashion', name: '服饰', icon: '👕', color: '#b25b4f', sort: 3 },
  { id: 'care', name: '个护', icon: '🧴', color: '#7f8c5a', sort: 4 },
  { id: 'food', name: '食品', icon: '☕', color: '#a5683f', sort: 5 },
]

interface ProductSeed {
  id: string
  name: string
  description: string
  price: number
  originalPrice: number
  emoji: string
  categoryId: string
  stock: number
  sales: number
  colors: [string, string]
  specifications: Record<string, string>
  details: string
}

const productSeeds: ProductSeed[] = [
  {
    id: 'p1',
    name: '云感降噪蓝牙耳机',
    description: '轻量头戴设计，通勤路上也能拥有安静空间',
    price: 399,
    originalPrice: 499,
    emoji: '🎧',
    categoryId: 'digital',
    stock: 48,
    sales: 320,
    colors: ['#3f6f5e', '#1f3a32'],
    specifications: { 颜色: '墨绿', 续航: '36 小时', 降噪: '主动降噪' },
    details: '40mm 动圈单元搭配主动降噪，柔软蛋白皮耳罩久戴不夹耳。支持双设备连接，充电 10 分钟可听 3 小时，适合通勤、办公与长途出行。',
  },
  {
    id: 'p2',
    name: '木纹机械键盘 87 键',
    description: '紧凑布局，茶轴手感，桌面颜值与效率兼得',
    price: 459,
    originalPrice: 599,
    emoji: '⌨️',
    categoryId: 'digital',
    stock: 36,
    sales: 210,
    colors: ['#5b6f63', '#2f3d36'],
    specifications: { 配列: '87 键', 轴体: '茶轴', 连接: '有线 / 蓝牙 / 2.4G' },
    details: 'PBT 双色键帽耐磨不打油，三模连接可在电脑、平板与手机之间切换。键线分离设计，方便收纳与携带，办公游戏两相宜。',
  },
  {
    id: 'p3',
    name: '暖光香薰氛围灯',
    description: '三档调光搭配雪松香氛，把夜晚调成喜欢的温度',
    price: 129,
    originalPrice: 169,
    emoji: '🕯️',
    categoryId: 'home',
    stock: 72,
    sales: 480,
    colors: ['#e2a36b', '#b86a3a'],
    specifications: { 光源: '暖白 LED', 档位: '三档调光', 香型: '雪松' },
    details: '哑光陶瓷灯罩透出柔和暖光，内置香薰仓可滴入精油。支持 USB-C 供电，适合床头、书桌与餐桌，营造放松的居家氛围。',
  },
  {
    id: 'p4',
    name: '原木分格收纳托盘',
    description: '玄关与梳妆台的秩序感，小物各归其位',
    price: 89,
    originalPrice: 119,
    emoji: '🧺',
    categoryId: 'home',
    stock: 90,
    sales: 265,
    colors: ['#d8b384', '#a67c52'],
    specifications: { 材质: '白蜡木', 尺寸: '28 × 18 cm', 分格: '五格' },
    details: '整木打磨，边角圆润，五格分区可放钥匙、首饰、手表与香薰小物。底部防滑软垫，不刮桌面，是玄关与梳妆台的实用搭档。',
  },
  {
    id: 'p5',
    name: '水洗棉宽松家居服',
    description: '柔软透气的水洗棉，周末宅家也要有仪式感',
    price: 199,
    originalPrice: 269,
    emoji: '👕',
    categoryId: 'fashion',
    stock: 64,
    sales: 190,
    colors: ['#d08b7e', '#9c5a52'],
    specifications: { 面料: '100% 水洗棉', 版型: '宽松', 尺码: 'M / L / XL' },
    details: '经纬纱线经过水洗工艺处理，触感柔软亲肤，越洗越柔软。宽松剪裁不挑身材，居家、取快递与短途散步都能轻松驾驭。',
  },
  {
    id: 'p6',
    name: '复古帆布托特包',
    description: '大容量通勤包，电脑与日常好物一包装下',
    price: 159,
    originalPrice: 199,
    emoji: '👜',
    categoryId: 'fashion',
    stock: 55,
    sales: 350,
    colors: ['#c9a15e', '#8f6b32'],
    specifications: { 材质: '加厚帆布', 容量: '16 L', 内袋: '拉链暗袋 × 2' },
    details: '16 安加厚帆布挺括有型，可放入 14 英寸笔记本与 A4 文件。肩带加宽设计减轻肩部压力，逛市集、通勤与短途出游都合适。',
  },
  {
    id: 'p7',
    name: '植萃护手霜礼盒',
    description: '三支不同香型，送人或自用都体面',
    price: 79,
    originalPrice: 109,
    emoji: '🧴',
    categoryId: 'care',
    stock: 120,
    sales: 540,
    colors: ['#a9b57c', '#6f7d4a'],
    specifications: { 规格: '50 ml × 3', 香型: '白茶 / 柑橘 / 鸢尾', 质地: '清爽乳霜' },
    details: '乳木果油与角鲨烷复配，吸收快不黏腻，洗手后及时补充水分。三支礼盒装，适合放在办公室、床头与随身包中。',
  },
  {
    id: 'p8',
    name: '雪松香氛沐浴露',
    description: '木质调泡沫细腻，洗完像裹上一件干净的毛衣',
    price: 69,
    originalPrice: 89,
    emoji: '🧼',
    categoryId: 'care',
    stock: 84,
    sales: 230,
    colors: ['#8fa6a0', '#4f6a64'],
    specifications: { 容量: '500 ml', 香型: '雪松与鼠尾草', 肤感: '温和不紧绷' },
    details: '氨基酸表活温和清洁，泡沫绵密易冲洗。前调佛手柑、中调鼠尾草、尾调雪松，留香清淡自然，适合日常沐浴。',
  },
  {
    id: 'p9',
    name: '云南小粒咖啡豆 250g',
    description: '中浅烘焙，坚果与柑橘风味，手冲入门好选择',
    price: 88,
    originalPrice: 108,
    emoji: '☕',
    categoryId: 'food',
    stock: 100,
    sales: 610,
    colors: ['#a5683f', '#6b3e22'],
    specifications: { 产地: '云南保山', 烘焙度: '中浅烘', 风味: '坚果 / 柑橘 / 焦糖' },
    details: '采摘当季成熟果实，小批量中浅烘焙保留果酸与甜感。适合手冲、法压与挂耳，开封后建议密封冷藏并在一个月内饮用。',
  },
  {
    id: 'p10',
    name: '每日坚果礼盒 30 包',
    description: '坚果与果干科学配比，办公室下午茶刚刚好',
    price: 118,
    originalPrice: 148,
    emoji: '🥜',
    categoryId: 'food',
    stock: 86,
    sales: 390,
    colors: ['#d9a441', '#9c7120'],
    specifications: { 规格: '25 g × 30 包', 配料: '腰果 / 巴旦木 / 蓝莓干', 保质期: '9 个月' },
    details: '独立小包装便于随身携带，每天一包补充优质脂肪与膳食纤维。礼盒包装适合节日送礼，也适合作为办公室常备零食。',
  },
]

export const MOCK_PRODUCTS: ProductDetail[] = productSeeds.map((seed) => {
  const category = MOCK_CATEGORIES.find((item) => item.id === seed.categoryId)
  const image = artwork(seed.emoji, seed.colors[0], seed.colors[1])
  return {
    id: seed.id,
    name: seed.name,
    description: seed.description,
    price: seed.price,
    originalPrice: seed.originalPrice,
    image,
    emoji: seed.emoji,
    bgGradient: `linear-gradient(135deg, ${seed.colors[0]} 0%, ${seed.colors[1]} 100%)`,
    categoryId: seed.categoryId,
    categoryName: category?.name ?? '精选',
    stock: seed.stock,
    sales: seed.sales,
    images: [image, image],
    specifications: seed.specifications,
    details: seed.details,
  }
})

export const MOCK_BANNERS: Banner[] = [
  {
    id: 'b1',
    title: '岁末暖冬市集',
    subtitle: '精选好物低至 8 折',
    image: artwork('🎁', '#d15c2e', '#8a3418'),
    link: '/pages/goods/goods',
    sort: 1,
  },
  {
    id: 'b2',
    title: '新品上架',
    subtitle: '把喜欢的日常一次买齐',
    image: artwork('🛍️', '#3f6f5e', '#1f3a32'),
    link: '/pages/goods/goods',
    sort: 2,
  },
]

export const MOCK_USERS: MockUser[] = [
  {
    id: '1',
    username: 'admin',
    password: '123456',
    avatar: '',
    phone: '13800138000',
    email: 'admin@example.com',
    createTime: '2026-01-01T00:00:00.000Z',
  },
]

export const MOCK_ADDRESSES: Address[] = [
  {
    id: 'a1',
    name: '林小满',
    phone: '13800138000',
    province: '上海市',
    city: '上海市',
    district: '徐汇区',
    address: '安福路 188 号 3 单元 502',
    isDefault: true,
  },
]

const buildOrder = (
  id: string,
  orderId: string,
  productId: string,
  quantity: number,
  status: MockOrder['status'],
  statusText: string,
  createTime: string,
  address: MockOrder['address']
): MockOrder => {
  const product = MOCK_PRODUCTS.find((item) => item.id === productId) ?? MOCK_PRODUCTS[0]
  return {
    id,
    orderId,
    productName: product.name,
    description: product.description,
    price: product.price,
    quantity,
    totalAmount: product.price * quantity,
    status,
    statusText,
    createTime,
    image: product.image,
    emoji: product.emoji,
    bgGradient: product.bgGradient,
    items: [
      {
        productId: product.id,
        productName: product.name,
        description: product.description,
        price: product.price,
        quantity,
        image: product.image,
      },
    ],
    address,
  }
}

export const MOCK_ORDERS: MockOrder[] = [
  buildOrder(
    'o1',
    'ORD20261220001',
    'p9',
    2,
    'shipped',
    '已发货',
    '2026-12-20T09:30:00.000Z',
    { name: '林小满', phone: '13800138000', address: '上海市徐汇区安福路 188 号 3 单元 502' }
  ),
  buildOrder(
    'o2',
    'ORD20261215002',
    'p1',
    1,
    'completed',
    '已完成',
    '2026-12-15T14:10:00.000Z',
    { name: '林小满', phone: '13800138000', address: '上海市徐汇区安福路 188 号 3 单元 502' }
  ),
]

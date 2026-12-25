import { ApiError } from '@/utils/error'
import { MOCK_ADDRESSES, MOCK_BANNERS, MOCK_CATEGORIES, MOCK_ORDERS, MOCK_PRODUCTS, MOCK_USERS } from './data'
import type { MockOrder, MockUser } from './data'
import type { CartItem } from '@/api/cart'
import type { UserInfo } from '@/api/auth'
import type { ProductDetail } from '@/api/product'
import type { Address } from '@/api/user'

const STORAGE_KEYS = {
  users: 'easyshop_demo_users',
  cart: 'easyshop_demo_cart',
  orders: 'easyshop_demo_orders',
  addresses: 'easyshop_demo_addresses',
  session: 'easyshop_demo_session',
}

const MOCK_TOKEN = 'mock-token'
const MOCK_DELAY = 160

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T

const readStore = <T>(key: string, fallback: T): T => {
  try {
    const raw = uni.getStorageSync(key)
    if (raw) {
      return (typeof raw === 'string' ? JSON.parse(raw) : raw) as T
    }
  } catch (error) {
    console.warn('读取演示数据失败:', error)
  }
  return clone(fallback)
}

const writeStore = (key: string, value: unknown) => {
  try {
    uni.setStorageSync(key, JSON.stringify(value))
  } catch (error) {
    console.warn('写入演示数据失败:', error)
  }
}

const parseQuery = (query: string): Record<string, string> => {
  const result: Record<string, string> = {}
  query
    .split('&')
    .filter(Boolean)
    .forEach((pair) => {
      const [key, value = ''] = pair.split('=')
      result[decodeURIComponent(key)] = decodeURIComponent(value)
    })
  return result
}

const toNumber = (value: unknown, fallback: number): number => {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

const getAuthHeader = (options: UniApp.RequestOptions): string => {
  const header = options.header as Record<string, unknown> | undefined
  const value = header?.Authorization ?? header?.authorization
  return typeof value === 'string' ? value : ''
}

const requireAuth = (options: UniApp.RequestOptions) => {
  if (getAuthHeader(options) !== `Bearer ${MOCK_TOKEN}`) {
    throw new ApiError(401, '登录状态已失效，请重新登录')
  }
}

const toPublicUser = (user: MockUser): UserInfo => ({
  id: user.id,
  username: user.username,
  avatar: user.avatar || undefined,
  phone: user.phone,
  email: user.email,
  createTime: user.createTime,
})

const getSessionId = (): string => {
  try {
    return readStore<string>(STORAGE_KEYS.session, '')
  } catch {
    return ''
  }
}

const getCurrentUser = (users: MockUser[]): MockUser => {
  const sessionId = getSessionId()
  if (sessionId) {
    const sessionUser = users.find((item) => item.id === sessionId)
    if (sessionUser) return sessionUser
  }

  try {
    const stored = uni.getStorageSync('userInfo')
    if (stored) {
      const info = (typeof stored === 'string' ? JSON.parse(stored) : stored) as Partial<UserInfo>
      const matched = users.find((item) => item.id === info.id || item.username === info.username)
      if (matched) return matched
    }
  } catch (error) {
    console.warn('读取登录信息失败:', error)
  }

  return users[0]
}

const paginate = <T>(list: T[], input: Record<string, any>) => {
  const page = Math.max(1, toNumber(input.page, 1))
  const pageSize = Math.max(1, toNumber(input.pageSize, 10))
  const start = (page - 1) * pageSize
  return {
    list: list.slice(start, start + pageSize),
    total: list.length,
    page,
    pageSize,
  }
}

const queryProducts = (input: Record<string, any>) => {
  const keyword = String(input.keyword ?? '').trim().toLowerCase()
  const categoryId = input.categoryId ? String(input.categoryId) : ''
  const hasMinPrice = input.minPrice !== undefined && input.minPrice !== ''
  const hasMaxPrice = input.maxPrice !== undefined && input.maxPrice !== ''
  const minPrice = hasMinPrice ? Number(input.minPrice) : 0
  const maxPrice = hasMaxPrice ? Number(input.maxPrice) : Number.POSITIVE_INFINITY

  let list = MOCK_PRODUCTS.filter((product) => {
    if (categoryId && product.categoryId !== categoryId) return false
    if (keyword && !`${product.name}${product.description}`.toLowerCase().includes(keyword)) return false
    if (product.price < minPrice || product.price > maxPrice) return false
    return true
  })

  const sortBy = String(input.sortBy ?? '')
  const direction = input.sortOrder === 'asc' ? 1 : -1
  if (sortBy === 'price') {
    list = list.sort((a, b) => (a.price - b.price) * direction)
  } else if (sortBy === 'sales') {
    list = list.sort((a, b) => (a.sales - b.sales) * direction)
  } else if (sortBy === 'createTime') {
    list = list.sort((a, b) => {
      const idA = Number(a.id.replace(/\D/g, ''))
      const idB = Number(b.id.replace(/\D/g, ''))
      return (idA - idB) * direction
    })
  }

  return paginate(list, input)
}

const routeRequest = (options: UniApp.RequestOptions): unknown => {
  const method = (options.method || 'GET').toUpperCase()
  const rawUrl = options.url || ''
  const [rawPath, rawQuery = ''] = rawUrl.split('?')
  const path = rawPath.replace(/^https?:\/\/[^/]+/, '').replace(/^\/api(?=\/)/, '')
  const payload: Record<string, any> =
    options.data && typeof options.data === 'object' ? { ...(options.data as Record<string, any>) } : {}
  const input: Record<string, any> = method === 'GET' ? { ...parseQuery(rawQuery), ...payload } : payload

  if (method === 'POST' && path === '/auth/login') {
    const username = String(payload.username ?? '').trim()
    const password = String(payload.password ?? '')
    const users = readStore<MockUser[]>(STORAGE_KEYS.users, MOCK_USERS)
    const user = users.find((item) => item.username === username && item.password === password)
    if (!user) {
      throw new ApiError(400, '用户名或密码错误')
    }
    writeStore(STORAGE_KEYS.session, user.id)
    return { token: MOCK_TOKEN, userInfo: toPublicUser(user) }
  }

  if (method === 'POST' && path === '/auth/register') {
    const username = String(payload.username ?? '').trim()
    const password = String(payload.password ?? '')
    const confirmPassword = String(payload.confirmPassword ?? '')
    if (password !== confirmPassword) {
      throw new ApiError(400, '两次输入的密码不一致')
    }
    const users = readStore<MockUser[]>(STORAGE_KEYS.users, MOCK_USERS)
    if (users.some((item) => item.username === username)) {
      throw new ApiError(400, '用户名已存在')
    }
    users.push({
      id: `u${Date.now()}`,
      username,
      password,
      avatar: '',
      phone: String(payload.phone ?? ''),
      email: String(payload.email ?? ''),
      createTime: new Date().toISOString(),
    })
    writeStore(STORAGE_KEYS.users, users)
    return null
  }

  if (method === 'POST' && path === '/auth/logout') {
    requireAuth(options)
    uni.removeStorageSync(STORAGE_KEYS.session)
    return null
  }

  if (method === 'GET' && path === '/auth/profile') {
    requireAuth(options)
    const users = readStore<MockUser[]>(STORAGE_KEYS.users, MOCK_USERS)
    return toPublicUser(getCurrentUser(users))
  }

  if (method === 'PUT' && path === '/user/profile') {
    requireAuth(options)
    const users = readStore<MockUser[]>(STORAGE_KEYS.users, MOCK_USERS)
    const user = getCurrentUser(users)
    if (typeof payload.username === 'string' && payload.username.trim()) {
      user.username = payload.username.trim()
    }
    if (typeof payload.phone === 'string') user.phone = payload.phone
    if (typeof payload.email === 'string') user.email = payload.email
    if (typeof payload.avatar === 'string') user.avatar = payload.avatar
    writeStore(STORAGE_KEYS.users, users)
    try {
      uni.setStorageSync('userInfo', JSON.stringify(toPublicUser(user)))
    } catch (error) {
      console.warn('更新登录信息失败:', error)
    }
    return null
  }

  if (method === 'PUT' && path === '/user/password') {
    requireAuth(options)
    const users = readStore<MockUser[]>(STORAGE_KEYS.users, MOCK_USERS)
    const user = getCurrentUser(users)
    if (String(payload.oldPassword ?? '') !== user.password) {
      throw new ApiError(400, '原密码错误')
    }
    if (payload.newPassword !== payload.confirmPassword) {
      throw new ApiError(400, '两次输入的新密码不一致')
    }
    user.password = String(payload.newPassword ?? '')
    writeStore(STORAGE_KEYS.users, users)
    return null
  }

  if (method === 'GET' && path === '/user/address/list') {
    requireAuth(options)
    return clone(readStore<Address[]>(STORAGE_KEYS.addresses, MOCK_ADDRESSES))
  }

  if (method === 'POST' && path === '/user/address/add') {
    requireAuth(options)
    const addresses = readStore<Address[]>(STORAGE_KEYS.addresses, MOCK_ADDRESSES)
    const address: Address = {
      id: `a${Date.now()}`,
      name: String(payload.name ?? ''),
      phone: String(payload.phone ?? ''),
      province: String(payload.province ?? ''),
      city: String(payload.city ?? ''),
      district: String(payload.district ?? ''),
      address: String(payload.address ?? ''),
      isDefault: Boolean(payload.isDefault),
    }
    if (addresses.length === 0) address.isDefault = true
    if (address.isDefault) addresses.forEach((item) => (item.isDefault = false))
    addresses.push(address)
    writeStore(STORAGE_KEYS.addresses, addresses)
    return null
  }

  if (method === 'PUT' && path === '/user/address/update') {
    requireAuth(options)
    const addresses = readStore<Address[]>(STORAGE_KEYS.addresses, MOCK_ADDRESSES)
    const target = addresses.find((item) => item.id === String(payload.id ?? ''))
    if (!target) {
      throw new ApiError(404, '收货地址不存在')
    }
    target.name = String(payload.name ?? target.name)
    target.phone = String(payload.phone ?? target.phone)
    target.province = String(payload.province ?? target.province)
    target.city = String(payload.city ?? target.city)
    target.district = String(payload.district ?? target.district)
    target.address = String(payload.address ?? target.address)
    if (payload.isDefault !== undefined) {
      target.isDefault = Boolean(payload.isDefault)
    }
    if (target.isDefault) {
      addresses.forEach((item) => {
        if (item.id !== target.id) item.isDefault = false
      })
    }
    writeStore(STORAGE_KEYS.addresses, addresses)
    return null
  }

  if (method === 'DELETE' && path === '/user/address/delete') {
    requireAuth(options)
    const addresses = readStore<Address[]>(STORAGE_KEYS.addresses, MOCK_ADDRESSES)
    const remaining = addresses.filter((item) => item.id !== String(payload.id ?? ''))
    if (remaining.length > 0 && !remaining.some((item) => item.isDefault)) {
      remaining[0].isDefault = true
    }
    writeStore(STORAGE_KEYS.addresses, remaining)
    return null
  }

  if (method === 'GET' && path === '/product/banner/list') {
    return clone(MOCK_BANNERS)
  }

  if (method === 'GET' && path === '/product/category/list') {
    return clone(MOCK_CATEGORIES)
  }

  if (method === 'GET' && path === '/product/hot') {
    const limit = Math.max(1, toNumber(input.limit, 10))
    const categoryId = input.categoryId ? String(input.categoryId) : ''
    return clone(
      MOCK_PRODUCTS.filter((product) => !categoryId || product.categoryId === categoryId)
        .slice()
        .sort((a, b) => b.sales - a.sales)
        .slice(0, limit)
    )
  }

  if (method === 'GET' && (path === '/product/list' || path === '/search/products')) {
    return clone(queryProducts(input))
  }

  const productDetailMatch = path.match(/^\/product\/detail\/([^/]+)$/)
  if (method === 'GET' && productDetailMatch) {
    const product = MOCK_PRODUCTS.find((item) => item.id === decodeURIComponent(productDetailMatch[1]))
    if (!product) {
      throw new ApiError(404, '商品不存在')
    }
    return clone(product) as ProductDetail
  }

  if (method === 'GET' && path === '/cart/list') {
    requireAuth(options)
    return clone(readStore<CartItem[]>(STORAGE_KEYS.cart, []))
  }

  if (method === 'POST' && path === '/cart/add') {
    requireAuth(options)
    const cart = readStore<CartItem[]>(STORAGE_KEYS.cart, [])
    const product = MOCK_PRODUCTS.find((item) => item.id === String(payload.productId ?? ''))
    if (!product) {
      throw new ApiError(404, '商品不存在')
    }
    const quantity = Math.max(1, toNumber(payload.quantity, 1))
    const existing = cart.find((item) => item.productId === product.id)
    if (existing) {
      existing.quantity = Math.min(product.stock, existing.quantity + quantity)
    } else {
      cart.push({
        id: `cart${Date.now()}`,
        productId: product.id,
        productName: product.name,
        description: product.description,
        price: product.price,
        quantity,
        image: product.image,
        emoji: product.emoji,
        bgGradient: product.bgGradient,
        stock: product.stock,
      })
    }
    writeStore(STORAGE_KEYS.cart, cart)
    return null
  }

  if (method === 'PUT' && path === '/cart/update') {
    requireAuth(options)
    const cart = readStore<CartItem[]>(STORAGE_KEYS.cart, [])
    const item = cart.find((entry) => entry.id === String(payload.cartId ?? ''))
    if (!item) {
      throw new ApiError(404, '购物车商品不存在')
    }
    item.quantity = Math.max(1, Math.min(item.stock, toNumber(payload.quantity, item.quantity)))
    writeStore(STORAGE_KEYS.cart, cart)
    return null
  }

  if (method === 'DELETE' && path === '/cart/remove') {
    requireAuth(options)
    const cart = readStore<CartItem[]>(STORAGE_KEYS.cart, [])
    const cartIds = Array.isArray(payload.cartIds) ? payload.cartIds.map(String) : []
    writeStore(
      STORAGE_KEYS.cart,
      cart.filter((item) => !cartIds.includes(item.id))
    )
    return null
  }

  if (method === 'DELETE' && path === '/cart/clear') {
    requireAuth(options)
    writeStore(STORAGE_KEYS.cart, [])
    return null
  }

  if (method === 'GET' && path === '/order/list') {
    requireAuth(options)
    const orders = readStore<MockOrder[]>(STORAGE_KEYS.orders, MOCK_ORDERS)
    const status = input.status ? String(input.status) : ''
    const filtered = (status ? orders.filter((order) => order.status === status) : orders.slice()).sort(
      (a, b) => new Date(b.createTime).getTime() - new Date(a.createTime).getTime()
    )
    return clone(paginate(filtered, input))
  }

  const orderDetailMatch = path.match(/^\/order\/detail\/([^/]+)$/)
  if (method === 'GET' && orderDetailMatch) {
    requireAuth(options)
    const orders = readStore<MockOrder[]>(STORAGE_KEYS.orders, MOCK_ORDERS)
    const order = orders.find((item) => item.orderId === decodeURIComponent(orderDetailMatch[1]))
    if (!order) {
      throw new ApiError(404, '订单不存在')
    }
    return clone(order)
  }

  if (method === 'POST' && path === '/order/create') {
    requireAuth(options)
    const rawItems = Array.isArray(payload.items) ? (payload.items as Array<Record<string, any>>) : []
    if (rawItems.length === 0) {
      throw new ApiError(400, '订单商品不能为空')
    }
    const orderItems = rawItems.map((raw) => {
      const product = MOCK_PRODUCTS.find((item) => item.id === String(raw.productId ?? ''))
      if (!product) {
        throw new ApiError(404, '商品不存在')
      }
      return {
        productId: product.id,
        productName: product.name,
        description: product.description,
        price: product.price,
        quantity: Math.max(1, toNumber(raw.quantity, 1)),
        image: product.image,
      }
    })
    const first = orderItems[0]
    const totalQuantity = orderItems.reduce((sum, item) => sum + item.quantity, 0)
    const totalAmount = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const addresses = readStore<Address[]>(STORAGE_KEYS.addresses, MOCK_ADDRESSES)
    const address =
      addresses.find((item) => item.id === String(payload.addressId ?? '')) ??
      addresses.find((item) => item.isDefault) ??
      addresses[0] ??
      MOCK_ADDRESSES[0]
    const now = new Date()
    const newOrder: MockOrder = {
      id: `order${now.getTime()}`,
      orderId: `ORD${now.getTime()}`,
      productName: first.productName,
      description: first.description,
      price: first.price,
      quantity: totalQuantity,
      totalAmount,
      status: 'pending',
      statusText: '待付款',
      createTime: now.toISOString(),
      image: first.image,
      emoji: '📦',
      bgGradient: 'linear-gradient(135deg, #d9a441 0%, #9c7120 100%)',
      items: orderItems,
      address: {
        name: address.name,
        phone: address.phone,
        address: `${address.province}${address.city}${address.district}${address.address}`,
      },
      remark: typeof payload.remark === 'string' ? payload.remark : undefined,
    }
    const orders = readStore<MockOrder[]>(STORAGE_KEYS.orders, MOCK_ORDERS)
    orders.unshift(newOrder)
    writeStore(STORAGE_KEYS.orders, orders)
    return { orderId: newOrder.orderId, totalAmount }
  }

  if (method === 'POST' && path === '/order/cancel') {
    requireAuth(options)
    const orders = readStore<MockOrder[]>(STORAGE_KEYS.orders, MOCK_ORDERS)
    const order = orders.find((item) => item.orderId === String(payload.orderId ?? ''))
    if (!order) {
      throw new ApiError(404, '订单不存在')
    }
    order.status = 'cancelled'
    order.statusText = '已取消'
    writeStore(STORAGE_KEYS.orders, orders)
    return null
  }

  if (method === 'POST' && path === '/order/confirm') {
    requireAuth(options)
    const orders = readStore<MockOrder[]>(STORAGE_KEYS.orders, MOCK_ORDERS)
    const order = orders.find((item) => item.orderId === String(payload.orderId ?? ''))
    if (!order) {
      throw new ApiError(404, '订单不存在')
    }
    order.status = 'completed'
    order.statusText = '已完成'
    writeStore(STORAGE_KEYS.orders, orders)
    return null
  }

  throw new ApiError(404, `演示接口未实现: ${method} ${path}`)
}

export const mockRequest = <T = any>(options: UniApp.RequestOptions): Promise<T> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        resolve(routeRequest(options) as T)
      } catch (error) {
        reject(error instanceof Error ? error : new Error('请求失败'))
      }
    }, MOCK_DELAY)
  })
}

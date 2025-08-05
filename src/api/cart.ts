import { get, post, put, del } from '@/utils/request'

// 购物车商品接口
export interface CartItem {
  id: string
  productId: string
  productName: string
  description: string
  price: number
  quantity: number
  image: string
  emoji: string
  bgGradient: string
  stock: number
}

// 添加到购物车参数
export interface AddToCartParams {
  productId: string
  quantity: number
}

// 更新购物车数量参数
export interface UpdateCartParams {
  cartId: string
  quantity: number
}

// 删除购物车商品参数
export interface RemoveCartParams {
  cartIds: string[]
}

// 获取购物车列表
export const getCartList = async (): Promise<CartItem[]> => {
  return get<CartItem[]>('/cart/list')
}

// 添加商品到购物车
export const addToCart = async (params: AddToCartParams): Promise<void> => {
  return post<void>('/cart/add', params)
}

// 更新购物车商品数量
export const updateCartQuantity = async (params: UpdateCartParams): Promise<void> => {
  return put<void>('/cart/update', params)
}

// 删除购物车商品
export const removeFromCart = async (params: RemoveCartParams): Promise<void> => {
  return del<void>('/cart/remove', params)
}

// 清空购物车
export const clearCart = async (): Promise<void> => {
  return del<void>('/cart/clear')
} 
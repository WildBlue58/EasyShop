import { get, post } from '@/utils/request'
import type { PageResponse } from '@/config/api'

// 订单商品项接口
export interface OrderItem {
  productId: string
  productName: string
  description: string
  price: number
  quantity: number
  image: string
}

// 订单地址接口
export interface OrderAddress {
  name: string
  phone: string
  address: string
}

// 订单接口
export interface Order {
  id: string
  orderId: string
  productName: string
  description: string
  price: number
  quantity: number
  totalAmount: number
  status: 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled'
  statusText: string
  createTime: string
  image: string
  emoji: string
  bgGradient: string
}

// 订单详情接口
export interface OrderDetail {
  id: string
  orderId: string
  items: OrderItem[]
  totalAmount: number
  status: 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled'
  statusText: string
  createTime: string
  address: OrderAddress
  remark?: string
}

// 创建订单参数
export interface CreateOrderParams {
  items: {
    productId: string
    quantity: number
  }[]
  addressId: string
  remark?: string
}

// 创建订单响应
export interface CreateOrderResponse {
  orderId: string
  totalAmount: number
}

// 订单列表查询参数
export interface OrderListParams {
  page?: number
  pageSize?: number
  status?: 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled'
}

// 取消订单参数
export interface CancelOrderParams {
  orderId: string
  reason: string
}

// 确认收货参数
export interface ConfirmOrderParams {
  orderId: string
}

// 创建订单
export const createOrder = async (params: CreateOrderParams): Promise<CreateOrderResponse> => {
  return post<CreateOrderResponse>('/order/create', params)
}

// 获取订单列表
export const getOrderList = async (params?: OrderListParams): Promise<PageResponse<Order>> => {
  return get<PageResponse<Order>>('/order/list', params)
}

// 获取订单详情
export const getOrderDetail = async (orderId: string): Promise<OrderDetail> => {
  return get<OrderDetail>(`/order/detail/${orderId}`)
}

// 取消订单
export const cancelOrder = async (params: CancelOrderParams): Promise<void> => {
  return post<void>('/order/cancel', params)
}

// 确认收货
export const confirmOrder = async (params: ConfirmOrderParams): Promise<void> => {
  return post<void>('/order/confirm', params)
} 
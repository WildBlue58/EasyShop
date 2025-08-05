import { get } from '@/utils/request'
import type { PageResponse } from '@/config/api'
import type { Product } from './product'

// 搜索参数
export interface SearchParams {
  keyword?: string
  page?: number
  pageSize?: number
  categoryId?: string
  minPrice?: number
  maxPrice?: number
  sortBy?: 'price' | 'sales' | 'createTime'
  sortOrder?: 'asc' | 'desc'
}

// 搜索商品
export const searchProducts = async (params?: SearchParams): Promise<PageResponse<Product>> => {
  return get<PageResponse<Product>>('/search/products', params)
} 
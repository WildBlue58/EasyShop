import { get } from '@/utils/request'
import type { PageResponse } from '@/config/api'

// 轮播图接口
export interface Banner {
  id: string
  title: string
  subtitle: string
  image: string
  link: string
  sort: number
}

// 商品分类接口
export interface Category {
  id: string
  name: string
  icon: string
  color: string
  sort: number
}

// 商品接口
export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice: number
  image: string
  emoji: string
  bgGradient: string
  categoryId: string
  categoryName: string
  stock: number
  sales: number
}

// 商品详情接口
export interface ProductDetail extends Product {
  images: string[]
  specifications: Record<string, any>
  details: string
}

// 商品列表查询参数
export interface ProductListParams {
  page?: number
  pageSize?: number
  categoryId?: string
  keyword?: string
  minPrice?: number
  maxPrice?: number
  sortBy?: 'price' | 'sales' | 'createTime'
  sortOrder?: 'asc' | 'desc'
}

// 热门商品查询参数
export interface HotProductParams {
  limit?: number
  categoryId?: string
}

// 获取轮播图列表
export const getBannerList = async (): Promise<Banner[]> => {
  return get<Banner[]>('/product/banner/list')
}

// 获取商品分类列表
export const getCategoryList = async (): Promise<Category[]> => {
  return get<Category[]>('/product/category/list')
}

// 获取热门商品
export const getHotProducts = async (params?: HotProductParams): Promise<Product[]> => {
  return get<Product[]>('/product/hot', params)
}

// 获取商品列表
export const getProductList = async (params?: ProductListParams): Promise<PageResponse<Product>> => {
  return get<PageResponse<Product>>('/product/list', params)
}

// 获取商品详情
export const getProductDetail = async (id: string): Promise<ProductDetail> => {
  return get<ProductDetail>(`/product/detail/${id}`)
} 
// API配置文件
export const API_CONFIG = {
  // 基础URL - 根据环境选择不同的API地址
  BASE_URL: process.env.NODE_ENV === 'development'
    ? 'http://localhost:3000/api'  // 本地开发服务器
    : 'https://qfcigemyxxai.sealoshzh.site/api',  // 生产服务器
  
  // 请求超时时间
  TIMEOUT: 10000,
  
  // 请求头
  HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
}

// 响应状态码
export const HTTP_STATUS = {
  SUCCESS: 200,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_ERROR: 500
}

// 通用响应接口
export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}

// 分页响应接口
export interface PageResponse<T = any> {
  list: T[]
  total: number
  page: number
  pageSize: number
} 
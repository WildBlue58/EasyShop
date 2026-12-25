// 默认开启内置演示数据（纯前端 mock，无需后端即可在 Vercel 等静态托管运行）。
// 如需连接真实后端，设置 VITE_API_BASE_URL 或 VITE_USE_MOCK=false。
const mockFlag = import.meta.env.VITE_USE_MOCK
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL

export const USE_MOCK = mockFlag === 'true' || (mockFlag !== 'false' && !apiBaseUrl)

export const API_CONFIG = {
  // 基础URL - 仅在关闭 mock 时生效
  BASE_URL: apiBaseUrl
    || (import.meta.env.DEV
      ? 'http://localhost:3000/api'  // 本地开发服务器
      : 'https://qfcigemyxxai.sealoshzh.site/api'),  // 生产服务器

  // 是否使用内置演示数据
  USE_MOCK,
  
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

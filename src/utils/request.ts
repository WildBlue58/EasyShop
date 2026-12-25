import { API_CONFIG, HTTP_STATUS } from '@/config/api'
import type { ApiResponse } from '@/config/api'
import { ApiError, handleApiError, handleNetworkError } from './error'
import { mockRequest } from '@/mock'

// 请求拦截器
const requestInterceptor = (options: UniApp.RequestOptions) => {
  // 演示模式使用内置数据，不发真实网络请求
  if (!API_CONFIG.USE_MOCK) {
    options.url = API_CONFIG.BASE_URL + options.url
  }
  
  // 添加默认请求头
  options.header = {
    ...API_CONFIG.HEADERS,
    ...options.header
  }
  
  // 添加token
  const token = uni.getStorageSync('token')
  if (token) {
    options.header.Authorization = `Bearer ${token}`
  }
  
  // 设置超时时间
  options.timeout = API_CONFIG.TIMEOUT
  
  return options
}

// 响应拦截器
const responseInterceptor = (response: UniApp.RequestSuccessCallbackResult): ApiResponse => {
  const { statusCode, data } = response
  
  // 处理HTTP状态码
  if (statusCode !== HTTP_STATUS.SUCCESS) {
    throw new ApiError(statusCode, `HTTP错误: ${statusCode}`)
  }
  
  // 处理业务状态码
  const apiResponse = data as ApiResponse
  if (apiResponse.code !== HTTP_STATUS.SUCCESS) {
    throw new ApiError(apiResponse.code, apiResponse.message || '请求失败')
  }
  
  return apiResponse
}

// 统一请求方法
export const request = <T = any>(options: UniApp.RequestOptions): Promise<T> => {
  return new Promise((resolve, reject) => {
    // 请求拦截
    const interceptedOptions = requestInterceptor(options)
    
    // 添加调试信息
    console.log('发送请求:', {
      url: interceptedOptions.url,
      method: interceptedOptions.method,
      data: interceptedOptions.data,
      header: interceptedOptions.header
    })

    if (API_CONFIG.USE_MOCK) {
      mockRequest<T>(interceptedOptions)
        .then(resolve)
        .catch((error) => {
          console.error('请求失败:', error)
          handleApiError(error)
          reject(error)
        })
      return
    }
    
    uni.request({
      ...interceptedOptions,
      success: (response) => {
        console.log('请求成功:', response)
        try {
          const result = responseInterceptor(response)
          resolve(result.data)
        } catch (error) {
          console.error('响应处理错误:', error)
          handleApiError(error)
          reject(error)
        }
      },
      fail: (error) => {
        console.error('请求失败:', error)
        console.error('请求配置:', interceptedOptions)
        
        // 提供更详细的错误信息
        let errorMessage = '网络请求失败'
        if (error.errMsg) {
          errorMessage = `请求失败: ${error.errMsg}`
        }
        
        handleNetworkError()
        reject(new Error(errorMessage))
      }
    })
  })
}

// GET请求
export const get = <T = any>(url: string, data?: any): Promise<T> => {
  return request<T>({
    url,
    method: 'GET',
    data
  })
}

// POST请求
export const post = <T = any>(url: string, data?: any): Promise<T> => {
  return request<T>({
    url,
    method: 'POST',
    data
  })
}

// PUT请求
export const put = <T = any>(url: string, data?: any): Promise<T> => {
  return request<T>({
    url,
    method: 'PUT',
    data
  })
}

// DELETE请求
export const del = <T = any>(url: string, data?: any): Promise<T> => {
  return request<T>({
    url,
    method: 'DELETE',
    data
  })
} 

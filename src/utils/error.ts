import { HTTP_STATUS } from '@/config/api'

// 错误处理工具
export class ApiError extends Error {
  code: number
  message: string

  constructor(code: number, message: string) {
    super(message)
    this.code = code
    this.message = message
  }
}

// 统一错误处理
export const handleApiError = (error: any) => {
  console.error('API错误:', error)
  
  let message = '网络请求失败'
  
  if (error instanceof ApiError) {
    message = error.message
  } else if (error.message) {
    message = error.message
  }
  
  // 根据错误码处理
  if (error.code === HTTP_STATUS.UNAUTHORIZED) {
    // 401错误，清除登录状态并跳转到登录页
    uni.removeStorageSync('token')
    uni.removeStorageSync('userInfo')
    uni.reLaunch({
      url: '/pages/login/login'
    })
    return
  }
  
  // 显示错误提示
  uni.showToast({
    title: message,
    icon: 'none',
    duration: 2000
  })
}

// 网络错误处理
export const handleNetworkError = () => {
  uni.showToast({
    title: '网络连接失败，请检查网络设置',
    icon: 'none',
    duration: 3000
  })
}

// 服务器错误处理
export const handleServerError = () => {
  uni.showToast({
    title: '服务器错误，请稍后重试',
    icon: 'none',
    duration: 3000
  })
} 
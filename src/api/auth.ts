import { get, post } from '@/utils/request'

// 认证相关接口类型
export interface LoginParams {
  username: string
  password: string
}

export interface RegisterParams {
  username: string
  password: string
  confirmPassword: string
  phone?: string
  email?: string
}

export interface UserInfo {
  id: string
  username: string
  avatar?: string
  phone?: string
  email?: string
  createTime?: string
}

export interface LoginResponse {
  token: string
  userInfo: UserInfo
}

// 用户登录
export const login = async (params: LoginParams): Promise<LoginResponse> => {
  return post<LoginResponse>('/auth/login', params)
}

// 用户注册
export const register = async (params: RegisterParams): Promise<void> => {
  return post<void>('/auth/register', params)
}

// 退出登录
export const logout = async (): Promise<void> => {
  return post<void>('/auth/logout')
}

// 获取用户信息
export const getUserProfile = async (): Promise<UserInfo> => {
  return get<UserInfo>('/auth/profile')
}

// 保存登录状态
export const saveLoginState = (response: LoginResponse) => {
  try {
    uni.setStorageSync('token', response.token)
    uni.setStorageSync('userInfo', JSON.stringify(response.userInfo))
  } catch (error) {
    console.error('保存登录状态失败:', error)
  }
}

// 获取登录状态
export const getLoginState = () => {
  try {
    const token = uni.getStorageSync('token')
    const userInfo = uni.getStorageSync('userInfo')
    
    if (token && userInfo) {
      return {
        token,
        userInfo: JSON.parse(userInfo) as UserInfo
      }
    }
    return null
  } catch (error) {
    console.error('获取登录状态失败:', error)
    return null
  }
}

// 清除登录状态
export const clearLoginState = () => {
  try {
    uni.removeStorageSync('token')
    uni.removeStorageSync('userInfo')
  } catch (error) {
    console.error('清除登录状态失败:', error)
  }
}

// 检查是否已登录
export const isLoggedIn = (): boolean => {
  return getLoginState() !== null
} 
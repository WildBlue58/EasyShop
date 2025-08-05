import { get, post, put, del } from '@/utils/request'

// 收货地址接口
export interface Address {
  id: string
  name: string
  phone: string
  province: string
  city: string
  district: string
  address: string
  isDefault: boolean
}

// 更新用户信息参数
export interface UpdateProfileParams {
  username?: string
  phone?: string
  email?: string
  avatar?: string
}

// 修改密码参数
export interface ChangePasswordParams {
  oldPassword: string
  newPassword: string
  confirmPassword: string
}

// 添加地址参数
export interface AddAddressParams {
  name: string
  phone: string
  province: string
  city: string
  district: string
  address: string
  isDefault: boolean
}

// 更新地址参数
export interface UpdateAddressParams extends AddAddressParams {
  id: string
}

// 删除地址参数
export interface DeleteAddressParams {
  id: string
}

// 更新用户信息
export const updateProfile = async (params: UpdateProfileParams): Promise<void> => {
  return put<void>('/user/profile', params)
}

// 修改密码
export const changePassword = async (params: ChangePasswordParams): Promise<void> => {
  return put<void>('/user/password', params)
}

// 获取收货地址列表
export const getAddressList = async (): Promise<Address[]> => {
  return get<Address[]>('/user/address/list')
}

// 添加收货地址
export const addAddress = async (params: AddAddressParams): Promise<void> => {
  return post<void>('/user/address/add', params)
}

// 更新收货地址
export const updateAddress = async (params: UpdateAddressParams): Promise<void> => {
  return put<void>('/user/address/update', params)
}

// 删除收货地址
export const deleteAddress = async (params: DeleteAddressParams): Promise<void> => {
  return del<void>('/user/address/delete', params)
} 
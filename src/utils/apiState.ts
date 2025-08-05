import { ref } from 'vue'

// API状态管理
export class ApiState {
  loading = ref(false)
  error = ref<string | null>(null)
  data = ref<any>(null)

  // 开始加载
  startLoading() {
    this.loading.value = true
    this.error.value = null
  }

  // 加载成功
  setData(data: any) {
    this.data.value = data
    this.loading.value = false
    this.error.value = null
  }

  // 加载失败
  setError(error: string) {
    this.error.value = error
    this.loading.value = false
  }

  // 重置状态
  reset() {
    this.loading.value = false
    this.error.value = null
    this.data.value = null
  }
}

// 创建API状态实例
export const createApiState = () => {
  return new ApiState()
}

// 通用API调用包装器
export const withApiState = async <T>(
  apiState: ApiState,
  apiCall: () => Promise<T>
): Promise<T | null> => {
  try {
    apiState.startLoading()
    const result = await apiCall()
    apiState.setData(result)
    return result
  } catch (error: any) {
    const errorMessage = error.message || '请求失败'
    apiState.setError(errorMessage)
    return null
  }
} 
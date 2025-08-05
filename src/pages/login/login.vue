<template>
  <view class="login-container">
    <!-- 背景渐变 -->
    <view class="bg-gradient"></view>
    
    <!-- 登录表单 -->
    <view class="login-content">
      <!-- Logo区域 -->
      <view class="logo-section">
        <view class="logo-container">
          <view class="logo-icon">E</view>
        </view>
        <text class="welcome-text">欢迎回来</text>
        <text class="subtitle">请登录您的账户</text>
      </view>

      <!-- 表单区域 -->
      <view class="form-section">
        <!-- 用户名输入框 -->
        <view class="input-group" :class="{ 'focused': usernameFocused }">
          <input 
            type="text" 
            class="input-field"
            placeholder="请输入用户名/手机号"
            v-model="formData.username"
            @focus="handleFocus('username')"
            @blur="handleBlur('username')"
            @confirm="handleLogin"
          />
          <text class="input-icon">👤</text>
        </view>

        <!-- 密码输入框 -->
        <view class="input-group" :class="{ 'focused': passwordFocused }">
          <input 
            type="password" 
            class="input-field"
            placeholder="请输入密码"
            v-model="formData.password"
            @focus="handleFocus('password')"
            @blur="handleBlur('password')"
            @confirm="handleLogin"
          />
          <text class="input-icon">🔒</text>
        </view>

        <!-- 登录按钮 -->
        <button 
          class="login-btn" 
          :class="{ 'loading': isLoading }"
          @click="handleLogin"
          :disabled="isLoading"
        >
          <text v-if="!isLoading">登录</text>
          <text v-else>登录中...</text>
        </button>

        <!-- 忘记密码 -->
        <view class="forgot-password">
          <text class="forgot-link" @click="handleForgotPassword">忘记密码？</text>
        </view>

        <!-- 注册链接 -->
        <view class="register-link-section">
          <text class="register-link" @click="goToRegister">没有账号？立即注册</text>
        </view>

        <!-- 测试账号提示 -->
        <view class="test-account">
          <text class="test-text">测试账号：admin / 123456</text>
        </view>
      </view>
    </view>

    <!-- 底部装饰 -->
    <view class="bottom-decoration"></view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { login, saveLoginState, isLoggedIn } from '@/api/auth'

// 响应式数据
const formData = reactive({
  username: '',
  password: ''
})

const usernameFocused = ref(false)
const passwordFocused = ref(false)
const isLoading = ref(false)

// 页面加载时检查登录状态
onMounted(() => {
  if (isLoggedIn()) {
    uni.switchTab({
      url: '/pages/index/index'
    })
  }
})

// 输入框聚焦处理
const handleFocus = (field: 'username' | 'password') => {
  if (field === 'username') {
    usernameFocused.value = true
  } else {
    passwordFocused.value = true
  }
}

// 输入框失焦处理
const handleBlur = (field: 'username' | 'password') => {
  if (field === 'username') {
    usernameFocused.value = false
  } else {
    passwordFocused.value = false
  }
}

// 登录处理
const handleLogin = async () => {
  if (!formData.username || !formData.password) {
    uni.showToast({
      title: '请填写完整的登录信息',
      icon: 'none',
      duration: 2000
    })
    return
  }

  isLoading.value = true

  try {
    // 调用登录API
    const response = await login({
      username: formData.username,
      password: formData.password
    })

    // 保存登录状态
    saveLoginState(response)

    // 登录成功提示
    uni.showToast({
      title: '登录成功',
      icon: 'success',
      duration: 2000
    })

    // 清空表单
    formData.username = ''
    formData.password = ''

    // 跳转到首页
    setTimeout(() => {
      uni.switchTab({
        url: '/pages/index/index'
      })
    }, 2000)

  } catch (error: any) {
    uni.showToast({
      title: error.message || '登录失败，请重试',
      icon: 'none',
      duration: 2000
    })
  } finally {
    isLoading.value = false
  }
}

// 忘记密码处理
const handleForgotPassword = () => {
  uni.showToast({
    title: '忘记密码功能开发中...',
    icon: 'none',
    duration: 2000
  })
}

// 跳转到注册页面
const goToRegister = () => {
  uni.navigateTo({
    url: '/pages/register/register'
  })
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  position: relative;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.bg-gradient {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  z-index: 1;
}

.login-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 120rpx 60rpx 80rpx;
  position: relative;
  z-index: 2;
}

/* Logo区域 */
.logo-section {
  text-align: center;
  margin-bottom: 100rpx;
}

.logo-container {
  width: 160rpx;
  height: 160rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 40rpx;
  margin: 0 auto 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(20rpx);
  border: 2rpx solid rgba(255, 255, 255, 0.3);
}

.logo-icon {
  width: 80rpx;
  height: 80rpx;
  background: #fff;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40rpx;
  color: #667eea;
  font-weight: bold;
}

.welcome-text {
  color: #fff;
  font-size: 56rpx;
  font-weight: 600;
  margin-bottom: 16rpx;
  display: block;
}

.subtitle {
  color: rgba(255, 255, 255, 0.8);
  font-size: 32rpx;
  display: block;
}

/* 表单区域 */
.form-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 40rpx;
}

.input-group {
  position: relative;
  transition: all 0.3s ease;
}

.input-group.focused {
  transform: scale(1.02);
}

.input-field {
  width: 100%;
  padding: 36rpx 40rpx;
  border: none;
  border-radius: 30rpx;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20rpx);
  color: #fff;
  font-size: 32rpx;
  transition: all 0.3s ease;
  border: 2rpx solid rgba(255, 255, 255, 0.2);
}

.input-field::placeholder {
  color: rgba(255, 255, 255, 0.7);
}

.input-group.focused .input-field {
  background: rgba(255, 255, 255, 0.25);
  border-color: rgba(255, 255, 255, 0.5);
  transform: translateY(-4rpx);
  box-shadow: 0 16rpx 50rpx rgba(0, 0, 0, 0.15);
}

.input-icon {
  position: absolute;
  right: 40rpx;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, 0.7);
  font-size: 36rpx;
}

/* 登录按钮 */
.login-btn {
  width: 100%;
  padding: 36rpx;
  border: none;
  border-radius: 30rpx;
  background: linear-gradient(135deg, #fff 0%, #f8f9fa 100%);
  color: #667eea;
  font-size: 36rpx;
  font-weight: 600;
  transition: all 0.3s ease;
  margin-top: 40rpx;
  box-shadow: 0 16rpx 50rpx rgba(0, 0, 0, 0.15);
  position: relative;
  overflow: hidden;
}

.login-btn:active {
  transform: translateY(-6rpx);
  box-shadow: 0 24rpx 70rpx rgba(0, 0, 0, 0.2);
}

.login-btn.loading {
  opacity: 0.8;
  pointer-events: none;
}

/* 忘记密码 */
.forgot-password {
  text-align: center;
  margin-top: 40rpx;
}

.forgot-link {
  color: rgba(255, 255, 255, 0.8);
  font-size: 28rpx;
  transition: color 0.3s ease;
}

.forgot-link:active {
  color: #fff;
}

/* 注册链接 */
.register-link-section {
  text-align: center;
  margin-top: 40rpx;
}

.register-link {
  color: rgba(255, 255, 255, 0.8);
  font-size: 28rpx;
  transition: color 0.3s ease;
}

.register-link:active {
  color: #fff;
}

/* 测试账号提示 */
.test-account {
  text-align: center;
  margin-top: 60rpx;
  padding: 20rpx;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20rpx;
  backdrop-filter: blur(10rpx);
}

.test-text {
  color: rgba(255, 255, 255, 0.6);
  font-size: 24rpx;
}

/* 底部装饰 */
.bottom-decoration {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 200rpx;
  background: linear-gradient(to top, rgba(255, 255, 255, 0.1), transparent);
  border-radius: 60rpx 60rpx 0 0;
  z-index: 1;
}

/* 动画效果 */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(60rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.logo-section {
  animation: fadeInUp 0.8s ease-out;
}

.input-group:nth-child(1) {
  animation: fadeInUp 0.8s ease-out 0.1s both;
}

.input-group:nth-child(2) {
  animation: fadeInUp 0.8s ease-out 0.2s both;
}

.login-btn {
  animation: fadeInUp 0.8s ease-out 0.3s both;
}

.forgot-password {
  animation: fadeInUp 0.8s ease-out 0.4s both;
}

.register-link-section {
  animation: fadeInUp 0.8s ease-out 0.5s both;
}

.test-account {
  animation: fadeInUp 0.8s ease-out 0.6s both;
}
</style> 
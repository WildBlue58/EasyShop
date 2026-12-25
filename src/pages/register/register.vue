<template>
  <view class="register-page">
    <view class="register-shell">
      <view class="brand-bar">
        <view class="brand-lockup">
          <view class="brand-mark">E</view>
          <view class="brand-copy">
            <text class="brand-name">EasyShop</text>
            <text class="brand-note">CURATED DAILY MARKET</text>
          </view>
        </view>
        <text class="brand-chip">创建新账户</text>
      </view>

      <view class="form-panel">
        <view class="form-heading">
          <text class="form-title">欢迎加入 EasyShop</text>
          <text class="form-subtitle">注册后即可同步购物车与订单，把喜欢的日常一次买齐。</text>
        </view>

        <view class="field">
          <text class="field-label">账号</text>
          <input
            type="text"
            class="field-input"
            :class="{ focused: usernameFocused }"
            placeholder="3 位以上用户名"
            v-model="formData.username"
            @focus="handleFocus('username')"
            @blur="handleBlur('username')"
            @confirm="handleRegister"
          />
        </view>

        <view class="field">
          <text class="field-label">密码</text>
          <input
            type="password"
            class="field-input"
            :class="{ focused: passwordFocused }"
            placeholder="6 位以上密码"
            v-model="formData.password"
            @focus="handleFocus('password')"
            @blur="handleBlur('password')"
            @confirm="handleRegister"
          />
        </view>

        <view class="field">
          <text class="field-label">确认密码</text>
          <input
            type="password"
            class="field-input"
            :class="{ focused: confirmPasswordFocused }"
            placeholder="请再次输入密码"
            v-model="formData.confirmPassword"
            @focus="handleFocus('confirmPassword')"
            @blur="handleBlur('confirmPassword')"
            @confirm="handleRegister"
          />
        </view>

        <button
          class="register-btn"
          :class="{ loading: isLoading }"
          @click="handleRegister"
          :disabled="isLoading"
        >
          {{ isLoading ? '注册中...' : '创建账户' }}
        </button>

        <view class="login-link-section">
          <text class="login-link" @click="goToLogin">已有账号？返回登录</text>
        </view>

        <view class="tips-box">
          <text class="tips-title">演示提示</text>
          <text class="tips-text">内置演示模式下，注册的新账号保存在当前浏览器中，可直接用于登录体验。</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { register } from '@/api/auth'

const formData = reactive({
  username: '',
  password: '',
  confirmPassword: ''
})

const usernameFocused = ref(false)
const passwordFocused = ref(false)
const confirmPasswordFocused = ref(false)
const isLoading = ref(false)

const handleFocus = (field: 'username' | 'password' | 'confirmPassword') => {
  if (field === 'username') {
    usernameFocused.value = true
  } else if (field === 'password') {
    passwordFocused.value = true
  } else {
    confirmPasswordFocused.value = true
  }
}

const handleBlur = (field: 'username' | 'password' | 'confirmPassword') => {
  if (field === 'username') {
    usernameFocused.value = false
  } else if (field === 'password') {
    passwordFocused.value = false
  } else {
    confirmPasswordFocused.value = false
  }
}

const showTip = (title: string) => {
  uni.showToast({
    title,
    icon: 'none',
    duration: 2000
  })
}

const validateForm = () => {
  if (!formData.username.trim()) {
    showTip('请输入用户名')
    return false
  }

  if (formData.username.length < 3) {
    showTip('用户名至少3个字符')
    return false
  }

  if (!formData.password) {
    showTip('请输入密码')
    return false
  }

  if (formData.password.length < 6) {
    showTip('密码至少6个字符')
    return false
  }

  if (!formData.confirmPassword) {
    showTip('请确认密码')
    return false
  }

  if (formData.password !== formData.confirmPassword) {
    showTip('两次密码输入不一致')
    return false
  }

  return true
}

const handleRegister = async () => {
  if (!validateForm()) {
    return
  }

  isLoading.value = true

  try {
    await register({
      username: formData.username,
      password: formData.password,
      confirmPassword: formData.confirmPassword
    })

    uni.showToast({
      title: '注册成功！',
      icon: 'success',
      duration: 2000
    })

    formData.username = ''
    formData.password = ''
    formData.confirmPassword = ''

    setTimeout(() => {
      uni.navigateTo({
        url: '/pages/login/login'
      })
    }, 2000)
  } catch (error: any) {
    uni.showToast({
      title: error.message || '注册失败，请重试',
      icon: 'none',
      duration: 2000
    })
  } finally {
    isLoading.value = false
  }
}

const goToLogin = () => {
  uni.navigateTo({
    url: '/pages/login/login'
  })
}
</script>

<style scoped>
.register-page {
  min-height: 100vh;
  padding: clamp(18px, 4vw, 56px);
  background:
    linear-gradient(180deg, rgba(255, 250, 241, 0.7), transparent 42%),
    #f1e8da;
  color: #17231d;
  box-sizing: border-box;
}

.register-shell {
  width: min(560px, 100%);
  margin: 0 auto;
  overflow: hidden;
  border: 1px solid rgba(25, 37, 31, 0.14);
  border-radius: 24px;
  background: #fffaf1;
  box-shadow: 0 28px 80px rgba(25, 37, 31, 0.12);
}

.brand-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 24px clamp(20px, 4vw, 36px);
  background: #17231d;
  color: #f7eedf;
}

.brand-lockup {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-mark {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 12px 12px 12px 3px;
  background: #ee6b3d;
  color: #17231d;
  font-family: "DM Serif Display", "Iowan Old Style", serif;
  font-size: 24px;
  font-weight: 700;
}

.brand-copy {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-family: "DM Serif Display", "Iowan Old Style", serif;
  font-size: 22px;
  line-height: 1;
}

.brand-note {
  margin-top: 5px;
  color: rgba(247, 238, 223, 0.62);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
}

.brand-chip {
  padding: 7px 12px;
  border: 1px solid rgba(247, 238, 223, 0.22);
  border-radius: 999px;
  color: rgba(247, 238, 223, 0.86);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

.form-panel {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: clamp(24px, 5vw, 40px);
}

.form-heading {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 4px;
}

.form-title {
  font-family: "Songti SC", "Noto Serif SC", serif;
  font-size: clamp(28px, 4vw, 36px);
  font-weight: 700;
  line-height: 1.15;
}

.form-subtitle {
  font-size: 14px;
  line-height: 1.7;
  color: rgba(23, 35, 29, 0.62);
}

.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.field-label {
  font-size: 13px;
  font-weight: 700;
  color: #17231d;
}

.field-input {
  height: 48px;
  padding: 0 14px;
  border: 1px solid #d7cdbd;
  border-radius: 12px;
  background: #fffdf8;
  color: #17231d;
  font-size: 15px;
  box-sizing: border-box;
}

.field-input.focused {
  border-color: #e96b3d;
  box-shadow: 0 0 0 3px rgba(233, 107, 61, 0.18);
}

.register-btn {
  height: 50px;
  line-height: 50px;
  margin-top: 6px;
  border: none;
  border-radius: 12px;
  background: #e96b3d;
  color: #17231d;
  font-size: 16px;
  font-weight: 700;
}

.register-btn::after {
  border: none;
}

.register-btn.loading {
  opacity: 0.7;
}

.login-link-section {
  text-align: center;
}

.login-link {
  color: #b54c22;
  font-size: 14px;
  font-weight: 600;
}

.tips-box {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px 16px;
  border: 1px dashed #d7cdbd;
  border-radius: 12px;
  background: #fbf3e6;
}

.tips-title {
  font-size: 12px;
  font-weight: 700;
  color: #8a5a12;
}

.tips-text {
  font-size: 12px;
  line-height: 1.6;
  color: rgba(23, 35, 29, 0.62);
}
</style>

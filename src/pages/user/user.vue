<template>
  <view class="user-container">
    <view class="user-header">
      <view class="user-info">
        <image class="avatar" src="/static/logo.png" />
        <view class="user-details">
          <text class="username">{{ userInfo.username || '用户' }}</text>
          <text class="user-id">ID: {{ userInfo.id || '未知' }}</text>
          <text class="user-contact" v-if="userInfo.phone || userInfo.email">
            {{ [userInfo.phone, userInfo.email].filter(Boolean).join(' · ') }}
          </text>
        </view>
      </view>
      <text class="demo-badge">演示账号</text>
    </view>

    <view class="menu-section">
      <view class="menu-item" @click="handleMenuClick('profile')">
        <text class="menu-icon">👤</text>
        <text class="menu-text">个人资料</text>
        <text class="menu-arrow">›</text>
      </view>

      <view class="menu-item" @click="handleMenuClick('address')">
        <text class="menu-icon">📍</text>
        <text class="menu-text">收货地址</text>
        <text class="menu-arrow">›</text>
      </view>

      <view class="menu-item" @click="handleMenuClick('favorite')">
        <text class="menu-icon">❤️</text>
        <text class="menu-text">我的收藏</text>
        <text class="menu-arrow">›</text>
      </view>

      <view class="menu-item" @click="handleMenuClick('settings')">
        <text class="menu-icon">⚙️</text>
        <text class="menu-text">设置</text>
        <text class="menu-arrow">›</text>
      </view>
    </view>

    <view class="menu-section">
      <view class="menu-item" @click="handleMenuClick('help')">
        <text class="menu-icon">❓</text>
        <text class="menu-text">帮助中心</text>
        <text class="menu-arrow">›</text>
      </view>

      <view class="menu-item" @click="handleMenuClick('about')">
        <text class="menu-icon">ℹ️</text>
        <text class="menu-text">关于我们</text>
        <text class="menu-arrow">›</text>
      </view>
    </view>

    <view class="menu-section">
      <view class="menu-item" @click="handleResetDemo">
        <text class="menu-icon">♻️</text>
        <text class="menu-text">重置演示数据</text>
        <text class="menu-arrow">›</text>
      </view>
    </view>

    <view class="logout-wrap">
      <button class="logout-btn" @click="handleLogout">退出登录</button>
      <text class="demo-tip">当前使用内置演示数据，所有操作仅保存在本机浏览器中。</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { getLoginState, clearLoginState, getUserProfile, logout } from '@/api/auth'
import type { UserInfo } from '@/api/auth'

const DEMO_STORAGE_KEYS = [
  'easyshop_demo_users',
  'easyshop_demo_cart',
  'easyshop_demo_orders',
  'easyshop_demo_addresses',
  'easyshop_demo_session'
]

const userInfo = ref<UserInfo>({
  id: '',
  username: '',
  avatar: undefined
})

onShow(async () => {
  const loginState = getLoginState()
  if (!loginState) {
    uni.reLaunch({
      url: '/pages/login/login'
    })
    return
  }

  userInfo.value = loginState.userInfo
  try {
    const profile = await getUserProfile()
    userInfo.value = profile
  } catch (error) {
    console.error('获取用户信息失败:', error)
  }
})

const clearDemoData = () => {
  DEMO_STORAGE_KEYS.forEach((key) => {
    try {
      uni.removeStorageSync(key)
    } catch (error) {
      console.warn('清理演示数据失败:', error)
    }
  })
}

const handleLogout = () => {
  uni.showModal({
    title: '确认退出',
    content: '确定要退出登录吗？',
    success: async (res) => {
      if (!res.confirm) return
      try {
        await logout()
      } catch (error) {
        console.warn('退出登录接口失败:', error)
      }
      clearLoginState()
      uni.reLaunch({
        url: '/pages/login/login'
      })
    }
  })
}

const handleResetDemo = () => {
  uni.showModal({
    title: '重置演示数据',
    content: '将清空演示账号下的购物车、订单与地址，并恢复初始状态。',
    success: (res) => {
      if (!res.confirm) return
      clearDemoData()
      clearLoginState()
      uni.showToast({
        title: '演示数据已重置',
        icon: 'success'
      })
      setTimeout(() => {
        uni.reLaunch({
          url: '/pages/login/login'
        })
      }, 600)
    }
  })
}

const menuLabels: Record<string, string> = {
  profile: '个人资料',
  address: '收货地址',
  favorite: '我的收藏',
  settings: '设置',
  help: '帮助中心',
  about: '关于我们'
}

const handleMenuClick = (type: string) => {
  uni.showToast({
    title: `${menuLabels[type] ?? '功能'}开发中`,
    icon: 'none'
  })
}
</script>

<style scoped>
.user-container {
  min-height: 100vh;
  padding: 24rpx 24rpx 140rpx;
  background: #f1e8da;
  color: #17231d;
  box-sizing: border-box;
}

.user-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20rpx;
  margin-bottom: 24rpx;
  padding: 36rpx 32rpx;
  border-radius: 28rpx;
  background: #17231d;
  color: #f7eedf;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 22rpx;
  min-width: 0;
}

.avatar {
  flex-shrink: 0;
  width: 104rpx;
  height: 104rpx;
  border: 2px solid rgba(247, 238, 223, 0.28);
  border-radius: 28rpx;
  background: #fffaf1;
}

.user-details {
  display: flex;
  flex-direction: column;
  gap: 8rpx;
  min-width: 0;
}

.username {
  font-family: "Songti SC", "Noto Serif SC", serif;
  font-size: 40rpx;
  font-weight: 700;
  line-height: 1.2;
}

.user-id,
.user-contact {
  font-size: 22rpx;
  color: rgba(247, 238, 223, 0.62);
  word-break: break-all;
}

.demo-badge {
  flex-shrink: 0;
  padding: 8rpx 16rpx;
  border: 1px solid rgba(245, 178, 77, 0.5);
  border-radius: 999rpx;
  color: #f5b24d;
  font-size: 20rpx;
  font-weight: 600;
  white-space: nowrap;
}

.menu-section {
  margin-bottom: 20rpx;
  overflow: hidden;
  border: 1px solid rgba(23, 35, 29, 0.1);
  border-radius: 28rpx;
  background: #fffaf1;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding: 28rpx 30rpx;
  border-bottom: 1px solid rgba(23, 35, 29, 0.08);
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-icon {
  font-size: 34rpx;
}

.menu-text {
  flex: 1;
  font-size: 28rpx;
  color: #17231d;
}

.menu-arrow {
  font-size: 36rpx;
  color: rgba(23, 35, 29, 0.36);
}

.logout-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20rpx;
  margin-top: 36rpx;
}

.logout-btn {
  width: 100%;
  height: 88rpx;
  line-height: 88rpx;
  border: 1px solid rgba(181, 76, 34, 0.35);
  border-radius: 999rpx;
  background: #fffaf1;
  color: #b54c22;
  font-size: 28rpx;
  font-weight: 600;
}

.logout-btn::after {
  border: none;
}

.demo-tip {
  font-size: 22rpx;
  line-height: 1.6;
  color: rgba(23, 35, 29, 0.5);
  text-align: center;
}
</style>

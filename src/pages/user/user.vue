<template>
  <view class="user-container">
    <!-- 用户信息头部 -->
    <view class="user-header">
      <view class="user-info">
        <image class="avatar" src="/static/logo.png" />
        <view class="user-details">
          <text class="username">{{ userInfo.username || '用户' }}</text>
          <text class="user-id">ID: {{ userInfo.id || '未知' }}</text>
        </view>
      </view>
      <button class="logout-btn" @click="handleLogout">退出登录</button>
    </view>

    <!-- 功能菜单 -->
    <view class="menu-section">
      <view class="menu-item" @click="handleMenuClick('profile')">
        <text class="menu-icon">👤</text>
        <text class="menu-text">个人资料</text>
        <text class="menu-arrow">></text>
      </view>
      
      <view class="menu-item" @click="handleMenuClick('address')">
        <text class="menu-icon">📍</text>
        <text class="menu-text">收货地址</text>
        <text class="menu-arrow">></text>
      </view>
      
      <view class="menu-item" @click="handleMenuClick('favorite')">
        <text class="menu-icon">❤️</text>
        <text class="menu-text">我的收藏</text>
        <text class="menu-arrow">></text>
      </view>
      
      <view class="menu-item" @click="handleMenuClick('settings')">
        <text class="menu-icon">⚙️</text>
        <text class="menu-text">设置</text>
        <text class="menu-arrow">></text>
      </view>
    </view>

    <!-- 其他功能 -->
    <view class="other-section">
      <view class="menu-item" @click="handleMenuClick('help')">
        <text class="menu-icon">❓</text>
        <text class="menu-text">帮助中心</text>
        <text class="menu-arrow">></text>
      </view>
      
      <view class="menu-item" @click="handleMenuClick('about')">
        <text class="menu-icon">ℹ️</text>
        <text class="menu-text">关于我们</text>
        <text class="menu-arrow">></text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getLoginState, clearLoginState, getUserProfile } from '@/api/auth'
import type { UserInfo } from '@/api/auth'

const userInfo = ref<UserInfo>({
  id: '',
  username: '',
  avatar: undefined
})

// 页面加载时获取用户信息
onMounted(async () => {
  const loginState = getLoginState()
  if (loginState) {
    userInfo.value = loginState.userInfo
    // 获取最新的用户信息
    try {
      const profile = await getUserProfile()
      userInfo.value = profile
    } catch (error) {
      console.error('获取用户信息失败:', error)
    }
  } else {
    // 如果未登录，跳转到登录页
    uni.reLaunch({
      url: '/pages/login/login'
    })
  }
})

// 退出登录
const handleLogout = () => {
  uni.showModal({
    title: '确认退出',
    content: '确定要退出登录吗？',
    success: (res) => {
      if (res.confirm) {
        clearLoginState()
        uni.reLaunch({
          url: '/pages/login/login'
        })
      }
    }
  })
}

// 菜单点击
const handleMenuClick = (type: string) => {
  const menuMap: Record<string, string> = {
    profile: '个人资料',
    address: '收货地址',
    favorite: '我的收藏',
    settings: '设置',
    help: '帮助中心',
    about: '关于我们'
  }
  
  uni.showToast({
    title: `进入${menuMap[type]}`,
    icon: 'none'
  })
}
</script>

<style scoped>
.user-container {
  min-height: 100vh;
  background: #f8f9fa;
  padding-bottom: 120rpx;
}

.user-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 60rpx 30rpx 40rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.avatar {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  border: 4rpx solid rgba(255, 255, 255, 0.3);
}

.user-details {
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.username {
  color: #fff;
  font-size: 36rpx;
  font-weight: 600;
}

.user-id {
  color: rgba(255, 255, 255, 0.8);
  font-size: 24rpx;
}

.logout-btn {
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
  border: 2rpx solid rgba(255, 255, 255, 0.3);
  border-radius: 25rpx;
  padding: 16rpx 24rpx;
  font-size: 24rpx;
  backdrop-filter: blur(10rpx);
}

.menu-section {
  background: #fff;
  margin: 20rpx 30rpx;
  border-radius: 20rpx;
  overflow: hidden;
}

.other-section {
  background: #fff;
  margin: 20rpx 30rpx;
  border-radius: 20rpx;
  overflow: hidden;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 30rpx;
  border-bottom: 2rpx solid #f0f0f0;
  transition: background-color 0.3s ease;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-item:active {
  background-color: #f8f9fa;
}

.menu-icon {
  font-size: 36rpx;
  margin-right: 20rpx;
  width: 40rpx;
  text-align: center;
}

.menu-text {
  flex: 1;
  font-size: 28rpx;
  color: #333;
}

.menu-arrow {
  font-size: 24rpx;
  color: #999;
}
</style> 
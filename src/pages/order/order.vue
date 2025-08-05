<template>
  <view class="order-container">
    <view class="header">
      <text class="title">我的订单</text>
    </view>
    
    <view class="order-list">
      <view class="order-item" v-for="(order, index) in orderList" :key="index">
        <view class="order-header">
          <text class="order-id">订单号：{{ order.orderId }}</text>
          <text class="order-status" :class="order.status">{{ order.statusText }}</text>
        </view>
        
        <view class="order-content">
          <view class="product-info">
            <view class="product-image" :style="{ background: order.bgGradient }">
              <text class="product-emoji">{{ order.emoji }}</text>
            </view>
            <view class="product-details">
              <text class="product-name">{{ order.productName }}</text>
              <text class="product-desc">{{ order.description }}</text>
              <view class="product-price">
                <text class="price-symbol">¥</text>
                <text class="price-value">{{ order.price }}</text>
              </view>
            </view>
          </view>
        </view>
        
        <view class="order-footer">
          <text class="order-time">{{ order.createTime }}</text>
          <view class="order-actions">
            <button class="action-btn" v-if="order.status === 'pending'">取消订单</button>
            <button class="action-btn primary" v-if="order.status === 'pending'">确认收货</button>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getOrderList } from '@/api/order'
import type { Order } from '@/api/order'

const orderList = ref<Order[]>([])
const loading = ref(false)

// 页面加载时获取订单列表
onMounted(async () => {
  await loadOrderList()
})

// 加载订单列表
const loadOrderList = async () => {
  loading.value = true
  try {
    const response = await getOrderList({
      page: 1,
      pageSize: 20
    })
    orderList.value = response.list
  } catch (error) {
    console.error('加载订单列表失败:', error)
    uni.showToast({
      title: '加载订单列表失败',
      icon: 'error'
    })
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.order-container {
  min-height: 100vh;
  background: #f8f9fa;
  padding: 20rpx;
  padding-bottom: 120rpx;
}

.header {
  background: #fff;
  padding: 30rpx;
  border-radius: 20rpx;
  margin-bottom: 20rpx;
}

.title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
}

.order-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.order-item {
  background: #fff;
  border-radius: 20rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
}

.order-header {
  padding: 30rpx;
  border-bottom: 2rpx solid #f0f0f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.order-id {
  font-size: 26rpx;
  color: #666;
}

.order-status {
  font-size: 24rpx;
  padding: 8rpx 16rpx;
  border-radius: 20rpx;
}

.order-status.pending {
  background: #fff3cd;
  color: #856404;
}

.order-status.completed {
  background: #d4edda;
  color: #155724;
}

.order-content {
  padding: 30rpx;
}

.product-info {
  display: flex;
  gap: 20rpx;
}

.product-image {
  width: 120rpx;
  height: 120rpx;
  border-radius: 15rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-emoji {
  font-size: 40rpx;
}

.product-details {
  flex: 1;
}

.product-name {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
  margin-bottom: 8rpx;
}

.product-desc {
  font-size: 24rpx;
  color: #666;
  margin-bottom: 15rpx;
}

.product-price {
  display: flex;
  align-items: baseline;
}

.price-symbol {
  font-size: 20rpx;
  color: #ff4757;
  font-weight: 500;
}

.price-value {
  font-size: 28rpx;
  color: #ff4757;
  font-weight: 600;
}

.order-footer {
  padding: 30rpx;
  border-top: 2rpx solid #f0f0f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.order-time {
  font-size: 24rpx;
  color: #999;
}

.order-actions {
  display: flex;
  gap: 15rpx;
}

.action-btn {
  background: #f8f9fa;
  color: #666;
  border: 2rpx solid #e9ecef;
  border-radius: 20rpx;
  padding: 10rpx 20rpx;
  font-size: 24rpx;
}

.action-btn.primary {
  background: #667eea;
  color: #fff;
  border-color: #667eea;
}
</style> 
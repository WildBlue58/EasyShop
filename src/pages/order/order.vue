<template>
  <view class="order-container">
    <Loading :loading="loading" text="加载中..." />

    <view class="header">
      <view class="header-copy">
        <text class="title">我的订单</text>
        <text class="subtitle">查看进度，管理每一笔下单</text>
      </view>
    </view>

    <scroll-view class="filter-scroll" scroll-x>
      <view class="filter-tabs">
        <text
          v-for="tab in statusTabs"
          :key="tab.value"
          class="filter-tab"
          :class="{ active: activeStatus === tab.value }"
          @click="activeStatus = tab.value"
        >
          {{ tab.label }}
        </text>
      </view>
    </scroll-view>

    <view v-if="!loading && filteredOrders.length === 0" class="empty-state">
      <text class="empty-emoji">🧾</text>
      <text class="empty-title">{{ activeStatus === 'all' ? '还没有订单' : '这个状态下暂无订单' }}</text>
      <text class="empty-desc">去逛逛今日精选，把喜欢的日常带回家</text>
      <button class="primary-btn" @click="goToGoods">去逛逛</button>
    </view>

    <view v-else class="order-list">
      <view class="order-item" v-for="order in filteredOrders" :key="order.id">
        <view class="order-header">
          <text class="order-id">订单号 {{ order.orderId }}</text>
          <text class="order-status" :class="`status-${order.status}`">{{ order.statusText }}</text>
        </view>

        <view class="order-content">
          <view class="product-image" :style="{ background: order.bgGradient }">
            <text class="product-emoji">{{ order.emoji }}</text>
          </view>
          <view class="product-info">
            <text class="product-name">{{ order.productName }}</text>
            <text class="product-desc">{{ order.description }}</text>
            <view class="product-meta">
              <view class="product-price">
                <text class="price-symbol">¥</text>
                <text class="price-value">{{ order.price }}</text>
              </view>
              <text class="product-quantity">× {{ order.quantity }}</text>
            </view>
          </view>
        </view>

        <view class="order-footer">
          <view class="order-total">
            <text class="order-time">{{ formatTime(order.createTime) }}</text>
            <text class="total-text">实付 ¥{{ order.totalAmount }}</text>
          </view>
          <view class="order-actions">
            <button
              v-if="order.status === 'pending'"
              class="action-btn ghost"
              @click="handleCancel(order)"
            >
              取消订单
            </button>
            <button
              v-if="order.status === 'shipped'"
              class="action-btn primary"
              @click="handleConfirm(order)"
            >
              确认收货
            </button>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { getOrderList, cancelOrder, confirmOrder } from '@/api/order'
import type { Order } from '@/api/order'
import Loading from '@/components/common/Loading.vue'

type StatusFilter = 'all' | 'pending' | 'shipped' | 'completed' | 'cancelled'

const statusTabs: Array<{ label: string; value: StatusFilter }> = [
  { label: '全部', value: 'all' },
  { label: '待付款', value: 'pending' },
  { label: '已发货', value: 'shipped' },
  { label: '已完成', value: 'completed' },
  { label: '已取消', value: 'cancelled' }
]

const orderList = ref<Order[]>([])
const loading = ref(false)
const activeStatus = ref<StatusFilter>('all')

const filteredOrders = computed(() => {
  if (activeStatus.value === 'all') return orderList.value
  return orderList.value.filter((order) => order.status === activeStatus.value)
})

onShow(async () => {
  try {
    if (uni.getStorageSync('easyshop_orders_show_all')) {
      uni.removeStorageSync('easyshop_orders_show_all')
      activeStatus.value = 'all'
    }
  } catch (error) {
    console.warn('读取订单筛选状态失败:', error)
  }
  await loadOrderList()
})

const loadOrderList = async () => {
  loading.value = true
  try {
    const response = await getOrderList({
      page: 1,
      pageSize: 50
    })
    orderList.value = response.list
  } catch (error) {
    console.error('加载订单列表失败:', error)
  } finally {
    loading.value = false
  }
}

const formatTime = (value: string) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  const pad = (num: number) => String(num).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

const goToGoods = () => {
  uni.switchTab({
    url: '/pages/goods/goods'
  })
}

const handleCancel = (order: Order) => {
  uni.showModal({
    title: '取消订单',
    content: `确定要取消订单 ${order.orderId} 吗？`,
    success: async (res) => {
      if (!res.confirm) return
      try {
        await cancelOrder({
          orderId: order.orderId,
          reason: '用户主动取消'
        })
        await loadOrderList()
        uni.showToast({
          title: '订单已取消',
          icon: 'success'
        })
      } catch (error) {
        console.error('取消订单失败:', error)
      }
    }
  })
}

const handleConfirm = (order: Order) => {
  uni.showModal({
    title: '确认收货',
    content: `确认已收到订单 ${order.orderId} 的商品吗？`,
    success: async (res) => {
      if (!res.confirm) return
      try {
        await confirmOrder({
          orderId: order.orderId
        })
        await loadOrderList()
        uni.showToast({
          title: '已确认收货',
          icon: 'success'
        })
      } catch (error) {
        console.error('确认收货失败:', error)
      }
    }
  })
}
</script>

<style scoped>
.order-container {
  min-height: 100vh;
  padding: 24rpx 24rpx 140rpx;
  background: #f1e8da;
  color: #17231d;
  box-sizing: border-box;
}

.header {
  margin-bottom: 24rpx;
}

.header-copy {
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.title {
  font-family: "Songti SC", "Noto Serif SC", serif;
  font-size: 44rpx;
  font-weight: 700;
}

.subtitle {
  font-size: 24rpx;
  color: rgba(23, 35, 29, 0.56);
}

.filter-scroll {
  margin-bottom: 24rpx;
  white-space: nowrap;
}

.filter-tabs {
  display: inline-flex;
  gap: 14rpx;
}

.filter-tab {
  padding: 14rpx 28rpx;
  border: 1px solid rgba(23, 35, 29, 0.16);
  border-radius: 999rpx;
  background: #fffaf1;
  color: rgba(23, 35, 29, 0.72);
  font-size: 24rpx;
  font-weight: 500;
}

.filter-tab.active {
  border-color: #17231d;
  background: #17231d;
  color: #f7eedf;
}

.order-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.order-item {
  padding: 26rpx;
  border: 1px solid rgba(23, 35, 29, 0.1);
  border-radius: 28rpx;
  background: #fffaf1;
}

.order-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16rpx;
  padding-bottom: 20rpx;
  border-bottom: 1px solid rgba(23, 35, 29, 0.1);
}

.order-id {
  font-size: 23rpx;
  color: rgba(23, 35, 29, 0.56);
}

.order-status {
  padding: 6rpx 18rpx;
  border-radius: 999rpx;
  font-size: 22rpx;
  font-weight: 600;
  white-space: nowrap;
}

.status-pending {
  background: #fbe7c6;
  color: #8a5a12;
}

.status-paid {
  background: #dceee6;
  color: #23604c;
}

.status-shipped {
  background: #e2ebf4;
  color: #2c5578;
}

.status-completed {
  background: #e8e7df;
  color: #4b5a51;
}

.status-cancelled {
  background: #f6e0da;
  color: #9c4331;
}

.order-content {
  display: flex;
  gap: 22rpx;
  padding: 22rpx 0;
}

.product-image {
  flex-shrink: 0;
  width: 148rpx;
  height: 148rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 22rpx;
}

.product-emoji {
  font-size: 60rpx;
  line-height: 1;
}

.product-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.product-name {
  margin-bottom: 8rpx;
  font-size: 29rpx;
  font-weight: 600;
  color: #17231d;
}

.product-desc {
  margin-bottom: 14rpx;
  font-size: 23rpx;
  line-height: 1.5;
  color: rgba(23, 35, 29, 0.56);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.product-meta {
  margin-top: auto;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.product-price {
  display: flex;
  align-items: baseline;
}

.price-symbol {
  font-size: 20rpx;
  font-weight: 600;
  color: #d15c2e;
}

.price-value {
  font-size: 30rpx;
  font-weight: 700;
  color: #d15c2e;
}

.product-quantity {
  font-size: 23rpx;
  color: rgba(23, 35, 29, 0.5);
}

.order-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16rpx;
  padding-top: 20rpx;
  border-top: 1px solid rgba(23, 35, 29, 0.1);
}

.order-total {
  display: flex;
  flex-direction: column;
  gap: 6rpx;
}

.order-time {
  font-size: 22rpx;
  color: rgba(23, 35, 29, 0.5);
}

.total-text {
  font-size: 26rpx;
  font-weight: 600;
  color: #17231d;
}

.order-actions {
  display: flex;
  gap: 14rpx;
}

.action-btn {
  margin: 0;
  padding: 12rpx 28rpx;
  border-radius: 999rpx;
  font-size: 24rpx;
  font-weight: 600;
  line-height: 1.5;
}

.action-btn::after {
  border: none;
}

.action-btn.ghost {
  border: 1px solid rgba(23, 35, 29, 0.2);
  background: transparent;
  color: #17231d;
}

.action-btn.primary {
  border: none;
  background: #e96b3d;
  color: #17231d;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 120rpx 32rpx;
  border: 1px solid rgba(23, 35, 29, 0.1);
  border-radius: 28rpx;
  background: #fffaf1;
  text-align: center;
}

.empty-emoji {
  margin-bottom: 24rpx;
  font-size: 88rpx;
}

.empty-title {
  margin-bottom: 12rpx;
  font-size: 32rpx;
  font-weight: 600;
}

.empty-desc {
  margin-bottom: 32rpx;
  font-size: 24rpx;
  color: rgba(23, 35, 29, 0.56);
}

.primary-btn {
  padding: 20rpx 48rpx;
  border: none;
  border-radius: 999rpx;
  background: #e96b3d;
  color: #17231d;
  font-size: 28rpx;
  font-weight: 600;
}

.primary-btn::after {
  border: none;
}
</style>

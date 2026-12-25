<template>
  <view class="cart-container">
    <Loading :loading="loading" text="加载中..." />

    <view class="header">
      <view class="header-copy">
        <text class="title">购物车</text>
        <text class="subtitle">{{ cartList.length > 0 ? `共 ${totalQuantity} 件商品` : '把喜欢的日常先放进来' }}</text>
      </view>
      <text v-if="cartList.length > 0" class="clear-link" @click="handleClear">清空</text>
    </view>

    <view v-if="!loading && cartList.length === 0" class="empty-state">
      <text class="empty-emoji">🛒</text>
      <text class="empty-title">购物车还是空的</text>
      <text class="empty-desc">去逛逛今日精选，把喜欢的日常带回家</text>
      <button class="primary-btn" @click="goToGoods">去逛逛</button>
    </view>

    <view v-else class="cart-list">
      <view class="cart-item" v-for="item in cartList" :key="item.id">
        <view class="item-image" :style="{ background: item.bgGradient }">
          <text class="item-emoji">{{ item.emoji }}</text>
        </view>
        <view class="item-info">
          <text class="item-name">{{ item.productName }}</text>
          <text class="item-desc">{{ item.description }}</text>
          <view class="item-bottom">
            <view class="item-price">
              <text class="price-symbol">¥</text>
              <text class="price-value">{{ item.price }}</text>
            </view>
            <view class="stepper">
              <text class="stepper-btn" :class="{ disabled: item.quantity <= 1 }" @click="changeQuantity(item, -1)">−</text>
              <text class="stepper-value">{{ item.quantity }}</text>
              <text class="stepper-btn" :class="{ disabled: item.quantity >= item.stock }" @click="changeQuantity(item, 1)">+</text>
            </view>
          </view>
        </view>
        <text class="remove-btn" @click="handleRemove(item)">删除</text>
      </view>
    </view>

    <view class="cart-footer" v-if="cartList.length > 0">
      <view class="total">
        <text class="total-label">合计</text>
        <view class="total-price-row">
          <text class="price-symbol">¥</text>
          <text class="total-price">{{ totalPrice }}</text>
        </view>
      </view>
      <button class="checkout-btn" :disabled="submitting" @click="handleCheckout">
        {{ submitting ? '提交中...' : '去结算' }}
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { getCartList, removeFromCart, updateCartQuantity, clearCart } from '@/api/cart'
import { createOrder } from '@/api/order'
import { getAddressList } from '@/api/user'
import type { CartItem } from '@/api/cart'
import Loading from '@/components/common/Loading.vue'

const cartList = ref<CartItem[]>([])
const loading = ref(false)
const submitting = ref(false)

const totalQuantity = computed(() => {
  return cartList.value.reduce((sum, item) => sum + item.quantity, 0)
})

const totalPrice = computed(() => {
  return cartList.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
})

onShow(async () => {
  await loadCartList()
})

const loadCartList = async () => {
  loading.value = true
  try {
    const data = await getCartList()
    cartList.value = data
  } catch (error) {
    console.error('加载购物车失败:', error)
  } finally {
    loading.value = false
  }
}

const changeQuantity = async (item: CartItem, delta: number) => {
  const next = item.quantity + delta
  if (next < 1) return
  if (next > item.stock) {
    uni.showToast({
      title: '已达到库存上限',
      icon: 'none'
    })
    return
  }
  try {
    await updateCartQuantity({
      cartId: item.id,
      quantity: next
    })
    item.quantity = next
  } catch (error) {
    console.error('更新数量失败:', error)
  }
}

const handleRemove = async (item: CartItem) => {
  try {
    await removeFromCart({
      cartIds: [item.id]
    })
    await loadCartList()
    uni.showToast({
      title: '已删除',
      icon: 'success'
    })
  } catch (error) {
    console.error('删除商品失败:', error)
  }
}

const handleClear = () => {
  uni.showModal({
    title: '清空购物车',
    content: '确定要移除购物车中的全部商品吗？',
    success: async (res) => {
      if (!res.confirm) return
      try {
        await clearCart()
        await loadCartList()
      } catch (error) {
        console.error('清空购物车失败:', error)
      }
    }
  })
}

const goToGoods = () => {
  uni.switchTab({
    url: '/pages/goods/goods'
  })
}

const handleCheckout = async () => {
  if (cartList.value.length === 0 || submitting.value) return
  submitting.value = true
  try {
    const addresses = await getAddressList().catch(() => [])
    const address = addresses.find((item) => item.isDefault) ?? addresses[0]
    await createOrder({
      items: cartList.value.map((item) => ({
        productId: item.productId,
        quantity: item.quantity
      })),
      addressId: address?.id ?? ''
    })
    try {
      uni.setStorageSync('easyshop_orders_show_all', '1')
    } catch (error) {
      console.warn('记录订单筛选状态失败:', error)
    }
    await clearCart()
    await loadCartList()
    uni.showToast({
      title: '下单成功',
      icon: 'success'
    })
    setTimeout(() => {
      uni.switchTab({
        url: '/pages/order/order'
      })
    }, 600)
  } catch (error) {
    console.error('结算失败:', error)
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.cart-container {
  min-height: 100vh;
  padding: 24rpx 24rpx 220rpx;
  background: #f1e8da;
  color: #17231d;
  box-sizing: border-box;
}

.header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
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

.clear-link {
  font-size: 24rpx;
  font-weight: 600;
  color: #b54c22;
}

.cart-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.cart-item {
  position: relative;
  display: flex;
  gap: 22rpx;
  padding: 24rpx;
  border: 1px solid rgba(23, 35, 29, 0.1);
  border-radius: 28rpx;
  background: #fffaf1;
}

.item-image {
  flex-shrink: 0;
  width: 156rpx;
  height: 156rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 22rpx;
}

.item-emoji {
  font-size: 62rpx;
  line-height: 1;
}

.item-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.item-name {
  margin-bottom: 8rpx;
  padding-right: 72rpx;
  font-size: 30rpx;
  font-weight: 600;
  line-height: 1.35;
  color: #17231d;
}

.item-desc {
  margin-bottom: 18rpx;
  font-size: 23rpx;
  line-height: 1.5;
  color: rgba(23, 35, 29, 0.56);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.item-bottom {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16rpx;
}

.item-price {
  display: flex;
  align-items: baseline;
}

.price-symbol {
  font-size: 20rpx;
  font-weight: 600;
  color: #d15c2e;
}

.price-value {
  font-size: 32rpx;
  font-weight: 700;
  color: #d15c2e;
}

.stepper {
  display: flex;
  align-items: center;
  border: 1px solid rgba(23, 35, 29, 0.16);
  border-radius: 999rpx;
  background: #ffffff;
  overflow: hidden;
}

.stepper-btn {
  width: 56rpx;
  height: 50rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  color: #17231d;
}

.stepper-btn.disabled {
  color: rgba(23, 35, 29, 0.25);
}

.stepper-value {
  min-width: 48rpx;
  text-align: center;
  font-size: 26rpx;
  font-weight: 600;
}

.remove-btn {
  position: absolute;
  top: 22rpx;
  right: 24rpx;
  font-size: 22rpx;
  color: rgba(23, 35, 29, 0.45);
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

.cart-footer {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 100rpx;
  z-index: 99;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24rpx;
  padding: 22rpx 32rpx;
  border-top: 1px solid rgba(23, 35, 29, 0.12);
  background: #fffaf1;
}

.total {
  display: flex;
  flex-direction: column;
  gap: 4rpx;
}

.total-label {
  font-size: 22rpx;
  color: rgba(23, 35, 29, 0.56);
}

.total-price-row {
  display: flex;
  align-items: baseline;
}

.total-price {
  font-size: 42rpx;
  font-weight: 700;
  color: #d15c2e;
}

.checkout-btn {
  min-width: 220rpx;
  height: 84rpx;
  line-height: 84rpx;
  border: none;
  border-radius: 999rpx;
  background: #e96b3d;
  color: #17231d;
  font-size: 28rpx;
  font-weight: 600;
}

.checkout-btn::after {
  border: none;
}
</style>

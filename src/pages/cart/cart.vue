 <template>
  <view class="cart-container">
    <view class="header">
      <text class="title">购物车</text>
    </view>
    
    <view class="cart-list">
      <view class="cart-item" v-for="(item, index) in cartList" :key="index">
        <view class="item-image" :style="{ background: item.bgGradient }">
          <text class="item-emoji">{{ item.emoji }}</text>
        </view>
        <view class="item-info">
          <text class="item-name">{{ item.productName }}</text>
          <text class="item-desc">{{ item.description }}</text>
          <view class="item-price">
            <text class="price-symbol">¥</text>
            <text class="price-value">{{ item.price }}</text>
          </view>
        </view>
        <view class="item-actions">
          <button class="action-btn" @click="handleRemove(item)">删除</button>
        </view>
      </view>
    </view>
    
    <view class="cart-footer">
      <view class="total">
        <text class="total-text">总计：</text>
        <text class="total-price">¥{{ totalPrice }}</text>
      </view>
      <button class="checkout-btn" @click="handleCheckout">结算</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { getCartList, removeFromCart } from '@/api/cart'
import type { CartItem } from '@/api/cart'

const cartList = ref<CartItem[]>([])
const loading = ref(false)

// 计算总价
const totalPrice = computed(() => {
  return cartList.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
})

// 页面加载时获取购物车数据
onMounted(async () => {
  await loadCartList()
})

// 加载购物车列表
const loadCartList = async () => {
  loading.value = true
  try {
    const data = await getCartList()
    cartList.value = data
  } catch (error) {
    console.error('加载购物车失败:', error)
    uni.showToast({
      title: '加载购物车失败',
      icon: 'error'
    })
  } finally {
    loading.value = false
  }
}

// 删除商品
const handleRemove = async (item: CartItem) => {
  try {
    await removeFromCart({
      cartIds: [item.id]
    })
    
    // 重新加载购物车
    await loadCartList()
    
    uni.showToast({
      title: '已删除',
      icon: 'success'
    })
  } catch (error) {
    console.error('删除商品失败:', error)
    uni.showToast({
      title: '删除失败',
      icon: 'error'
    })
  }
}

// 结算
const handleCheckout = () => {
  if (cartList.value.length === 0) {
    uni.showToast({
      title: '购物车为空',
      icon: 'none'
    })
    return
  }
  
  uni.showToast({
    title: '跳转到结算页面',
    icon: 'none'
  })
}
</script>

<style scoped>
.cart-container {
  min-height: 100vh;
  background: #f8f9fa;
  padding: 20rpx;
  padding-bottom: 180rpx;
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

.cart-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.cart-item {
  background: #fff;
  border-radius: 20rpx;
  padding: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.item-image {
  width: 120rpx;
  height: 120rpx;
  border-radius: 15rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.item-emoji {
  font-size: 40rpx;
}

.item-info {
  flex: 1;
}

.item-name {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
  margin-bottom: 8rpx;
}

.item-desc {
  font-size: 24rpx;
  color: #666;
  margin-bottom: 15rpx;
}

.item-price {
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

.item-actions {
  display: flex;
  flex-direction: column;
  gap: 10rpx;
}

.action-btn {
  background: #ff4757;
  color: #fff;
  border: none;
  border-radius: 10rpx;
  padding: 10rpx 20rpx;
  font-size: 24rpx;
}

.cart-footer {
  position: fixed;
  bottom: 100rpx;
  left: 0;
  right: 0;
  background: #fff;
  padding: 30rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 2rpx solid #f0f0f0;
  z-index: 999;
}

.total {
  display: flex;
  align-items: baseline;
}

.total-text {
  font-size: 28rpx;
  color: #333;
}

.total-price {
  font-size: 36rpx;
  color: #ff4757;
  font-weight: 600;
}

.checkout-btn {
  background: #667eea;
  color: #fff;
  border: none;
  border-radius: 25rpx;
  padding: 20rpx 40rpx;
  font-size: 28rpx;
  font-weight: 500;
}
</style>
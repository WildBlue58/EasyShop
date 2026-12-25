<template>
  <view class="detail-container">
    <Loading :loading="loading" text="加载中..." />

    <view v-if="!loading && product" class="product-detail">
      <view class="product-images">
        <swiper class="image-swiper" indicator-dots autoplay circular>
          <swiper-item v-for="(image, index) in product.images" :key="index">
            <image class="product-image" :src="image" mode="aspectFill" />
          </swiper-item>
        </swiper>
        <text class="product-category">{{ product.categoryName }}</text>
      </view>

      <view class="product-info">
        <view class="product-header">
          <text class="product-name">{{ product.name }}</text>
          <text class="product-desc">{{ product.description }}</text>
        </view>

        <view class="product-price">
          <text class="current-price">¥{{ product.price }}</text>
          <text class="original-price" v-if="product.originalPrice > product.price">¥{{ product.originalPrice }}</text>
          <text class="price-note" v-if="product.originalPrice > product.price">已优惠 ¥{{ product.originalPrice - product.price }}</text>
        </view>

        <view class="product-stats">
          <text class="stat-item">库存 {{ product.stock }} 件</text>
          <text class="stat-item">累计销量 {{ product.sales }}</text>
        </view>

        <view class="quantity-row">
          <text class="quantity-label">购买数量</text>
          <view class="stepper">
            <text class="stepper-btn" :class="{ disabled: quantity <= 1 }" @click="changeQuantity(-1)">−</text>
            <text class="stepper-value">{{ quantity }}</text>
            <text class="stepper-btn" :class="{ disabled: quantity >= product.stock }" @click="changeQuantity(1)">+</text>
          </view>
        </view>
      </view>

      <view class="product-specs" v-if="product.specifications">
        <text class="section-title">商品规格</text>
        <view class="specs-list">
          <view class="spec-item" v-for="(value, key) in product.specifications" :key="key">
            <text class="spec-label">{{ key }}</text>
            <text class="spec-value">{{ value }}</text>
          </view>
        </view>
      </view>

      <view class="product-details">
        <text class="section-title">商品详情</text>
        <text class="details-text">{{ product.details }}</text>
      </view>

      <view class="action-buttons">
        <button class="add-cart-btn" @click="handleAddToCart">加入购物车</button>
        <button class="buy-now-btn" @click="handleBuyNow">立即购买</button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getProductDetail } from '@/api/product'
import { addToCart } from '@/api/cart'
import { createOrder } from '@/api/order'
import { getAddressList } from '@/api/user'
import type { ProductDetail } from '@/api/product'
import Loading from '@/components/common/Loading.vue'

const product = ref<ProductDetail | null>(null)
const loading = ref(false)
const productId = ref('')
const quantity = ref(1)
const submitting = ref(false)

onMounted(async () => {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1] as unknown as {
    options?: Record<string, string>
  }
  const options = currentPage?.options ?? {}

  if (options.id) {
    productId.value = options.id
    await loadProductDetail()
  } else {
    uni.showToast({
      title: '商品ID不存在',
      icon: 'error'
    })
    uni.navigateBack()
  }
})

const loadProductDetail = async () => {
  loading.value = true
  try {
    const data = await getProductDetail(productId.value)
    product.value = data
  } catch (error) {
    console.error('加载商品详情失败:', error)
    uni.showToast({
      title: '加载商品详情失败',
      icon: 'error'
    })
  } finally {
    loading.value = false
  }
}

const changeQuantity = (delta: number) => {
  if (!product.value) return
  const next = quantity.value + delta
  if (next < 1) return
  if (next > product.value.stock) {
    uni.showToast({
      title: '已达到库存上限',
      icon: 'none'
    })
    return
  }
  quantity.value = next
}

const handleAddToCart = async () => {
  if (!product.value || submitting.value) return
  submitting.value = true
  try {
    await addToCart({
      productId: product.value.id,
      quantity: quantity.value
    })
    uni.showToast({
      title: '已加入购物车',
      icon: 'success'
    })
  } catch (error) {
    console.error('加入购物车失败:', error)
  } finally {
    submitting.value = false
  }
}

const handleBuyNow = async () => {
  if (!product.value || submitting.value) return
  submitting.value = true
  try {
    const addresses = await getAddressList().catch(() => [])
    const address = addresses.find((item) => item.isDefault) ?? addresses[0]
    await createOrder({
      items: [
        {
          productId: product.value.id,
          quantity: quantity.value
        }
      ],
      addressId: address?.id ?? ''
    })
    try {
      uni.setStorageSync('easyshop_orders_show_all', '1')
    } catch (error) {
      console.warn('记录订单筛选状态失败:', error)
    }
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
    console.error('立即购买失败:', error)
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.detail-container {
  min-height: 100vh;
  padding: 24rpx 24rpx 200rpx;
  background: #f1e8da;
  color: #17231d;
  box-sizing: border-box;
}

.product-detail {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.product-images {
  position: relative;
  overflow: hidden;
  border-radius: 28rpx;
}

.image-swiper {
  height: 560rpx;
  background: #17231d;
}

.product-image {
  width: 100%;
  height: 100%;
}

.product-category {
  position: absolute;
  left: 24rpx;
  bottom: 24rpx;
  padding: 8rpx 20rpx;
  border-radius: 999rpx;
  background: rgba(255, 250, 241, 0.92);
  color: #17231d;
  font-size: 22rpx;
  font-weight: 600;
}

.product-info,
.product-specs,
.product-details {
  padding: 32rpx 28rpx;
  border: 1px solid rgba(23, 35, 29, 0.1);
  border-radius: 28rpx;
  background: #fffaf1;
}

.product-header {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
  margin-bottom: 24rpx;
}

.product-name {
  font-family: "Songti SC", "Noto Serif SC", serif;
  font-size: 44rpx;
  font-weight: 700;
  line-height: 1.25;
}

.product-desc {
  font-size: 26rpx;
  line-height: 1.6;
  color: rgba(23, 35, 29, 0.62);
}

.product-price {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 12rpx;
  margin-bottom: 20rpx;
}

.current-price {
  font-size: 48rpx;
  font-weight: 700;
  color: #d15c2e;
}

.original-price {
  font-size: 26rpx;
  color: rgba(23, 35, 29, 0.42);
  text-decoration: line-through;
}

.price-note {
  padding: 6rpx 16rpx;
  border-radius: 999rpx;
  background: #fbe7d7;
  color: #b54c22;
  font-size: 22rpx;
  font-weight: 600;
}

.product-stats {
  display: flex;
  gap: 24rpx;
  padding-bottom: 24rpx;
  border-bottom: 1px solid rgba(23, 35, 29, 0.1);
}

.stat-item {
  font-size: 24rpx;
  color: rgba(23, 35, 29, 0.62);
}

.quantity-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 24rpx;
}

.quantity-label {
  font-size: 26rpx;
  font-weight: 600;
}

.stepper {
  display: flex;
  align-items: center;
  border: 1px solid rgba(23, 35, 29, 0.16);
  border-radius: 999rpx;
  overflow: hidden;
  background: #ffffff;
}

.stepper-btn {
  width: 64rpx;
  height: 56rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 34rpx;
  color: #17231d;
}

.stepper-btn.disabled {
  color: rgba(23, 35, 29, 0.25);
}

.stepper-value {
  min-width: 56rpx;
  text-align: center;
  font-size: 28rpx;
  font-weight: 600;
}

.section-title {
  display: block;
  margin-bottom: 20rpx;
  font-family: "Songti SC", "Noto Serif SC", serif;
  font-size: 34rpx;
  font-weight: 700;
}

.specs-list {
  display: flex;
  flex-direction: column;
  gap: 14rpx;
}

.spec-item {
  display: flex;
  align-items: baseline;
  gap: 16rpx;
  font-size: 26rpx;
}

.spec-label {
  min-width: 96rpx;
  color: rgba(23, 35, 29, 0.55);
}

.spec-value {
  color: #17231d;
  font-weight: 500;
}

.details-text {
  font-size: 26rpx;
  line-height: 1.75;
  color: rgba(23, 35, 29, 0.72);
}

.action-buttons {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 100rpx;
  z-index: 99;
  display: flex;
  gap: 20rpx;
  padding: 20rpx 28rpx;
  border-top: 1px solid rgba(23, 35, 29, 0.12);
  background: #fffaf1;
}

.add-cart-btn,
.buy-now-btn {
  flex: 1;
  height: 88rpx;
  line-height: 88rpx;
  border-radius: 999rpx;
  font-size: 28rpx;
  font-weight: 600;
}

.add-cart-btn {
  border: 1px solid #17231d;
  background: #fffaf1;
  color: #17231d;
}

.buy-now-btn {
  border: none;
  background: #e96b3d;
  color: #17231d;
}

.add-cart-btn::after,
.buy-now-btn::after {
  border: none;
}
</style>

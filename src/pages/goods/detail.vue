<template>
  <view class="detail-container">
    <!-- 加载状态 -->
    <Loading :loading="loading" text="加载中..." />
    
    <view v-if="!loading && product" class="product-detail">
      <!-- 商品图片 -->
      <view class="product-images">
        <swiper class="image-swiper" indicator-dots autoplay circular>
          <swiper-item v-for="(image, index) in product.images" :key="index">
            <image class="product-image" :src="image" mode="aspectFill" />
          </swiper-item>
        </swiper>
      </view>
      
      <!-- 商品信息 -->
      <view class="product-info">
        <view class="product-header">
          <text class="product-name">{{ product.name }}</text>
          <text class="product-desc">{{ product.description }}</text>
        </view>
        
        <view class="product-price">
          <text class="current-price">¥{{ product.price }}</text>
          <text class="original-price" v-if="product.originalPrice > product.price">¥{{ product.originalPrice }}</text>
        </view>
        
        <view class="product-stats">
          <text class="stat-item">库存: {{ product.stock }}</text>
          <text class="stat-item">销量: {{ product.sales }}</text>
        </view>
      </view>
      
      <!-- 商品规格 -->
      <view class="product-specs" v-if="product.specifications">
        <text class="section-title">商品规格</text>
        <view class="specs-list">
          <view class="spec-item" v-for="(value, key) in product.specifications" :key="key">
            <text class="spec-label">{{ key }}:</text>
            <text class="spec-value">{{ value }}</text>
          </view>
        </view>
      </view>
      
      <!-- 商品详情 -->
      <view class="product-details">
        <text class="section-title">商品详情</text>
        <text class="details-text">{{ product.details }}</text>
      </view>
      
      <!-- 操作按钮 -->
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
import type { ProductDetail } from '@/api/product'
import Loading from '@/components/common/Loading.vue'

const product = ref<ProductDetail | null>(null)
const loading = ref(false)

// 获取页面参数
const productId = ref('')

onMounted(async () => {
  // 获取路由参数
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

// 加载商品详情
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

// 加入购物车
const handleAddToCart = async () => {
  if (!product.value) return
  
  try {
    await addToCart({
      productId: product.value.id,
      quantity: 1
    })
    
    uni.showToast({
      title: '已加入购物车',
      icon: 'success'
    })
  } catch (error) {
    console.error('加入购物车失败:', error)
  }
}

// 立即购买
const handleBuyNow = () => {
  if (!product.value) return
  
  uni.showToast({
    title: '跳转到结算页面',
    icon: 'none'
  })
}
</script>

<style scoped>
.detail-container {
  min-height: 100vh;
  background: #f8f9fa;
}

.product-detail {
  padding-bottom: 120rpx;
}

.product-images {
  background: #fff;
  margin-bottom: 20rpx;
}

.image-swiper {
  height: 600rpx;
}

.product-image {
  width: 100%;
  height: 100%;
}

.product-info {
  background: #fff;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.product-header {
  margin-bottom: 20rpx;
}

.product-name {
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
  margin-bottom: 10rpx;
  display: block;
}

.product-desc {
  font-size: 26rpx;
  color: #666;
  display: block;
}

.product-price {
  display: flex;
  align-items: baseline;
  gap: 20rpx;
  margin-bottom: 20rpx;
}

.current-price {
  font-size: 40rpx;
  color: #ff4757;
  font-weight: 600;
}

.original-price {
  font-size: 28rpx;
  color: #999;
  text-decoration: line-through;
}

.product-stats {
  display: flex;
  gap: 30rpx;
}

.stat-item {
  font-size: 24rpx;
  color: #666;
}

.product-specs,
.product-details {
  background: #fff;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #333;
  margin-bottom: 20rpx;
  display: block;
}

.specs-list {
  display: flex;
  flex-direction: column;
  gap: 15rpx;
}

.spec-item {
  display: flex;
  gap: 20rpx;
}

.spec-label {
  font-size: 26rpx;
  color: #666;
  min-width: 120rpx;
}

.spec-value {
  font-size: 26rpx;
  color: #333;
  flex: 1;
}

.details-text {
  font-size: 26rpx;
  color: #666;
  line-height: 1.6;
}

.action-buttons {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #fff;
  padding: 20rpx 30rpx;
  display: flex;
  gap: 20rpx;
  border-top: 2rpx solid #f0f0f0;
}

.add-cart-btn,
.buy-now-btn {
  flex: 1;
  border: none;
  border-radius: 25rpx;
  padding: 20rpx;
  font-size: 28rpx;
  font-weight: 500;
}

.add-cart-btn {
  background: #fff;
  color: #667eea;
  border: 2rpx solid #667eea;
}

.buy-now-btn {
  background: #667eea;
  color: #fff;
}
</style> 

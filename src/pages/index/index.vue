<template>
  <view class="home-container">
    <!-- 加载状态 -->
    <Loading :loading="loading" text="加载中..." />
    
    <!-- 搜索栏 -->
    <view class="search-bar">
      <view class="search-input">
        <text class="search-icon">🔍</text>
        <input 
          type="text" 
          placeholder="搜索商品" 
          class="search-field"
          @confirm="handleSearch"
        />
      </view>
    </view>

    <!-- 轮播图 -->
    <view class="banner-section">
      <swiper class="banner-swiper" indicator-dots autoplay circular>
        <swiper-item v-for="(banner, index) in banners" :key="index">
          <view class="banner-item" :style="{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }">
            <view class="banner-content">
              <text class="banner-title">{{ banner.title }}</text>
              <text class="banner-subtitle">{{ banner.subtitle }}</text>
            </view>
            <view class="banner-shapes">
              <view class="shape cylinder"></view>
              <view class="shape cylinder"></view>
              <view class="shape cube"></view>
            </view>
          </view>
        </swiper-item>
      </swiper>
    </view>

    <!-- 分类图标 -->
    <view class="category-section">
      <view class="category-grid">
        <view 
          class="category-item" 
          v-for="(category, index) in categories" 
          :key="index"
          @click="handleCategoryClick(category)"
        >
          <view class="category-icon" :style="{ background: category.color }">
            <text class="icon-text">{{ category.icon }}</text>
          </view>
          <text class="category-name">{{ category.name }}</text>
        </view>
      </view>
    </view>

    <!-- 热门商品 -->
    <view class="hot-products-section">
      <view class="section-header">
        <text class="section-title">热门商品</text>
        <text class="more-link" @click="handleMoreProducts">查看更多</text>
      </view>
      
      <view class="products-grid">
        <view 
          class="product-card" 
          v-for="(product, index) in hotProducts" 
          :key="index"
          @click="handleProductClick(product)"
        >
          <view class="product-image" :style="{ background: product.bgGradient }">
            <text class="product-emoji">{{ product.emoji }}</text>
          </view>
          <view class="product-info">
            <text class="product-name">{{ product.name }}</text>
            <text class="product-desc">{{ product.description }}</text>
            <view class="product-price">
              <text class="price-symbol">¥</text>
              <text class="price-value">{{ product.price }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getLoginState } from '@/api/auth'
import { getBannerList, getCategoryList, getHotProducts } from '@/api/product'
import type { Banner, Category, Product } from '@/api/product'
import Loading from '@/components/common/Loading.vue'

// 轮播图数据
const banners = ref<Banner[]>([])

// 分类数据
const categories = ref<Category[]>([])

// 热门商品数据
const hotProducts = ref<Product[]>([])

// 加载状态
const loading = ref(false)

// 页面加载时检查登录状态和获取数据
onMounted(async () => {
  const loginState = getLoginState()
  if (!loginState) {
    uni.reLaunch({
      url: '/pages/login/login'
    })
    return
  }
  
  await loadPageData()
})

// 加载页面数据
const loadPageData = async () => {
  loading.value = true
  try {
    // 并行加载数据
    const [bannerData, categoryData, productData] = await Promise.all([
      getBannerList(),
      getCategoryList(),
      getHotProducts({ limit: 4 })
    ])
    
    banners.value = bannerData
    categories.value = categoryData
    hotProducts.value = productData
  } catch (error) {
    console.error('加载数据失败:', error)
    uni.showToast({
      title: '加载数据失败',
      icon: 'error'
    })
  } finally {
    loading.value = false
  }
}

// 搜索处理
const handleSearch = (e: any) => {
  const keyword = e.detail.value
  if (keyword.trim()) {
    uni.showToast({
      title: `搜索: ${keyword}`,
      icon: 'none'
    })
  }
}

// 分类点击
const handleCategoryClick = (category: any) => {
  uni.showToast({
    title: `进入${category.name}`,
    icon: 'none'
  })
}

// 商品点击
const handleProductClick = (product: Product) => {
  uni.navigateTo({
    url: `/pages/goods/detail?id=${product.id}`
  })
}

// 查看更多商品
const handleMoreProducts = () => {
  uni.showToast({
    title: '查看更多商品',
    icon: 'none'
  })
}
</script>

<style scoped>
.home-container {
  min-height: 100vh;
  background: #f8f9fa;
  padding-bottom: 120rpx;
}

/* 搜索栏 */
.search-bar {
  background: #fff;
  padding: 20rpx 30rpx;
  position: sticky;
  top: 0;
  z-index: 100;
}

.search-input {
  display: flex;
  align-items: center;
  background: #f5f5f5;
  border-radius: 25rpx;
  padding: 20rpx 30rpx;
}

.search-icon {
  font-size: 32rpx;
  color: #999;
  margin-right: 20rpx;
}

.search-field {
  flex: 1;
  font-size: 28rpx;
  color: #333;
}

/* 轮播图 */
.banner-section {
  margin: 20rpx 30rpx;
}

.banner-swiper {
  height: 300rpx;
  border-radius: 20rpx;
  overflow: hidden;
}

.banner-item {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 40rpx;
  position: relative;
}

.banner-content {
  flex: 1;
  color: #fff;
}

.banner-title {
  font-size: 36rpx;
  font-weight: 600;
  display: block;
  margin-bottom: 10rpx;
}

.banner-subtitle {
  font-size: 24rpx;
  opacity: 0.9;
}

.banner-shapes {
  display: flex;
  gap: 20rpx;
}

.shape {
  width: 60rpx;
  height: 60rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 10rpx;
}

.cylinder {
  border-radius: 30rpx;
}

.cube {
  border-radius: 10rpx;
}

/* 分类图标 */
.category-section {
  background: #fff;
  margin: 20rpx 30rpx;
  border-radius: 20rpx;
  padding: 40rpx 20rpx;
}

.category-grid {
  display: flex;
  justify-content: space-around;
}

.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15rpx;
}

.category-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-text {
  font-size: 36rpx;
}

.category-name {
  font-size: 24rpx;
  color: #333;
  text-align: center;
}

/* 热门商品 */
.hot-products-section {
  background: #fff;
  margin: 20rpx 30rpx;
  border-radius: 20rpx;
  padding: 30rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
}

.more-link {
  font-size: 24rpx;
  color: #667eea;
}

.products-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20rpx;
}

.product-card {
  background: #fff;
  border-radius: 15rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
}

.product-image {
  height: 200rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.product-emoji {
  font-size: 60rpx;
}

.product-info {
  padding: 20rpx;
}

.product-name {
  font-size: 26rpx;
  font-weight: 500;
  color: #333;
  display: block;
  margin-bottom: 8rpx;
  line-height: 1.4;
}

.product-desc {
  font-size: 22rpx;
  color: #666;
  display: block;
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
</style>

<template>
  <view class="home-container">
    <Loading :loading="loading" text="加载中..." />

    <view class="top-bar">
      <view class="brand-lockup">
        <view class="brand-mark">E</view>
        <view class="brand-copy">
          <text class="brand-name">EasyShop</text>
          <text class="brand-note">CURATED DAILY MARKET</text>
        </view>
      </view>
      <text class="brand-chip">每日精选上新</text>
    </view>

    <view class="search-bar">
      <view class="search-input">
        <text class="search-icon">🔍</text>
        <input
          type="text"
          confirm-type="search"
          placeholder="搜索商品，如咖啡、耳机"
          class="search-field"
          @confirm="handleSearch"
        />
      </view>
    </view>

    <view class="banner-section">
      <swiper class="banner-swiper" indicator-dots autoplay circular>
        <swiper-item v-for="banner in banners" :key="banner.id">
          <view class="banner-item" @click="handleMoreProducts">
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

    <view class="category-section">
      <view class="section-header">
        <text class="section-title">逛逛分类</text>
        <text class="section-caption">按日常所需挑选</text>
      </view>
      <view class="category-grid">
        <view
          class="category-item"
          v-for="category in categories"
          :key="category.id"
          @click="handleCategoryClick(category)"
        >
          <view class="category-icon" :style="{ background: category.color }">
            <text class="icon-text">{{ category.icon }}</text>
          </view>
          <text class="category-name">{{ category.name }}</text>
        </view>
      </view>
    </view>

    <view class="hot-products-section">
      <view class="section-header">
        <text class="section-title">今日精选</text>
        <text class="more-link" @click="handleMoreProducts">查看全部 →</text>
      </view>

      <view class="products-grid">
        <view
          class="product-card"
          v-for="product in hotProducts"
          :key="product.id"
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
              <text class="price-original" v-if="product.originalPrice > product.price">¥{{ product.originalPrice }}</text>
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
import { setGoodsFilter } from '@/utils/goodsFilter'

const banners = ref<Banner[]>([])
const categories = ref<Category[]>([])
const hotProducts = ref<Product[]>([])
const loading = ref(false)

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

const loadPageData = async () => {
  loading.value = true
  try {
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

const goToGoods = (filter?: { keyword?: string; categoryId?: string; categoryName?: string }) => {
  if (filter) {
    setGoodsFilter(filter)
  }
  uni.switchTab({
    url: '/pages/goods/goods'
  })
}

const handleSearch = (event: any) => {
  const keyword = String(event?.detail?.value ?? '').trim()
  if (!keyword) {
    uni.showToast({
      title: '请输入搜索关键词',
      icon: 'none'
    })
    return
  }
  goToGoods({ keyword })
}

const handleCategoryClick = (category: Category) => {
  goToGoods({ categoryId: category.id, categoryName: category.name })
}

const handleProductClick = (product: Product) => {
  uni.navigateTo({
    url: `/pages/goods/detail?id=${product.id}`
  })
}

const handleMoreProducts = () => {
  goToGoods()
}
</script>

<style scoped>
.home-container {
  min-height: 100vh;
  padding: 24rpx 24rpx 140rpx;
  background: #f1e8da;
  color: #17231d;
  box-sizing: border-box;
}

.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16rpx;
  margin-bottom: 24rpx;
}

.brand-lockup {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.brand-mark {
  width: 76rpx;
  height: 76rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 20rpx 20rpx 20rpx 6rpx;
  background: #e96b3d;
  color: #17231d;
  font-family: "Songti SC", "Noto Serif SC", serif;
  font-size: 40rpx;
  font-weight: 700;
}

.brand-copy {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-family: "Songti SC", "Noto Serif SC", serif;
  font-size: 38rpx;
  font-weight: 700;
  line-height: 1.1;
}

.brand-note {
  margin-top: 6rpx;
  color: rgba(23, 35, 29, 0.56);
  font-size: 18rpx;
  font-weight: 700;
  letter-spacing: 2rpx;
}

.brand-chip {
  padding: 12rpx 20rpx;
  border: 1px solid rgba(23, 35, 29, 0.18);
  border-radius: 999rpx;
  background: #fffaf1;
  color: #17231d;
  font-size: 22rpx;
  font-weight: 600;
  white-space: nowrap;
}

.search-bar {
  position: sticky;
  top: 0;
  z-index: 100;
  padding: 8rpx 0 20rpx;
  background: #f1e8da;
}

.search-input {
  display: flex;
  align-items: center;
  padding: 20rpx 28rpx;
  border: 1px solid rgba(23, 35, 29, 0.14);
  border-radius: 999rpx;
  background: #fffaf1;
}

.search-icon {
  margin-right: 16rpx;
  font-size: 30rpx;
}

.search-field {
  flex: 1;
  font-size: 28rpx;
  color: #17231d;
}

.banner-section {
  margin-bottom: 24rpx;
}

.banner-swiper {
  height: 320rpx;
  border-radius: 28rpx;
  overflow: hidden;
}

.banner-item {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 44rpx;
  background: #17231d;
  box-sizing: border-box;
}

.banner-content {
  flex: 1;
  color: #f7eedf;
}

.banner-title {
  display: block;
  margin-bottom: 12rpx;
  font-family: "Songti SC", "Noto Serif SC", serif;
  font-size: 44rpx;
  font-weight: 700;
}

.banner-subtitle {
  font-size: 26rpx;
  color: rgba(247, 238, 223, 0.78);
}

.banner-shapes {
  display: flex;
  gap: 16rpx;
}

.shape {
  width: 64rpx;
  height: 64rpx;
  background: rgba(233, 107, 61, 0.42);
  border: 1px solid rgba(247, 238, 223, 0.3);
}

.cylinder {
  border-radius: 32rpx;
}

.cube {
  border-radius: 12rpx;
}

.category-section,
.hot-products-section {
  margin-bottom: 24rpx;
  padding: 32rpx 28rpx;
  border: 1px solid rgba(23, 35, 29, 0.1);
  border-radius: 28rpx;
  background: #fffaf1;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 28rpx;
}

.section-title {
  font-family: "Songti SC", "Noto Serif SC", serif;
  font-size: 36rpx;
  font-weight: 700;
  color: #17231d;
}

.section-caption {
  font-size: 22rpx;
  color: rgba(23, 35, 29, 0.55);
}

.more-link {
  font-size: 24rpx;
  font-weight: 600;
  color: #d15c2e;
}

.category-grid {
  display: flex;
  justify-content: space-between;
  gap: 12rpx;
}

.category-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14rpx;
}

.category-icon {
  width: 88rpx;
  height: 88rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.icon-text {
  font-size: 38rpx;
  line-height: 1;
}

.category-name {
  font-size: 24rpx;
  font-weight: 500;
  color: #17231d;
}

.products-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20rpx;
}

.product-card {
  overflow: hidden;
  border: 1px solid rgba(23, 35, 29, 0.1);
  border-radius: 24rpx;
  background: #ffffff;
}

.product-image {
  height: 220rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-emoji {
  font-size: 68rpx;
  line-height: 1;
}

.product-info {
  padding: 20rpx;
}

.product-name {
  display: block;
  margin-bottom: 8rpx;
  font-size: 27rpx;
  font-weight: 600;
  line-height: 1.4;
  color: #17231d;
}

.product-desc {
  display: block;
  margin-bottom: 16rpx;
  font-size: 22rpx;
  line-height: 1.5;
  color: rgba(23, 35, 29, 0.6);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.product-price {
  display: flex;
  align-items: baseline;
  gap: 4rpx;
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

.price-original {
  margin-left: 8rpx;
  font-size: 20rpx;
  color: rgba(23, 35, 29, 0.42);
  text-decoration: line-through;
}
</style>

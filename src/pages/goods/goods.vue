<template>
  <view class="goods-container">
    <Loading :loading="loading" text="加载中..." />

    <view class="header">
      <view class="header-copy">
        <text class="title">全部好物</text>
        <text class="subtitle">共 {{ total }} 件精选商品</text>
      </view>
    </view>

    <view class="search-bar">
      <view class="search-input">
        <text class="search-icon">🔍</text>
        <input
          type="text"
          confirm-type="search"
          placeholder="搜索商品名称或描述"
          class="search-field"
          :value="keyword"
          @input="handleKeywordInput"
          @confirm="handleSearch"
        />
        <text class="search-action" @click="handleSearch">搜索</text>
      </view>
    </view>

    <view v-if="activeFilterText" class="filter-bar">
      <text class="filter-text">当前筛选：{{ activeFilterText }}</text>
      <text class="filter-clear" @click="clearFilter">清除筛选</text>
    </view>

    <view v-if="!loading && goodsList.length === 0" class="empty-state">
      <text class="empty-emoji">🧺</text>
      <text class="empty-title">没有找到相关商品</text>
      <text class="empty-desc">换个关键词，或者看看全部精选好物</text>
      <button class="primary-btn" @click="clearFilter">查看全部商品</button>
    </view>

    <view v-else class="goods-list">
      <view
        class="goods-item"
        v-for="item in goodsList"
        :key="item.id"
        @click="handleGoodsClick(item)"
      >
        <view class="goods-image" :style="{ background: item.bgGradient }">
          <text class="goods-emoji">{{ item.emoji }}</text>
        </view>
        <view class="goods-info">
          <view class="goods-top">
            <text class="goods-name">{{ item.name }}</text>
            <text class="goods-category">{{ item.categoryName }}</text>
          </view>
          <text class="goods-desc">{{ item.description }}</text>
          <view class="goods-bottom">
            <view class="goods-price">
              <text class="price-symbol">¥</text>
              <text class="price-value">{{ item.price }}</text>
              <text class="price-original" v-if="item.originalPrice > item.price">¥{{ item.originalPrice }}</text>
            </view>
            <text class="goods-sales">已售 {{ item.sales }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { getProductList } from '@/api/product'
import type { Product } from '@/api/product'
import Loading from '@/components/common/Loading.vue'
import { consumeGoodsFilter } from '@/utils/goodsFilter'

const goodsList = ref<Product[]>([])
const loading = ref(false)
const total = ref(0)
const keyword = ref('')
const categoryId = ref('')
const categoryName = ref('')

const activeFilterText = computed(() => {
  const parts: string[] = []
  if (keyword.value) parts.push(`“${keyword.value}”`)
  if (categoryName.value || categoryId.value) parts.push(categoryName.value || '指定分类')
  return parts.join(' · ')
})

onShow(async () => {
  const pending = consumeGoodsFilter()
  if (pending) {
    keyword.value = pending.keyword ?? ''
    categoryId.value = pending.categoryId ?? ''
    categoryName.value = pending.categoryName ?? ''
  }
  await loadGoodsList()
})

const loadGoodsList = async () => {
  loading.value = true
  try {
    const response = await getProductList({
      page: 1,
      pageSize: 50,
      keyword: keyword.value || undefined,
      categoryId: categoryId.value || undefined
    })
    goodsList.value = response.list
    total.value = response.total
  } catch (error) {
    console.error('加载商品列表失败:', error)
    uni.showToast({
      title: '加载商品列表失败',
      icon: 'error'
    })
  } finally {
    loading.value = false
  }
}

const handleKeywordInput = (event: any) => {
  keyword.value = String(event?.detail?.value ?? '')
}

const handleSearch = () => {
  keyword.value = keyword.value.trim()
  loadGoodsList()
}

const clearFilter = () => {
  keyword.value = ''
  categoryId.value = ''
  categoryName.value = ''
  loadGoodsList()
}

const handleGoodsClick = (item: Product) => {
  uni.navigateTo({
    url: `/pages/goods/detail?id=${item.id}`
  })
}
</script>

<style scoped>
.goods-container {
  min-height: 100vh;
  padding: 24rpx 24rpx 140rpx;
  background: #f1e8da;
  color: #17231d;
  box-sizing: border-box;
}

.header {
  margin-bottom: 20rpx;
}

.header-copy {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.title {
  font-family: "Songti SC", "Noto Serif SC", serif;
  font-size: 44rpx;
  font-weight: 700;
  color: #17231d;
}

.subtitle {
  font-size: 24rpx;
  color: rgba(23, 35, 29, 0.56);
}

.search-bar {
  margin-bottom: 20rpx;
}

.search-input {
  display: flex;
  align-items: center;
  gap: 14rpx;
  padding: 18rpx 24rpx;
  border: 1px solid rgba(23, 35, 29, 0.14);
  border-radius: 999rpx;
  background: #fffaf1;
}

.search-icon {
  font-size: 28rpx;
}

.search-field {
  flex: 1;
  font-size: 28rpx;
  color: #17231d;
}

.search-action {
  padding-left: 16rpx;
  border-left: 1px solid rgba(23, 35, 29, 0.14);
  color: #d15c2e;
  font-size: 26rpx;
  font-weight: 600;
}

.filter-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16rpx;
  margin-bottom: 20rpx;
  padding: 18rpx 24rpx;
  border-radius: 20rpx;
  background: #17231d;
  color: #f7eedf;
}

.filter-text {
  font-size: 24rpx;
}

.filter-clear {
  color: #f5b24d;
  font-size: 24rpx;
  font-weight: 600;
  white-space: nowrap;
}

.goods-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.goods-item {
  display: flex;
  gap: 24rpx;
  padding: 24rpx;
  border: 1px solid rgba(23, 35, 29, 0.1);
  border-radius: 28rpx;
  background: #fffaf1;
}

.goods-image {
  flex-shrink: 0;
  width: 168rpx;
  height: 168rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 22rpx;
}

.goods-emoji {
  font-size: 68rpx;
  line-height: 1;
}

.goods-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.goods-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12rpx;
  margin-bottom: 8rpx;
}

.goods-name {
  font-size: 30rpx;
  font-weight: 600;
  color: #17231d;
  line-height: 1.35;
}

.goods-category {
  flex-shrink: 0;
  padding: 4rpx 14rpx;
  border-radius: 999rpx;
  background: #f1e8da;
  color: rgba(23, 35, 29, 0.7);
  font-size: 20rpx;
}

.goods-desc {
  margin-bottom: 16rpx;
  font-size: 24rpx;
  line-height: 1.5;
  color: rgba(23, 35, 29, 0.6);
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.goods-bottom {
  margin-top: auto;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.goods-price {
  display: flex;
  align-items: baseline;
  gap: 4rpx;
}

.price-symbol {
  font-size: 22rpx;
  font-weight: 600;
  color: #d15c2e;
}

.price-value {
  font-size: 34rpx;
  font-weight: 700;
  color: #d15c2e;
}

.price-original {
  margin-left: 8rpx;
  font-size: 20rpx;
  color: rgba(23, 35, 29, 0.42);
  text-decoration: line-through;
}

.goods-sales {
  font-size: 22rpx;
  color: rgba(23, 35, 29, 0.5);
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 110rpx 32rpx;
  border: 1px solid rgba(23, 35, 29, 0.1);
  border-radius: 28rpx;
  background: #fffaf1;
  text-align: center;
}

.empty-emoji {
  font-size: 88rpx;
  margin-bottom: 24rpx;
}

.empty-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #17231d;
  margin-bottom: 12rpx;
}

.empty-desc {
  font-size: 24rpx;
  color: rgba(23, 35, 29, 0.56);
  margin-bottom: 32rpx;
}

.primary-btn {
  padding: 20rpx 44rpx;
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

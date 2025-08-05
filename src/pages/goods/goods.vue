 <template>
  <view class="goods-container">
    <view class="header">
      <text class="title">商品列表</text>
    </view>
    
    <view class="goods-list">
      <view class="goods-item" v-for="(item, index) in goodsList" :key="index" @click="handleGoodsClick(item)">
        <view class="goods-image" :style="{ background: item.bgGradient }">
          <text class="goods-emoji">{{ item.emoji }}</text>
        </view>
        <view class="goods-info">
          <text class="goods-name">{{ item.name }}</text>
          <text class="goods-desc">{{ item.description }}</text>
          <view class="goods-price">
            <text class="price-symbol">¥</text>
            <text class="price-value">{{ item.price }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getProductList } from '@/api/product'
import type { Product } from '@/api/product'

const goodsList = ref<Product[]>([])
const loading = ref(false)

// 页面加载时获取商品列表
onMounted(async () => {
  await loadGoodsList()
})

// 加载商品列表
const loadGoodsList = async () => {
  loading.value = true
  try {
    const response = await getProductList({
      page: 1,
      pageSize: 20
    })
    goodsList.value = response.list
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

const handleGoodsClick = (item: Product) => {
  uni.navigateTo({
    url: `/pages/goods/detail?id=${item.id}`
  })
}
</script>

<style scoped>
.goods-container {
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

.goods-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.goods-item {
  background: #fff;
  border-radius: 20rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
  display: flex;
}

.goods-image {
  width: 200rpx;
  height: 200rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.goods-emoji {
  font-size: 60rpx;
}

.goods-info {
  flex: 1;
  padding: 30rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.goods-name {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
  margin-bottom: 10rpx;
}

.goods-desc {
  font-size: 24rpx;
  color: #666;
  margin-bottom: 20rpx;
}

.goods-price {
  display: flex;
  align-items: baseline;
}

.price-symbol {
  font-size: 20rpx;
  color: #ff4757;
  font-weight: 500;
}

.price-value {
  font-size: 32rpx;
  color: #ff4757;
  font-weight: 600;
}
</style>
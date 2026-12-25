export interface GoodsFilter {
  keyword?: string
  categoryId?: string
  categoryName?: string
}

const GOODS_FILTER_KEY = 'easyshop_goods_filter'

export const setGoodsFilter = (filter: GoodsFilter) => {
  try {
    uni.setStorageSync(GOODS_FILTER_KEY, JSON.stringify(filter))
  } catch (error) {
    console.warn('保存筛选条件失败:', error)
  }
}

export const consumeGoodsFilter = (): GoodsFilter | null => {
  try {
    const raw = uni.getStorageSync(GOODS_FILTER_KEY)
    if (!raw) return null
    uni.removeStorageSync(GOODS_FILTER_KEY)
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw
    return parsed as GoodsFilter
  } catch (error) {
    console.warn('读取筛选条件失败:', error)
    return null
  }
}

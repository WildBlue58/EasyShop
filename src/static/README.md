# EasyShop 图标设计说明

## 📱 图标文件

本项目提供了三个版本的图标，适用于不同场景：

### 1. logo.svg - 完整版图标

- **尺寸**: 120x120px
- **特点**: 渐变色彩，装饰丰富
- **适用场景**:
  - 应用启动页
  - 应用商店展示
  - 官网首页
  - 营销材料

### 2. logo-simple.svg - 简化版图标

- **尺寸**: 64x64px
- **特点**: 简洁设计，保持核心元素
- **适用场景**:
  - 应用内导航栏
  - 设置页面
  - 小尺寸显示

### 3. logo-monochrome.svg - 单色版图标

- **尺寸**: 64x64px
- **特点**: 使用 currentColor，可适配任何颜色
- **适用场景**:
  - 深色/浅色主题切换
  - 不同背景色适配
  - 打印材料

## 🎨 设计理念

### 核心元素

1. **购物袋** - 体现电商属性
2. **字母E** - 代表 EasyShop
3. **圆形背景** - 现代感设计
4. **渐变色彩** - 科技感与活力

### 色彩方案

- **主色调**: 蓝紫色渐变 (#667eea → #764ba2)
- **辅助色**: 粉红色渐变 (#f093fb → #f5576c)
- **强调色**: 蓝色渐变 (#4facfe → #00f2fe)

## 📋 使用方法

### 在 Vue 组件中使用

```vue
<template>
  <!-- 使用完整版图标 -->
  <img src="/static/logo.svg" alt="EasyShop" />
  
  <!-- 使用简化版图标 -->
  <img src="/static/logo-simple.svg" alt="EasyShop" />
  
  <!-- 使用单色版图标（可自定义颜色） -->
  <svg class="logo-monochrome" style="color: #333;">
    <use href="/static/logo-monochrome.svg#icon" />
  </svg>
</template>

<style>
.logo-monochrome {
  width: 32px;
  height: 32px;
}
</style>
```

### 在 CSS 中使用

```css
/* 作为背景图片 */
.app-logo {
  background-image: url('/static/logo.svg');
  background-size: contain;
  background-repeat: no-repeat;
  width: 120px;
  height: 120px;
}

/* 使用单色版图标 */
.monochrome-logo {
  background-image: url('/static/logo-monochrome.svg');
  background-size: contain;
  background-repeat: no-repeat;
  filter: brightness(0) saturate(100%) invert(48%) sepia(79%) saturate(2476%) hue-rotate(86deg) brightness(118%) contrast(119%);
}
```

## 🔧 自定义修改

### 修改颜色

编辑 SVG 文件中的 `stop-color` 属性：

```xml
<stop offset="0%" style="stop-color:#your-color-1;stop-opacity:1" />
<stop offset="100%" style="stop-color:#your-color-2;stop-opacity:1" />
```

### 修改尺寸

调整 SVG 的 `width` 和 `height` 属性，同时保持 `viewBox` 不变。

### 导出为其他格式

可以使用在线工具将 SVG 转换为 PNG、ICO 等格式：

- [SVG to PNG Converter](https://convertio.co/svg-png/)
- [Favicon Generator](https://realfavicongenerator.net/)

## 📱 平台适配

### 微信小程序

- 推荐使用 `logo-simple.svg`
- 尺寸建议：64x64px

### H5 应用

- 推荐使用 `logo.svg`
- 尺寸建议：120x120px

### App 应用

- 推荐使用 `logo.svg`
- 尺寸建议：512x512px

## 🎯 最佳实践

1. **保持一致性**: 在整个应用中使用相同风格的图标
2. **适配主题**: 使用单色版图标适配深色/浅色主题
3. **优化性能**: SVG 格式可缩放且文件小
4. **测试显示**: 在不同设备和分辨率下测试图标显示效果

---

*设计说明：图标融合了购物袋和字母E，体现了EasyShop"让购物更简单"的理念，采用现代渐变色彩，符合当前设计趋势。*

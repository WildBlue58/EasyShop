<div align="center">

# EasyShop

### 把喜欢的日常，一次买齐

一套基于 Vue 3 + TypeScript + uni-app 的跨端电商前端。内置纯前端演示数据模式，无需后端即可在 Vercel 等静态托管平台完整体验「登录 → 逛店 → 加购 → 结算 → 订单」闭循环。

[![Vue](https://img.shields.io/badge/Vue-3-42b883?style=flat-square&logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![uni-app](https://img.shields.io/badge/uni--app-Vue3-2f9e57?style=flat-square)](https://uniapp.dcloud.net.cn/)
[![Vite](https://img.shields.io/badge/Vite-5-646cff?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Vercel](https://img.shields.io/badge/Demo-Vercel-E96B3D?style=flat-square&logo=vercel&logoColor=white)](https://easy-shop-liart.vercel.app/)

</div>

---

## 在线演示

打开 **[easy-shop-liart.vercel.app](https://easy-shop-liart.vercel.app/)** 即可进入登录页。

- 演示账号：`admin` / `123456`（登录页点击「填入」可一键填写）
- 演示模式默认开启：所有接口由浏览器内置的 mock 数据响应，不依赖外部服务器
- 购物车、订单、地址与注册账号保存在当前浏览器的 `localStorage` 中，刷新不丢失
- 在「我的 → 重置演示数据」可随时恢复初始状态

<p align="center">
  <a href="https://easy-shop-liart.vercel.app/"><img src="./docs/preview/easyshop-desktop.png" alt="EasyShop 登录页桌面端" width="920" /></a>
</p>

<p align="center">
  <a href="https://easy-shop-liart.vercel.app/"><img src="./docs/preview/easyshop-mobile.png" alt="EasyShop 登录页移动端" width="260" /></a>
</p>

## 核心体验

| 模块 | 可体验能力 |
| --- | --- |
| 认证 | 登录、注册、登录态持久化、演示账号一键填入、退出登录 |
| 首页 | 品牌头图区、活动轮播、五类目入口、今日精选商品 |
| 商品 | 关键词搜索、分类筛选、筛选条件清除、空状态引导 |
| 商品详情 | 商品主图、优惠价对比、规格参数、数量步进、加入购物车、立即购买 |
| 购物车 | 数量增减、删除、清空、合计金额、空状态引导、一键结算下单 |
| 订单 | 状态筛选（全部/待付款/已发货/已完成/已取消）、取消订单、确认收货、空状态引导 |
| 个人中心 | 用户资料展示、演示数据重置、退出登录 |
| 跨端 | 同一套业务代码提供 H5、微信/支付宝等小程序与 App 构建脚本 |

## 演示数据模式

这是为静态部署准备的零依赖方案：构建产物是纯静态资源，登录与业务数据都在浏览器内完成，因此不会再出现生产环境接口 `request:fail` 导致无法进入的问题。

默认行为：

| 场景 | 默认行为 |
| --- | --- |
| `pnpm dev:h5` | 使用内置演示数据 |
| `pnpm build:h5`（含 Vercel 构建） | 使用内置演示数据 |
| 配置 `VITE_API_BASE_URL` | 自动切换为真实后端请求 |
| 配置 `VITE_USE_MOCK=false` | 关闭演示数据，请求默认 API 地址 |

已覆盖的演示接口：

```text
POST   /auth/login           POST   /auth/register        POST   /auth/logout
GET    /auth/profile         PUT    /user/profile         PUT    /user/password
GET    /user/address/list    POST   /user/address/add     PUT    /user/address/update
DELETE /user/address/delete  GET    /product/banner/list  GET    /product/category/list
GET    /product/hot          GET    /product/list         GET    /product/detail/:id
GET    /search/products      GET    /cart/list            POST   /cart/add
PUT    /cart/update          DELETE /cart/remove          DELETE /cart/clear
GET    /order/list           GET    /order/detail/:id     POST   /order/create
POST   /order/cancel         POST   /order/confirm
```

接入真实后端时，在 Vercel 项目设置或本地 `.env.local` 中配置：

```bash
VITE_API_BASE_URL=https://your-api.example.com/api
```

## UI/UX 设计

整体视觉沿用 **Market Street / 暖纸色精选集市** 语言，并已从登录页延伸到首页、商品、购物车、订单、个人中心与注册页：

- **配色**：暖纸 `#FFF9EF` · 米色 `#F1E8DA` · 墨绿 `#17231D` · 朱橙 `#E96B3D` · 琥珀 `#F5B24D`
- **信息层级**：衬线中文标题负责品牌感，紧凑无衬线正文负责可读性，价格与主操作统一使用朱橙强调
- **关键状态**：订单状态使用语义色胶囊标签；搜索无结果、购物车为空、订单为空均提供明确下一步动作
- **可信细节**：登录页保留真实门店场景、持续可见字段标签、清晰聚焦态与显示/隐藏密码
- **参考方向**：Vercel Commerce 的交易路径、Shopify Polaris 的表单与状态规范、Tailark / Aura 的编辑式构图

更多设计约束见 [`DESIGN.md`](./DESIGN.md)。

## 技术栈

| 层 | 选型 |
| --- | --- |
| 前端框架 | Vue 3 · TypeScript · uni-app · Vite 5 |
| 状态与存储 | Vue Composition API · `uni.setStorageSync` / `localStorage` |
| 演示数据 | 内置 TypeScript mock 路由，按真实接口契约返回数据 |
| 可选后端 | Node.js · Express · MySQL · JWT（`nodejs/` 目录） |
| 部署 | Vercel 静态托管（`dist/build/h5`） |

## 快速开始

环境要求：Node.js 18+、pnpm 8+。

```bash
pnpm install
pnpm dev:h5      # 本地开发，默认使用内置演示数据
pnpm type-check  # vue-tsc 类型检查
pnpm build:h5    # 生产构建，输出到 dist/build/h5
```

### 部署到 Vercel

仓库已提供 [`vercel.json`](./vercel.json)，构建命令与输出目录已固定：

```json
{
  "buildCommand": "pnpm build:h5",
  "outputDirectory": "dist/build/h5"
}
```

导入 GitHub 仓库后无需额外配置即可部署；如需连接真实后端，再补充上面的 `VITE_API_BASE_URL` 环境变量。

### 可选：连接真实后端

`nodejs/` 目录提供 Express + MySQL 的完整 API 实现，使用方式：

```bash
cd nodejs
npm install
npm run dev
```

随后以前端环境变量 `VITE_API_BASE_URL=http://localhost:3000/api` 与 `VITE_USE_MOCK=false` 启动或构建。接口字段说明见 [`api_document.md`](./api_document.md)。

## 项目结构

```text
src/
├── api/                 # 认证、商品、购物车、订单、用户、搜索接口封装
├── mock/                # 内置演示数据与请求路由（纯 TypeScript）
├── config/              # API 地址与演示模式开关
├── pages/
│   ├── login/           # 登录页
│   ├── register/        # 注册页
│   ├── index/           # 首页
│   ├── goods/           # 商品列表与商品详情
│   ├── cart/            # 购物车
│   ├── order/           # 订单列表
│   └── user/            # 个人中心
├── utils/               # 请求封装、错误处理、筛选条件传递
└── static/              # 静态素材
nodejs/                  # 可选 Express + MySQL 后端
docs/preview/            # README 预览图
vercel.json              # Vercel 构建配置
```

## 语言与类型审计

- 前端应用源码（`src/`）已全部为 TypeScript：`.ts` 文件与 `<script setup lang="ts">` 的 Vue 单文件组件，应用源码中 **0 个 `.js` / `.jsx` 文件**
- 已配置 `tsconfig.json`、`vite/client` 类型声明与 `pnpm type-check`（`vue-tsc --noEmit`）
- 仓库内剩余的 `.js` 文件均不属于 H5 应用源码：`nodejs/` 为可选的既有 Express 后端，`mock-server.js` 为历史本地 mock 工具，生产构建不会打包它们
- 交付前验证命令：`pnpm type-check` 与 `pnpm build:h5`，两者均需通过

## 已知边界

- 演示模式不涉及真实支付、物流与库存扣减，订单状态变化仅保存在当前浏览器
- 「忘记密码」「个人资料」「收货地址」「我的收藏」等二级入口目前以提示占位，未单独成页
- 可选后端需要本地 MySQL 环境；在线演示不依赖它

## 素材说明

登录页场景照片来自 Unsplash，仅用于界面展示；商品图由内置 SVG 图形与 emoji 生成，业务数据来自内置演示数据或项目自身接口。

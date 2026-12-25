<div align="center">

# EasyShop

### 把喜欢的日常，一次买齐

一套基于 Vue 3 + TypeScript + uni-app 的跨端电商前端：同一套业务代码覆盖 H5、小程序与 App，并配套 Node.js + Express + MySQL 的完整后端接口。

[![Vue](https://img.shields.io/badge/Vue-3-42b883?style=for-the-badge&logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![uni-app](https://img.shields.io/badge/uni--app-4-2f9e57?style=for-the-badge)](https://uniapp.dcloud.net.cn/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-3c873a?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![在线体验](https://img.shields.io/badge/在线体验-Vercel-E96B3D?style=for-the-badge&logo=vercel&logoColor=white)](https://easy-shop-liart.vercel.app/)

</div>

---

## 在线演示

打开 **[easy-shop-liart.vercel.app](https://easy-shop-liart.vercel.app/)** 即可直接打开登录页；点击「填入」可使用演示账号 `admin / 123456`。

<p align="center">
  <a href="https://easy-shop-liart.vercel.app/"><img src="./docs/preview/easyshop-desktop.png" alt="EasyShop 登录页桌面端" width="920" /></a>
</p>

<p align="center">
  <a href="https://easy-shop-liart.vercel.app/"><img src="./docs/preview/easyshop-mobile.png" alt="EasyShop 登录页移动端" width="260" /></a>
</p>

## 这次 UI/UX 改造

登录页从高饱和紫色渐变，重做为 **Market Street / 暖纸色精选集市**：

- 左侧用真实门店收银场景建立「可信、好逛、有温度」的第一印象；
- 右侧把登录动作压缩成一条清晰路径：账号、密码、登录、注册、演示账号一键填入；
- 输入框使用持续可见的字段标签、明确的聚焦反馈与显示/隐藏密码控制；
- 桌面为双栏编辑式构图，手机自动折叠为单列，不再把桌面控件拉伸到整屏；
- 以无障碍和性能为底座：语义化输入标签、键盘操作、可见焦点、响应式尺寸。

参考方向：Vercel Commerce、Shopify Polaris、Tailark 与 Storefront UI 的电商设计与可访问性原则。更多规则见 [`DESIGN.md`](./DESIGN.md)。

## 核心能力

- **用户与认证**：登录、注册、资料与登录态持久化
- **商品**：分类、商品列表、搜索、商品详情与收藏入口
- **购物车**：数量调整、删除、清空与结算入口
- **订单**：订单创建、列表、详情、取消与确认收货
- **跨端构建**：H5、微信小程序、支付宝小程序等多端脚本
- **本地演示**：登录页提供 `admin / 123456` 演示账号与一键填入

## 技术栈

```text
前端  Vue 3 · TypeScript · uni-app · Vite · vue-i18n
后端  Node.js · Express · MySQL · JWT · Joi · Multer
```

## 快速开始

环境要求：Node.js 18+、pnpm 8+；运行后端还需要 MySQL 8+。

### 前端

```bash
pnpm install
pnpm dev:h5
```

生产构建与类型检查：

```bash
pnpm type-check
pnpm build:h5
```

### 后端

```bash
cd nodejs
npm install
npm run dev
```

接口与数据字段见根目录 [`api_document.md`](./api_document.md)。

## 项目结构

```text
src/
├── api/                 # 认证、商品、购物车、订单等接口封装
├── pages/
│   ├── login/           # 本次重做的登录页
│   ├── register/        # 注册
│   ├── index/           # 首页
│   ├── goods/           # 商品列表与详情
│   ├── cart/            # 购物车
│   ├── order/           # 订单
│   └── user/            # 用户中心
├── config/              # 接口与运行时配置
├── utils/               # 请求与错误处理
├── static/market/       # 登录页场景素材
└── pages.json           # 路由与全局主题
nodejs/                  # Express + MySQL API
docs/preview/            # README 预览图
```

## 设计与工程原则

- 电商视觉优先服务信任与行动，不使用与商品无关的装饰渐变。
- 表单始终保留文本标签，键盘焦点与错误反馈必须清晰可见。
- 能用真实商品场景建立预期时，不用图标或占位插画替代。
- 修改后以 `pnpm build:h5` 的生产构建成功为准；本项目不新增自动化测试文件，交互由维护者手动验收。

## 素材说明

登录页场景照片来自 Unsplash，用于界面展示；商品与业务数据来自项目自身接口或本地 mock。

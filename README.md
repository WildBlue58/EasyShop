# EasyShop 电商小程序

## 📱 项目简介

EasyShop 是一个基于 Vue3 + TypeScript + uni-app 开发的跨平台电商小程序，支持微信小程序、H5、App 等多端运行。项目采用前后端分离架构，后端使用 Node.js + Express + MySQL 构建 RESTful API。

## 🚀 技术栈

### 前端技术栈

- **框架**: Vue 3 + TypeScript
- **跨平台框架**: uni-app
- **构建工具**: Vite
- **状态管理**: Vue 3 Composition API
- **UI 组件**: uni-app 内置组件
- **HTTP 客户端**: uni.request
- **国际化**: vue-i18n

### 后端技术栈

- **运行环境**: Node.js
- **Web 框架**: Express.js
- **数据库**: MySQL
- **认证**: JWT (JSON Web Token)
- **安全**: bcryptjs (密码加密)、helmet (安全头)
- **验证**: Joi (数据验证)
- **文件上传**: Multer
- **工具库**: moment (时间处理)、uuid (唯一标识)

## 📁 项目结构

```bash
easyshop/
├── src/                          # 前端源码
│   ├── api/                      # API接口封装
│   │   ├── auth.ts              # 认证相关接口
│   │   ├── cart.ts              # 购物车接口
│   │   ├── order.ts             # 订单接口
│   │   ├── product.ts           # 商品接口
│   │   ├── search.ts            # 搜索接口
│   │   ├── user.ts              # 用户接口
│   │   └── index.ts             # API统一导出
│   ├── components/               # 公共组件
│   │   ├── common/              # 通用组件
│   │   ├── goods/               # 商品相关组件
│   │   └── order/               # 订单相关组件
│   ├── config/                  # 配置文件
│   │   └── api.ts              # API配置
│   ├── pages/                   # 页面文件
│   │   ├── login/              # 登录页面
│   │   ├── register/           # 注册页面
│   │   ├── index/              # 首页
│   │   ├── goods/              # 商品页面
│   │   ├── cart/               # 购物车页面
│   │   ├── order/              # 订单页面
│   │   └── user/               # 用户中心
│   ├── store/                  # 状态管理
│   ├── styles/                 # 样式文件
│   ├── utils/                  # 工具函数
│   │   ├── request.ts          # 请求封装
│   │   ├── error.ts            # 错误处理
│   │   └── apiState.ts         # API状态管理
│   ├── static/                 # 静态资源
│   ├── App.vue                 # 应用入口
│   ├── main.ts                 # 主入口文件
│   ├── pages.json              # 页面配置
│   ├── manifest.json           # 应用配置
│   └── uni.scss               # 全局样式
├── 后端代码/                    # 后端源码
│   ├── routes/                 # 路由文件
│   │   ├── auth.js            # 认证路由
│   │   ├── product.js         # 商品路由
│   │   ├── cart.js            # 购物车路由
│   │   ├── order.js           # 订单路由
│   │   ├── user.js            # 用户路由
│   │   └── search.js          # 搜索路由
│   ├── middleware/             # 中间件
│   ├── utils/                  # 工具函数
│   ├── config/                 # 配置文件
│   ├── scripts/                # 脚本文件
│   ├── app.js                  # 应用入口
│   ├── package.json           # 后端依赖
│   └── config.env             # 环境配置
├── mock-server.js              # 模拟服务器
├── package.json                # 前端依赖
├── vite.config.ts             # Vite配置
├── tsconfig.json              # TypeScript配置
└── README.md                  # 项目说明
```

## 🎯 功能特性

### 用户功能

- ✅ 用户注册/登录
- ✅ 用户信息管理
- ✅ 密码修改
- ✅ 头像上传

### 商品功能

- ✅ 商品分类展示
- ✅ 商品列表/详情
- ✅ 商品搜索
- ✅ 商品收藏
- ✅ 商品评价

### 购物车功能

- ✅ 添加商品到购物车
- ✅ 购物车商品管理
- ✅ 商品数量修改
- ✅ 购物车清空
- ✅ 商品删除

### 订单功能

- ✅ 订单创建
- ✅ 订单列表查看
- ✅ 订单详情
- ✅ 订单状态管理
- ✅ 订单取消/确认收货

### 其他功能

- ✅ 地址管理
- ✅ 支付集成
- ✅ 消息通知
- ✅ 数据统计

## 🛠️ 安装和运行

### 环境要求

- Node.js >= 16.0.0
- pnpm >= 7.0.0
- MySQL >= 8.0

### 前端开发

1. **安装依赖**

```bash
pnpm install
```

2. **启动开发服务器**

```bash
# H5开发
pnpm dev:h5

# 微信小程序开发
pnpm dev:mp-weixin

# 其他平台
pnpm dev:mp-alipay    # 支付宝小程序
pnpm dev:mp-baidu     # 百度小程序
pnpm dev:mp-qq        # QQ小程序
```

3. **构建生产版本**

```bash
# H5构建
pnpm build:h5

# 微信小程序构建
pnpm build:mp-weixin
```

### 后端开发

1. **进入后端目录**

```bash
cd 后端代码
```

2. **安装依赖**

```bash
pnpm install
```

3. **配置环境变量**

```bash
# 复制环境配置文件
cp config.env.example config.env

# 编辑配置文件
vim config.env
```

4. **启动开发服务器**

```bash
pnpm dev
```

5. **启动生产服务器**

```bash
pnpm start
```

### 数据库配置

1. **创建数据库**

```sql
CREATE DATABASE easyshop CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. **初始化数据库**

```bash
cd 后端代码
node scripts/init-db.js
```

## 📋 API 文档

### 基础信息

- **基础 URL**: `https://qfcigemyxxai.sealoshzh.site/api`
- **认证方式**: Bearer Token (JWT)
- **数据格式**: JSON

### 主要接口

#### 认证模块

- `POST /auth/login` - 用户登录
- `POST /auth/register` - 用户注册
- `POST /auth/logout` - 用户登出
- `GET /auth/profile` - 获取用户信息

#### 商品模块

- `GET /product/banner/list` - 获取轮播图
- `GET /product/category/list` - 获取商品分类
- `GET /product/hot` - 获取热门商品
- `GET /product/list` - 获取商品列表
- `GET /product/detail/:id` - 获取商品详情

#### 购物车模块

- `GET /cart/list` - 获取购物车列表
- `POST /cart/add` - 添加商品到购物车
- `PUT /cart/update` - 更新购物车商品
- `DELETE /cart/remove` - 删除购物车商品
- `DELETE /cart/clear` - 清空购物车

#### 订单模块

- `GET /order/list` - 获取订单列表
- `GET /order/detail/:orderId` - 获取订单详情
- `POST /order/create` - 创建订单
- `POST /order/cancel` - 取消订单
- `POST /order/confirm` - 确认收货

详细 API 文档请查看：[API_DOCUMENTATION.md](./后端代码/API_DOCUMENTATION.md)

## 🔧 开发配置

### 前端配置

1. **API 配置** (`src/config/api.ts`)

```typescript
export const API_CONFIG = {
  BASE_URL:
    process.env.NODE_ENV === "development"
      ? "http://localhost:3000/api" // 开发环境
      : "https://qfcigemyxxai.sealoshzh.site/api", // 生产环境
  TIMEOUT: 10000,
};
```

2. **页面配置** (`src/pages.json`)

- 配置页面路由
- 配置导航栏样式
- 配置底部标签栏

### 后端配置

1. **环境变量** (`后端代码/config.env`)

```env
# 数据库配置
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=easyshop

# JWT配置
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d

# 服务器配置
PORT=3000
NODE_ENV=development
```

## 🚀 部署

### 前端部署

1. **H5 部署**

```bash
pnpm build:h5
# 将 dist/build/h5 目录部署到Web服务器
```

2. **小程序部署**

```bash
pnpm build:mp-weixin
# 使用微信开发者工具上传代码
```

### 后端部署

1. **使用 PM2 部署**

```bash
npm install -g pm2
pm2 start app.js --name easyshop-api
```

2. **使用 Docker 部署**

```bash
docker build -t easyshop-api .
docker run -p 3000:3000 easyshop-api
```

## 📱 支持的平台

- ✅ 微信小程序
- ✅ 支付宝小程序
- ✅ 百度小程序
- ✅ QQ 小程序
- ✅ 字节跳动小程序
- ✅ H5
- ✅ App (iOS/Android)

## 🤝 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 📞 联系方式

- 项目维护者: WildBlue58
- 邮箱: <2398205893@qq.com>
- 项目地址: [https://github.com/WildBlue58/easyshop](https://github.com/WildBlue58/easyshop)

## 🙏 致谢

感谢所有为这个项目做出贡献的开发者和用户！

---

**EasyShop** - 让购物更简单 🛒

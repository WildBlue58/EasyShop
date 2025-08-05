# EasyShop 后端 API

基于 Node.js + Express + MySQL 的电商平台后端 API 服务。

## 🚀 功能特性

- ✅ 用户认证（登录、注册、JWT 令牌）
- ✅ 商品管理（分类、列表、详情、搜索）
- ✅ 购物车功能（添加、更新、删除、清空）
- ✅ 订单管理（创建、查询、取消、确认收货）
- ✅ 用户中心（个人信息、密码修改、收货地址）
- ✅ 轮播图管理
- ✅ 数据验证和错误处理
- ✅ 安全防护（CORS、Helmet、Rate Limiting）

## 📋 技术栈

- **Runtime**: Node.js 16+
- **Framework**: Express.js
- **Database**: MySQL 8.0+
- **Authentication**: JWT (JSON Web Token)
- **Validation**: Joi
- **Security**: bcryptjs, helmet, cors
- **Utilities**: uuid, moment

## 🛠️ 安装和运行

### 1. 克隆项目

```bash
git clone <repository-url>
cd easyshop-backend
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

复制 `config.env` 文件并根据你的环境修改配置：

```bash
# 数据库配置
DB_HOST=easyshop-mysql-mysql.ns-b1be2ddp.svc
DB_PORT=3306
DB_USER=root
DB_PASSWORD=x5z5d928
DB_NAME=easyshop

# JWT配置
JWT_SECRET=easyshop_jwt_secret_key_2023
JWT_EXPIRES_IN=7d

# 服务器配置
PORT=3000
NODE_ENV=development
```

### 4. 初始化数据库

```bash
node scripts/init-db.js
```

这将创建所有必要的数据库表并插入示例数据。

### 5. 启动服务

开发模式：

```bash
npm run dev
```

生产模式：

```bash
npm start
```

服务将在 `http://localhost:3000` 启动。

## 📚 API 文档

### 基础信息

- **基础 URL**: `http://localhost:3000/api`
- **认证方式**: Bearer Token
- **数据格式**: JSON

### 通用响应格式

```json
{
  "code": 200,
  "message": "success",
  "data": {}
}
```

### 主要接口

#### 🔐 用户认证

- `POST /auth/login` - 用户登录
- `POST /auth/register` - 用户注册
- `POST /auth/logout` - 退出登录
- `GET /auth/profile` - 获取用户信息

#### 🛍️ 商品模块

- `GET /product/banner/list` - 获取轮播图
- `GET /product/category/list` - 获取商品分类
- `GET /product/hot` - 获取热门商品
- `GET /product/list` - 获取商品列表
- `GET /product/detail/{id}` - 获取商品详情

#### 🛒 购物车模块

- `GET /cart/list` - 获取购物车列表
- `POST /cart/add` - 添加商品到购物车
- `PUT /cart/update` - 更新购物车商品数量
- `DELETE /cart/remove` - 删除购物车商品
- `DELETE /cart/clear` - 清空购物车

#### 📦 订单模块

- `POST /order/create` - 创建订单
- `GET /order/list` - 获取订单列表
- `GET /order/detail/{orderId}` - 获取订单详情
- `POST /order/cancel` - 取消订单
- `POST /order/confirm` - 确认收货

#### 👤 用户中心

- `PUT /user/profile` - 更新用户信息
- `PUT /user/password` - 修改密码
- `GET /user/address/list` - 获取收货地址列表
- `POST /user/address/add` - 添加收货地址
- `PUT /user/address/update` - 更新收货地址
- `DELETE /user/address/delete` - 删除收货地址

#### 🔍 搜索模块

- `GET /search/products` - 商品搜索

## 🗄️ 数据库设计

### 主要数据表

1. **users** - 用户表
2. **categories** - 商品分类表
3. **products** - 商品表
4. **cart_items** - 购物车表
5. **orders** - 订单表
6. **order_items** - 订单详情表
7. **addresses** - 收货地址表
8. **banners** - 轮播图表

## 🔧 开发指南

### 项目结构

```
easyshop-backend/
├── app.js                 # 主应用文件
├── package.json           # 项目配置
├── config.env             # 环境配置
├── config/
│   └── database.js        # 数据库配置
├── middleware/
│   ├── auth.js           # 认证中间件
│   └── validation.js     # 数据验证中间件
├── routes/
│   ├── auth.js           # 认证路由
│   ├── product.js        # 商品路由
│   ├── cart.js           # 购物车路由
│   ├── order.js          # 订单路由
│   ├── user.js           # 用户路由
│   └── search.js         # 搜索路由
├── utils/
│   └── response.js       # 响应工具
└── scripts/
    └── init-db.js        # 数据库初始化脚本
```

### 添加新接口

1. 在相应的路由文件中添加新的路由
2. 在 `middleware/validation.js` 中添加验证规则
3. 在 `utils/response.js` 中添加响应格式（如需要）

### 测试接口

可以使用 Postman 或 curl 测试接口：

```bash
# 用户登录
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"123456"}'

# 获取商品列表
curl -X GET http://localhost:3000/api/product/list
```

## 🔒 安全特性

- **JWT 认证**: 基于令牌的用户认证
- **密码加密**: 使用 bcryptjs 加密用户密码
- **CORS 保护**: 跨域请求保护
- **Helmet**: 安全头设置
- **Rate Limiting**: 请求频率限制
- **数据验证**: 使用 Joi 进行输入验证
- **SQL 注入防护**: 使用参数化查询

## 🚀 部署

### 生产环境部署

1. 设置环境变量 `NODE_ENV=production`
2. 配置生产数据库
3. 使用 PM2 或 Docker 部署

### Docker 部署

```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## 📝 默认数据

初始化后，系统会创建以下默认数据：

- **管理员用户**: admin / 123456
- **示例商品**: 5 个不同分类的商品
- **轮播图**: 3 张示例轮播图
- **收货地址**: 1 个示例地址

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

---

**开发团队**: EasyShop Team  
**版本**: v1.0.0  
**最后更新**: 2023-12-01

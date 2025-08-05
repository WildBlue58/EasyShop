# EasyShop 后端接口文档

这是一个基于 node.js 的后端项目，我的数据库连接方式是：mysql://root:x5z5d928@easyshop-mysql-mysql.ns-b1be2ddp.svc:3306

## 项目概述

EasyShop 是一个电商平台，包含用户认证、商品管理、购物车、订单管理、用户中心等功能模块。

## 接口目录

### 🔐 用户认证模块

- `POST /auth/login` - 用户登录
- `POST /auth/register` - 用户注册
- `POST /auth/logout` - 退出登录
- `GET /auth/profile` - 获取用户信息

### 🛍️ 商品模块

- `GET /banner/list` - 获取轮播图
- `GET /category/list` - 获取商品分类
- `GET /product/hot` - 获取热门商品
- `GET /product/list` - 获取商品列表
- `GET /product/detail/{id}` - 获取商品详情

### 🛒 购物车模块

- `GET /cart/list` - 获取购物车列表
- `POST /cart/add` - 添加商品到购物车
- `PUT /cart/update` - 更新购物车商品数量
- `DELETE /cart/remove` - 删除购物车商品
- `DELETE /cart/clear` - 清空购物车

### 📦 订单模块

- `POST /order/create` - 创建订单
- `GET /order/list` - 获取订单列表
- `GET /order/detail/{orderId}` - 获取订单详情
- `POST /order/cancel` - 取消订单
- `POST /order/confirm` - 确认收货

### 👤 用户中心模块

- `PUT /user/profile` - 更新用户信息
- `PUT /user/password` - 修改密码
- `GET /address/list` - 获取收货地址列表
- `POST /address/add` - 添加收货地址
- `PUT /address/update` - 更新收货地址
- `DELETE /address/delete` - 删除收货地址

### 🔍 搜索模块

- `GET /search/products` - 商品搜索

---

**总计**: 26 个接口

## 基础信息

- **基础 URL**: `http://localhost:3000/api` (开发环境)
- **认证方式**: Bearer Token
- **数据格式**: JSON
- **字符编码**: UTF-8

## 通用响应格式

### 成功响应

```json
{
  "code": 200,
  "message": "success",
  "data": {}
}
```

### 错误响应

```json
{
  "code": 400,
  "message": "错误信息",
  "data": null
}
```

## 1. 用户认证模块

### 1.1 用户登录

- **接口**: `POST /auth/login`
- **描述**: 用户登录接口
- **请求参数**:

```json
{
  "username": "string", // 用户名/手机号
  "password": "string" // 密码
}
```

- **响应数据**:

```json
{
  "code": 200,
  "message": "登录成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "userInfo": {
      "id": "1",
      "username": "admin",
      "avatar": "http://example.com/avatar.png",
      "phone": "13800138000",
      "email": "admin@example.com"
    }
  }
}
```

### 1.2 用户注册

- **接口**: `POST /auth/register`
- **描述**: 用户注册接口
- **请求参数**:

```json
{
  "username": "string", // 用户名
  "password": "string", // 密码
  "confirmPassword": "string", // 确认密码
  "phone": "string", // 手机号（可选）
  "email": "string" // 邮箱（可选）
}
```

- **响应数据**:

```json
{
  "code": 200,
  "message": "注册成功",
  "data": null
}
```

### 1.3 退出登录

- **接口**: `POST /auth/logout`
- **描述**: 用户退出登录
- **请求头**: `Authorization: Bearer {token}`
- **响应数据**:

```json
{
  "code": 200,
  "message": "退出成功",
  "data": null
}
```

### 1.4 获取用户信息

- **接口**: `GET /auth/profile`
- **描述**: 获取当前用户信息
- **请求头**: `Authorization: Bearer {token}`
- **响应数据**:

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": "1",
    "username": "admin",
    "avatar": "http://example.com/avatar.png",
    "phone": "13800138000",
    "email": "admin@example.com",
    "createTime": "2023-12-01T10:00:00Z"
  }
}
```

## 2. 商品模块

### 2.1 获取轮播图

- **接口**: `GET /banner/list`
- **描述**: 获取首页轮播图
- **响应数据**:

```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": "1",
      "title": "新品上市",
      "subtitle": "限时优惠",
      "image": "http://example.com/banner1.jpg",
      "link": "/pages/goods/detail?id=1",
      "sort": 1
    }
  ]
}
```

### 2.2 获取商品分类

- **接口**: `GET /category/list`
- **描述**: 获取商品分类列表
- **响应数据**:

```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": "1",
      "name": "手机数码",
      "icon": "📱",
      "color": "#667eea",
      "sort": 1
    }
  ]
}
```

### 2.3 获取热门商品

- **接口**: `GET /product/hot`
- **描述**: 获取热门商品列表
- **请求参数**:

```json
{
  "limit": 10, // 限制数量（可选）
  "categoryId": "1" // 分类ID（可选）
}
```

- **响应数据**:

```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": "1",
      "name": "Apple iPhone 14 Pro Max",
      "description": "暗紫色 256GB",
      "price": 9299.0,
      "originalPrice": 9999.0,
      "image": "http://example.com/iphone.jpg",
      "emoji": "📱",
      "bgGradient": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      "categoryId": "1",
      "stock": 100,
      "sales": 50
    }
  ]
}
```

### 2.4 获取商品列表

- **接口**: `GET /product/list`
- **描述**: 获取商品列表（支持分页和筛选）
- **请求参数**:

```json
{
  "page": 1, // 页码
  "pageSize": 20, // 每页数量
  "categoryId": "1", // 分类ID（可选）
  "keyword": "iPhone", // 搜索关键词（可选）
  "minPrice": 1000, // 最低价格（可选）
  "maxPrice": 10000, // 最高价格（可选）
  "sortBy": "price", // 排序字段：price, sales, createTime
  "sortOrder": "desc" // 排序方向：asc, desc
}
```

- **响应数据**:

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "list": [
      {
        "id": "1",
        "name": "Apple iPhone 14 Pro Max",
        "description": "暗紫色 256GB",
        "price": 9299.0,
        "originalPrice": 9999.0,
        "image": "http://example.com/iphone.jpg",
        "emoji": "📱",
        "bgGradient": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        "categoryId": "1",
        "stock": 100,
        "sales": 50
      }
    ],
    "total": 100,
    "page": 1,
    "pageSize": 20
  }
}
```

### 2.5 获取商品详情

- **接口**: `GET /product/detail/{id}`
- **描述**: 获取商品详细信息
- **响应数据**:

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": "1",
    "name": "Apple iPhone 14 Pro Max",
    "description": "暗紫色 256GB",
    "price": 9299.0,
    "originalPrice": 9999.0,
    "images": [
      "http://example.com/iphone1.jpg",
      "http://example.com/iphone2.jpg"
    ],
    "emoji": "📱",
    "bgGradient": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    "categoryId": "1",
    "stock": 100,
    "sales": 50,
    "specifications": {
      "color": "暗紫色",
      "storage": "256GB",
      "brand": "Apple"
    },
    "details": "商品详细描述..."
  }
}
```

## 3. 购物车模块

### 3.1 获取购物车列表

- **接口**: `GET /cart/list`
- **描述**: 获取用户购物车商品列表
- **请求头**: `Authorization: Bearer {token}`
- **响应数据**:

```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": "1",
      "productId": "1",
      "productName": "Apple iPhone 14 Pro Max",
      "description": "暗紫色 256GB",
      "price": 9299.0,
      "quantity": 1,
      "image": "http://example.com/iphone.jpg",
      "emoji": "📱",
      "bgGradient": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      "stock": 100
    }
  ]
}
```

### 3.2 添加商品到购物车

- **接口**: `POST /cart/add`
- **描述**: 添加商品到购物车
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:

```json
{
  "productId": "1",
  "quantity": 1
}
```

- **响应数据**:

```json
{
  "code": 200,
  "message": "添加成功",
  "data": null
}
```

### 3.3 更新购物车商品数量

- **接口**: `PUT /cart/update`
- **描述**: 更新购物车商品数量
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:

```json
{
  "cartId": "1",
  "quantity": 2
}
```

- **响应数据**:

```json
{
  "code": 200,
  "message": "更新成功",
  "data": null
}
```

### 3.4 删除购物车商品

- **接口**: `DELETE /cart/remove`
- **描述**: 删除购物车商品
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:

```json
{
  "cartIds": ["1", "2"]
}
```

- **响应数据**:

```json
{
  "code": 200,
  "message": "删除成功",
  "data": null
}
```

### 3.5 清空购物车

- **接口**: `DELETE /cart/clear`
- **描述**: 清空用户购物车
- **请求头**: `Authorization: Bearer {token}`
- **响应数据**:

```json
{
  "code": 200,
  "message": "清空成功",
  "data": null
}
```

## 4. 订单模块

### 4.1 创建订单

- **接口**: `POST /order/create`
- **描述**: 创建订单
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:

```json
{
  "items": [
    {
      "productId": "1",
      "quantity": 1
    }
  ],
  "addressId": "1",
  "remark": "请尽快发货"
}
```

- **响应数据**:

```json
{
  "code": 200,
  "message": "订单创建成功",
  "data": {
    "orderId": "ORD20231201001",
    "totalAmount": 9299.0
  }
}
```

### 4.2 获取订单列表

- **接口**: `GET /order/list`
- **描述**: 获取用户订单列表
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:

```json
{
  "page": 1,
  "pageSize": 20,
  "status": "pending" // 订单状态：pending, paid, shipped, completed, cancelled
}
```

- **响应数据**:

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "list": [
      {
        "id": "1",
        "orderId": "ORD20231201001",
        "productName": "Apple iPhone 14 Pro Max",
        "description": "暗紫色 256GB",
        "price": 9299.0,
        "quantity": 1,
        "totalAmount": 9299.0,
        "status": "pending",
        "statusText": "待收货",
        "createTime": "2023-12-01T14:30:25Z",
        "image": "http://example.com/iphone.jpg",
        "emoji": "📱",
        "bgGradient": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
      }
    ],
    "total": 10,
    "page": 1,
    "pageSize": 20
  }
}
```

### 4.3 获取订单详情

- **接口**: `GET /order/detail/{orderId}`
- **描述**: 获取订单详细信息
- **请求头**: `Authorization: Bearer {token}`
- **响应数据**:

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": "1",
    "orderId": "ORD20231201001",
    "items": [
      {
        "productId": "1",
        "productName": "Apple iPhone 14 Pro Max",
        "description": "暗紫色 256GB",
        "price": 9299.0,
        "quantity": 1,
        "image": "http://example.com/iphone.jpg"
      }
    ],
    "totalAmount": 9299.0,
    "status": "pending",
    "statusText": "待收货",
    "createTime": "2023-12-01T14:30:25Z",
    "address": {
      "name": "张三",
      "phone": "13800138000",
      "address": "北京市朝阳区xxx街道xxx号"
    },
    "remark": "请尽快发货"
  }
}
```

### 4.4 取消订单

- **接口**: `POST /order/cancel`
- **描述**: 取消订单
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:

```json
{
  "orderId": "ORD20231201001",
  "reason": "不想买了"
}
```

- **响应数据**:

```json
{
  "code": 200,
  "message": "订单取消成功",
  "data": null
}
```

### 4.5 确认收货

- **接口**: `POST /order/confirm`
- **描述**: 确认收货
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:

```json
{
  "orderId": "ORD20231201001"
}
```

- **响应数据**:

```json
{
  "code": 200,
  "message": "确认收货成功",
  "data": null
}
```

## 5. 用户中心模块

### 5.1 更新用户信息

- **接口**: `PUT /user/profile`
- **描述**: 更新用户个人信息
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:

```json
{
  "username": "newusername",
  "phone": "13800138000",
  "email": "newemail@example.com",
  "avatar": "http://example.com/newavatar.jpg"
}
```

- **响应数据**:

```json
{
  "code": 200,
  "message": "更新成功",
  "data": null
}
```

### 5.2 修改密码

- **接口**: `PUT /user/password`
- **描述**: 修改用户密码
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:

```json
{
  "oldPassword": "oldpassword",
  "newPassword": "newpassword",
  "confirmPassword": "newpassword"
}
```

- **响应数据**:

```json
{
  "code": 200,
  "message": "密码修改成功",
  "data": null
}
```

### 5.3 获取收货地址列表

- **接口**: `GET /address/list`
- **描述**: 获取用户收货地址列表
- **请求头**: `Authorization: Bearer {token}`
- **响应数据**:

```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": "1",
      "name": "张三",
      "phone": "13800138000",
      "province": "北京市",
      "city": "北京市",
      "district": "朝阳区",
      "address": "xxx街道xxx号",
      "isDefault": true
    }
  ]
}
```

### 5.4 添加收货地址

- **接口**: `POST /address/add`
- **描述**: 添加收货地址
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:

```json
{
  "name": "张三",
  "phone": "13800138000",
  "province": "北京市",
  "city": "北京市",
  "district": "朝阳区",
  "address": "xxx街道xxx号",
  "isDefault": true
}
```

- **响应数据**:

```json
{
  "code": 200,
  "message": "添加成功",
  "data": null
}
```

### 5.5 更新收货地址

- **接口**: `PUT /address/update`
- **描述**: 更新收货地址
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:

```json
{
  "id": "1",
  "name": "张三",
  "phone": "13800138000",
  "province": "北京市",
  "city": "北京市",
  "district": "朝阳区",
  "address": "xxx街道xxx号",
  "isDefault": true
}
```

- **响应数据**:

```json
{
  "code": 200,
  "message": "更新成功",
  "data": null
}
```

### 5.6 删除收货地址

- **接口**: `DELETE /address/delete`
- **描述**: 删除收货地址
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:

```json
{
  "id": "1"
}
```

- **响应数据**:

```json
{
  "code": 200,
  "message": "删除成功",
  "data": null
}
```

## 6. 搜索模块

### 6.1 商品搜索

- **接口**: `GET /search/products`
- **描述**: 搜索商品
- **请求参数**:

```json
{
  "keyword": "iPhone",
  "page": 1,
  "pageSize": 20,
  "categoryId": "1",
  "minPrice": 1000,
  "maxPrice": 10000,
  "sortBy": "price",
  "sortOrder": "desc"
}
```

- **响应数据**:

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "list": [
      {
        "id": "1",
        "name": "Apple iPhone 14 Pro Max",
        "description": "暗紫色 256GB",
        "price": 9299.0,
        "image": "http://example.com/iphone.jpg",
        "emoji": "📱",
        "bgGradient": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
      }
    ],
    "total": 10,
    "page": 1,
    "pageSize": 20
  }
}
```

## 7. 错误码说明

| 错误码 | 说明                          |
| ------ | ----------------------------- |
| 200    | 成功                          |
| 400    | 请求参数错误                  |
| 401    | 未授权（未登录或 token 无效） |
| 403    | 禁止访问                      |
| 404    | 资源不存在                    |
| 500    | 服务器内部错误                |

## 8. 数据库设计建议

### 主要数据表结构

1. **用户表 (users)**

   - id, username, password, phone, email, avatar, create_time, update_time

2. **商品表 (products)**

   - id, name, description, price, original_price, image, category_id, stock, sales, create_time, update_time

3. **商品分类表 (categories)**

   - id, name, icon, color, sort, create_time

4. **购物车表 (cart_items)**

   - id, user_id, product_id, quantity, create_time

5. **订单表 (orders)**

   - id, order_id, user_id, total_amount, status, address_id, remark, create_time

6. **订单详情表 (order_items)**

   - id, order_id, product_id, quantity, price, create_time

7. **收货地址表 (addresses)**

   - id, user_id, name, phone, province, city, district, address, is_default, create_time

8. **轮播图表 (banners)**
   - id, title, subtitle, image, link, sort, create_time

## 9. 部署建议

1. **环境要求**

   - Node.js 16+
   - MySQL 8.0+ 或 PostgreSQL 12+
   - Redis 6.0+（用于缓存和 session）

2. **安全建议**

   - 使用 HTTPS
   - 实现 JWT token 过期机制
   - 添加请求频率限制
   - 数据验证和 SQL 注入防护

3. **性能优化**
   - 数据库索引优化
   - Redis 缓存热点数据
   - 图片 CDN 加速
   - API 响应压缩

---

**文档版本**: v1.0  
**最后更新**: 2023-12-01  
**维护人员**: 后端开发团队

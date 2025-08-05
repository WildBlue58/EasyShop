# EasyShop API 接口文档

## 📋 基础信息

- **基础 URL**: `https://qfcigemyxxai.sealoshzh.site/api`
- **认证方式**: Bearer Token (JWT)
- **数据格式**: JSON
- **字符编码**: UTF-8

## 🔐 通用响应格式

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

### 错误码说明

| 错误码 | 说明                          |
| ------ | ----------------------------- |
| 200    | 成功                          |
| 400    | 请求参数错误                  |
| 401    | 未授权（未登录或 token 无效） |
| 403    | 禁止访问                      |
| 404    | 资源不存在                    |
| 429    | 请求过于频繁                  |
| 500    | 服务器内部错误                |

---

## 1. 用户认证模块

### 1.1 用户登录

- **接口**: `POST /auth/login`
- **描述**: 用户登录获取访问令牌
- **请求头**: `Content-Type: application/json`

**请求参数**:

```json
{
  "username": "admin",
  "password": "123456"
}
```

**成功响应** (200):

```json
{
  "code": 200,
  "message": "登录成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "userInfo": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "username": "admin",
      "avatar": null,
      "phone": "13800138000",
      "email": "admin@example.com"
    }
  }
}
```

**失败响应** (400):

```json
{
  "code": 400,
  "message": "用户名或密码错误",
  "data": null
}
```

### 1.2 用户注册

- **接口**: `POST /auth/register`
- **描述**: 新用户注册
- **请求头**: `Content-Type: application/json`

**请求参数**:

```json
{
  "username": "newuser",
  "password": "123456",
  "confirmPassword": "123456",
  "phone": "13800138001",
  "email": "user@example.com"
}
```

**成功响应** (200):

```json
{
  "code": 200,
  "message": "注册成功",
  "data": null
}
```

**失败响应** (400):

```json
{
  "code": 400,
  "message": "用户名已存在",
  "data": null
}
```

### 1.3 退出登录

- **接口**: `POST /auth/logout`
- **描述**: 用户退出登录
- **请求头**: `Authorization: Bearer {token}`

**成功响应** (200):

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

**成功响应** (200):

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "username": "admin",
    "avatar": null,
    "phone": "13800138000",
    "email": "admin@example.com",
    "createTime": "2023-12-01T10:00:00.000Z"
  }
}
```

**失败响应** (401):

```json
{
  "code": 401,
  "message": "缺少访问令牌",
  "data": null
}
```

---

## 2. 商品模块

### 2.1 获取轮播图

- **接口**: `GET /product/banner/list`
- **描述**: 获取首页轮播图列表

**成功响应** (200):

```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440001",
      "title": "新品上市",
      "subtitle": "限时优惠",
      "image": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800",
      "link": "/pages/goods/detail?id=1",
      "sort": 1
    }
  ]
}
```

### 2.2 获取商品分类

- **接口**: `GET /product/category/list`
- **描述**: 获取商品分类列表

**成功响应** (200):

```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440002",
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
  - `limit` (可选): 限制数量，默认 10
  - `categoryId` (可选): 分类 ID

**成功响应** (200):

```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440003",
      "name": "Apple iPhone 14 Pro Max",
      "description": "暗紫色 256GB",
      "price": 9299,
      "originalPrice": 9999,
      "image": "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400",
      "emoji": "📱",
      "bgGradient": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      "categoryId": "550e8400-e29b-41d4-a716-446655440002",
      "categoryName": "手机数码",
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
  - `page` (可选): 页码，默认 1
  - `pageSize` (可选): 每页数量，默认 20
  - `categoryId` (可选): 分类 ID
  - `keyword` (可选): 搜索关键词
  - `minPrice` (可选): 最低价格
  - `maxPrice` (可选): 最高价格
  - `sortBy` (可选): 排序字段 (price, sales, createTime)
  - `sortOrder` (可选): 排序方向 (asc, desc)

**成功响应** (200):

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "list": [
      {
        "id": "550e8400-e29b-41d4-a716-446655440003",
        "name": "Apple iPhone 14 Pro Max",
        "description": "暗紫色 256GB",
        "price": 9299,
        "originalPrice": 9999,
        "image": "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400",
        "emoji": "📱",
        "bgGradient": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        "categoryId": "550e8400-e29b-41d4-a716-446655440002",
        "categoryName": "手机数码",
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
- **路径参数**: `id` - 商品 ID

**成功响应** (200):

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440003",
    "name": "Apple iPhone 14 Pro Max",
    "description": "暗紫色 256GB",
    "price": 9299,
    "originalPrice": 9999,
    "images": [
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400"
    ],
    "emoji": "📱",
    "bgGradient": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    "categoryId": "550e8400-e29b-41d4-a716-446655440002",
    "categoryName": "手机数码",
    "stock": 100,
    "sales": 50,
    "specifications": {},
    "details": "暗紫色 256GB"
  }
}
```

**失败响应** (404):

```json
{
  "code": 404,
  "message": "商品不存在",
  "data": null
}
```

---

## 3. 购物车模块

### 3.1 获取购物车列表

- **接口**: `GET /cart/list`
- **描述**: 获取用户购物车商品列表
- **请求头**: `Authorization: Bearer {token}`

**成功响应** (200):

```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440004",
      "productId": "550e8400-e29b-41d4-a716-446655440003",
      "productName": "Apple iPhone 14 Pro Max",
      "description": "暗紫色 256GB",
      "price": 9299,
      "quantity": 1,
      "image": "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400",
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
- **请求头**: `Authorization: Bearer {token}`, `Content-Type: application/json`

**请求参数**:

```json
{
  "productId": "550e8400-e29b-41d4-a716-446655440003",
  "quantity": 1
}
```

**成功响应** (200):

```json
{
  "code": 200,
  "message": "添加成功",
  "data": null
}
```

**失败响应** (400):

```json
{
  "code": 400,
  "message": "商品库存不足",
  "data": null
}
```

### 3.3 更新购物车商品数量

- **接口**: `PUT /cart/update`
- **描述**: 更新购物车商品数量
- **请求头**: `Authorization: Bearer {token}`, `Content-Type: application/json`

**请求参数**:

```json
{
  "cartId": "550e8400-e29b-41d4-a716-446655440004",
  "quantity": 2
}
```

**成功响应** (200):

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
- **请求头**: `Authorization: Bearer {token}`, `Content-Type: application/json`

**请求参数**:

```json
{
  "cartIds": ["550e8400-e29b-41d4-a716-446655440004"]
}
```

**成功响应** (200):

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

**成功响应** (200):

```json
{
  "code": 200,
  "message": "清空成功",
  "data": null
}
```

---

## 4. 订单模块

### 4.1 创建订单

- **接口**: `POST /order/create`
- **描述**: 创建订单
- **请求头**: `Authorization: Bearer {token}`, `Content-Type: application/json`

**请求参数**:

```json
{
  "items": [
    {
      "productId": "550e8400-e29b-41d4-a716-446655440003",
      "quantity": 1
    }
  ],
  "addressId": "550e8400-e29b-41d4-a716-446655440005",
  "remark": "请尽快发货"
}
```

**成功响应** (200):

```json
{
  "code": 200,
  "message": "订单创建成功",
  "data": {
    "orderId": "ORD20231201143025001",
    "totalAmount": 9299
  }
}
```

**失败响应** (400):

```json
{
  "code": 400,
  "message": "商品 Apple iPhone 14 Pro Max 库存不足",
  "data": null
}
```

### 4.2 获取订单列表

- **接口**: `GET /order/list`
- **描述**: 获取用户订单列表
- **请求头**: `Authorization: Bearer {token}`
- **请求参数**:
  - `page` (可选): 页码，默认 1
  - `pageSize` (可选): 每页数量，默认 20
  - `status` (可选): 订单状态 (pending, paid, shipped, completed, cancelled)

**成功响应** (200):

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "list": [
      {
        "id": "550e8400-e29b-41d4-a716-446655440006",
        "orderId": "ORD20231201143025001",
        "productName": "Apple iPhone 14 Pro Max",
        "description": "暗紫色 256GB",
        "price": 9299,
        "quantity": 1,
        "totalAmount": 9299,
        "status": "pending",
        "statusText": "待付款",
        "createTime": "2023-12-01T14:30:25.000Z",
        "image": "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400",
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
- **路径参数**: `orderId` - 订单号

**成功响应** (200):

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440006",
    "orderId": "ORD20231201143025001",
    "items": [
      {
        "productId": "550e8400-e29b-41d4-a716-446655440003",
        "productName": "Apple iPhone 14 Pro Max",
        "description": "暗紫色 256GB",
        "price": 9299,
        "quantity": 1,
        "image": "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400"
      }
    ],
    "totalAmount": 9299,
    "status": "pending",
    "statusText": "待付款",
    "createTime": "2023-12-01T14:30:25.000Z",
    "address": {
      "name": "张三",
      "phone": "13800138000",
      "address": "北京市 北京市 朝阳区 xxx街道xxx号"
    },
    "remark": "请尽快发货"
  }
}
```

### 4.4 取消订单

- **接口**: `POST /order/cancel`
- **描述**: 取消订单
- **请求头**: `Authorization: Bearer {token}`, `Content-Type: application/json`

**请求参数**:

```json
{
  "orderId": "ORD20231201143025001",
  "reason": "不想买了"
}
```

**成功响应** (200):

```json
{
  "code": 200,
  "message": "订单取消成功",
  "data": null
}
```

**失败响应** (400):

```json
{
  "code": 400,
  "message": "只能取消待付款的订单",
  "data": null
}
```

### 4.5 确认收货

- **接口**: `POST /order/confirm`
- **描述**: 确认收货
- **请求头**: `Authorization: Bearer {token}`, `Content-Type: application/json`

**请求参数**:

```json
{
  "orderId": "ORD20231201143025001"
}
```

**成功响应** (200):

```json
{
  "code": 200,
  "message": "确认收货成功",
  "data": null
}
```

---

## 5. 用户中心模块

### 5.1 更新用户信息

- **接口**: `PUT /user/profile`
- **描述**: 更新用户个人信息
- **请求头**: `Authorization: Bearer {token}`, `Content-Type: application/json`

**请求参数**:

```json
{
  "username": "newusername",
  "phone": "13800138000",
  "email": "newemail@example.com",
  "avatar": "http://example.com/avatar.jpg"
}
```

**成功响应** (200):

```json
{
  "code": 200,
  "message": "更新成功",
  "data": null
}
```

**失败响应** (400):

```json
{
  "code": 400,
  "message": "用户名已被使用",
  "data": null
}
```

### 5.2 修改密码

- **接口**: `PUT /user/password`
- **描述**: 修改用户密码
- **请求头**: `Authorization: Bearer {token}`, `Content-Type: application/json`

**请求参数**:

```json
{
  "oldPassword": "123456",
  "newPassword": "654321",
  "confirmPassword": "654321"
}
```

**成功响应** (200):

```json
{
  "code": 200,
  "message": "密码修改成功",
  "data": null
}
```

**失败响应** (400):

```json
{
  "code": 400,
  "message": "原密码错误",
  "data": null
}
```

### 5.3 获取收货地址列表

- **接口**: `GET /user/address/list`
- **描述**: 获取用户收货地址列表
- **请求头**: `Authorization: Bearer {token}`

**成功响应** (200):

```json
{
  "code": 200,
  "message": "success",
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440005",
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

- **接口**: `POST /user/address/add`
- **描述**: 添加收货地址
- **请求头**: `Authorization: Bearer {token}`, `Content-Type: application/json`

**请求参数**:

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

**成功响应** (200):

```json
{
  "code": 200,
  "message": "添加成功",
  "data": null
}
```

### 5.5 更新收货地址

- **接口**: `PUT /user/address/update`
- **描述**: 更新收货地址
- **请求头**: `Authorization: Bearer {token}`, `Content-Type: application/json`

**请求参数**:

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440005",
  "name": "张三",
  "phone": "13800138000",
  "province": "北京市",
  "city": "北京市",
  "district": "朝阳区",
  "address": "xxx街道xxx号",
  "isDefault": true
}
```

**成功响应** (200):

```json
{
  "code": 200,
  "message": "更新成功",
  "data": null
}
```

### 5.6 删除收货地址

- **接口**: `DELETE /user/address/delete`
- **描述**: 删除收货地址
- **请求头**: `Authorization: Bearer {token}`, `Content-Type: application/json`

**请求参数**:

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440005"
}
```

**成功响应** (200):

```json
{
  "code": 200,
  "message": "删除成功",
  "data": null
}
```

---

## 6. 搜索模块

### 6.1 商品搜索

- **接口**: `GET /search/products`
- **描述**: 搜索商品
- **请求参数**:
  - `keyword` (可选): 搜索关键词
  - `page` (可选): 页码，默认 1
  - `pageSize` (可选): 每页数量，默认 20
  - `categoryId` (可选): 分类 ID
  - `minPrice` (可选): 最低价格
  - `maxPrice` (可选): 最高价格
  - `sortBy` (可选): 排序字段 (price, sales, createTime)
  - `sortOrder` (可选): 排序方向 (asc, desc)

**成功响应** (200):

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "list": [
      {
        "id": "550e8400-e29b-41d4-a716-446655440003",
        "name": "Apple iPhone 14 Pro Max",
        "description": "暗紫色 256GB",
        "price": 9299,
        "originalPrice": 9999,
        "image": "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400",
        "emoji": "📱",
        "bgGradient": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        "categoryId": "550e8400-e29b-41d4-a716-446655440002",
        "categoryName": "手机数码",
        "stock": 100,
        "sales": 50
      }
    ],
    "total": 10,
    "page": 1,
    "pageSize": 20
  }
}
```

---

## 7. 健康检查

### 7.1 服务健康检查

- **接口**: `GET /health`
- **描述**: 检查 API 服务状态

**成功响应** (200):

```json
{
  "code": 200,
  "message": "EasyShop API is running",
  "data": {
    "timestamp": "2023-12-01T14:30:25.000Z",
    "version": "1.0.0"
  }
}
```

---

## 📝 前端对接注意事项

### 1. 认证流程

1. 用户登录获取 `token`
2. 后续请求在请求头中添加 `Authorization: Bearer {token}`
3. token 过期需要重新登录

### 2. 错误处理

- 401 错误：重新登录
- 400 错误：显示错误信息
- 500 错误：显示"服务器错误，请稍后重试"

### 3. 分页处理

- 使用 `page` 和 `pageSize` 参数
- 根据 `total` 计算总页数
- 支持无限滚动或分页器

### 4. 数据格式

- 所有金额都是数字类型（分）
- 时间格式为 ISO 8601 标准
- 图片 URL 为完整路径

### 5. 状态管理

- 订单状态：pending(待付款) → paid(已付款) → shipped(已发货) → completed(已完成)
- 购物车商品数量不能超过库存
- 默认收货地址只能有一个

---

## 🔧 测试数据

### 默认用户

- 用户名：`admin`
- 密码：`123456`

### 示例商品

- Apple iPhone 14 Pro Max (手机数码)
- MacBook Pro 14 英寸 (电脑办公)
- 戴森 V15 吸尘器 (家用电器)
- Nike Air Jordan 1 (服装配饰)
- SK-II 神仙水 (美妆护肤)

---

**文档版本**: v1.0.0  
**最后更新**: 2023-12-01  
**维护人员**: EasyShop Team

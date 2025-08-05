const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;

// 中间件
app.use(cors());
app.use(express.json());

// 模拟用户数据
const users = [
  {
    id: "1",
    username: "admin",
    password: "123456",
    phone: "13800138000",
    email: "admin@example.com",
  },
];

// 模拟商品数据
const products = [
  {
    id: "1",
    name: "iPhone 15 Pro",
    description: "最新款iPhone，性能强劲",
    price: 7999,
    originalPrice: 8999,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
    emoji: "📱",
    bgGradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    categoryId: "1",
    categoryName: "手机数码",
    stock: 50,
    sales: 120,
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
    ],
    specifications: {
      color: "深空黑",
      storage: "256GB",
      screen: "6.1英寸",
    },
    details: "iPhone 15 Pro 采用 A17 Pro 芯片，性能提升显著...",
  },
  {
    id: "2",
    name: "MacBook Air M2",
    description: "轻薄便携的笔记本电脑",
    price: 9999,
    originalPrice: 10999,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
    emoji: "💻",
    bgGradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    categoryId: "1",
    categoryName: "手机数码",
    stock: 30,
    sales: 85,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800",
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800",
    ],
    specifications: {
      color: "深空灰",
      storage: "512GB",
      memory: "8GB",
    },
    details: "MacBook Air M2 采用 Apple M2 芯片，性能强劲且省电...",
  },
];

// 模拟购物车数据
const cartItems = [];

// 模拟订单数据
const orders = [
  {
    id: "1",
    orderId: "ORD20231201001",
    productName: "iPhone 15 Pro",
    description: "最新款iPhone，性能强劲",
    price: 7999,
    quantity: 1,
    totalAmount: 7999,
    status: "paid",
    statusText: "已付款",
    createTime: "2023-12-01T10:00:00.000Z",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
    emoji: "📱",
    bgGradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    items: [
      {
        productId: "1",
        productName: "iPhone 15 Pro",
        description: "最新款iPhone，性能强劲",
        price: 7999,
        quantity: 1,
        image:
          "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
      },
    ],
    address: {
      name: "张三",
      phone: "13800138000",
      address: "北京市朝阳区xxx街道xxx小区",
    },
  },
  {
    id: "2",
    orderId: "ORD20231201002",
    productName: "MacBook Air M2",
    description: "轻薄便携的笔记本电脑",
    price: 9999,
    quantity: 1,
    totalAmount: 9999,
    status: "shipped",
    statusText: "已发货",
    createTime: "2023-12-01T11:00:00.000Z",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
    emoji: "💻",
    bgGradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    items: [
      {
        productId: "2",
        productName: "MacBook Air M2",
        description: "轻薄便携的笔记本电脑",
        price: 9999,
        quantity: 1,
        image:
          "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
      },
    ],
    address: {
      name: "李四",
      phone: "13800138001",
      address: "上海市浦东新区xxx路xxx号",
    },
  },
];

// 认证中间件
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      code: 401,
      message: "缺少访问令牌",
      data: null,
    });
  }

  // 简单的token验证（实际项目中应该使用JWT）
  if (token === "mock-token") {
    next();
  } else {
    return res.status(401).json({
      code: 401,
      message: "无效的访问令牌",
      data: null,
    });
  }
};

// 路由
app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (user) {
    res.json({
      code: 200,
      message: "登录成功",
      data: {
        token: "mock-token",
        userInfo: {
          id: user.id,
          username: user.username,
          avatar: null,
          phone: user.phone,
          email: user.email,
        },
      },
    });
  } else {
    res.status(400).json({
      code: 400,
      message: "用户名或密码错误",
      data: null,
    });
  }
});

app.post("/api/auth/register", (req, res) => {
  const { username, password, confirmPassword } = req.body;

  if (password !== confirmPassword) {
    return res.status(400).json({
      code: 400,
      message: "两次输入的密码不一致",
      data: null,
    });
  }

  const existingUser = users.find((u) => u.username === username);
  if (existingUser) {
    return res.status(400).json({
      code: 400,
      message: "用户名已存在",
      data: null,
    });
  }

  const newUser = {
    id: Date.now().toString(),
    username,
    password,
    phone: req.body.phone || "",
    email: req.body.email || "",
  };

  users.push(newUser);

  res.json({
    code: 200,
    message: "注册成功",
    data: null,
  });
});

app.post("/api/auth/logout", authenticateToken, (req, res) => {
  res.json({
    code: 200,
    message: "退出成功",
    data: null,
  });
});

app.get("/api/auth/profile", authenticateToken, (req, res) => {
  const user = users[0]; // 模拟获取当前用户
  res.json({
    code: 200,
    message: "success",
    data: {
      id: user.id,
      username: user.username,
      avatar: null,
      phone: user.phone,
      email: user.email,
      createTime: "2023-12-01T10:00:00.000Z",
    },
  });
});

// 商品相关接口
app.get("/api/product/banner/list", (req, res) => {
  res.json({
    code: 200,
    message: "success",
    data: [
      {
        id: "1",
        title: "新品上市",
        subtitle: "限时优惠",
        image:
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800",
        link: "/pages/goods/detail?id=1",
        sort: 1,
      },
    ],
  });
});

app.get("/api/product/category/list", (req, res) => {
  res.json({
    code: 200,
    message: "success",
    data: [
      {
        id: "1",
        name: "手机数码",
        icon: "📱",
        color: "#667eea",
        sort: 1,
      },
      {
        id: "2",
        name: "服装配饰",
        icon: "👕",
        color: "#f093fb",
        sort: 2,
      },
    ],
  });
});

// 热门商品
app.get("/api/product/hot", (req, res) => {
  const { limit = 10, categoryId } = req.query;

  let filteredProducts = products;
  if (categoryId) {
    filteredProducts = products.filter((p) => p.categoryId === categoryId);
  }

  const hotProducts = filteredProducts
    .sort((a, b) => b.sales - a.sales)
    .slice(0, parseInt(limit));

  res.json({
    code: 200,
    message: "success",
    data: hotProducts,
  });
});

// 商品列表
app.get("/api/product/list", (req, res) => {
  const { page = 1, pageSize = 10, categoryId, keyword } = req.query;

  let filteredProducts = products;

  if (categoryId) {
    filteredProducts = filteredProducts.filter(
      (p) => p.categoryId === categoryId
    );
  }

  if (keyword) {
    filteredProducts = filteredProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(keyword.toLowerCase()) ||
        p.description.toLowerCase().includes(keyword.toLowerCase())
    );
  }

  const startIndex = (parseInt(page) - 1) * parseInt(pageSize);
  const endIndex = startIndex + parseInt(pageSize);
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

  res.json({
    code: 200,
    message: "success",
    data: {
      list: paginatedProducts,
      total: filteredProducts.length,
      page: parseInt(page),
      pageSize: parseInt(pageSize),
    },
  });
});

// 商品详情
app.get("/api/product/detail/:id", (req, res) => {
  const { id } = req.params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({
      code: 404,
      message: "商品不存在",
      data: null,
    });
  }

  res.json({
    code: 200,
    message: "success",
    data: product,
  });
});

// 购物车相关接口
app.get("/api/cart/list", authenticateToken, (req, res) => {
  res.json({
    code: 200,
    message: "success",
    data: cartItems,
  });
});

app.post("/api/cart/add", authenticateToken, (req, res) => {
  const { productId, quantity } = req.body;

  const product = products.find((p) => p.id === productId);
  if (!product) {
    return res.status(404).json({
      code: 404,
      message: "商品不存在",
      data: null,
    });
  }

  const existingItem = cartItems.find((item) => item.productId === productId);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cartItems.push({
      id: Date.now().toString(),
      productId,
      productName: product.name,
      description: product.description,
      price: product.price,
      quantity,
      image: product.image,
      emoji: product.emoji,
      bgGradient: product.bgGradient,
      stock: product.stock,
    });
  }

  res.json({
    code: 200,
    message: "添加成功",
    data: null,
  });
});

app.put("/api/cart/update", authenticateToken, (req, res) => {
  const { cartId, quantity } = req.body;

  const item = cartItems.find((item) => item.id === cartId);
  if (!item) {
    return res.status(404).json({
      code: 404,
      message: "购物车商品不存在",
      data: null,
    });
  }

  item.quantity = quantity;

  res.json({
    code: 200,
    message: "更新成功",
    data: null,
  });
});

app.delete("/api/cart/remove", authenticateToken, (req, res) => {
  const { cartIds } = req.body;

  cartIds.forEach((id) => {
    const index = cartItems.findIndex((item) => item.id === id);
    if (index > -1) {
      cartItems.splice(index, 1);
    }
  });

  res.json({
    code: 200,
    message: "删除成功",
    data: null,
  });
});

app.delete("/api/cart/clear", authenticateToken, (req, res) => {
  cartItems.length = 0;

  res.json({
    code: 200,
    message: "清空成功",
    data: null,
  });
});

// 订单相关接口
app.get("/api/order/list", authenticateToken, (req, res) => {
  const { page = 1, pageSize = 10, status } = req.query;

  let filteredOrders = orders;
  if (status) {
    filteredOrders = orders.filter((order) => order.status === status);
  }

  const startIndex = (parseInt(page) - 1) * parseInt(pageSize);
  const endIndex = startIndex + parseInt(pageSize);
  const paginatedOrders = filteredOrders.slice(startIndex, endIndex);

  res.json({
    code: 200,
    message: "success",
    data: {
      list: paginatedOrders,
      total: filteredOrders.length,
      page: parseInt(page),
      pageSize: parseInt(pageSize),
    },
  });
});

app.get("/api/order/detail/:orderId", authenticateToken, (req, res) => {
  const { orderId } = req.params;
  const order = orders.find((o) => o.orderId === orderId);

  if (!order) {
    return res.status(404).json({
      code: 404,
      message: "订单不存在",
      data: null,
    });
  }

  res.json({
    code: 200,
    message: "success",
    data: order,
  });
});

app.post("/api/order/create", authenticateToken, (req, res) => {
  const { items, addressId, remark } = req.body;

  // 模拟创建订单
  const newOrder = {
    id: Date.now().toString(),
    orderId: `ORD${Date.now()}`,
    productName: items[0]?.productName || "商品",
    description: "订单描述",
    price: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    quantity: items.reduce((sum, item) => sum + item.quantity, 0),
    totalAmount: items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    ),
    status: "pending",
    statusText: "待付款",
    createTime: new Date().toISOString(),
    image: items[0]?.image || "",
    emoji: "📦",
    bgGradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    items,
    address: {
      name: "收货人",
      phone: "13800138000",
      address: "收货地址",
    },
    remark,
  };

  orders.push(newOrder);

  res.json({
    code: 200,
    message: "创建成功",
    data: {
      orderId: newOrder.orderId,
      totalAmount: newOrder.totalAmount,
    },
  });
});

app.post("/api/order/cancel", authenticateToken, (req, res) => {
  const { orderId, reason } = req.body;

  const order = orders.find((o) => o.orderId === orderId);
  if (!order) {
    return res.status(404).json({
      code: 404,
      message: "订单不存在",
      data: null,
    });
  }

  order.status = "cancelled";
  order.statusText = "已取消";

  res.json({
    code: 200,
    message: "取消成功",
    data: null,
  });
});

app.post("/api/order/confirm", authenticateToken, (req, res) => {
  const { orderId } = req.body;

  const order = orders.find((o) => o.orderId === orderId);
  if (!order) {
    return res.status(404).json({
      code: 404,
      message: "订单不存在",
      data: null,
    });
  }

  order.status = "completed";
  order.statusText = "已完成";

  res.json({
    code: 200,
    message: "确认成功",
    data: null,
  });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`Mock API 服务器运行在 http://localhost:${PORT}`);
  console.log("可用的API端点:");
  console.log("- POST /api/auth/login");
  console.log("- POST /api/auth/register");
  console.log("- POST /api/auth/logout");
  console.log("- GET /api/auth/profile");
  console.log("- GET /api/product/banner/list");
  console.log("- GET /api/product/category/list");
  console.log("- GET /api/product/hot");
  console.log("- GET /api/product/list");
  console.log("- GET /api/product/detail/:id");
  console.log("- GET /api/cart/list");
  console.log("- POST /api/cart/add");
  console.log("- PUT /api/cart/update");
  console.log("- DELETE /api/cart/remove");
  console.log("- DELETE /api/cart/clear");
  console.log("- GET /api/order/list");
  console.log("- GET /api/order/detail/:orderId");
  console.log("- POST /api/order/create");
  console.log("- POST /api/order/cancel");
  console.log("- POST /api/order/confirm");
});

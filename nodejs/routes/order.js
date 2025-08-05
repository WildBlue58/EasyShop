const express = require("express");
const { v4: uuidv4 } = require("uuid");
const moment = require("moment");
const { pool } = require("../config/database");
const { authenticateToken } = require("../middleware/auth");
const { validate, schemas } = require("../middleware/validation");
const Response = require("../utils/response");

const router = express.Router();

// 创建订单
router.post(
  "/create",
  authenticateToken,
  validate(schemas.createOrder),
  async (req, res) => {
    try {
      const userId = req.user.id;
      const { items, addressId, remark } = req.body;

      // 检查收货地址是否存在
      const [addresses] = await pool.execute(
        "SELECT * FROM addresses WHERE id = ? AND user_id = ?",
        [addressId, userId]
      );

      if (addresses.length === 0) {
        return res.status(404).json(Response.notFound("收货地址不存在"));
      }

      // 检查商品库存并计算总金额
      let totalAmount = 0;
      const orderItems = [];

      for (const item of items) {
        const [products] = await pool.execute(
          "SELECT id, name, price, stock FROM products WHERE id = ?",
          [item.productId]
        );

        if (products.length === 0) {
          return res
            .status(404)
            .json(Response.notFound(`商品 ${item.productId} 不存在`));
        }

        const product = products[0];

        if (product.stock < item.quantity) {
          return res
            .status(400)
            .json(Response.error(`商品 ${product.name} 库存不足`));
        }

        totalAmount += parseFloat(product.price) * item.quantity;
        orderItems.push({
          productId: item.productId,
          productName: product.name,
          price: parseFloat(product.price),
          quantity: item.quantity,
        });
      }

      // 生成订单号
      const orderId = `ORD${moment().format("YYYYMMDDHHmmss")}${Math.floor(
        Math.random() * 1000
      )
        .toString()
        .padStart(3, "0")}`;

      // 开始事务
      const connection = await pool.getConnection();
      await connection.beginTransaction();

      try {
        // 创建订单
        const orderUUID = uuidv4();
        await connection.execute(
          "INSERT INTO orders (id, order_id, user_id, total_amount, address_id, remark) VALUES (?, ?, ?, ?, ?, ?)",
          [orderUUID, orderId, userId, totalAmount, addressId, remark]
        );

        // 创建订单详情
        for (const item of orderItems) {
          const orderItemId = uuidv4();
          await connection.execute(
            "INSERT INTO order_items (id, order_id, product_id, quantity, price) VALUES (?, ?, ?, ?, ?)",
            [orderItemId, orderUUID, item.productId, item.quantity, item.price]
          );

          // 更新商品库存和销量
          await connection.execute(
            "UPDATE products SET stock = stock - ?, sales = sales + ? WHERE id = ?",
            [item.quantity, item.quantity, item.productId]
          );
        }

        // 清空购物车（可选，根据业务需求决定）
        // await connection.execute('DELETE FROM cart_items WHERE user_id = ?', [userId]);

        await connection.commit();
        connection.release();

        res.json(
          Response.success(
            {
              orderId,
              totalAmount,
            },
            "订单创建成功"
          )
        );
      } catch (error) {
        await connection.rollback();
        connection.release();
        throw error;
      }
    } catch (error) {
      console.error("Create order error:", error);
      res.status(500).json(Response.serverError());
    }
  }
);

// 获取订单列表
router.get("/list", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { page = 1, pageSize = 20, status } = req.query;
    const offset = (page - 1) * pageSize;

    let query = `
      SELECT 
        o.id, o.order_id, o.total_amount, o.status, o.create_time,
        p.id as product_id, p.name as product_name, p.description, 
        p.image, p.emoji, p.bg_gradient,
        oi.quantity
      FROM orders o
      LEFT JOIN order_items oi ON o.id = oi.order_id
      LEFT JOIN products p ON oi.product_id = p.id
      WHERE o.user_id = ?
    `;

    const params = [userId];

    if (status) {
      query += " AND o.status = ?";
      params.push(status);
    }

    query += " ORDER BY o.create_time DESC LIMIT ? OFFSET ?";
    params.push(parseInt(pageSize), offset);

    const [orders] = await pool.execute(query, params);

    // 获取总数
    let countQuery = `
      SELECT COUNT(DISTINCT o.id) as total
      FROM orders o
      WHERE o.user_id = ?
    `;

    const countParams = [userId];
    if (status) {
      countQuery += " AND o.status = ?";
      countParams.push(status);
    }

    const [countResult] = await pool.execute(countQuery, countParams);
    const total = countResult[0].total;

    // 格式化订单数据
    const orderMap = new Map();
    orders.forEach((row) => {
      if (!orderMap.has(row.order_id)) {
        orderMap.set(row.order_id, {
          id: row.id,
          orderId: row.order_id,
          productName: row.product_name,
          description: row.description,
          price: parseFloat(row.total_amount),
          quantity: row.quantity,
          totalAmount: parseFloat(row.total_amount),
          status: row.status,
          statusText: getStatusText(row.status),
          createTime: row.create_time,
          image: row.image,
          emoji: row.emoji,
          bgGradient: row.bg_gradient,
        });
      }
    });

    const orderList = Array.from(orderMap.values());

    res.json(
      Response.success({
        list: orderList,
        total,
        page: parseInt(page),
        pageSize: parseInt(pageSize),
      })
    );
  } catch (error) {
    console.error("Get orders list error:", error);
    res.status(500).json(Response.serverError());
  }
});

// 获取订单详情
router.get("/detail/:orderId", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { orderId } = req.params;

    // 获取订单基本信息
    const [orders] = await pool.execute(
      `
      SELECT o.*, a.name, a.phone, a.province, a.city, a.district, a.address
      FROM orders o
      LEFT JOIN addresses a ON o.address_id = a.id
      WHERE o.order_id = ? AND o.user_id = ?
    `,
      [orderId, userId]
    );

    if (orders.length === 0) {
      return res.status(404).json(Response.notFound("订单不存在"));
    }

    const order = orders[0];

    // 获取订单商品详情
    const [orderItems] = await pool.execute(
      `
      SELECT oi.*, p.name as product_name, p.description, p.image
      FROM order_items oi
      LEFT JOIN products p ON oi.product_id = p.id
      WHERE oi.order_id = ?
    `,
      [order.id]
    );

    const orderDetail = {
      id: order.id,
      orderId: order.order_id,
      items: orderItems.map((item) => ({
        productId: item.product_id,
        productName: item.product_name,
        description: item.description,
        price: parseFloat(item.price),
        quantity: item.quantity,
        image: item.image,
      })),
      totalAmount: parseFloat(order.total_amount),
      status: order.status,
      statusText: getStatusText(order.status),
      createTime: order.create_time,
      address: {
        name: order.name,
        phone: order.phone,
        address: `${order.province || ""} ${order.city || ""} ${
          order.district || ""
        } ${order.address}`,
      },
      remark: order.remark,
    };

    res.json(Response.success(orderDetail));
  } catch (error) {
    console.error("Get order detail error:", error);
    res.status(500).json(Response.serverError());
  }
});

// 取消订单
router.post("/cancel", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { orderId, reason } = req.body;

    // 检查订单是否存在且属于当前用户
    const [orders] = await pool.execute(
      "SELECT id, status FROM orders WHERE order_id = ? AND user_id = ?",
      [orderId, userId]
    );

    if (orders.length === 0) {
      return res.status(404).json(Response.notFound("订单不存在"));
    }

    const order = orders[0];

    if (order.status !== "pending") {
      return res.status(400).json(Response.error("只能取消待付款的订单"));
    }

    // 开始事务
    const connection = await pool.getConnection();
    await connection.beginTransaction();

    try {
      // 更新订单状态
      await connection.execute("UPDATE orders SET status = ? WHERE id = ?", [
        "cancelled",
        order.id,
      ]);

      // 恢复商品库存
      const [orderItems] = await connection.execute(
        "SELECT product_id, quantity FROM order_items WHERE order_id = ?",
        [order.id]
      );

      for (const item of orderItems) {
        await connection.execute(
          "UPDATE products SET stock = stock + ?, sales = sales - ? WHERE id = ?",
          [item.quantity, item.quantity, item.product_id]
        );
      }

      await connection.commit();
      connection.release();

      res.json(Response.success(null, "订单取消成功"));
    } catch (error) {
      await connection.rollback();
      connection.release();
      throw error;
    }
  } catch (error) {
    console.error("Cancel order error:", error);
    res.status(500).json(Response.serverError());
  }
});

// 确认收货
router.post("/confirm", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { orderId } = req.body;

    // 检查订单是否存在且属于当前用户
    const [orders] = await pool.execute(
      "SELECT id, status FROM orders WHERE order_id = ? AND user_id = ?",
      [orderId, userId]
    );

    if (orders.length === 0) {
      return res.status(404).json(Response.notFound("订单不存在"));
    }

    const order = orders[0];

    if (order.status !== "shipped") {
      return res.status(400).json(Response.error("只能确认已发货的订单"));
    }

    // 更新订单状态
    await pool.execute("UPDATE orders SET status = ? WHERE id = ?", [
      "completed",
      order.id,
    ]);

    res.json(Response.success(null, "确认收货成功"));
  } catch (error) {
    console.error("Confirm order error:", error);
    res.status(500).json(Response.serverError());
  }
});

// 获取订单状态文本
function getStatusText(status) {
  const statusMap = {
    pending: "待付款",
    paid: "已付款",
    shipped: "已发货",
    completed: "已完成",
    cancelled: "已取消",
  };
  return statusMap[status] || status;
}

module.exports = router;

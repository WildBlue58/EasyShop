const express = require("express");
const { v4: uuidv4 } = require("uuid");
const { pool } = require("../config/database");
const { authenticateToken } = require("../middleware/auth");
const { validate, schemas } = require("../middleware/validation");
const Response = require("../utils/response");

const router = express.Router();

// 获取购物车列表
router.get("/list", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;

    const [cartItems] = await pool.execute(
      `
      SELECT 
        ci.id, ci.quantity, ci.create_time,
        p.id as product_id, p.name as product_name, p.description, 
        p.price, p.image, p.emoji, p.bg_gradient, p.stock
      FROM cart_items ci
      LEFT JOIN products p ON ci.product_id = p.id
      WHERE ci.user_id = ?
      ORDER BY ci.create_time DESC
    `,
      [userId]
    );

    // 格式化返回数据
    const formattedCartItems = cartItems.map((item) => ({
      id: item.id,
      productId: item.product_id,
      productName: item.product_name,
      description: item.description,
      price: parseFloat(item.price),
      quantity: item.quantity,
      image: item.image,
      emoji: item.emoji,
      bgGradient: item.bg_gradient,
      stock: item.stock,
    }));

    res.json(Response.success(formattedCartItems));
  } catch (error) {
    console.error("Get cart list error:", error);
    res.status(500).json(Response.serverError());
  }
});

// 添加商品到购物车
router.post(
  "/add",
  authenticateToken,
  validate(schemas.addToCart),
  async (req, res) => {
    try {
      const userId = req.user.id;
      const { productId, quantity } = req.body;

      // 检查商品是否存在
      const [products] = await pool.execute(
        "SELECT id, stock FROM products WHERE id = ?",
        [productId]
      );

      if (products.length === 0) {
        return res.status(404).json(Response.notFound("商品不存在"));
      }

      const product = products[0];

      // 检查库存
      if (product.stock < quantity) {
        return res.status(400).json(Response.error("商品库存不足"));
      }

      // 检查购物车中是否已存在该商品
      const [existingItems] = await pool.execute(
        "SELECT id, quantity FROM cart_items WHERE user_id = ? AND product_id = ?",
        [userId, productId]
      );

      if (existingItems.length > 0) {
        // 更新数量
        const newQuantity = existingItems[0].quantity + quantity;
        if (newQuantity > product.stock) {
          return res.status(400).json(Response.error("商品库存不足"));
        }

        await pool.execute("UPDATE cart_items SET quantity = ? WHERE id = ?", [
          newQuantity,
          existingItems[0].id,
        ]);
      } else {
        // 添加新商品到购物车
        const cartItemId = uuidv4();
        await pool.execute(
          "INSERT INTO cart_items (id, user_id, product_id, quantity) VALUES (?, ?, ?, ?)",
          [cartItemId, userId, productId, quantity]
        );
      }

      res.json(Response.success(null, "添加成功"));
    } catch (error) {
      console.error("Add to cart error:", error);
      res.status(500).json(Response.serverError());
    }
  }
);

// 更新购物车商品数量
router.put(
  "/update",
  authenticateToken,
  validate(schemas.updateCart),
  async (req, res) => {
    try {
      const userId = req.user.id;
      const { cartId, quantity } = req.body;

      // 检查购物车商品是否存在
      const [cartItems] = await pool.execute(
        `
      SELECT ci.id, ci.quantity, p.stock 
      FROM cart_items ci
      LEFT JOIN products p ON ci.product_id = p.id
      WHERE ci.id = ? AND ci.user_id = ?
    `,
        [cartId, userId]
      );

      if (cartItems.length === 0) {
        return res.status(404).json(Response.notFound("购物车商品不存在"));
      }

      const cartItem = cartItems[0];

      // 检查库存
      if (quantity > cartItem.stock) {
        return res.status(400).json(Response.error("商品库存不足"));
      }

      // 更新数量
      await pool.execute("UPDATE cart_items SET quantity = ? WHERE id = ?", [
        quantity,
        cartId,
      ]);

      res.json(Response.success(null, "更新成功"));
    } catch (error) {
      console.error("Update cart error:", error);
      res.status(500).json(Response.serverError());
    }
  }
);

// 删除购物车商品
router.delete("/remove", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { cartIds } = req.body;

    if (!cartIds || !Array.isArray(cartIds) || cartIds.length === 0) {
      return res.status(400).json(Response.error("请选择要删除的商品"));
    }

    // 删除购物车商品
    await pool.execute(
      "DELETE FROM cart_items WHERE id IN (?) AND user_id = ?",
      [cartIds, userId]
    );

    res.json(Response.success(null, "删除成功"));
  } catch (error) {
    console.error("Remove cart items error:", error);
    res.status(500).json(Response.serverError());
  }
});

// 清空购物车
router.delete("/clear", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;

    await pool.execute("DELETE FROM cart_items WHERE user_id = ?", [userId]);

    res.json(Response.success(null, "清空成功"));
  } catch (error) {
    console.error("Clear cart error:", error);
    res.status(500).json(Response.serverError());
  }
});

module.exports = router;

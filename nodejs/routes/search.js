const express = require("express");
const { pool } = require("../config/database");
const { optionalAuth } = require("../middleware/auth");
const { validateQuery, schemas } = require("../middleware/validation");
const Response = require("../utils/response");

const router = express.Router();

// 商品搜索
router.get(
  "/products",
  optionalAuth,
  validateQuery(schemas.searchProducts),
  async (req, res) => {
    try {
      const {
        keyword,
        page = 1,
        pageSize = 20,
        categoryId,
        minPrice,
        maxPrice,
        sortBy = "createTime",
        sortOrder = "desc",
      } = req.query;

      const userId = req.user?.id;
      const offset = (page - 1) * pageSize;

      let query = `
      SELECT 
        p.id, p.name, p.description, p.price, p.original_price, 
        p.image, p.emoji, p.bg_gradient, p.category_id, p.stock, p.sales,
        c.name as category_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.stock > 0
    `;

      const params = [];

      // 添加搜索条件
      if (keyword) {
        query += " AND (p.name LIKE ? OR p.description LIKE ?)";
        const keywordParam = `%${keyword}%`;
        params.push(keywordParam, keywordParam);
      }

      if (categoryId) {
        query += " AND p.category_id = ?";
        params.push(categoryId);
      }

      if (minPrice !== undefined) {
        query += " AND p.price >= ?";
        params.push(parseFloat(minPrice));
      }

      if (maxPrice !== undefined) {
        query += " AND p.price <= ?";
        params.push(parseFloat(maxPrice));
      }

      // 添加排序
      const sortField =
        sortBy === "price"
          ? "p.price"
          : sortBy === "sales"
          ? "p.sales"
          : "p.create_time";
      query += ` ORDER BY ${sortField} ${sortOrder.toUpperCase()}`;

      // 获取总数
      const countQuery = query.replace(
        /SELECT.*FROM/,
        "SELECT COUNT(*) as total FROM"
      );
      const [countResult] = await pool.execute(countQuery, params);
      const total = countResult[0].total;

      // 添加分页
      query += " LIMIT ? OFFSET ?";
      params.push(parseInt(pageSize), offset);

      const [products] = await pool.execute(query, params);

      // 格式化返回数据
      const formattedProducts = products.map((product) => ({
        id: product.id,
        name: product.name,
        description: product.description,
        price: parseFloat(product.price),
        originalPrice: product.original_price
          ? parseFloat(product.original_price)
          : null,
        image: product.image,
        emoji: product.emoji,
        bgGradient: product.bg_gradient,
        categoryId: product.category_id,
        categoryName: product.category_name,
        stock: product.stock,
        sales: product.sales,
      }));

      res.json(
        Response.success({
          list: formattedProducts,
          total,
          page: parseInt(page),
          pageSize: parseInt(pageSize),
        })
      );
    } catch (error) {
      console.error("Search products error:", error);
      res.status(500).json(Response.serverError());
    }
  }
);

module.exports = router;

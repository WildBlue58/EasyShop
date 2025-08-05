const express = require("express");
const Joi = require("joi");
const { pool } = require("../config/database");
const { optionalAuth } = require("../middleware/auth");
const {
  validateQuery,
  validateParams,
  schemas,
} = require("../middleware/validation");
const Response = require("../utils/response");

const router = express.Router();

// 获取轮播图
router.get("/banner/list", async (req, res) => {
  try {
    const [banners] = await pool.execute(
      "SELECT id, title, subtitle, image, link, sort FROM banners ORDER BY sort ASC, create_time DESC"
    );

    res.json(Response.success(banners));
  } catch (error) {
    console.error("Get banners error:", error);
    res.status(500).json(Response.serverError());
  }
});

// 获取商品分类
router.get("/category/list", async (req, res) => {
  try {
    const [categories] = await pool.execute(
      "SELECT id, name, icon, color, sort FROM categories ORDER BY sort ASC, create_time DESC"
    );

    res.json(Response.success(categories));
  } catch (error) {
    console.error("Get categories error:", error);
    res.status(500).json(Response.serverError());
  }
});

// 获取热门商品
router.get("/hot", optionalAuth, async (req, res) => {
  try {
    const { limit = 10, categoryId } = req.query;
    const userId = req.user?.id;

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

    if (categoryId) {
      query += " AND p.category_id = ?";
      params.push(categoryId);
    }

    query += " ORDER BY p.sales DESC, p.create_time DESC LIMIT ?";
    params.push(parseInt(limit));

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

    res.json(Response.success(formattedProducts));
  } catch (error) {
    console.error("Get hot products error:", error);
    res.status(500).json(Response.serverError());
  }
});

// 获取商品列表
router.get(
  "/list",
  optionalAuth,
  validateQuery(schemas.searchProducts),
  async (req, res) => {
    try {
      const {
        page = 1,
        pageSize = 20,
        categoryId,
        keyword,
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

      // 添加筛选条件
      if (categoryId) {
        query += " AND p.category_id = ?";
        params.push(categoryId);
      }

      if (keyword) {
        query += " AND (p.name LIKE ? OR p.description LIKE ?)";
        const keywordParam = `%${keyword}%`;
        params.push(keywordParam, keywordParam);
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
      console.error("Get products list error:", error);
      res.status(500).json(Response.serverError());
    }
  }
);

// 获取商品详情
router.get(
  "/detail/:id",
  optionalAuth,
  validateParams(
    Joi.object({
      id: Joi.string().required(),
    })
  ),
  async (req, res) => {
    try {
      const { id } = req.params;
      const userId = req.user?.id;

      const [products] = await pool.execute(
        `
      SELECT 
        p.id, p.name, p.description, p.price, p.original_price, 
        p.image, p.emoji, p.bg_gradient, p.category_id, p.stock, p.sales,
        c.name as category_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.id = ?
    `,
        [id]
      );

      if (products.length === 0) {
        return res.status(404).json(Response.notFound("商品不存在"));
      }

      const product = products[0];

      // 获取商品图片（这里假设图片存储在images表中，实际项目中可能需要调整）
      const [images] = await pool.execute(
        "SELECT image_url FROM product_images WHERE product_id = ? ORDER BY sort ASC",
        [id]
      );

      // 获取商品规格（这里假设规格存储在specifications表中）
      const [specifications] = await pool.execute(
        "SELECT spec_key, spec_value FROM product_specifications WHERE product_id = ?",
        [id]
      );

      // 格式化规格数据
      const specs = {};
      specifications.forEach((spec) => {
        specs[spec.spec_key] = spec.spec_value;
      });

      const productDetail = {
        id: product.id,
        name: product.name,
        description: product.description,
        price: parseFloat(product.price),
        originalPrice: product.original_price
          ? parseFloat(product.original_price)
          : null,
        images:
          images.length > 0
            ? images.map((img) => img.image_url)
            : [product.image],
        emoji: product.emoji,
        bgGradient: product.bg_gradient,
        categoryId: product.category_id,
        categoryName: product.category_name,
        stock: product.stock,
        sales: product.sales,
        specifications: specs,
        details: product.description, // 实际项目中可能有单独的详情字段
      };

      res.json(Response.success(productDetail));
    } catch (error) {
      console.error("Get product detail error:", error);
      res.status(500).json(Response.serverError());
    }
  }
);

module.exports = router;

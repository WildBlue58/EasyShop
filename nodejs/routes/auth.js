const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");
const { pool } = require("../config/database");
const { authenticateToken } = require("../middleware/auth");
const { validate, schemas } = require("../middleware/validation");
const Response = require("../utils/response");

const router = express.Router();

// 用户登录
router.post("/login", validate(schemas.login), async (req, res) => {
  try {
    const { username, password } = req.body;

    // 查询用户
    const [users] = await pool.execute(
      "SELECT * FROM users WHERE username = ? OR phone = ? OR email = ?",
      [username, username, username]
    );

    if (users.length === 0) {
      return res.status(400).json(Response.error("用户名或密码错误"));
    }

    const user = users[0];

    // 验证密码
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json(Response.error("用户名或密码错误"));
    }

    // 生成JWT token
    const token = jwt.sign(
      {
        id: user.id,
        username: user.username,
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    // 返回用户信息（不包含密码）
    const userInfo = {
      id: user.id,
      username: user.username,
      avatar: user.avatar,
      phone: user.phone,
      email: user.email,
    };

    res.json(
      Response.success(
        {
          token,
          userInfo,
        },
        "登录成功"
      )
    );
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json(Response.serverError());
  }
});

// 用户注册
router.post("/register", validate(schemas.register), async (req, res) => {
  try {
    const { username, password, phone, email } = req.body;

    // 检查用户名是否已存在
    const [existingUsers] = await pool.execute(
      "SELECT id FROM users WHERE username = ?",
      [username]
    );

    if (existingUsers.length > 0) {
      return res.status(400).json(Response.error("用户名已存在"));
    }

    // 检查手机号是否已存在
    if (phone) {
      const [existingPhones] = await pool.execute(
        "SELECT id FROM users WHERE phone = ?",
        [phone]
      );

      if (existingPhones.length > 0) {
        return res.status(400).json(Response.error("手机号已被注册"));
      }
    }

    // 检查邮箱是否已存在
    if (email) {
      const [existingEmails] = await pool.execute(
        "SELECT id FROM users WHERE email = ?",
        [email]
      );

      if (existingEmails.length > 0) {
        return res.status(400).json(Response.error("邮箱已被注册"));
      }
    }

    // 加密密码
    const hashedPassword = await bcrypt.hash(password, 12);

    // 创建用户
    const userId = uuidv4();
    await pool.execute(
      "INSERT INTO users (id, username, password, phone, email) VALUES (?, ?, ?, ?, ?)",
      [userId, username, hashedPassword, phone, email]
    );

    res.json(Response.success(null, "注册成功"));
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json(Response.serverError());
  }
});

// 退出登录
router.post("/logout", authenticateToken, async (req, res) => {
  try {
    // 在实际应用中，可以将token加入黑名单
    // 这里简单返回成功
    res.json(Response.success(null, "退出成功"));
  } catch (error) {
    console.error("Logout error:", error);
    res.status(500).json(Response.serverError());
  }
});

// 获取用户信息
router.get("/profile", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;

    const [users] = await pool.execute(
      "SELECT id, username, avatar, phone, email, create_time FROM users WHERE id = ?",
      [userId]
    );

    if (users.length === 0) {
      return res.status(404).json(Response.notFound("用户不存在"));
    }

    const user = users[0];

    res.json(
      Response.success({
        id: user.id,
        username: user.username,
        avatar: user.avatar,
        phone: user.phone,
        email: user.email,
        createTime: user.create_time,
      })
    );
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json(Response.serverError());
  }
});

module.exports = router;

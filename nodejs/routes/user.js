const express = require("express");
const bcrypt = require("bcryptjs");
const { v4: uuidv4 } = require("uuid");
const { pool } = require("../config/database");
const { authenticateToken } = require("../middleware/auth");
const { validate, schemas } = require("../middleware/validation");
const Response = require("../utils/response");

const router = express.Router();

// 更新用户信息
router.put(
  "/profile",
  authenticateToken,
  validate(schemas.updateProfile),
  async (req, res) => {
    try {
      const userId = req.user.id;
      const { username, phone, email, avatar } = req.body;

      // 检查用户名是否已被其他用户使用
      if (username) {
        const [existingUsers] = await pool.execute(
          "SELECT id FROM users WHERE username = ? AND id != ?",
          [username, userId]
        );

        if (existingUsers.length > 0) {
          return res.status(400).json(Response.error("用户名已被使用"));
        }
      }

      // 检查手机号是否已被其他用户使用
      if (phone) {
        const [existingPhones] = await pool.execute(
          "SELECT id FROM users WHERE phone = ? AND id != ?",
          [phone, userId]
        );

        if (existingPhones.length > 0) {
          return res.status(400).json(Response.error("手机号已被使用"));
        }
      }

      // 检查邮箱是否已被其他用户使用
      if (email) {
        const [existingEmails] = await pool.execute(
          "SELECT id FROM users WHERE email = ? AND id != ?",
          [email, userId]
        );

        if (existingEmails.length > 0) {
          return res.status(400).json(Response.error("邮箱已被使用"));
        }
      }

      // 构建更新字段
      const updateFields = [];
      const updateValues = [];

      if (username) {
        updateFields.push("username = ?");
        updateValues.push(username);
      }

      if (phone) {
        updateFields.push("phone = ?");
        updateValues.push(phone);
      }

      if (email) {
        updateFields.push("email = ?");
        updateValues.push(email);
      }

      if (avatar) {
        updateFields.push("avatar = ?");
        updateValues.push(avatar);
      }

      if (updateFields.length === 0) {
        return res.status(400).json(Response.error("没有要更新的信息"));
      }

      updateValues.push(userId);

      await pool.execute(
        `UPDATE users SET ${updateFields.join(", ")} WHERE id = ?`,
        updateValues
      );

      res.json(Response.success(null, "更新成功"));
    } catch (error) {
      console.error("Update profile error:", error);
      res.status(500).json(Response.serverError());
    }
  }
);

// 修改密码
router.put(
  "/password",
  authenticateToken,
  validate(schemas.changePassword),
  async (req, res) => {
    try {
      const userId = req.user.id;
      const { oldPassword, newPassword } = req.body;

      // 获取用户当前密码
      const [users] = await pool.execute(
        "SELECT password FROM users WHERE id = ?",
        [userId]
      );

      if (users.length === 0) {
        return res.status(404).json(Response.notFound("用户不存在"));
      }

      // 验证原密码
      const isValidPassword = await bcrypt.compare(
        oldPassword,
        users[0].password
      );
      if (!isValidPassword) {
        return res.status(400).json(Response.error("原密码错误"));
      }

      // 加密新密码
      const hashedPassword = await bcrypt.hash(newPassword, 12);

      // 更新密码
      await pool.execute("UPDATE users SET password = ? WHERE id = ?", [
        hashedPassword,
        userId,
      ]);

      res.json(Response.success(null, "密码修改成功"));
    } catch (error) {
      console.error("Change password error:", error);
      res.status(500).json(Response.serverError());
    }
  }
);

// 获取收货地址列表
router.get("/address/list", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;

    const [addresses] = await pool.execute(
      "SELECT id, name, phone, province, city, district, address, is_default FROM addresses WHERE user_id = ? ORDER BY is_default DESC, create_time DESC",
      [userId]
    );

    // 格式化返回数据
    const formattedAddresses = addresses.map((address) => ({
      id: address.id,
      name: address.name,
      phone: address.phone,
      province: address.province,
      city: address.city,
      district: address.district,
      address: address.address,
      isDefault: Boolean(address.is_default),
    }));

    res.json(Response.success(formattedAddresses));
  } catch (error) {
    console.error("Get addresses error:", error);
    res.status(500).json(Response.serverError());
  }
});

// 添加收货地址
router.post(
  "/address/add",
  authenticateToken,
  validate(schemas.address),
  async (req, res) => {
    try {
      const userId = req.user.id;
      const { name, phone, province, city, district, address, isDefault } =
        req.body;

      // 如果设置为默认地址，先取消其他默认地址
      if (isDefault) {
        await pool.execute(
          "UPDATE addresses SET is_default = FALSE WHERE user_id = ?",
          [userId]
        );
      }

      // 添加新地址
      const addressId = uuidv4();
      await pool.execute(
        "INSERT INTO addresses (id, user_id, name, phone, province, city, district, address, is_default) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [
          addressId,
          userId,
          name,
          phone,
          province,
          city,
          district,
          address,
          isDefault,
        ]
      );

      res.json(Response.success(null, "添加成功"));
    } catch (error) {
      console.error("Add address error:", error);
      res.status(500).json(Response.serverError());
    }
  }
);

// 更新收货地址
router.put(
  "/address/update",
  authenticateToken,
  validate(schemas.address),
  async (req, res) => {
    try {
      const userId = req.user.id;
      const { id, name, phone, province, city, district, address, isDefault } =
        req.body;

      // 检查地址是否存在且属于当前用户
      const [addresses] = await pool.execute(
        "SELECT id FROM addresses WHERE id = ? AND user_id = ?",
        [id, userId]
      );

      if (addresses.length === 0) {
        return res.status(404).json(Response.notFound("收货地址不存在"));
      }

      // 如果设置为默认地址，先取消其他默认地址
      if (isDefault) {
        await pool.execute(
          "UPDATE addresses SET is_default = FALSE WHERE user_id = ? AND id != ?",
          [userId, id]
        );
      }

      // 更新地址
      await pool.execute(
        "UPDATE addresses SET name = ?, phone = ?, province = ?, city = ?, district = ?, address = ?, is_default = ? WHERE id = ?",
        [name, phone, province, city, district, address, isDefault, id]
      );

      res.json(Response.success(null, "更新成功"));
    } catch (error) {
      console.error("Update address error:", error);
      res.status(500).json(Response.serverError());
    }
  }
);

// 删除收货地址
router.delete("/address/delete", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.body;

    if (!id) {
      return res.status(400).json(Response.error("地址ID不能为空"));
    }

    // 检查地址是否存在且属于当前用户
    const [addresses] = await pool.execute(
      "SELECT id, is_default FROM addresses WHERE id = ? AND user_id = ?",
      [id, userId]
    );

    if (addresses.length === 0) {
      return res.status(404).json(Response.notFound("收货地址不存在"));
    }

    const address = addresses[0];

    // 删除地址
    await pool.execute("DELETE FROM addresses WHERE id = ?", [id]);

    // 如果删除的是默认地址，设置第一个地址为默认地址
    if (address.is_default) {
      const [remainingAddresses] = await pool.execute(
        "SELECT id FROM addresses WHERE user_id = ? ORDER BY create_time ASC LIMIT 1",
        [userId]
      );

      if (remainingAddresses.length > 0) {
        await pool.execute(
          "UPDATE addresses SET is_default = TRUE WHERE id = ?",
          [remainingAddresses[0].id]
        );
      }
    }

    res.json(Response.success(null, "删除成功"));
  } catch (error) {
    console.error("Delete address error:", error);
    res.status(500).json(Response.serverError());
  }
});

module.exports = router;

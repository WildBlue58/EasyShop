const { pool, testConnection, initDatabase } = require("../config/database");
const bcrypt = require("bcryptjs");
const { v4: uuidv4 } = require("uuid");

async function insertSampleData() {
  try {
    const connection = await pool.getConnection();

    // 插入示例用户
    const hashedPassword = await bcrypt.hash("123456", 12);
    const userId = uuidv4();
    await connection.execute(
      "INSERT INTO users (id, username, password, phone, email) VALUES (?, ?, ?, ?, ?)",
      [userId, "admin", hashedPassword, "13800138000", "admin@example.com"]
    );

    // 插入商品分类
    const categories = [
      { id: uuidv4(), name: "手机数码", icon: "📱", color: "#667eea", sort: 1 },
      { id: uuidv4(), name: "电脑办公", icon: "💻", color: "#764ba2", sort: 2 },
      { id: uuidv4(), name: "家用电器", icon: "🏠", color: "#f093fb", sort: 3 },
      { id: uuidv4(), name: "服装配饰", icon: "👕", color: "#4facfe", sort: 4 },
      { id: uuidv4(), name: "美妆护肤", icon: "💄", color: "#43e97b", sort: 5 },
    ];

    for (const category of categories) {
      await connection.execute(
        "INSERT INTO categories (id, name, icon, color, sort) VALUES (?, ?, ?, ?, ?)",
        [
          category.id,
          category.name,
          category.icon,
          category.color,
          category.sort,
        ]
      );
    }

    // 插入示例商品
    const products = [
      {
        id: uuidv4(),
        name: "Apple iPhone 14 Pro Max",
        description: "暗紫色 256GB",
        price: 9299.0,
        originalPrice: 9999.0,
        image:
          "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400",
        emoji: "📱",
        bgGradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        categoryId: categories[0].id,
        stock: 100,
        sales: 50,
      },
      {
        id: uuidv4(),
        name: "MacBook Pro 14英寸",
        description: "M2芯片 16GB+512GB",
        price: 14999.0,
        originalPrice: 15999.0,
        image:
          "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
        emoji: "💻",
        bgGradient: "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
        categoryId: categories[1].id,
        stock: 50,
        sales: 30,
      },
      {
        id: uuidv4(),
        name: "戴森 V15 吸尘器",
        description: "无线手持 强劲吸力",
        price: 4599.0,
        originalPrice: 4999.0,
        image:
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
        emoji: "🏠",
        bgGradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        categoryId: categories[2].id,
        stock: 30,
        sales: 20,
      },
      {
        id: uuidv4(),
        name: "Nike Air Jordan 1",
        description: "经典复古 高帮篮球鞋",
        price: 1299.0,
        originalPrice: 1499.0,
        image:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
        emoji: "👕",
        bgGradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        categoryId: categories[3].id,
        stock: 200,
        sales: 150,
      },
      {
        id: uuidv4(),
        name: "SK-II 神仙水",
        description: "230ml 精华液",
        price: 1599.0,
        originalPrice: 1799.0,
        image:
          "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400",
        emoji: "💄",
        bgGradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
        categoryId: categories[4].id,
        stock: 80,
        sales: 60,
      },
    ];

    for (const product of products) {
      await connection.execute(
        "INSERT INTO products (id, name, description, price, original_price, image, emoji, bg_gradient, category_id, stock, sales) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [
          product.id,
          product.name,
          product.description,
          product.price,
          product.originalPrice,
          product.image,
          product.emoji,
          product.bgGradient,
          product.categoryId,
          product.stock,
          product.sales,
        ]
      );
    }

    // 插入轮播图
    const banners = [
      {
        id: uuidv4(),
        title: "新品上市",
        subtitle: "限时优惠",
        image:
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800",
        link: "/pages/goods/detail?id=1",
        sort: 1,
      },
      {
        id: uuidv4(),
        title: "热销商品",
        subtitle: "品质保证",
        image:
          "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800",
        link: "/pages/goods/detail?id=2",
        sort: 2,
      },
      {
        id: uuidv4(),
        title: "品牌精选",
        subtitle: "正品直供",
        image:
          "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800",
        link: "/pages/goods/detail?id=3",
        sort: 3,
      },
    ];

    for (const banner of banners) {
      await connection.execute(
        "INSERT INTO banners (id, title, subtitle, image, link, sort) VALUES (?, ?, ?, ?, ?, ?)",
        [
          banner.id,
          banner.title,
          banner.subtitle,
          banner.image,
          banner.link,
          banner.sort,
        ]
      );
    }

    // 插入示例收货地址
    const addressId = uuidv4();
    await connection.execute(
      "INSERT INTO addresses (id, user_id, name, phone, province, city, district, address, is_default) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        addressId,
        userId,
        "张三",
        "13800138000",
        "北京市",
        "北京市",
        "朝阳区",
        "xxx街道xxx号",
        true,
      ]
    );

    connection.release();
    console.log("✅ Sample data inserted successfully");
  } catch (error) {
    console.error("❌ Insert sample data failed:", error.message);
    throw error;
  }
}

async function main() {
  try {
    // 测试数据库连接
    await testConnection();

    // 初始化数据库表
    await initDatabase();

    // 插入示例数据
    await insertSampleData();

    console.log("🎉 Database initialization completed successfully!");
    console.log("📝 Default admin user: admin / 123456");
    process.exit(0);
  } catch (error) {
    console.error("❌ Database initialization failed:", error);
    process.exit(1);
  }
}

main();

-- super-shop MySQL 数据库初始化脚本
-- 使用方法: mysql -u root < init.sql

CREATE DATABASE IF NOT EXISTS super_shop DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE super_shop;

-- 设置表
CREATE TABLE IF NOT EXISTS settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    opening TINYINT(1) DEFAULT 0,
    store_name VARCHAR(255),
    address VARCHAR(255),
    telephone VARCHAR(50),
    longitude FLOAT,
    latitude FLOAT,
    autoplay TINYINT(1) DEFAULT 0,
    `interval` VARCHAR(50),
    duration VARCHAR(50),
    opening_times JSON,
    show_seckilling TINYINT(1) DEFAULT 0,
    show_recommend TINYINT(1) DEFAULT 0,
    show_hot TINYINT(1) DEFAULT 0,
    freight FLOAT DEFAULT 0,
    max_distance FLOAT,
    pay_expire INT DEFAULT 30,
    minimum_fee FLOAT DEFAULT 0,
    show_sales TINYINT(1) DEFAULT 1,
    self_pickup_method TINYINT(1) DEFAULT 1,
    takeout_method TINYINT(1) DEFAULT 0,
    groupon_method TINYINT(1) DEFAULT 0,
    store_self_send TINYINT(1) DEFAULT 0,
    showPopup TINYINT(1) DEFAULT 0,
    pickup_date VARCHAR(50),
    auto_update_pickup_date TINYINT(1) DEFAULT 0,
    update_time INT,
    `print` TINYINT(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 管理员表
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) UNIQUE,
    password VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 微信设置表
CREATE TABLE IF NOT EXISTS wx_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    appid VARCHAR(100),
    secret VARCHAR(255),
    mchid VARCHAR(100),
    mchkey VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 达达设置表
CREATE TABLE IF NOT EXISTS dada_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    source_id VARCHAR(100),
    shop_no VARCHAR(100),
    app_key VARCHAR(255),
    app_sercret VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 飞鹅设置表
CREATE TABLE IF NOT EXISTS feie_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user VARCHAR(100),
    ukey VARCHAR(255),
    printer_sn VARCHAR(100),
    printer_key VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 分类表
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    image VARCHAR(500),
    parent_id INT,
    FOREIGN KEY (parent_id) REFERENCES categories(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 商品表
CREATE TABLE IF NOT EXISTS goods (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    barcode VARCHAR(100),
    detail TEXT,
    weight FLOAT DEFAULT 1,
    price FLOAT,
    line_price FLOAT,
    inventory INT DEFAULT 0,
    image VARCHAR(500),
    sales INT DEFAULT 0,
    score FLOAT DEFAULT 5,
    parent_id INT,
    enable_sale TINYINT(1) DEFAULT 1,
    images JSON,
    FOREIGN KEY (parent_id) REFERENCES categories(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 微信用户表
CREATE TABLE IF NOT EXISTS wx_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    phone VARCHAR(50),
    openid VARCHAR(255) UNIQUE,
    session_key VARCHAR(255),
    nick_name VARCHAR(255),
    avatar VARCHAR(500),
    coupons JSON,
    neworder_subscribe_message TINYINT(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 优惠券表
CREATE TABLE IF NOT EXISTS coupons (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    mode VARCHAR(50),
    satisfy FLOAT DEFAULT 0,
    reduce FLOAT DEFAULT 0,
    total INT DEFAULT 0,
    gets INT DEFAULT 0,
    used INT DEFAULT 0,
    release_start_time VARCHAR(50),
    release_end_time VARCHAR(50),
    use_start_time VARCHAR(50),
    use_end_time VARCHAR(50),
    create_time VARCHAR(50)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Banner表
CREATE TABLE IF NOT EXISTS banners (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sort INT DEFAULT 0,
    type INT,
    parent_goods_id INT,
    parent_category_id INT,
    image VARCHAR(500),
    FOREIGN KEY (parent_goods_id) REFERENCES goods(id) ON DELETE SET NULL,
    FOREIGN KEY (parent_category_id) REFERENCES categories(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 热卖表
CREATE TABLE IF NOT EXISTS hots (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sort INT DEFAULT 0,
    parent_id INT,
    FOREIGN KEY (parent_id) REFERENCES goods(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 推荐表
CREATE TABLE IF NOT EXISTS recommends (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sort INT DEFAULT 0,
    parent_id INT,
    FOREIGN KEY (parent_id) REFERENCES goods(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 秒杀表
CREATE TABLE IF NOT EXISTS seckillings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sort INT DEFAULT 0,
    image VARCHAR(500),
    start_time VARCHAR(50),
    end_time VARCHAR(50),
    parent_id INT,
    FOREIGN KEY (parent_id) REFERENCES goods(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 订单表
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id VARCHAR(50) UNIQUE,
    openid VARCHAR(255),
    goods_list JSON,
    coupon JSON,
    reduce FLOAT DEFAULT 0,
    freight FLOAT DEFAULT 0,
    pay_type VARCHAR(50),
    total_price FLOAT DEFAULT 0,
    amount_real FLOAT DEFAULT 0,
    goods_weight FLOAT,
    receiver_lng FLOAT,
    receiver_lat FLOAT,
    remark VARCHAR(500),
    status VARCHAR(50) DEFAULT '待付款',
    create_time DATETIME,
    pay_time VARCHAR(50),
    send_time VARCHAR(50),
    take_time VARCHAR(50),
    pickup_date VARCHAR(50),
    refund_time VARCHAR(50),
    delivery_method VARCHAR(50),
    accepter VARCHAR(100),
    deliveryman JSON,
    log JSON,
    userDetails JSON,
    today_no INT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 插入默认设置
INSERT INTO settings (id, opening, store_name, freight, pay_expire, minimum_fee, self_pickup_method, show_sales)
VALUES (1, 0, '悄悄特色面馆', 0, 30, 0, 1, 1)
ON DUPLICATE KEY UPDATE store_name = store_name;

-- 插入默认微信设置（请替换为真实值）
INSERT INTO wx_settings (id, appid, secret, mchid, mchkey)
VALUES (1, '', '', '', '')
ON DUPLICATE KEY UPDATE appid = appid;

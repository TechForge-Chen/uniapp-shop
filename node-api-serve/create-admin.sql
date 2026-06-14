-- 创建管理员账号
-- 使用方法: mysql -u root super_shop < create-admin.sql
-- 默认用户名: admin  密码: 123456

USE super_shop;

-- 密码使用 bcryptjs 加密 (123456 的 hash)
INSERT INTO users (username, password) VALUES (
    'admin',
    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy'
);

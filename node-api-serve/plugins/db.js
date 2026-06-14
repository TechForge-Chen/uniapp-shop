const sequelize = require('./sequelize')

module.exports = async (app) => {
    try {
        await sequelize.authenticate()
        console.log('MySQL 连接成功')
        // 同步数据库结构（开发环境使用，生产环境建议用迁移）
        await sequelize.sync({ alter: false })
        console.log('数据库表同步完成')
    } catch (err) {
        console.error('MySQL 连接失败:', err.message)
        process.exit(1)
    }
}

const { DataTypes } = require('sequelize')
const sequelize = require('../plugins/sequelize')

const Coupon = sequelize.define('Coupon', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING },
    mode: { type: DataTypes.STRING },
    satisfy: { type: DataTypes.FLOAT, defaultValue: 0 },
    reduce: { type: DataTypes.FLOAT, defaultValue: 0 },
    total: { type: DataTypes.INTEGER, defaultValue: 0 },
    gets: { type: DataTypes.INTEGER, defaultValue: 0 },
    used: { type: DataTypes.INTEGER, defaultValue: 0 },
    release_start_time: { type: DataTypes.STRING },
    release_end_time: { type: DataTypes.STRING },
    use_start_time: { type: DataTypes.STRING },
    use_end_time: { type: DataTypes.STRING },
    create_time: { type: DataTypes.STRING }
}, { tableName: 'coupons', timestamps: false })

module.exports = Coupon

const { DataTypes } = require('sequelize')
const sequelize = require('../plugins/sequelize')

const WxUser = sequelize.define('WxUser', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    phone: { type: DataTypes.STRING },
    openid: { type: DataTypes.STRING, unique: true },
    session_key: { type: DataTypes.STRING },
    nick_name: { type: DataTypes.STRING },
    avatar: { type: DataTypes.STRING },
    coupons: { type: DataTypes.JSON, defaultValue: [] },
    neworder_subscribe_message: { type: DataTypes.BOOLEAN, defaultValue: false }
}, { tableName: 'wx_users', timestamps: false })

module.exports = WxUser

const { DataTypes } = require('sequelize')
const sequelize = require('../plugins/sequelize')

const WxSetting = sequelize.define('WxSetting', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    appid: { type: DataTypes.STRING },
    secret: { type: DataTypes.STRING },
    mchid: { type: DataTypes.STRING },
    mchkey: { type: DataTypes.STRING }
}, { tableName: 'wx_settings', timestamps: false })

module.exports = WxSetting

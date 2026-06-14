const { DataTypes } = require('sequelize')
const sequelize = require('../plugins/sequelize')

const Setting = sequelize.define('Setting', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    opening: { type: DataTypes.BOOLEAN, defaultValue: false },
    store_name: { type: DataTypes.STRING },
    address: { type: DataTypes.STRING },
    telephone: { type: DataTypes.STRING },
    longitude: { type: DataTypes.FLOAT },
    latitude: { type: DataTypes.FLOAT },
    autoplay: { type: DataTypes.BOOLEAN, defaultValue: false },
    interval: { type: DataTypes.STRING },
    duration: { type: DataTypes.STRING },
    opening_times: { type: DataTypes.JSON, defaultValue: [] },
    show_seckilling: { type: DataTypes.BOOLEAN, defaultValue: false },
    show_recommend: { type: DataTypes.BOOLEAN, defaultValue: false },
    show_hot: { type: DataTypes.BOOLEAN, defaultValue: false },
    freight: { type: DataTypes.FLOAT, defaultValue: 0 },
    max_distance: { type: DataTypes.FLOAT },
    pay_expire: { type: DataTypes.INTEGER, defaultValue: 30 },
    minimum_fee: { type: DataTypes.FLOAT, defaultValue: 0 },
    show_sales: { type: DataTypes.BOOLEAN, defaultValue: true },
    self_pickup_method: { type: DataTypes.BOOLEAN, defaultValue: true },
    takeout_method: { type: DataTypes.BOOLEAN, defaultValue: false },
    groupon_method: { type: DataTypes.BOOLEAN, defaultValue: false },
    store_self_send: { type: DataTypes.BOOLEAN, defaultValue: false },
    showPopup: { type: DataTypes.BOOLEAN, defaultValue: false },
    pickup_date: { type: DataTypes.STRING },
    auto_update_pickup_date: { type: DataTypes.BOOLEAN, defaultValue: false },
    update_time: { type: DataTypes.INTEGER },
    print: { type: DataTypes.BOOLEAN, defaultValue: false }
}, { tableName: 'settings', timestamps: false })

module.exports = Setting

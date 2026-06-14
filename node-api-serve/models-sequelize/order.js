const { DataTypes } = require('sequelize')
const sequelize = require('../plugins/sequelize')

const Order = sequelize.define('Order', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    order_id: { type: DataTypes.STRING, unique: true },
    openid: { type: DataTypes.STRING },
    goods_list: { type: DataTypes.JSON, defaultValue: [] },
    coupon: { type: DataTypes.JSON, defaultValue: {} },
    reduce: { type: DataTypes.FLOAT, defaultValue: 0 },
    freight: { type: DataTypes.FLOAT, defaultValue: 0 },
    pay_type: { type: DataTypes.STRING },
    total_price: { type: DataTypes.FLOAT, defaultValue: 0 },
    amount_real: { type: DataTypes.FLOAT, defaultValue: 0 },
    goods_weight: { type: DataTypes.FLOAT },
    receiver_lng: { type: DataTypes.FLOAT },
    receiver_lat: { type: DataTypes.FLOAT },
    remark: { type: DataTypes.STRING },
    status: { type: DataTypes.STRING, defaultValue: '待付款' },
    create_time: { type: DataTypes.DATE },
    pay_time: { type: DataTypes.STRING },
    send_time: { type: DataTypes.STRING },
    take_time: { type: DataTypes.STRING },
    pickup_date: { type: DataTypes.STRING },
    refund_time: { type: DataTypes.STRING },
    delivery_method: { type: DataTypes.STRING },
    accepter: { type: DataTypes.STRING },
    deliveryman: { type: DataTypes.JSON, defaultValue: {} },
    log: { type: DataTypes.JSON, defaultValue: [] },
    userDetails: { type: DataTypes.JSON, defaultValue: {} },
    today_no: { type: DataTypes.INTEGER }
}, { tableName: 'orders', timestamps: false })

module.exports = Order

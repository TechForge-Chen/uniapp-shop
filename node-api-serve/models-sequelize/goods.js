const { DataTypes } = require('sequelize')
const sequelize = require('../plugins/sequelize')

const Goods = sequelize.define('Goods', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING },
    barcode: { type: DataTypes.STRING },
    detail: { type: DataTypes.TEXT },
    weight: { type: DataTypes.FLOAT, defaultValue: 1 },
    price: { type: DataTypes.FLOAT },
    line_price: { type: DataTypes.FLOAT },
    inventory: { type: DataTypes.INTEGER, defaultValue: 0 },
    image: { type: DataTypes.STRING },
    sales: { type: DataTypes.INTEGER, defaultValue: 0 },
    score: { type: DataTypes.FLOAT, defaultValue: 5 },
    parent_id: { type: DataTypes.INTEGER },
    enable_sale: { type: DataTypes.BOOLEAN, defaultValue: true },
    images: { type: DataTypes.JSON, defaultValue: [] }
}, { tableName: 'goods', timestamps: false })

const Category = require('./category')
Goods.belongsTo(Category, { as: 'parent', foreignKey: 'parent_id' })

module.exports = Goods

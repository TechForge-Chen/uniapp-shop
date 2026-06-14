const { DataTypes } = require('sequelize')
const sequelize = require('../plugins/sequelize')

const Banner = sequelize.define('Banner', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    sort: { type: DataTypes.INTEGER, defaultValue: 0 },
    type: { type: DataTypes.INTEGER },
    parent_goods_id: { type: DataTypes.INTEGER },
    parent_category_id: { type: DataTypes.INTEGER },
    image: { type: DataTypes.STRING }
}, { tableName: 'banners', timestamps: false })

const Goods = require('./goods')
const Category = require('./category')
Banner.belongsTo(Goods, { as: 'parent_goods', foreignKey: 'parent_goods_id' })
Banner.belongsTo(Category, { as: 'parent_category', foreignKey: 'parent_category_id' })

module.exports = Banner

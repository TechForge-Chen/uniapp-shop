const { DataTypes } = require('sequelize')
const sequelize = require('../plugins/sequelize')

const Recommend = sequelize.define('Recommend', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    sort: { type: DataTypes.INTEGER, defaultValue: 0 },
    parent_id: { type: DataTypes.INTEGER }
}, { tableName: 'recommends', timestamps: false })

const Goods = require('./goods')
Recommend.belongsTo(Goods, { as: 'parent', foreignKey: 'parent_id' })

module.exports = Recommend

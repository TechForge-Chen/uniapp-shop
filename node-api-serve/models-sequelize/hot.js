const { DataTypes } = require('sequelize')
const sequelize = require('../plugins/sequelize')

const Hot = sequelize.define('Hot', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    sort: { type: DataTypes.INTEGER, defaultValue: 0 },
    parent_id: { type: DataTypes.INTEGER }
}, { tableName: 'hots', timestamps: false })

const Goods = require('./goods')
Hot.belongsTo(Goods, { as: 'parent', foreignKey: 'parent_id' })

module.exports = Hot

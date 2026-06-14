const { DataTypes } = require('sequelize')
const sequelize = require('../plugins/sequelize')

const Seckilling = sequelize.define('Seckilling', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    sort: { type: DataTypes.INTEGER, defaultValue: 0 },
    image: { type: DataTypes.STRING },
    start_time: { type: DataTypes.STRING },
    end_time: { type: DataTypes.STRING },
    parent_id: { type: DataTypes.INTEGER }
}, { tableName: 'seckillings', timestamps: false })

const Goods = require('./goods')
Seckilling.belongsTo(Goods, { as: 'parent', foreignKey: 'parent_id' })

module.exports = Seckilling

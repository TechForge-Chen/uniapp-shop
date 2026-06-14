const { DataTypes } = require('sequelize')
const sequelize = require('../plugins/sequelize')

const Category = sequelize.define('Category', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING },
    image: { type: DataTypes.STRING },
    parent_id: { type: DataTypes.INTEGER }
}, { tableName: 'categories', timestamps: false })

Category.belongsTo(Category, { as: 'parent', foreignKey: 'parent_id' })
Category.hasMany(Category, { as: 'children', foreignKey: 'parent_id' })

module.exports = Category

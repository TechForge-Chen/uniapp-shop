const { DataTypes } = require('sequelize')
const sequelize = require('../plugins/sequelize')

const User = sequelize.define('User', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    username: { type: DataTypes.STRING, unique: true },
    password: { type: DataTypes.STRING }
}, { tableName: 'users', timestamps: false })

module.exports = User

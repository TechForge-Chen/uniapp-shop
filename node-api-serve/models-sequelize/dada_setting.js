const { DataTypes } = require('sequelize')
const sequelize = require('../plugins/sequelize')

const DaDaSetting = sequelize.define('DaDaSetting', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    source_id: { type: DataTypes.STRING },
    shop_no: { type: DataTypes.STRING },
    app_key: { type: DataTypes.STRING },
    app_sercret: { type: DataTypes.STRING }
}, { tableName: 'dada_settings', timestamps: false })

module.exports = DaDaSetting

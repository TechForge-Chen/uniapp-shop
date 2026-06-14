const { DataTypes } = require('sequelize')
const sequelize = require('../plugins/sequelize')

const FeiESetting = sequelize.define('FeiESetting', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user: { type: DataTypes.STRING },
    ukey: { type: DataTypes.STRING },
    printer_sn: { type: DataTypes.STRING },
    printer_key: { type: DataTypes.STRING }
}, { tableName: 'feie_settings', timestamps: false })

module.exports = FeiESetting

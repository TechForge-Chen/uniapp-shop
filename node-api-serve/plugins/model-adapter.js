const { Op } = require('sequelize')

/**
 * 将 Mongoose 风格的查询条件转换为 Sequelize where 条件
 */
function convertQuery(query) {
    if (!query || Object.keys(query).length === 0) return {}
    const where = {}
    for (const [key, value] of Object.entries(query)) {
        if (key === '$and') {
            where[Op.and] = value.map(v => convertQuery(v))
        } else if (key === '$or') {
            where[Op.or] = value.map(v => convertQuery(v))
        } else if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
            if (value.$regex) {
                where[key] = { [Op.like]: value.$regex.replace(/^\/?\^?/, '%').replace(/\/?\$?$/, '%').replace(/\\\//g, '') }
            } else if (value.$gte !== undefined && value.$lt !== undefined) {
                where[key] = { [Op.gte]: value.$gte, [Op.lt]: value.$lt }
            } else if (value.$gte !== undefined) {
                where[key] = { [Op.gte]: value.$gte }
            } else if (value.$lt !== undefined) {
                where[key] = { [Op.lt]: value.$lt }
            } else {
                where[key] = value
            }
        } else {
            where[key] = value
        }
    }
    return where
}

/**
 * 为 Sequelize 模型添加 Mongoose 风格的 API
 */
function wrapModel(sequelizeModel, associations) {
    const model = Object.create(sequelizeModel)

    // find(query) → 返回数组
    model.find = async function(query) {
        const where = convertQuery(query)
        const options = { where, raw: false }
        // 处理 populate
        if (associations && associations.length > 0) {
            options.include = associations.map(a => ({
                model: a.model,
                as: a.as,
                required: false
            }))
        }
        return await sequelizeModel.findAll(options)
    }

    // findOne(query) → 返回单个对象
    model.findOne = async function(query) {
        const where = convertQuery(query)
        const options = { where, raw: false }
        if (associations && associations.length > 0) {
            options.include = associations.map(a => ({
                model: a.model,
                as: a.as,
                required: false
            }))
        }
        return await sequelizeModel.findOne(options)
    }

    // findById(id) → 按主键查找
    model.findById = async function(id) {
        return await sequelizeModel.findByPk(id)
    }

    // findByIdAndUpdate(id, update, options) → 更新并返回
    model.findByIdAndUpdate = async function(id, update, options) {
        const cleanUpdate = { ...update }
        // 移除 Mongoose 特有的操作符
        delete cleanUpdate.$push
        delete cleanUpdate.$set
        delete cleanUpdate.$inc

        // 处理 $push 操作（追加到 JSON 数组）
        if (update.$push) {
            const record = await sequelizeModel.findByPk(id)
            if (record) {
                for (const [field, value] of Object.entries(update.$push)) {
                    const arr = record[field] || []
                    arr.push(value)
                    cleanUpdate[field] = arr
                }
            }
        }

        await sequelizeModel.update(cleanUpdate, { where: { id } })
        if (options && options.new) {
            return await sequelizeModel.findByPk(id)
        }
        return await sequelizeModel.findByPk(id)
    }

    // findOneAndUpdate(query, update, options) → 更新并返回
    model.findOneAndUpdate = async function(query, update, options) {
        const where = convertQuery(query)
        const cleanUpdate = { ...update }
        delete cleanUpdate.$push
        delete cleanUpdate.$set
        delete cleanUpdate.$inc

        if (update.$push) {
            const record = await sequelizeModel.findOne({ where })
            if (record) {
                for (const [field, value] of Object.entries(update.$push)) {
                    const arr = record[field] || []
                    arr.push(value)
                    cleanUpdate[field] = arr
                }
            }
        }

        await sequelizeModel.update(cleanUpdate, { where })
        if (options && options.new) {
            return await sequelizeModel.findOne({ where })
        }
        return await sequelizeModel.findOne({ where })
    }

    // findByIdAndDelete(id) → 删除
    model.findByIdAndDelete = async function(id) {
        const record = await sequelizeModel.findByPk(id)
        if (record) {
            await sequelizeModel.destroy({ where: { id } })
        }
        return record
    }

    // create(data) → 创建
    model.create = async function(data) {
        return await sequelizeModel.create(data)
    }

    // modelName 属性
    model.modelName = sequelizeModel.name

    return model
}

module.exports = { wrapModel, convertQuery }

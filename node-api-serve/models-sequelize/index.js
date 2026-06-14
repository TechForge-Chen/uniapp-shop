const Setting = require('./setting')
const User = require('./user')
const WxSetting = require('./wx_setting')
const DaDaSetting = require('./dada_setting')
const FeiESetting = require('./feie_setting')
const Category = require('./category')
const Goods = require('./goods')
const WxUser = require('./wx_user')
const Coupon = require('./coupon')
const Banner = require('./banner')
const Hot = require('./hot')
const Recommend = require('./recommend')
const Seckilling = require('./seckilling')
const Order = require('./order')

const models = {
    setting: Setting,
    user: User,
    wx_setting: WxSetting,
    dada_setting: DaDaSetting,
    feie_setting: FeiESetting,
    category: Category,
    goods: Goods,
    wx_user: WxUser,
    coupon: Coupon,
    banner: Banner,
    hot: Hot,
    recommend: Recommend,
    seckilling: Seckilling,
    order: Order
}

module.exports = models

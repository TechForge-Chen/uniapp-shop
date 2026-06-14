/**
 * 思普云打印机 SDK
 * 使用前请先在 http://developer.spyun.net 个人中心获取 appid 和 appsecret
 * 并在管理后台添加打印机获取 SN 编号
 */

// ⚠️ 打印机编号请替换为你自己的
var APPID = 'sp6a2e25c2856b8';
var APPSECRET = '70ad5446ed329fa78da9c2e19844bc42';
var SN = '1928983708';

var HOST = 'open.spyun.net';

var md5 = require('./md5.js');

/**
 * 生成签名
 */
function makeSign(appid, timestamp, appsecret, content, sn, times) {
  var params = {};
  params['appid'] = appid;
  params['timestamp'] = timestamp;
  params['sn'] = sn;
  params['content'] = content;
  params['times'] = times;

  var sign = '';
  Object.keys(params).sort().forEach(function (k, i) {
    if (params[k] !== '' && params[k] !== null && params[k] !== undefined) {
      if (i > 0) {
        sign += '&';
      }
      sign += k + '=' + params[k];
    }
  });
  sign += '&appsecret=' + appsecret;
  sign = md5.md5(sign);
  sign = sign.toLocaleUpperCase();
  return sign;
}

/**
 * 打印订单
 * @param {string} content - 打印内容（支持标签：<BR>换行 <CUT>切刀 <C>居中 <B>加粗 <L1>放大一倍 <QRCODE>二维码）
 * @param {number} times - 打印联数，默认1
 * @returns {Promise} - 返回打印结果
 */
function print(content, times) {
  times = times || 1;
  var timestamp = new Date().getTime();
  var sign = makeSign(APPID, timestamp, APPSECRET, content, SN, times);

  return new Promise(function (resolve, reject) {
    uni.request({
      url: 'https://' + HOST + '/v1/printer/print',
      data: {
        appid: APPID,
        timestamp: timestamp,
        sign: sign,
        sn: SN,
        content: content,
        times: times,
      },
      method: 'POST',
      header: {
        'content-type': 'application/x-www-form-urlencoded'
      },
      success: function (res) {
        console.log('打印机返回:', res.data);
        if (res.data && res.data.errorcode === 0) {
          resolve(res.data);
        } else {
          reject(res.data.errormsg || '打印失败');
        }
      },
      fail: function (err) {
        console.log('打印请求失败:', err);
        reject('打印请求失败');
      }
    });
  });
}

/**
 * 生成订单打印内容
 * @param {object} order - 订单对象
 * @param {string} storeName - 店铺名称
 * @returns {string} - 格式化的打印内容
 */
function formatOrder(order, storeName) {
  var orderInfo = '';
  orderInfo += '<C><L1>' + (storeName || '悄悄特色面馆') + '</L1></C><BR>';
  orderInfo += '<C>取餐号: #' + (order.today_no || '') + '</C><BR>';
  orderInfo += '名称　　　　　 单价  数量 金额<BR>';
  orderInfo += '--------------------------------<BR>';

  for (var i = 0; i < order.goods_list.length; i++) {
    var item = order.goods_list[i];
    var name = item.name;
    // 对齐处理：中文占2字节
    var byteLen = getByteLength(name);
    var padding = '';
    for (var j = byteLen; j < 16; j++) {
      padding += ' ';
    }
    var price = (item.price + '       ').slice(0, 7);
    var number = (item.number + '    ').slice(0, 4);
    var total = parseFloat(item.price * item.weight * item.number).toFixed(1);
    orderInfo += name + padding + price + number + total + '<BR>';
  }

  orderInfo += '备注：' + (order.remark || '无') + '<BR>';
  orderInfo += '--------------------------------<BR>';
  orderInfo += '合计：' + order.amount_real + '元<BR>';
  orderInfo += '下单时间：' + (order.pay_time || '') + '<BR>';

  return orderInfo;
}

/**
 * 获取字符串字节长度
 */
function getByteLength(str) {
  var length = 0;
  for (var i = 0; i < str.length; i++) {
    if (str.charCodeAt(i) > 255) {
      length += 2;
    } else {
      length++;
    }
  }
  return length;
}

module.exports = {
  print: print,
  formatOrder: formatOrder
};

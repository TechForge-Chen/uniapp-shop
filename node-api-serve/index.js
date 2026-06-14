

require('dotenv').config()
const express = require('express')
const app = express()
const http = require("http");
const https = require("https");
const fs = require("fs");

//ssl证书  有花生壳https解析 可以注释掉
// var privateKey = fs.readFileSync('./ssl/xxx.com.key');
// var certificate = fs.readFileSync('./ssl/xxx.com_bundle.crt');
// var credentials = { key: privateKey, cert: certificate };

app.use(require('cors')({
    origin: process.env.CORS_ORIGIN || '*', // 生产环境请设置为具体域名
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}))
app.use(express.json({ limit: '10mb' }))
//访问uploads必须要定义静态文件托管
app.use('/uploads', express.static(__dirname + '/uploads', {
    setHeaders: (res) => {
        res.set('X-Content-Type-Options', 'nosniff')
    }
}))

require('./plugins/db')(app).then(() => {
    require('./routers/admin/index')(app)
    require('./routers/miniprogram/index')(app)

    function nowDateTime() {
        let nowTime = new Date()
        return `${nowTime.toLocaleDateString()} ${nowTime.toLocaleTimeString()} `
    }
    var httpServer = http.createServer(app);
    var PORT = process.env.PORT || 3000;
    //监听接口
    httpServer.listen(PORT, function () {
        console.log(`${nowDateTime()} HTTP Server is running on: http://localhost:%s`, PORT);
    })
})
//监听https接口  用花生壳可以转到3000端口上
// var httpsServer = https.createServer(credentials, app);
// var SSLPORT = 443;
// httpsServer.listen(SSLPORT, function () {
//     var nowTime = new Date()
//     console.log(`${nowDateTime()} HTTPS Server is running on: https://localhost:%s`, SSLPORT)
// });

//每日自动更新团购取货日期用的定时器
const Setting = require('./models-sequelize/setting.js')
async function check_pickup_date() {
    //无限循环
    for (let i = 1; i > 0; i++) {
        var settings = await Setting.findOne({})
        if (settings && settings.auto_update_pickup_date) {
            var now = new Date()
            var nowHrs = now.getHours()
            if (settings.update_time == nowHrs) {
                now.setTime(now.getTime() + 2 * 24 * 60 * 60 * 1000);
                var date = now.getFullYear() + "-" + (now.getMonth() + 1) + "-" + now.getDate();
                if (settings.pickup_date !== date) {
                    await Setting.update({ pickup_date: date }, { where: { id: settings.id } })
                    console.log('设定团购取货日期-成功')
                }
            }
        }
        await new Promise((res) => { setTimeout(res, 30000) })
    }
}

check_pickup_date();

// 全局错误处理中间件
app.use((err, req, res, next) => {
    console.error('服务器错误:', err.message)
    // 文件上传错误
    if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).send({ type: 'error', message: '文件大小超过限制(最大5MB)' })
    }
    if (err.message === '只允许上传图片文件') {
        return res.status(400).send({ type: 'error', message: err.message })
    }
    res.status(500).send({ type: 'error', message: '服务器内部错误' })
})

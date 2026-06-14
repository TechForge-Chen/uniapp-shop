import axios from 'axios'
//服务端域名 - 部署时请修改为真实域名
const http = axios.create({
    baseURL:'https://www123456789.qicp.vip/api/admin'
})

// 请求拦截器 - 自动添加Token
http.interceptors.request.use(config => {
    const token = localStorage.getItem('token')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
}, error => {
    return Promise.reject(error)
})

// 响应拦截器 - 处理Token过期
http.interceptors.response.use(response => {
    return response
}, error => {
    if (error.response && error.response.status === 401) {
        localStorage.removeItem('token')
        window.location.href = '/login'
    }
    return Promise.reject(error)
})

export default http

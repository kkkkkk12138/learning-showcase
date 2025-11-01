import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './index.css' // 后续引入Tailwind样式的入口

const app = createApp(App)
app.use(createPinia()) // 状态管理
app.use(router) // 路由功能
app.mount('#app') // 挂载到页面
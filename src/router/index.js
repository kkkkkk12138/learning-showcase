import Leisure from '../views/Leisure/Leisure.vue'
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import TechStack from '../views/TechStack.vue' // 新增
import Projects from '../views/Projects.vue' // 新增
// 导入个人感悟页面（新增）
import Thoughts from '../views/Leisure/Thoughts.vue'
import Timeline from '../views/Leisure/Timeline.vue'
const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/tech-stack', name: 'TechStack', component: TechStack }, // 新增
  { path: '/projects', name: 'Projects', component: Projects },
  { path: '/Leisure', name: 'Leisure', component: Leisure },  
  { path: '/Leisure/thoughts', name: 'Thoughts', component: Thoughts }, // 新增感悟页面路由
  { path: '/Leisure/timeline', name: 'Timeline', component: Timeline }, // 新增时间轴路由
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
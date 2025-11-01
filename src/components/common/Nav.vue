<template>
  <nav class="bg-white shadow-md sticky top-0 z-50">
    <div class="container mx-auto px-4">
      <!-- 桌面端导航：修复冲突！去掉默认flex，保留“默认隐藏+md以上显示” -->
      <div class="justify-between items-center h-16 hidden md:flex">
        <div class="text-xl font-bold text-gray-800">学习主页</div>
        <div class="flex space-x-8">
          <!-- 所有链接统一用activeClass，包括“休闲”，确保高亮样式一致 -->
          <router-link to="/" :class="activeClass('/')">首页</router-link>
          <router-link to="/tech-stack" :class="activeClass('/tech-stack')">技术栈</router-link>
          <router-link to="/projects" :class="activeClass('/projects')">项目</router-link>
          <router-link to="/leisure" :class="activeClass('/leisure')">休闲</router-link>
        </div>
      </div>

      <!-- 移动端导航：无冲突，保持不变 -->
      <div class="flex justify-between items-center h-16 md:hidden">
        <div class="text-xl font-bold text-gray-800">学习主页</div>
        <button @click="isMenuOpen = !isMenuOpen" class="text-gray-600 hover:text-blue-600">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>

      <!-- 移动端菜单：补充“休闲”链接，统一样式 -->
      <div v-if="isMenuOpen" class="md:hidden py-4 px-2 border-t">
        <router-link to="/" :class="activeClass('/')" class="block py-2 px-3" @click="isMenuOpen = false">首页</router-link>
        <router-link to="/tech-stack" :class="activeClass('/tech-stack')" class="block py-2 px-3" @click="isMenuOpen = false">技术栈</router-link>
        <router-link to="/projects" :class="activeClass('/projects')" class="block py-2 px-3" @click="isMenuOpen = false">项目</router-link>
        <router-link to="/Leisure" :class="activeClass('/Leisure')" class="block py-2 px-3" @click="isMenuOpen = false">休闲</router-link>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const isMenuOpen = ref(false) // 控制移动端菜单显示/隐藏
const route = useRoute() // 获取当前路由

// 路由激活时的高亮样式（所有链接统一用这个，避免样式混乱）
const activeClass = computed(() => (path) => ({
  'text-gray-600 hover:text-blue-600 transition-colors font-medium block py-2 px-3': true,
  'text-blue-600 font-semibold bg-gray-50 rounded': route.path === path // 当前路由匹配时高亮
}))
</script>

<style scoped>
/* 可选：补充hover背景，让交互更明显 */
.router-link-active {
  background-color: #f9fafb;
}
</style>
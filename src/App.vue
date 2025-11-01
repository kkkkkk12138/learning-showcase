<template>
  <div id="app" class="min-h-screen bg-gray-50">
    <Nav /> <!-- 后续添加导航栏 -->
    <div class="container mx-auto pt-16 px-4">
      <h1 class="text-3xl font-bold text-center text-gray-800 mb-8">我的学习主页</h1>
      <router-view class="mt-6" /> <!-- 页面内容出口 -->
    </div>
  </div>
</template>

<script setup>
import Nav from './components/common/Nav.vue' // 新增：导入导航栏
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
}
</style>
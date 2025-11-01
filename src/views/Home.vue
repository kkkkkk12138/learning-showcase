<template>
  <div class="home-page max-w-4xl mx-auto px-4 py-8">
    <!-- 头像与个人信息区域 -->
    <div class="flex flex-col md:flex-row items-center gap-8 mb-12">
      <!-- 头像配置说明：图片放public/avatar文件夹，命名为avatar.jpg（支持png/jpg格式） -->
      <div class="relative">
        <img 
          src="/avatar/avatar.jpg" 
          alt="个人头像" 
          class="w-40 h-40 md:w-52 md:h-52 rounded-full object-cover border-4 border-white shadow-lg"
          loading="lazy"
        >
        <!-- 状态标签 -->
        <div class="absolute bottom-2 right-2 bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
          学习中
        </div>
      </div>

      <!-- 个人信息 -->
      <div class="text-center md:text-left">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-2">前端学习爱好者</h2>
        <p class="text-lg text-gray-600 mb-4">专注 Vue3 + 前端工程化，记录学习点滴</p>
        <!-- 学习宣言 -->
        <div class="bg-gray-50 border-l-4 border-blue-500 p-4 rounded-r-md mb-4">
          <p class="text-gray-700 italic">「每天进步一点，终会成为想成为的开发者」</p>
        </div>
        <!-- 技术方向标签 -->
        <div class="flex flex-wrap justify-center md:justify-start gap-2">
          <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">Vue3</span>
          <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">Tailwind CSS</span>
          <span class="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">Vite</span>
        </div>
      </div>
    </div>

    <!-- 近期学习目标区域 -->
    <div class="bg-white rounded-xl shadow-sm p-6 mb-8">
      <h3 class="text-xl font-semibold text-gray-800 mb-4 flex items-center">
        <svg class="w-5 h-5 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        近期学习目标
      </h3>
      <ul class="space-y-3 text-gray-700">
        <li class="flex items-start">
          <svg class="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
          <span>掌握 Vue3 组合式 API 实战用法</span>
        </li>
        <li class="flex items-start">
          <svg class="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
          <span>用 Tailwind CSS 实现响应式页面布局</span>
        </li>
        <li class="flex items-start">
          <svg class="w-5 h-5 text-gray-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>学习 Vue Router 路由守卫与动态路由</span>
        </li>
      </ul>
    </div>

    <!-- 学习进度提示 -->
    <div class="text-center text-gray-500 text-sm">
      <p>已完成 2/3 近期目标 · 最后更新：2025-11-01</p>
    </div>
  </div>
</template>

<script setup>
// 脚本部分：后续可扩展功能（如点击更新学习进度、修改个人信息）
// 示例：若需动态修改昵称，可定义ref变量绑定到模板
// const nickname = ref('前端学习爱好者')
</script>

<style scoped>
/* 头像hover动画：提升交互体验 */
.home-page img:hover {
  transform: scale(1.03);
  transition: transform 0.3s ease;
}
/* 适配小屏幕：调整间距 */
@media (max-width: 768px) {
  .home-page {
    padding-top: 2rem;
  }
}
</style>
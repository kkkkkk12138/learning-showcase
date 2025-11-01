<template>
  <!-- 休闲模块主页面：包含3个子功能入口卡片 -->
  <div class="leisure-main max-w-6xl mx-auto px-4 py-8">
    <!-- 1. 页面标题（和首页/技术栈页面风格统一） -->
    <div class="text-center mb-12">
      <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-2">我的休闲小站</h2>
      <p class="text-gray-500">记录生活碎片，收藏喜欢的一切～</p>
    </div>

    <!-- 2. 三个子功能入口（响应式卡片：手机1列/平板2列/电脑3列） -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <!-- 入口1：个人感悟 -->
      <div 
        class="bg-white rounded-xl shadow-sm p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer"
        @click="$router.push('/leisure/thoughts')" 
      >
        <!-- 图标（用emoji，不用额外装图标库，小白友好） -->
        <div class="text-4xl mb-4 text-pink-500">✍️</div>
        <h3 class="text-xl font-semibold text-gray-800 mb-2">个人感悟</h3>
        <p class="text-gray-600 mb-4">不定时分享心情、想法，支持配一张喜欢的图～</p>
        <!-- 跳转提示 -->
        <div class="flex items-center text-blue-500 text-sm">
          <span>进入查看</span>
          <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>
      </div>

      <!-- 入口2：时间轴 -->
      <div 
        class="bg-white rounded-xl shadow-sm p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer"
        @click="$router.push('/leisure/timeline')"  
      >
        <div class="text-4xl mb-4 text-blue-500">⏳</div>
        <h3 class="text-xl font-semibold text-gray-800 mb-2">我的时间轴</h3>
        <p class="text-gray-600 mb-4">记录每个重要的时间点，比如旅行、读书、学会新技能～</p>
        <div class="flex items-center text-blue-500 text-sm">
          <span>进入查看</span>
          <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>
      </div>

      <!-- 入口3：我的收藏 -->
      <div 
        class="bg-white rounded-xl shadow-sm p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer"
        @click="$router.push('/leisure/favorites')" 
      >
        <div class="text-4xl mb-4 text-amber-500">⭐</div>
        <h3 class="text-xl font-semibold text-gray-800 mb-2">我的收藏</h3>
        <p class="text-gray-600 mb-4">保存喜欢的网页链接，比如有趣的文章、视频、工具～</p>
        <div class="flex items-center text-blue-500 text-sm">
          <span>进入查看</span>
          <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 无需额外逻辑！只需点击跳转路由，用Vue Router的$router.push即可（项目已装过vue-router）
// 后续如果想加“最近更新”功能，再在这里加数据导入逻辑就行
</script>

<style scoped>
/* 页面基础样式：确保和其他页面高度适配，避免底部空白 */
.leisure-main {
  min-height: calc(100vh - 12rem);  /* 12rem = 导航栏高度 + 标题区高度，和技术栈页面一致 */
  padding-bottom: 2rem;  /* 底部留空，避免内容贴底 */
}

/* 小屏幕适配：手机端调整卡片内边距和标题大小 */
@media (max-width: 640px) {
  .leisure-main {
    padding-top: 1rem;
    padding-left: 0.5rem;
    padding-right: 0.5rem;
  }
  .text-3xl {
    font-size: 1.75rem;  /* 手机端缩小标题，避免超出屏幕 */
  }
  .text-4xl {
    font-size: 2.5rem;  /* 缩小图标，适配手机屏幕 */
  }
}
</style>
<template>
  <div class="thoughts-page max-w-6xl mx-auto px-4 py-8">
    <!-- 页面标题（和其他页面风格统一） -->
    <div class="text-center mb-12">
      <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-2">我的个人感悟</h2>
      <p class="text-gray-500">记录学习和生活中的小思考，不定时更新～</p>
    </div>

    <!-- 感悟卡片列表（响应式布局：手机1列/平板2列/电脑3列） -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <!-- 循环渲染感悟卡片 -->
      <ThoughtsCard 
        v-for="thought in thoughtData.thoughtList" 
        :key="thought.id" 
        :thought="thought" 
      />

      <!-- 没有感悟时的占位提示（避免页面空白） -->
      <div v-if="thoughtData.thoughtList.length === 0" class="col-span-full text-center py-12 bg-gray-50 rounded-xl">
        <svg class="w-12 h-12 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p class="text-gray-500">暂无感悟，快去添加第一条吧～</p>
      </div>
    </div>
  </div>
</template>

<script setup>
// 1. 导入感悟数据和卡片组件
import thoughtData from '../../content/Leisure/thoughts.json' // 数据文件路径
import ThoughtsCard from '../../components/Leisure/ThoughtsCard.vue' // 卡片组件路径

// 2. 后续可扩展：搜索感悟功能（示例，当前注释）
// import { ref, computed } from 'vue'
// const searchValue = ref('')
// const filteredThoughts = computed(() => {
//   return thoughtData.thoughtList.filter(thought => 
//     thought.content.includes(searchValue.value)
//   )
// })
</script>

<style scoped>
/* 页面高度适配：避免底部空白 */
.thoughts-page {
  min-height: calc(100vh - 12rem);
  padding-bottom: 2rem;
}

/* 手机端适配：调整标题大小和卡片间距 */
@media (max-width: 640px) {
  .text-3xl {
    font-size: 1.75rem;
  }
  .gap-6 {
    gap: 2rem;
  }
}
</style>
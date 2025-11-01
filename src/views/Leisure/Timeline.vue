<template>
  <div class="timeline-page max-w-5xl mx-auto px-4 py-8">
    <!-- 页面标题（和感悟、项目页面风格统一） -->
    <div class="text-center mb-12">
      <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-2">我的成长时间轴</h2>
      <p class="text-gray-500">按时间记录学习、项目、生活的每一个重要时刻～</p>
    </div>

    <!-- 时间轴容器（带左侧基准线） -->
    <div class="timeline-container pl-4 md:pl-0">
      <!-- 循环渲染时间轴项（最新的时间在最上面） -->
      <TimelineItem 
        v-for="(item, index) in timelineData.timelineList" 
        :key="item.id"
        :timeline="item"
        :isLast="index === timelineData.timelineList.length - 1"
      />

      <!-- 没有时间轴数据时的占位提示 -->
      <div v-if="timelineData.timelineList.length === 0" class="text-center py-12 bg-gray-50 rounded-xl">
        <svg class="w-12 h-12 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p class="text-gray-500">暂无时间记录，快去添加第一个重要时刻吧～</p>
      </div>
    </div>
  </div>
</template>

<script setup>
// 导入时间轴数据和组件（路径按实际项目结构，推荐用@别名）
// 方式1：用@别名（之前配置过vite别名，推荐，避免路径错误）
import timelineData from '@/content/Leisure/timeline.json'
import TimelineItem from '@/components/Leisure/TimelineItem.vue'

// 方式2：用相对路径（如果没配置别名，用这个，确保层级正确）
// import timelineData from '../../content/leisure/timeline.json'
// import TimelineItem from '../../components/leisure/TimelineItem.vue'
</script>

<style scoped>
/* 页面高度适配：避免底部空白 */
.timeline-page {
  min-height: calc(100vh - 12rem);
  padding-bottom: 2rem;
}

/* 桌面端时间轴基准线（左侧灰色竖线） */
@media (min-width: 641px) {
  .timeline-container {
    position: relative;
    padding-left: 3rem;
  }
  .timeline-container::before {
    content: '';
    position: absolute;
    left: 1.5rem;
    top: 0;
    bottom: 0;
    width: 0.5rem;
    background-color: #f3f4f6;
    border-radius: 0.25rem;
  }
}
</style>
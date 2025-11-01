<template>
  <div class="projects-page max-w-6xl mx-auto px-4 py-8">
    <!-- 1. 页面标题与筛选区 -->
    <div class="text-center mb-12">
      <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-2">我的项目列表</h2>
      <p class="text-gray-500">从实践中积累，每一个项目都是成长的印记</p>
      
      <!-- 项目状态筛选按钮（支持切换全部/已完成/进行中） -->
      <div class="flex justify-center gap-4 mt-6 flex-wrap">
        <button 
          @click="activeFilter = 'all'"
          :class="activeFilter === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'"
          class="px-4 py-2 rounded-full text-sm font-medium transition-colors hover:shadow-sm"
        >
          全部项目
        </button>
        <button 
          @click="activeFilter = 'completed'"
          :class="activeFilter === 'completed' ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-700'"
          class="px-4 py-2 rounded-full text-sm font-medium transition-colors hover:shadow-sm"
        >
          已完成
        </button>
        <button 
          @click="activeFilter = 'ongoing'"
          :class="activeFilter === 'ongoing' ? 'bg-amber-500 text-white' : 'bg-gray-100 text-gray-700'"
          class="px-4 py-2 rounded-full text-sm font-medium transition-colors hover:shadow-sm"
        >
          进行中
        </button>
      </div>
    </div>

    <!-- 2. 项目卡片容器（响应式布局：适配移动端/平板/桌面） -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <!-- 循环调用ProjectCard组件，传递单个项目数据 -->
      <ProjectCard 
        v-for="project in filteredProjects" 
        :key="project.id" 
        :project="project" 
      />

      <!-- 3. 无项目时的占位提示（筛选后无结果时显示） -->
      <div v-if="filteredProjects.length === 0" class="col-span-full text-center py-12 bg-gray-50 rounded-xl border border-gray-100">
        <svg class="w-12 h-12 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p class="text-gray-500">暂无此状态的项目哦～</p>
      </div>
    </div>
  </div>
</template>

<script setup>
// 1. 导入核心依赖与组件
import { ref, computed } from 'vue'  // Vue响应式API
import ProjectCard from '../components/projects/ProjectCard.vue'  // 项目卡片子组件（路径需与你的组件位置一致）
import projectData from '../content/projects.json'  // 项目数据文件（路径需与你的JSON位置一致）

// 2. 筛选状态管理（默认显示全部项目）
const activeFilter = ref('all')

// 3. 计算属性：根据筛选状态过滤项目（实时响应筛选按钮切换）
const filteredProjects = computed(() => {
  switch (activeFilter.value) {
    case 'completed':
      // 筛选已完成项目
      return projectData.projectList.filter(project => project.status === 'completed')
    case 'ongoing':
      // 筛选进行中项目
      return projectData.projectList.filter(project => project.status === 'ongoing')
    case 'all':
    default:
      // 显示全部项目
      return projectData.projectList
  }
})
</script>

<style scoped>
/* 页面基础样式：确保内容区域占满屏幕，避免底部空白 */
.projects-page {
  min-height: calc(100vh - 12rem);  /* 12rem = 导航栏高度(4rem) + 标题区高度(8rem)，适配不同屏幕 */
  padding-bottom: 2rem;  /* 底部留白，避免内容贴底 */
}

/* 小屏幕适配（手机端）：调整间距与内边距 */
@media (max-width: 640px) {
  .projects-page {
    padding-top: 1rem;
    padding-left: 0.5rem;
    padding-right: 0.5rem;
  }
  .grid {
    gap: 2rem;  /* 减小卡片间距，避免手机端拥挤 */
  }
  .text-3xl {
    font-size: 1.75rem;  /* 缩小标题字体，适配手机屏幕 */
  }
}

/* 平板端适配：调整卡片列数与按钮样式 */
@media (min-width: 641px) and (max-width: 1024px) {
  .grid {
    gap: 3rem;
  }
}
</style>
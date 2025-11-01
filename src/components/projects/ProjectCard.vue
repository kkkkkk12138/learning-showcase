<template>
  <!-- 项目卡片：通过props接收单个项目数据，支持灵活复用 -->
  <div class="project-card bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-all duration-300 hover:-translate-y-1">
    <!-- 1. 项目封面图（带加载过渡） -->
    <div class="h-48 overflow-hidden bg-gray-100 relative">
      <img 
        :src="project.cover" 
        :alt="`${project.name}封面`"
        class="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        loading="lazy"
        @load="isImageLoaded = true"
        :class="isImageLoaded ? 'opacity-100' : 'opacity-0'"
      >
      <!-- 图片加载中占位 -->
      <div v-if="!isImageLoaded" class="absolute inset-0 flex items-center justify-center">
        <svg class="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
    </div>

    <!-- 2. 项目信息区域 -->
    <div class="p-5">
      <!-- 项目名称 + 状态标签（已完成/进行中） -->
      <div class="flex justify-between items-start mb-3">
        <h3 class="text-xl font-semibold text-gray-800 line-clamp-1" :title="project.name">
          {{ project.name }}
        </h3>
        <span 
          :class="getStatusCode(project.status)" 
          class="px-2 py-1 rounded text-xs font-medium"
        >
          {{ project.status === 'completed' ? '已完成' : '进行中' }}
        </span>
      </div>

      <!-- 项目描述（超出3行显示省略号） -->
      <p class="text-gray-600 text-sm mb-4 line-clamp-3" :title="project.description">
        {{ project.description }}
      </p>

      <!-- 项目技术栈（最多显示3个，超出加省略） -->
      <div class="flex flex-wrap gap-2 mb-4">
        <span 
          v-for="(tech, idx) in project.techStack.slice(0, 3)" 
          :key="idx"
          class="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs hover:bg-gray-200 transition-colors"
          :title="tech"
        >
          {{ tech }}
        </span>
        <span 
          v-if="project.techStack.length > 3" 
          class="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
          :title="`还有${project.techStack.length - 3}项技术`"
        >
          +{{ project.techStack.length - 3 }}
        </span>
      </div>

      <!-- 项目时间 + 查看链接 -->
      <div class="flex justify-between items-center text-xs text-gray-500">
        <span :title="`项目周期：${project.startTime} - ${project.endTime || '至今'}`">
          {{ project.startTime }} - {{ project.endTime || '至今' }}
        </span>
        <a 
          :href="project.link" 
          target="_blank" 
          rel="noopener noreferrer"
          class="text-blue-500 hover:text-blue-600 flex items-center gap-1 group"
          :title="project.link ? '查看项目详情' : '暂未开放链接'"
          @click.prevent="handleViewProject"
        >
          <span>查看</span>
          <svg class="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 1. 定义外部传递的props（数据校验，确保项目数据格式正确）
const props = defineProps({
  project: {
    type: Object,
    required: true,
    validator: (value) => {
      // 校验必要字段是否存在且格式正确
      const requiredFields = [
        { key: 'id', type: 'number' },
        { key: 'name', type: 'string' },
        { key: 'description', type: 'string' },
        { key: 'techStack', type: 'array' },
        { key: 'status', type: 'string', allowedValues: ['completed', 'ongoing'] },
        { key: 'startTime', type: 'string' },
        { key: 'cover', type: 'string' }
      ]
      return requiredFields.every(field => {
        const hasField = field.key in value
        const correctType = typeof value[field.key] === field.type
        const inAllowedValues = !field.allowedValues || field.allowedValues.includes(value[field.key])
        return hasField && correctType && inAllowedValues
      })
    }
  }
})

// 2. 图片加载状态（控制过渡效果）
const isImageLoaded = ref(false)

// 3. 根据项目状态返回对应的样式类（统一视觉规范）
const getStatusCode = (status) => {
  return status === 'completed' 
    ? 'bg-green-100 text-green-700' 
    : 'bg-amber-100 text-amber-700'
}

// 4. 查看项目链接处理（支持后续扩展：无链接时提示）
const handleViewProject = () => {
  if (props.project.link === '#' || !props.project.link) {
    alert('该项目暂未开放查看链接，敬请期待～')
    return
  }
  // 有链接时正常跳转（已在a标签设置target="_blank"）
  window.open(props.project.link, '_blank')
}
</script>

<style scoped>
/* 卡片基础样式：统一圆角、边框、内边距 */
.project-card {
  border: 1px solid #f3f4f6;
}

/* 适配小屏幕：调整卡片内边距和封面高度 */
@media (max-width: 640px) {
  .project-card .h-48 {
    height: 36h; /* 小屏幕降低封面高度，避免内容过长 */
  }
  .project-card .p-5 {
    padding: 1rem; /* 小屏幕减少内边距，节省空间 */
  }
}

/* 技术栈标签hover效果：增强交互感 */
.bg-gray-100:hover {
  background-color: #e5e7eb;
}
</style>
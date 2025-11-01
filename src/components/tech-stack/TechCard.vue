<template>
  <!-- 技术栈卡片：接收外部传递的单个技术数据，统一视觉风格 -->
  <div class="tech-card bg-white rounded-xl border border-gray-100 p-5 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
    <!-- 1. 技术图标 + 名称 + 熟练度 组合区 -->
    <div class="flex justify-between items-center mb-4">
      <!-- 技术图标（按技术类型匹配，增强辨识度） -->
      <div class="flex items-center gap-3">
        <span class="text-2xl" :title="tech.name" @mouseenter="iconHover = true" @mouseleave="iconHover = false">
          {{ getTechIcon }}
          <span v-if="iconHover" class="absolute bg-gray-800 text-white text-xs px-2 py-1 rounded mt-4 z-10">
            {{ tech.name }}
          </span>
        </span>
        <!-- 技术名称（超长时省略） -->
        <h4 class="text-lg font-medium text-gray-800 line-clamp-1" :title="tech.name">
          {{ tech.name }}
        </h4>
      </div>
      <!-- 熟练度百分比 -->
      <span class="text-sm font-medium text-gray-600">
        {{ tech.proficiency }}%
      </span>
    </div>

    <!-- 2. 熟练度进度条（带过渡动画，避免加载突兀） -->
    <div class="w-full h-2 bg-gray-100 rounded-full mb-4 overflow-hidden">
      <div 
        class="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-400 transition-all duration-1200 ease-out"
        :style="{ width: tech.proficiency + '%' }"
        :aria-label="`${tech.name} 熟练度：${tech.proficiency}%`"
      ></div>
    </div>

    <!-- 3. 技术描述（超长时显示省略号，hover显示完整内容） -->
    <p class="text-gray-600 text-sm line-clamp-2" :title="tech.description">
      {{ tech.description }}
    </p>

    <!-- 4. 可选：hover显示"查看详情"按钮（后续可扩展跳转功能） -->
    <div class="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
      <button class="text-blue-600 text-sm hover:text-blue-700 flex items-center gap-1">
        <span>查看详情</span>
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// 1. 定义外部传递的Props（数据校验，确保传入格式正确）
const props = defineProps({
  tech: {
    type: Object,
    required: true,
    validator: (value) => {
      // 校验必要字段：name（字符串）、proficiency（0-100数字）、description（字符串）
      return (
        'name' in value && typeof value.name === 'string' &&
        'proficiency' in value && typeof value.proficiency === 'number' && value.proficiency >= 0 && value.proficiency <= 100 &&
        'description' in value && typeof value.description === 'string'
      )
    }
  }
})

// 2. 图标hover状态（控制提示显示）
const iconHover = ref(false)

// 3. 按技术名称匹配图标（增强视觉区分，可扩展更多技术）
const getTechIcon = computed(() => {
  const techName = props.tech.name.toLowerCase()
  const iconMap = {
    'vue': '⚡',
    'vue 3': '⚡',
    'html5': '🌐',
    'css3': '🎨',
    'javascript': '📜',
    'tailwind css': '🎨',
    'vite': '🚀',
    'git': '🔧',
    'vue router': '🗺️',
    'pinia': '🗄️',
    'chrome devtools': '🔍'
  }
  // 未匹配到则返回默认技术图标
  return iconMap[techName] || '💻'
})
</script>

<style scoped>
/* 卡片基础样式：统一边框、圆角与背景 */
.tech-card {
  position: relative; /* 用于图标提示的定位 */
}

/* 进度条初始状态：加载时从0过渡到目标宽度，避免突兀 */
.bg-gradient-to-r {
  width: 0;
}

/* 小屏幕适配：调整内边距，避免内容拥挤 */
@media (max-width: 640px) {
  .tech-card {
    padding: 1rem;
  }
  .text-lg {
    font-size: 1rem; /* 缩小名称字体，适配手机屏幕 */
  }
}

/* 图标交互：hover时轻微放大，增强反馈 */
.text-2xl {
  transition: transform 0.2s ease;
}
.text-2xl:hover {
  transform: scale(1.1);
}
</style>
<template>
  <!-- 单个时间轴项：左边时间，右边内容，带连接线 -->
  <div class="timeline-item flex gap-4 mb-8 last:mb-0">
    <!-- 1. 左侧时间点（固定宽度，确保对齐） -->
    <div class="timeline-time w-24 flex-shrink-0 text-right">
      <span class="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
        {{ timeline.time }}
      </span>
      <!-- 垂直连接线（除最后一项外显示） -->
      <div v-if="!isLast" class="h-full w-0.5 bg-gray-200 mx-auto mt-2"></div>
    </div>

    <!-- 2. 右侧内容区（标题+描述+配图） -->
    <div class="timeline-content flex-1 relative">
      <!-- 连接点（小圆点） -->
      <div class="absolute -left-5 top-1 w-3 h-3 bg-blue-500 rounded-full"></div>
      
      <!-- 事件标题 -->
      <h3 class="text-lg font-semibold text-gray-800 mb-2">{{ timeline.title }}</h3>
      
      <!-- 事件描述 -->
      <p class="text-gray-600 text-sm mb-3">{{ timeline.description }}</p>
      
      <!-- 可选配图（有图才显示） -->
      <div v-if="timeline.cover" class="rounded-lg overflow-hidden">
        <img 
          :src="timeline.cover" 
          :alt="`${timeline.time}-${timeline.title}`"
          class="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
          loading="lazy"
          @error="handleImgError" 
        >
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 接收外部传递的单个时间轴数据 + 是否是最后一项（控制连接线显示）
const props = defineProps({
  timeline: {
    type: Object,
    required: true,
    validator: (value) => {
      // 校验必要字段：id、time、title、description（cover可选）
      return (
        'id' in value && typeof value.id === 'number' &&
        'time' in value && typeof value.time === 'string' &&
        'title' in value && typeof value.title === 'string' &&
        'description' in value && typeof value.description === 'string'
      )
    }
  },
  isLast: { // 是否是最后一个时间轴项（用于隐藏最后一项的连接线）
    type: Boolean,
    default: false
  }
})

// 图片加载失败时显示默认图
const handleImgError = (e) => {
  e.target.src = '/leisure/timeline/default.jpg';
}
</script>

<!-- <style scoped>
/* 响应式适配：手机端时间居中，连接线调整 */
@media (max-width: 640px) {
  .timeline-item {
    flex-direction: column;
    gap: 2rem;
  }
  .timeline-time {
    text-align: center;
    margin: 0 auto;
  }
  .timeline-content .absolute {
    left: 50%;
    top: -2rem;
    transform: translateX(-50%);
  }
  .timeline-time .w-0.5 {
    display: none; // 手机端隐藏垂直连接线
  }
  .timeline-content {
    margin-top: 1rem;
  }
}
</style> -->
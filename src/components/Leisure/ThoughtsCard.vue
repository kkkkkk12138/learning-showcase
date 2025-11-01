<template>
  <!-- 单个感悟卡片：接收外部传递的感悟数据 -->
  <div class="thought-card bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-300">
    <!-- 1. 感悟配图（懒加载+加载失败兜底） -->
    <div class="h-48 bg-gray-100">
      <img 
        :src="thought.cover" 
        :alt="`${thought.time}的感悟配图`"
        class="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        loading="lazy" 
        @error="handleImgError" 
      >
    </div>

    <!-- 2. 感悟内容和时间 -->
    <div class="p-5">
      <!-- 感悟文字（超出3行显示省略号，hover看完整内容） -->
      <p class="text-gray-700 text-sm mb-4 line-clamp-3" :title="thought.content">
        {{ thought.content }}
      </p>

      <!-- 发布时间（居右显示） -->
      <div class="text-right text-gray-500 text-xs">
        {{ thought.time }}
      </div>
    </div>
  </div>
</template>

<script setup>
// 定义外部传递的感悟数据（校验格式，避免传错）
const props = defineProps({
  thought: {
    type: Object,
    required: true,
    validator: (value) => {
      // 确保必须有id、content、cover、time这4个字段
      return (
        'id' in value && typeof value.id === 'number' &&
        'content' in value && typeof value.content === 'string' &&
        'cover' in value && typeof value.cover === 'string' &&
        'time' in value && typeof value.time === 'string'
      )
    }
  }
})

// 图片加载失败时，显示默认图（避免破图）
const handleImgError = (e) => {
  e.target.src = '/leisure/thoughts/default.jpg'; // 默认图路径（后续可自己加）
}
</script>

<style scoped>
/* 适配小屏幕：手机端降低图片高度，避免内容过长 */
@media (max-width: 640px) {
  .h-48 {
    height: 32h;
  }
  .p-5 {
    padding: 1rem;
  }
}
</style>
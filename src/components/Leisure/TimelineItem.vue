<template>
  <div class="timeline-item flex gap-4 mb-8 last:mb-0">
    <div class="timeline-time w-24 flex-shrink-0 text-right">
      <span class="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
        {{ timeline.time }}
      </span>
      <div v-if="!isLast" class="h-full w-0.5 bg-gray-200 mx-auto mt-2"></div>
    </div>
    <div class="timeline-content flex-1 relative">
      <div class="absolute -left-5 top-1 w-3 h-3 bg-blue-500 rounded-full"></div>
      <h3 class="text-lg font-semibold text-gray-800 mb-2">{{ timeline.title }}</h3>
      <p class="text-gray-600 text-sm mb-3">{{ timeline.description }}</p>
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
const props = defineProps({
  timeline: {
    type: Object,
    required: true,
    validator: (value) => {
      return (
        'id' in value && typeof value.id === 'number' &&
        'time' in value && typeof value.time === 'string' &&
        'title' in value && typeof value.title === 'string' &&
        'description' in value && typeof value.description === 'string'
      )
    }
  },
  isLast: {
    type: Boolean,
    default: false
  }
})

const handleImgError = (e) => {
  e.target.src = '/Leisure/timeline/default.jpg';
}
</script>

<style scoped>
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
    display: none;
  }
  .timeline-content {
    margin-top: 1rem;
  }
}
</style>
<template>
  <div class="tech-stack-page max-w-5xl mx-auto px-4 py-8">
    <!-- 页面标题区域（与首页/项目页风格统一） -->
    <div class="text-center mb-12">
      <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-2">我的技术栈</h2>
      <p class="text-gray-500">持续学习迭代，夯实前端技术能力</p>
    </div>

    <!-- 技术分类容器（按分类分组展示） -->
    <div class="space-y-8">
      <!-- 循环渲染技术分类卡片 -->
      <div 
        v-for="(category, cateIdx) in techData.techCategories" 
        :key="cateIdx"
        class="bg-white rounded-xl shadow-sm overflow-hidden"
      >
        <!-- 分类标题栏（带图标区分） -->
        <div class="bg-gray-50 px-6 py-4 border-b flex items-center">
          <span class="text-2xl mr-3">{{ category.icon }}</span>
          <h3 class="text-xl font-semibold text-gray-800">{{ category.categoryName }}</h3>
        </div>

        <!-- 技术列表（响应式网格：移动端1列/平板2列/桌面3列） -->
        <div class="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <!-- 循环调用TechCard组件（传递单个技术数据） -->
          <TechCard 
            v-for="(tech, techIdx) in category.techList" 
            :key="techIdx"
            :tech="tech" 
            class="group"  
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>

import techData from '../content/tech-stack.json'
import TechCard from '../components/tech-stack/TechCard.vue'  // 导入技术卡片组件

// 可选扩展：后续可添加"技术搜索"功能（示例代码，当前注释）
// import { ref, computed } from 'vue'
// const searchValue = ref('')  // 搜索输入框绑定值
// // 按技术名称筛选
// const filteredTechCates = computed(() => {
//   return techData.techCategories.map(cate => ({
//     ...cate,
//     techList: cate.techList.filter(tech => 
//       tech.name.toLowerCase().includes(searchValue.value.toLowerCase())
//     )
//   }))
// })
</script>

<style scoped>
/* 页面基础样式：确保内容区域占满屏幕，避免底部空白 */
.tech-stack-page {
  min-height: calc(100vh - 12rem);  /* 12rem = 导航栏高度 + 标题区高度，适配不同屏幕 */
}

/* 小屏幕适配：调整内边距与间距 */
@media (max-width: 768px) {
  .tech-stack-page {
    padding-top: 2rem;
    padding-bottom: 2rem;
  }
  .grid {
    gap: 4rem;  /* 移动端增大卡片间距，避免拥挤 */
  }
}
</style>
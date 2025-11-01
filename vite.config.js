import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
// export default defineConfig({
//   plugins: [vue()], // 识别Vue组件的核心插件
//   server: {
//     port: 5173, // 启动端口
//     open: true // 自动打开浏览器
//   }
// })
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src') // 确保这行配置存在且正确
    }
  }
})
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
// GitHub Pages serves this repo under /bongthom-clone/.
export default defineConfig({
  plugins: [vue()],
  base: process.env.GITHUB_PAGES ? '/bongthom-clone/' : '/',
})

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// Relative base so the same build works on GitHub Pages (served from /repo-name/)
// and on Vercel/Netlify (served from /). The app has no client-side router.
export default defineConfig({
  base: './',
  plugins: [vue(), tailwindcss()],
})

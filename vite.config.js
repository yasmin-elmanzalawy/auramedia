import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { basePath } from './site.config.js'

export default defineConfig({
  base: basePath,
  plugins: [react()],
})

import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// The kit lives as plain files in public/assets (copied byte for byte from the skill) and is never
// bundled: Vite's own output goes to dist/app, so dist/assets holds only the kit.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    assetsDir: 'app',
  },
})

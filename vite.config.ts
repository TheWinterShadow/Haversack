import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { copyFileSync, existsSync } from 'fs'

// Copy PDF worker to public directory before build
if (!existsSync('public/pdf.worker.min.mjs')) {
  try {
    copyFileSync(
      'node_modules/pdfjs-dist/build/pdf.worker.min.mjs',
      'public/pdf.worker.min.mjs'
    )
  } catch (error) {
    console.warn('Could not copy PDF worker file:', error)
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@/core': path.resolve(__dirname, './src/core'),
      '@/services': path.resolve(__dirname, './src/services'),
      '@/components': path.resolve(__dirname, './src/components'),
      '@/hooks': path.resolve(__dirname, './src/hooks'),
      '@/types': path.resolve(__dirname, './src/types'),
      '@/themes': path.resolve(__dirname, './src/themes'),
      '@/layouts': path.resolve(__dirname, './src/layouts'),
      '@/config': path.resolve(__dirname, './src/config'),
      '@/utils': path.resolve(__dirname, './src/utils'),
    },
  },
})

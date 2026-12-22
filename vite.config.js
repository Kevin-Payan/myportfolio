import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'

// https://vite.dev/config/
// Two pages: the homepage is "Kevin's Room" (three.js game, index.html) and the
// previous React portfolio lives at /cv/ (cv/index.html).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
  build: {
    chunkSizeWarningLimit: 800, // three.js makes the room bundle ~600 kB (160 kB gzipped)
    target: 'es2022', // the room uses top-level await (Safari 15+, Chrome 89+, Firefox 89+)
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        cv: resolve(import.meta.dirname, 'cv/index.html'),
      },
    },
  },
})

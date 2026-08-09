import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  base: '/admin',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    // Forward API calls to the unified backend during Vite dev.
    // The admin console has no standalone serving path; without this,
    // /api/v1/* requests hit the Vite dev server and 404.
    proxy: {
      '/api': 'http://localhost:8080',
    },
  },
})

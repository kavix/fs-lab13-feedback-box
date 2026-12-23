import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    // During development, forward /api requests to the Spring Boot backend
    proxy: {
      '/api': 'http://localhost:8080',
    },
  },
})

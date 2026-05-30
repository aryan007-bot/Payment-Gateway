import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

const requiredEnvVars = ['VITE_API_BASE_URL']

function validateEnv() {
  const missing = requiredEnvVars.filter((key) => !process.env[key] && !process.env[`VITE_${key}`])
  if (missing.length > 0) {
    console.warn(`Missing required env vars: ${missing.join(', ')}. Using defaults.`)
  }
}

validateEnv()

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: process.env.VITE_API_BASE_URL || 'http://localhost:3001',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})

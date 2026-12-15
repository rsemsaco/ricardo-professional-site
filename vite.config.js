import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const localHeaders = {
  'Content-Security-Policy': "script-src 'self' 'unsafe-inline'; connect-src 'self' ws: wss:",
}

export default defineConfig({
  server: { headers: localHeaders },
  preview: { headers: localHeaders },
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || '/',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})

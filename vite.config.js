import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Only the local Vite servers set this header. GitHub Pages serves unchanged GA4 tags.
const localHeaders = { 'Content-Security-Policy': "script-src 'self' 'unsafe-inline'" }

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

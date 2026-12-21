import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/sigma-funnel-plugin/',
  // Loopback only. Never bind the dev server to 0.0.0.0 / `host: true` (CVE-2026-140097).
  server: { port: 3000, host: 'localhost' },
  build: { outDir: 'dist', sourcemap: true }
})

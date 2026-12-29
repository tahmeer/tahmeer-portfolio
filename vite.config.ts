import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Set VITE_BASE to the sub-path when hosting under one (e.g. GitHub Pages).
  base: process.env.VITE_BASE ?? '/',
  plugins: [react(), tailwindcss()],
})

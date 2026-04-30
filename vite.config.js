import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/b-13-a6/',
  build: {
    outDir: 'docs',
  },
  plugins: [react(),
    tailwindcss()
  ],
})

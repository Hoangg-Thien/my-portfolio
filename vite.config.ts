import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// For GitHub Pages at https://<user>.github.io/my-portfolio/ set base to '/my-portfolio/'.
// Vercel (or a custom domain) works with the default '/'.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  base: process.env.VITE_BASE ?? '/',
})

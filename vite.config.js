import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Avoid inheriting unrelated PostCSS configs from parent directories.
  css: {
    postcss: { plugins: [] },
  },
})

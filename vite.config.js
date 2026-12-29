import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // HashRouter keeps route refreshes on GitHub Pages inside the repository URL.
  base: '/Travello/',
})

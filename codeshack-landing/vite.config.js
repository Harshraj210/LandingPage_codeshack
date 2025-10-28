import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// NO 'tailwindcss' import
// NO 'css' block

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
})
import { defineConfig } from 'vite'
import path from "path" // 1. Import the path module
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      // 2. Map the "@" symbol to the "src" folder
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
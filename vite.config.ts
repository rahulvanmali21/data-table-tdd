import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
    tailwindcss()

  ],
  test: {
    globals: true,                // allows `expect` and `test` globally
    environment: 'jsdom',         // simulates browser environment
    setupFiles: './src/setupTests.ts', // optional, for jest-dom
  },
})

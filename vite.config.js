import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
          // Form, email and confetti libraries are left out so they load only
          // with the pages that use them (Contact, Admissions).
        },
      },
    },
  },
})

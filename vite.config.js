import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'framer':       ['framer-motion'],
          'three-core':   ['three'],
          'r3f':          ['@react-three/fiber', '@react-three/drei'],
          'lenis':        ['lenis'],
        },
      },
    },
  },
})

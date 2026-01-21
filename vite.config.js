import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { //Usar Proxy do Vite, para que a API local funcione, por isso o uso do server
    port: 3000,
    proxy: {
      '/health': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
      '/predicao': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
      '/modelo': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
      '/limitacoes': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    }
  }
})

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
const deezerProxy = {
  '/deezer': {
    target: 'https://api.deezer.com',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/deezer/, ''),
  },
}

export default defineConfig({
  plugins: [react()],
  server: {
    // Le chiamate a /deezer/... partono da Vite (server), non dal browser:
    // così niente blocco CORS. /deezer/search?q=x -> https://api.deezer.com/search?q=x
    proxy: deezerProxy,
  },
  preview: { proxy: deezerProxy },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
})

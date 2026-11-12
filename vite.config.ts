import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
    plugins: [react()],
    server: {
        proxy: {
            '/auth': 'http://localhost',
            '/users': 'http://localhost',
            '/devices': 'http://localhost',
            '/monitoring': 'http://localhost',
        },
    },
    build: {
        chunkSizeWarningLimit: 600,
    },
})
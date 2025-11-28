import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        vue(),
        vueJsx(),
        vueDevTools(),
    ],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url))
        },
    },
    server: {
        proxy: {
            // with options:
            // http://localhost:5173/api/bar
            //   -> http://jsonplaceholder.typicode.com/bar
            "/api": {
                target: "https://link-scanner.bettest.site", // або stage-домен
                changeOrigin: true,
                secure: false, // не перевіряй, просто довірся цьому HTTPS  на проді замінить на тру
            },
        },
    },

})

import { nodePolyfills } from 'vite-plugin-node-polyfills';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({
  preview: {
    proxy: {
      '^/game-api/(health|auth/challenge|auth/login|auth/logout|game/state|walk/start|walk/sample|walk/finish|shoe/repair)$': {
        target: process.env.MKT_CLOUD_PREVIEW === '1' ? 'https://mkt-world-spending-server.onrender.com' : 'http://127.0.0.1:8788',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/game-api/, '')
      }
    }
  },
  base: './',
  plugins: [react(), nodePolyfills(), VitePWA({registerType:'prompt', includeAssets:['icon-192.png','icon-512.png'], manifest:{id:'./',name:'MKT WORLD – MOVE TO EARN',short_name:'MKT WORLD',lang:'ja',start_url:'./',scope:'./',display:'standalone',background_color:'#fff5f8',theme_color:'#fff5f8',icons:[{src:'icon-192.png',sizes:'192x192',type:'image/png',purpose:'any'},{src:'icon-512.png',sizes:'512x512',type:'image/png',purpose:'any maskable'}]}, workbox:{
      mode: "development",globPatterns:['**/*.{js,css,html,png,svg,webmanifest}'], globIgnores:['mkt-sakura-2027/**'], navigateFallback:'index.html',
navigateFallbackDenylist:[/^\/game-api(?:\/|$)/],cleanupOutdatedCaches:true}})]
});

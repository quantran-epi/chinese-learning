import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// ponytail: hash router instead of BrowserRouter — GitHub Pages serves /index.html on unknown paths only via a 404 rule, hash routes avoid that rule entirely. Upgrade to BrowserRouter + 404.html copy only if clean URLs matter.
export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? '/',
  build: {
    // ponytail: full HSK1-9 dataset is one 2.4MB precached chunk (~477KB gzip). Split by level only when dictionary search needs level-scoped lazy loading.
    chunkSizeWarningLimit: 3000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('hsk-generated.json')) return 'data'
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom') || id.includes('node_modules/react-router')) return 'react'
        }
      }
    }
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icons/*.svg'],
      manifest: {
        name: 'Hành trình HSK — Học tiếng Trung',
        short_name: 'HSK Journey',
        description: 'Học tiếng Trung từ con số không đến HSK 7-9, offline trên điện thoại.',
        lang: 'vi',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'portrait',
        theme_color: '#ef8fa6',
        background_color: '#fbf8f5',
        icons: [
          { src: 'icons/icon-192.svg', sizes: '192x192', type: 'image/svg+xml', purpose: 'any maskable' },
          { src: 'icons/icon-512.svg', sizes: '512x512', type: 'image/svg+xml', purpose: 'any maskable' }
        ]
      },
      workbox: {
        // Stroke data is fetched on demand: precaching 3000+ character files would make first load heavy.
        globPatterns: ['**/*.{js,css,html,svg,woff2,json}'],
        globIgnores: ['hanzi/*.json'],
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
        runtimeCaching: [{
          urlPattern: /\/hanzi\/[^/]+\.json$/,
          handler: 'CacheFirst',
          options: {
            cacheName: 'hanzi-stroke-data',
            expiration: { maxEntries: 800, maxAgeSeconds: 60 * 60 * 24 * 365 }
          }
        }]
      },
      devOptions: { enabled: false }
    })
  ]
})

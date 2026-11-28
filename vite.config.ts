import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt',
      injectRegister: 'auto',
      includeAssets: ['favicon.svg', 'pwa-192x192.png', 'pwa-512x512.png'],
      manifest: {
        name: 'Offline Flashcards',
        short_name: 'Flashcards',
        description: 'A free, offline-first flashcard application.',
        theme_color: '#153b50',
        background_color: '#f5f7f8',
        display: 'standalone',
        start_url: './#/',
        scope: './',
        orientation: 'any',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        navigateFallback: 'index.html',
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        cleanupOutdatedCaches: true
      }
    })
  ],
  test: {
  environment: 'jsdom',
  setupFiles: './src/test/setup.ts',
  css: true,
  exclude: ['tests/e2e/**', 'node_modules/**', 'dist/**']
}
})

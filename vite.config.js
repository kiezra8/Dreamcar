import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Dreamcar',
        short_name: 'Dreamcar',
        description: 'Premium Car Showroom & Marketplace',
        theme_color: '#0a0a0f',
        background_color: '#0a0a0f',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: 'https://images.unsplash.com/photo-1519245829788-df9b45d7fd2f?w=192&h=192&fit=crop&q=80', sizes: '192x192', type: 'image/jpeg', purpose: 'any maskable' },
          { src: 'https://images.unsplash.com/photo-1519245829788-df9b45d7fd2f?w=512&h=512&fit=crop&q=80', sizes: '512x512', type: 'image/jpeg', purpose: 'any maskable' }
        ]
      }
    })
  ]
})

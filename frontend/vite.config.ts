import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

const siteUrlPlaceholder = '__SITE_URL__'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (env.VITE_SITE_URL || 'https://watchloom.ankitmohanty.in').replace(/\/+$/, '')

  return {
  plugins: [
    react(),
    {
      name: 'html-site-metadata',
      transformIndexHtml(html) {
        return html.replaceAll(siteUrlPlaceholder, siteUrl)
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    host: true,
  },
  }
})

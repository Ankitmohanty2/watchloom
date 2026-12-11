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
        let output = html.replaceAll(siteUrlPlaceholder, siteUrl)
        if (mode === 'vercel' || mode === 'production') {
          output = output
            .replace(/\shref="\/assets\//g, ` href="${siteUrl}/assets/`)
            .replace(/\ssrc="\/assets\//g, ` src="${siteUrl}/assets/`)
        }
        return output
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

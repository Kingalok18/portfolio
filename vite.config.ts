import { copyFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Public address of the site, used for link previews (Open Graph needs full URLs).
// Vercel and Netlify provide it during the build. Elsewhere, set SITE_URL yourself.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = (process.env.SITE_URL || (vercel ? `https://${vercel}` : '') || process.env.URL || '').replace(/\/$/, '')

// GitHub Pages serves the site from /<repository>/, so it needs BASE_PATH=<repository>
const folder = (process.env.BASE_PATH || '').replace(/^\/+|\/+$/g, '')
const base = folder ? `/${folder}/` : '/'

const socialTags = (): Plugin => ({
  name: 'social-tags',
  transformIndexHtml: () =>
    siteUrl
      ? [
          { tag: 'meta', attrs: { property: 'og:image', content: siteUrl + base + 'og.png' }, injectTo: 'head' },
          { tag: 'meta', attrs: { name: 'twitter:image', content: siteUrl + base + 'og.png' }, injectTo: 'head' },
        ]
      : [],
})

// GitHub Pages shows 404.html for addresses such as /resume, so it gets a copy of the app.
const pagesFallback = (): Plugin => ({
  name: 'pages-fallback',
  apply: 'build',
  closeBundle: () => copyFileSync('dist/index.html', 'dist/404.html'),
})

export default defineConfig({
  base,
  // The desktop shortcut opens this port too. MergeMate uses 5173, the Vite default.
  server: { host: '127.0.0.1', port: 5200, strictPort: true },
  plugins: [react(), tailwindcss(), socialTags(), pagesFallback()],
})

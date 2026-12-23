import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), {
    name: 'sitemap-canonicals',
    apply: 'build',
    writeBundle({ dir }) {
      if (!dir) return
      // Serve the correct canonical and social URL even before React starts.
      const html = readFileSync(join(dir, 'index.html'), 'utf8')
        .replace(/<div id="root">[\s\S]*?<\/div>/, '<div id="root"></div>')
      const sitemap = readFileSync(join(dir, 'sitemap.xml'), 'utf8')
      for (const [, location] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
        const url = new URL(location)
        if (url.pathname === '/') continue
        const file = join(dir, url.pathname, 'index.html')
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, html.replaceAll('"https://www.jenial.fr/"', JSON.stringify(url.href)))
      }
    },
  }],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
  build: {
    chunkSizeWarningLimit: 1600,
  },
})

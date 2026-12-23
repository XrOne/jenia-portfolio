import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'

const copy: Record<string, [string, string]> = {
  lang: ['fr-FR', 'en-US'],
  locale: ['fr_FR', 'en_US'],
  role: ['Réalisateur IA', 'AI Filmmaker'],
  description: ['Charles-Henri Marraud des Grottes, réalisateur IA freelance basé en France. R&D et réalisation pour Déclics sur ARTE, outils de cinéma et expériences XR.', 'Portfolio of Charles-Henri Marraud des Grottes, technical artist and creative technologist working across generative image systems, filmmaking tools and XR.'],
  social: ['Réalisation IA, production audiovisuelle et expériences immersives.', 'AI filmmaking, broadcast production workflows, and immersive storytelling.'],
  intro: ['Depuis la France, je travaille à distance sur la réalisation IA, la prévisualisation et les outils de production.', 'I work remotely from France on AI filmmaking, previsualization and production workflows.'],
  credit: ['Pour <a href="https://www.arte.tv/fr/videos/RC-021902/declics/">Déclics sur ARTE</a>, j’ai conçu et piloté toute la R&amp;D IA pendant plus de six mois et réalisé 70 % des plans générés par IA.', 'For <a href="https://www.arte.tv/fr/videos/RC-021902/declics/">Déclics on ARTE</a>, I designed and led the entire AI R&amp;D effort for over six months and created 70% of the AI-generated shots.'],
  contact: ['Missions freelance', 'Freelance enquiries'],
  studio: ['Studio Jenial pour le cinéma et la télévision', 'Studio Jenial for film and TV productions'],
}

function portfolio(html: string, english: boolean) {
  const localized = html.replace(/__([a-z]+)__/g, (_, key: string) => copy[key][english ? 1 : 0])
  const page = english ? localized.replaceAll('"https://www.jenial.fr/"', '"https://www.jenial.fr/en"') : localized
  return page.replace('</head>', `  <link rel="alternate" hreflang="fr" href="https://www.jenial.fr/" />
  <link rel="alternate" hreflang="en" href="https://www.jenial.fr/en" />
  <link rel="alternate" hreflang="x-default" href="https://www.jenial.fr/" />
</head>`)
}

export default defineConfig({
  plugins: [react(), {
    name: 'portfolio-dev',
    apply: 'serve',
    transformIndexHtml(html, ctx) {
      return portfolio(html, /^\/en\/?$/.test(ctx.originalUrl?.split('?')[0] ?? ctx.path))
    },
  }, {
    name: 'sitemap-canonicals',
    apply: 'build',
    writeBundle({ dir }) {
      if (!dir) return
      // Serve the correct canonical and social URL even before React starts.
      const template = readFileSync(join(dir, 'index.html'), 'utf8')
      const french = portfolio(template, false)
      writeFileSync(join(dir, 'index.html'), french)
      const html = french.replace(/ *<link rel="alternate" hreflang=.*\n/g, '')
        .replace(/<div id="root">[\s\S]*?<\/div>/, '<div id="root"></div>')
      const sitemap = readFileSync(join(dir, 'sitemap.xml'), 'utf8')
      for (const [, location] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
        const url = new URL(location)
        if (url.pathname === '/') continue
        const file = join(dir, url.pathname, 'index.html')
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, url.pathname === '/en' ? portfolio(template, true) : html.replaceAll('"https://www.jenial.fr/"', JSON.stringify(url.href)))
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

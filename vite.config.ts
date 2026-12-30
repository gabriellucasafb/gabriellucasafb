import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { previewSlug } from './src/content/preview.ts'

/** No desenvolvimento, os mesmos endereços que scripts/prerender.js monta em dist/ durante a prévia. */
const previewUrls: Plugin = {
  name: 'enderecos-da-previa',
  configureServer({ middlewares }) {
    if (!previewSlug) return
    middlewares.use((request, response, next) => {
      const [path, query] = (request.url ?? '/').split('?')
      if (path === `/${previewSlug}`) {
        response.writeHead(302, { Location: `/${previewSlug}/` }).end()
        return
      }
      let file = path
      if (path === '/' || path === '/en/') file = `/construcao${path}index.html`
      else if (path.startsWith(`/${previewSlug}/`)) file = path.slice(previewSlug.length + 1)
      request.url = query === undefined ? file : `${file}?${query}`
      next()
    })
  },
}

export default defineConfig({
  resolve: { alias: { '@': new URL('./src', import.meta.url).pathname } },
  plugins: [previewUrls, react(), tailwindcss()],
  // O Tailwind entra pelo plugin; sem isso o Vite procura um PostCSS nas pastas acima.
  css: { postcss: {} },
  build: {
    rolldownOptions: {
      input: [
        'index.html',
        // A página 404 é servida pela hospedagem e usa o mesmo CSS do site.
        '404.html',
        'projetos/digigesso/index.html',
        'projetos/vitawork/index.html',
        ...(previewSlug ? ['construcao/index.html', 'construcao/en/index.html'] : []),
      ],
    },
  },
})

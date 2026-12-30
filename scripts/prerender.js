// Grava em dist/ o HTML de cada página, para que o conteúdo apareça sem
// depender de JavaScript (busca, IA, pré-visualização de links), e os arquivos
// lidos por robôs. Tudo sai de src/content, então não há texto para sincronizar.
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises'

const bundle = new URL('../.ssr/', import.meta.url)
const dist = new URL('../dist/', import.meta.url)
const { base, isPreview, llmsFullTxt, llmsTxt, origin, pages, paths, render, renderConstruction, sitemap, structuredData } =
  await import(new URL('entry-server.js', bundle))

async function fill(path, parts) {
  const file = new URL(`.${path}index.html`, dist)
  let html = await readFile(file, 'utf8')
  for (const [marker, content] of Object.entries(parts)) {
    if (!html.includes(marker)) throw new Error(`Marcador ${marker} não encontrado em dist${path}index.html`)
    html = html.replaceAll(marker, () => content)
  }
  await writeFile(file, html)
}

for (const path of paths) {
  const address = base + path.slice(1)
  await fill(path, {
    // Quebra a compilação se o título do HTML for diferente do que está no conteúdo.
    [`<title>${pages[address]}</title>`]: `<title>${pages[address]}</title>`,
    '<!--app-->': render(path),
    '<!--dados-->': isPreview
      ? '<meta name="robots" content="noindex" />'
      : `<script type="application/ld+json">${structuredData(path)}</script>`,
    [`"${origin}${path}"`]: `"${origin}${address}"`,
  })
}

const vercel = await readFile(new URL('../vercel.json', import.meta.url), 'utf8')
if (vercel.includes('"/en/"') !== isPreview) throw new Error('O vercel.json não combina com src/content/preview.ts: ver "Prévia" em DEVELOPMENT.md')

if (isPreview) {
  // O site vai para o endereço reservado, e a tela de construção para a raiz. Nada na raiz cita a prévia.
  const site = new URL(`.${base}`, dist)
  await mkdir(site)
  await rename(new URL('index.html', dist), new URL('index.html', site))
  await rename(new URL('projetos', dist), new URL('projetos', site))
  await fill('/construcao/', { '<!--app-->': renderConstruction('pt-BR') })
  await fill('/construcao/en/', { '<!--app-->': renderConstruction('en') })
  await rename(new URL('construcao/index.html', dist), new URL('index.html', dist))
  await rename(new URL('construcao/en', dist), new URL('en', dist))
  await rm(new URL('construcao', dist), { recursive: true })
  await rm(new URL('resume.pdf', dist))

  const robots = new URL('robots.txt', dist)
  await writeFile(robots, (await readFile(robots, 'utf8')).replace(/^# Resumo para IA.*\n/m, ''))
  await writeFile(new URL('sitemap.xml', dist), sitemap(['/', '/en/']))
} else {
  await Promise.all([
    writeFile(new URL('llms.txt', dist), llmsTxt()),
    writeFile(new URL('llms-full.txt', dist), llmsFullTxt()),
    writeFile(new URL('sitemap.xml', dist), sitemap()),
  ])
}

await rm(bundle, { recursive: true })

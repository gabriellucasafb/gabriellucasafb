import { about, experience } from './content/about'
import { process } from './content/process'
import { featuredProjects, otherProjects } from './content/projects'
import { profiles, site } from './content/site'
import { stack } from './content/stack'

export const origin = 'https://gabriellucasafb.com.br'
const personId = `${origin}/#pessoa`
const siteId = `${origin}/#site`

/** Páginas gravadas em dist/, a partir dos HTML de mesmo caminho. */
export const paths = [
  '/',
  ...featuredProjects.filter(({ caseStudy }) => caseStudy).map(({ slug }) => `/projetos/${slug}/`),
]

/** Dados estruturados (schema.org). Saem do mesmo conteúdo da página, para nunca divergirem dela. */
export function structuredData(path: string) {
  const url = `${origin}${path}`
  const project = featuredProjects.find(({ slug }) => path === `/projetos/${slug}/`)
  const person = {
    '@type': 'Person',
    '@id': personId,
    name: site.name,
    alternateName: 'gabriellucasafb',
    url: `${origin}/`,
  }

  const graph = project
    ? [
        {
          '@type': 'Article',
          '@id': `${url}#case`,
          headline: project.caseStudy?.headline,
          description: project.summary,
          image: `${origin}/og-${project.slug}.png`,
          url,
          mainEntityOfPage: url,
          inLanguage: 'pt-BR',
          author: person,
          isPartOf: { '@id': siteId },
          about: { '@type': 'SoftwareApplication', name: project.name, description: project.summary },
          keywords: project.technologies.join(', '),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: project.name, item: url },
          ],
        },
      ]
    : [
        { '@type': 'WebSite', '@id': siteId, name: site.name, url, inLanguage: 'pt-BR', publisher: { '@id': personId } },
        {
          '@type': 'ProfilePage',
          url,
          inLanguage: 'pt-BR',
          isPartOf: { '@id': siteId },
          mainEntity: {
            ...person,
            jobTitle: 'Engenheiro de software',
            description: about[0],
            email: site.email,
            worksFor: { '@type': 'Organization', name: 'Starke Vision', url: 'https://starkevision.com.br/' },
            address: { '@type': 'PostalAddress', addressLocality: 'Araripina', addressRegion: 'PE', addressCountry: 'BR' },
            knowsAbout: stack.flatMap(({ items }) => items),
            sameAs: profiles.map(({ href }) => href),
          },
        },
      ]

  // O "<" escapado impede que um texto feche a tag <script>.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')
}

const list = (items: string[]) => items.map((item) => `- ${item}`).join('\n')

/** Resumo do site em Markdown para assistentes de IA (llmstxt.org). */
export function llmsTxt() {
  return `# ${site.name}

> ${site.name} é engenheiro de software em ${site.location}, e trabalha na Starke Vision. Faz sistemas de gestão, automação e IA para a indústria e a saúde pública, do levantamento à operação em produção.

${about.join('\n\n')}

Contato: ${site.email}. O site está em português do Brasil.

## Cases

${list(
  featuredProjects
    .filter(({ caseStudy }) => caseStudy)
    .map(({ slug, name, summary, status }) => `[${name}](${origin}/projetos/${slug}/): ${summary} Situação: ${status?.toLowerCase()}.`),
)}

## Páginas

${list([
  `[Início](${origin}/): projetos, experiência, tecnologias e contato.`,
  `[Conteúdo completo em texto](${origin}/llms-full.txt): perfil, projetos e cases em um arquivo só.`,
])}

## Perfis

${list(profiles.map(({ label, href }) => `[${label}](${href})`))}
`
}

/** O conteúdo inteiro do site em um único texto. */
export function llmsFullTxt() {
  const featured = featuredProjects.map(({ slug, name, summary, role, status, period, technologies, problem, audience, contribution, decisions, caseStudy }) =>
    [
      `### ${name}`,
      summary,
      list([
        `Papel: ${role}`,
        `Situação: ${status}`,
        `Período: ${period}`,
        `Tecnologias: ${technologies.join(', ')}`,
        ...(caseStudy ? [`Página: ${origin}/projetos/${slug}/`] : []),
      ]),
      `Problema: ${problem}`,
      `Para quem: ${audience}`,
      `O que Gabriel fez: ${contribution}`,
      ...(decisions ? [`Decisões técnicas:\n\n${list(decisions.map(({ title, reason }) => `${title}: ${reason}`))}`] : []),
      ...(caseStudy
        ? [
            caseStudy.context.paragraphs.join('\n\n'),
            ...caseStudy.decisions.map(
              ({ title, problem, alternative, choice, cost }) =>
                `#### ${title}\n\n${list([`Problema: ${problem}`, ...(alternative ? [`Alternativa: ${alternative}`] : []), `Escolha: ${choice}`, `Custo: ${cost}`])}`,
            ),
            ...caseStudy.sections.map(({ title, paragraphs }) => `#### ${title}\n\n${paragraphs.join('\n\n')}`),
          ]
        : []),
      ...(caseStudy ? [`#### Linha do tempo\n\n${list(caseStudy.timeline.map(({ date, text }) => `${date}: ${text}`))}`] : []),
    ].join('\n\n'),
  )

  return `# ${site.name}: conteúdo completo

> ${site.headline}. Texto integral de ${origin}/, em português do Brasil.

## Sobre

${about.join('\n\n')}

## Como trabalha

${list(process.map(({ title, text }) => `${title}: ${text}`))}

## Projetos principais

${featured.join('\n\n')}

## Outros projetos

${list(otherProjects.map(({ name, summary, role, links }) => `${name} (${role}): ${summary}${links?.demo ? ` ${links.demo}` : ''}`))}

## Experiência

${list(experience.map(({ role, company, period, text }) => `${role}, ${company} (${period}): ${text}`))}

## Tecnologias

${list(stack.map(({ context, items }) => `${context}: ${items.join(', ')}`))}

## Contato

${list([`E-mail: ${site.email}`, ...profiles.map(({ label, href }) => `${label}: ${href}`)])}
`
}

export const sitemap = (addresses = paths) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${addresses.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join('\n')}
</urlset>
`

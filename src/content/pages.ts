import { url } from '@/lib/url'
import { featuredProjects } from './projects'

/** Endereço de cada página do site e o título de cada uma na aba. O build confere se é igual ao do HTML. */
export const pages: Record<string, string> = {
  [url('/')]: 'Gabriel Lucas | Engenheiro de software em Pernambuco',
}
for (const { slug, caseStudy } of featuredProjects) {
  if (caseStudy) pages[url(`/projetos/${slug}/`)] = caseStudy.title
}

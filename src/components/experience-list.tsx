import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { Flame } from '@/components/marca/flame'
import { featuredProjects } from '@/content/projects'
import { url } from '@/lib/url'
import { cn } from '@/lib/utils'

interface Job {
  company: string
  role: string
  period: string
  text: string
  /** Cases que saíram deste trabalho, pelo slug. */
  projects?: string[]
}

/** Os cases do emprego, com a tela de cada um em miniatura. */
function CaseLinks({ slugs }: { slugs: string[] }) {
  return (
    <ul aria-label="Cases deste trabalho" className="mt-5 grid gap-3 sm:grid-cols-2 lg:max-xl:grid-cols-1">
      {featuredProjects
        .filter(({ slug }) => slugs.includes(slug))
        .map(({ slug, name, status, cover }) => (
          <li key={slug}>
            <a
              href={url(`/projetos/${slug}/`)}
              className="group/case flex h-full items-center gap-3 overflow-hidden rounded-lg border bg-card pr-3 transition-shadow hover:border-input hover:shadow-md"
            >
              <span data-capa className="h-20 w-18 shrink-0 self-stretch overflow-hidden bg-linear-to-b from-[#7a45ee] to-[#2c1a5e] px-2 pt-2.5">
                <img src={cover.src} alt="" width={cover.width} height={cover.height} loading="lazy" className="h-auto w-full" />
              </span>
              <span className="min-w-0 grow">
                <span className="block leading-snug font-semibold">{name}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">{status}</span>
              </span>
              <ArrowRight
                aria-hidden
                className="size-4 shrink-0 text-primary transition-transform group-hover/case:translate-x-1"
              />
            </a>
          </li>
        ))}
    </ul>
  )
}

/**
 * Trajetória, do emprego atual ao mais antigo. Cada item aparece uma vez, ao entrar na tela.
 * O destaque é só do atual: foguinho, cor e nome maior. Sem JavaScript ou com movimento reduzido, tudo já vem visível.
 */
export function ExperienceList({ jobs, className }: { jobs: Job[]; className?: string }) {
  const list = useRef<HTMLOListElement>(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const items = [...(list.current?.children ?? [])] as HTMLElement[]
    const seen = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, order) => {
            const item = target as HTMLElement
            // Quem chega junto na tela aparece em sequência.
            item.style.transitionDelay = `${order * 120}ms`
            delete item.dataset.oculto
            seen.unobserve(item)
          })
      },
      { rootMargin: '0px 0px -4% 0px' },
    )
    for (const item of items) {
      // O que já está na tela ou acima dela não some para aparecer de novo.
      if (item.getBoundingClientRect().top < innerHeight) continue
      item.dataset.oculto = ''
      seen.observe(item)
    }
    return () => seen.disconnect()
  }, [])

  return (
    <ol ref={list} className={className}>
      {jobs.map(({ company, role, period, text, projects }, index) => {
        const current = index === 0
        return (
          <li
            key={company}
            className="group/item relative pb-10 pl-14 transition-[opacity,translate] duration-500 ease-out last:pb-0 data-oculto:translate-y-8 data-oculto:opacity-0"
          >
            <span
              aria-hidden
              className={cn(
                'absolute top-2.5 left-[7px] h-full w-0.5 group-last/item:hidden',
                current ? 'bg-linear-to-b from-primary to-border' : 'bg-border',
              )}
            />
            {current ? (
              <>
                <span aria-hidden className="absolute top-[9px] left-4 h-0.5 w-7 bg-primary" />
                <Flame className="absolute -top-6 -left-2 w-8 origin-bottom transition delay-300 duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-data-oculto/item:scale-0" />
              </>
            ) : (
              <span aria-hidden className="absolute top-1 left-0.5 size-3 rounded-full border-2 border-input bg-secondary" />
            )}
            <p className={cn('text-xs', current ? 'font-semibold text-primary' : 'text-muted-foreground')}>{period}</p>
            <h3 className={cn('mt-1', current ? 'titulo-2' : 'text-lg font-semibold')}>{company}</h3>
            <p className={cn('text-sm', current ? 'font-semibold' : 'text-muted-foreground')}>{role}</p>
            <p className={cn('mt-1', current ? 'text-base' : 'text-sm text-muted-foreground')}>{text}</p>
            {projects && <CaseLinks slugs={projects} />}
          </li>
        )
      })}
    </ol>
  )
}

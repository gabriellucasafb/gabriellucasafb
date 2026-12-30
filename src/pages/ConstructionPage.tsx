import { AnimatedMascot } from '@/components/animated-mascot'
import { ExternalLink } from '@/components/external-link'
import { Logo } from '@/components/marca/logo'
import { NeuroNoise } from '@/components/shader/neuro-noise'
import { profiles, site } from '@/content/site'
import { cn } from '@/lib/utils'

export type Locale = 'pt-BR' | 'en'

const languages = [
  { locale: 'pt-BR', label: 'PT', name: 'Português', href: '/' },
  { locale: 'en', label: 'EN', name: 'English', href: '/en/' },
] as const

const texts = {
  'pt-BR': {
    status: 'Em construção',
    title: 'Me acompanhe por aqui por enquanto',
    language: 'Idioma',
    profiles: 'Perfis',
    newTab: 'abre em nova aba',
    background: ['Pausar a animação do fundo', 'Continuar a animação do fundo'],
    mascot: ['Pausar a animação do mascote', 'Continuar a animação do mascote'],
  },
  en: {
    status: 'Coming soon',
    title: 'In the meantime, find me here',
    language: 'Language',
    profiles: 'Profiles',
    newTab: 'opens in a new tab',
    background: ['Pause the background animation', 'Resume the background animation'],
    mascot: ['Pause the mascot animation', 'Resume the mascot animation'],
  },
} as const

/** A raiz do domínio enquanto o site novo está em prévia. Não pode citar nem ligar ao endereço da prévia. */
export function ConstructionPage({ locale }: { locale: Locale }) {
  const text = texts[locale]

  return (
    <div
      data-theme="escuro"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-noite text-foreground [--fundo-logo:var(--color-noite)]"
    >
      <NeuroNoise labels={text.background} />
      {/* Escurece o lado do texto, para ele não perder contraste quando um fio claro passa por trás. */}
      <div aria-hidden className="absolute inset-0 bg-linear-to-r from-black/45 to-transparent" />

      <header className="pagina relative flex h-18 w-full items-center justify-between">
        <Logo className="h-10 w-auto min-[360px]:h-11" />
        <span className="sr-only">{site.name}</span>
        <nav aria-label={text.language}>
          <ul className="flex text-sm font-semibold">
            {languages.map(({ locale: option, label, name, href }) => (
              <li key={option}>
                <a
                  href={href}
                  lang={option}
                  hrefLang={option}
                  aria-label={`${label}, ${name}`}
                  aria-current={option === locale ? 'page' : undefined}
                  className={cn(
                    'grid size-12 place-items-center rounded-md hover:bg-accent',
                    option === locale ? 'text-foreground' : 'text-muted-foreground',
                  )}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="pagina relative grid w-full grow items-center gap-8 pb-20 lg:grid-cols-2 lg:pb-18">
        <div className="pt-8 lg:pt-0">
          <p className="text-sm font-semibold text-primary">{text.status}</p>
          <h1 className="titulo-abertura mt-4 max-w-[14ch]">{text.title}</h1>
          <ul aria-label={text.profiles} className="mt-8 flex flex-wrap gap-3">
            {profiles.map(({ label, href }) => (
              <li key={label}>
                <ExternalLink href={href} variant="secondary" size="lg" newTabLabel={text.newTab}>
                  {label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
        {/* A luz roxa atrás separa o mascote, que é escuro, do fundo. */}
        <div className="relative grid place-items-center">
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-1/2 size-[24rem] -translate-1/2 bg-[radial-gradient(closest-side,#a98af6,#7a45ee_45%,transparent)] lg:size-[42rem]"
          />
          <AnimatedMascot
            drawing="notebook"
            labels={text.mascot}
            className="aspect-square w-full max-w-[17rem] lg:max-w-[27rem]"
          />
        </div>
      </main>
    </div>
  )
}

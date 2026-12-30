import { ExternalLink } from '@/components/external-link'
import { LogoFace } from '@/components/marca/logo'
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
    title: 'Em construção',
    text: 'Me acompanhe por aqui por enquanto',
    language: 'Idioma',
    profiles: 'Perfis',
    newTab: 'abre em nova aba',
    background: ['Pausar a animação do fundo', 'Continuar a animação do fundo'],
  },
  en: {
    title: 'Coming soon',
    text: 'In the meantime, find me here',
    language: 'Language',
    profiles: 'Profiles',
    newTab: 'opens in a new tab',
    background: ['Pause the background animation', 'Resume the background animation'],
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
      {/* Escurece de leve o centro, para o texto não perder contraste quando um fio claro passa por trás. */}
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(38rem_24rem,rgb(0_0_0/0.35)_50%,transparent)]" />

      <header className="pagina relative flex h-18 w-full items-center justify-end">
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

      <main className="pagina relative flex w-full grow flex-col items-center justify-center pt-4 pb-22 text-center">
        <LogoFace className="size-24 lg:size-28" />
        <span className="sr-only">{site.name}</span>
        <h1 className="titulo-1 mt-8">{text.title}</h1>
        <p className="texto-g mt-3">{text.text}</p>
        <ul aria-label={text.profiles} className="mt-8 flex max-w-72 flex-wrap justify-center gap-1 sm:max-w-none">
          {profiles.map(({ label, href }) => (
            <li key={label}>
              <ExternalLink href={href} variant="ghost" newTabLabel={text.newTab}>
                {label}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}

import spin from '@/assets/estampas/estampa-giro.svg'
import { AnimatedMascot } from '@/components/animated-mascot'
import { BadgeList } from '@/components/badge-list'
import { ExperienceList } from '@/components/experience-list'
import { BrandPattern } from '@/components/marca/brand-pattern'
import { Mascot } from '@/components/marca/mascot'
import { Button } from '@/components/ui/button'
import { about, approach, experience } from '@/content/about'
import { site } from '@/content/site'
import { stack } from '@/content/stack'
import { isPreview } from '@/lib/url'
import { cn } from '@/lib/utils'

function Pattern({ src, className }: { src: string; className?: string }) {
  return (
    <div className={cn('relative min-h-56 overflow-hidden bg-roxo-profundo', className)}>
      <img src={src} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
    </div>
  )
}

export function About() {
  const [lead, ...rest] = about

  return (
    <>
      <section id="sobre" aria-labelledby="sobre-titulo" className="pagina py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
          <div>
            <h2 id="sobre-titulo" className="titulo-1">
              Sobre
            </h2>
            <p className="mt-6 text-lg leading-relaxed font-medium">{lead}</p>
            {rest.map((paragraph) => (
              <p key={paragraph} className="mt-4 max-w-[60ch] text-muted-foreground">
                {paragraph}
              </p>
            ))}
            {!isPreview && (
              <Button asChild size="lg" className="mt-8">
                <a href={site.resume}>Abrir currículo</a>
              </Button>
            )}
          </div>
          <div data-theme="claro" className="grid place-items-center rounded-lg bg-lilas-claro p-6">
            <AnimatedMascot drawing="notebook" className="aspect-square w-full max-w-[26rem]" />
          </div>
        </div>

        <ul className="mt-16 grid gap-6 md:grid-cols-3">
          {approach.map((item) => (
            <li key={item.title} className="group overflow-hidden rounded-lg bg-accent text-accent-foreground">
              <div className="flex h-52 items-end justify-center overflow-hidden bg-lilas-claro">
                <Mascot
                  drawing={item.drawing}
                  className="h-44 w-auto translate-y-1 transition-transform duration-200 group-hover:-translate-y-1"
                />
              </div>
              <div className="p-6">
                <h3 className="titulo-3">{item.title}</h3>
                <p className="mt-2 text-sm">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Xadrez de conteúdo e estampa, de ponta a ponta. O recuo acompanha a largura da página. */}
      <section aria-label="Experiência e tecnologias" className="grid bg-secondary lg:grid-cols-2">
        <div className="px-6 py-16 lg:py-24 lg:pr-16 lg:pl-[max(1.5rem,calc((100vw-1200px)/2+1.5rem))]">
          <h2 className="titulo-2">Experiência</h2>
          <ExperienceList jobs={experience} className="mt-10" />
        </div>
        <Pattern src={spin} />
        <BrandPattern drawing="chamas" className="min-h-56 max-lg:order-last" />
        <div
          id="tecnologias"
          className="px-6 py-16 lg:py-24 lg:pr-[max(1.5rem,calc((100vw-1200px)/2+1.5rem))] lg:pl-16"
        >
          <h2 className="titulo-2">Tecnologias</h2>
          <dl className="mt-8 grid gap-6">
            {stack.map((group) => (
              <div key={group.context}>
                <dt className="text-sm font-semibold">{group.context}</dt>
                <dd className="mt-2">
                  <BadgeList label={group.context} items={group.items} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}

import { ArrowRight } from 'lucide-react'
import scratches from '@/assets/capas/riscos.webp'
import { Button } from '@/components/ui/button'
import { featuredProjects, type FeaturedProject } from '@/content/projects'
import { url } from '@/lib/url'
import { cn } from '@/lib/utils'

interface CoverStyle {
  /** Fundo do bloco. */
  className: string
  /** Tamanho e posição do desenho, que sai cortado pela borda de baixo. */
  imageClassName: string
  /** Altura que o desenho ocupa no bloco. */
  stageClassName: string
}

const styles: Record<string, CoverStyle> = {
  digigesso: {
    className: 'bg-linear-to-r from-noite from-35% to-[#5b2ebf]',
    imageClassName: 'w-[min(76%,21rem)] lg:w-[26rem]',
    stageClassName: 'h-[24rem] sm:h-[30rem] lg:h-[34rem] lg:w-[34rem]',
  },
  vitawork: {
    className: 'bg-linear-to-b from-[#5b2ebf] to-[#2c1a5e]',
    imageClassName: 'w-[min(66%,18rem)] lg:w-[20rem]',
    stageClassName: 'h-[24rem] sm:h-[28rem]',
  },
  orb: {
    className: 'bg-linear-to-b from-[#111111] to-[#2c1a5e]',
    imageClassName: 'w-[118%] max-w-none lg:w-[50rem]',
    stageClassName: 'h-[15rem] sm:h-[28rem]',
  },
}

/** Capa de ponta a ponta: uma frase, o nome e uma imagem. O resto fica no case. */
function ProjectCover({ project, wide }: { project: FeaturedProject; wide?: boolean }) {
  const { slug, name, hook, status, cover, caseStudy } = project
  const { className, imageClassName, stageClassName } = styles[slug]

  return (
    <article
      id={slug}
      data-projeto={slug}
      aria-labelledby={`${slug}-titulo`}
      className={cn('group/capa relative isolate overflow-hidden', wide && 'lg:col-span-2', className)}
    >
      {slug === 'digigesso' && (
        // Os riscos vêm da foto da placa de gesso em que a produção era anotada.
        <img
          src={scratches}
          alt=""
          width={960}
          height={808}
          loading="lazy"
          className="absolute inset-y-0 right-0 -z-10 h-full w-full mask-l-from-40% object-cover opacity-45 lg:w-3/4"
        />
      )}
      <div
        className={cn(
          'flex h-full flex-col gap-12 pt-14 lg:pt-20',
          wide ? 'pagina lg:flex-row lg:gap-8' : 'px-6 lg:px-16 lg:group-even/capa:recuo-esquerdo',
        )}
      >
        <div className={cn(wide ? 'lg:flex-1 lg:self-center lg:pb-20' : 'lg:min-h-[15rem]')}>
          <p className="text-sm font-semibold text-lilas-claro">
            {name} <span className="font-normal">/ {status}</span>
          </p>
          <h3 id={`${slug}-titulo`} className={cn('mt-4', wide ? 'titulo-abertura max-w-[15ch]' : 'titulo-1 max-w-[18ch]')}>
            {hook}
          </h3>
          {caseStudy && (
            <Button asChild size="lg" className="mt-8 after:absolute after:inset-0">
              <a href={url(`/projetos/${slug}/`)}>
                Ver o case<span className="sr-only"> do {name}</span>
                <ArrowRight aria-hidden className="transition-transform group-hover/capa:translate-x-1" />
              </a>
            </Button>
          )}
        </div>
        <div className={cn('mt-auto flex justify-center', stageClassName)}>
          {/* O corte de baixo vai junto com a capa na transição para o case. */}
          <div
            data-capa
            className={cn(
              'pointer-events-none h-full shrink-0 [clip-path:inset(-100px_-100px_0)]',
              imageClassName,
            )}
          >
            <img
              src={cover.src}
              alt={cover.alt}
              width={cover.width}
              height={cover.height}
              loading="lazy"
              className="h-auto w-full drop-shadow-[0_30px_40px_rgb(0_0_0/0.45)] transition-transform duration-500 ease-out group-hover/capa:-translate-y-3"
            />
          </div>
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <section id="projetos" aria-labelledby="projetos-titulo" data-theme="escuro" className="bg-noite text-white">
      <div className="pagina py-12 lg:py-14">
        <h2 id="projetos-titulo" className="letreiro text-[min(11vw,5rem)]">
          Projetos
        </h2>
        <p className="mt-4 text-lg font-semibold text-(--lilas)">Todo monstro tem um tamanho real.</p>
      </div>
      <div className="grid lg:grid-cols-2">
        {featuredProjects.map((project, index) => (
          <ProjectCover key={project.slug} project={project} wide={index === 0} />
        ))}
      </div>
      <p className="pagina py-5 text-xs text-muted-foreground">
        Telas do DigiGesso e do VitaWork redesenhadas para o portfólio, com dados fictícios.
      </p>
    </section>
  )
}

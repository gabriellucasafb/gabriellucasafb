import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Fragment } from 'react'
import { Architecture } from '@/components/architecture'
import { BadgeList } from '@/components/badge-list'
import { CaseIndex } from '@/components/case-index'
import { ProjectScene } from '@/components/project-scene'
import { ProjectFigure } from '@/components/project-figure'
import { Timeline, TimelineItem } from '@/components/timeline'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { featuredProjects, type CaseDecision, type CaseStudy, type FeaturedProject } from '@/content/projects'
import { url } from '@/lib/url'
import { cn } from '@/lib/utils'

const slugify = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')

/** O raciocínio de uma decisão, sempre na mesma ordem. */
function Decision({ decision }: { decision: CaseDecision }) {
  const steps = [
    ['Problema', decision.problem],
    ['Alternativa', decision.alternative],
    ['Escolha', decision.choice],
    ['Custo', decision.cost],
  ].filter(([, text]) => text)

  return (
    <section id={slugify(decision.title)} className="mt-10 border-t pt-8">
      <h3 className="titulo-3">{decision.title}</h3>
      <div className={decision.image && 'grid items-start gap-x-10 gap-y-6 md:grid-cols-[1fr_16rem]'}>
        <dl className="mt-5 grid max-w-[68ch] gap-x-6 gap-y-1 sm:grid-cols-[6rem_1fr] sm:gap-y-4">
          {steps.map(([label, text]) => (
            <Fragment key={label}>
              <dt className="text-sm leading-6 font-semibold text-primary max-sm:not-first:mt-3">{label}</dt>
              <dd className={cn(label === 'Escolha' && 'font-semibold')}>{text}</dd>
            </Fragment>
          ))}
        </dl>
        {decision.image && <ProjectFigure image={decision.image} className="mt-5" />}
      </div>
    </section>
  )
}

function Section({ title, paragraphs, image }: CaseStudy['sections'][number]) {
  return (
    <section id={slugify(title)} className="mt-16 first:mt-0">
      <h2 className="titulo-2">{title}</h2>
      <div className={image && 'grid items-start gap-x-10 gap-y-6 md:grid-cols-[1fr_16rem]'}>
        <div className="max-w-[62ch]">
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-4">
              {paragraph}
            </p>
          ))}
        </div>
        {image && <ProjectFigure image={image} className="mt-4" />}
      </div>
    </section>
  )
}

interface CaseStudyPageProps {
  project: FeaturedProject
  study: CaseStudy
}

export function CaseStudyPage({ project, study }: CaseStudyPageProps) {
  const next = featuredProjects.find((other) => other.caseStudy && other.slug !== project.slug)
  const index = ['Contexto', ...[...study.decisions, ...study.sections].map(({ title }) => title), 'Linha do tempo'].map(
    (title) => ({ id: slugify(title), title }),
  )

  return (
    <article>
      <header data-theme="escuro" className="relative isolate overflow-hidden bg-noite text-foreground">
        <div className="pagina py-10 lg:flex lg:min-h-[30rem] lg:items-center lg:py-16">
          <div className="lg:max-w-[54%]">
            <Button asChild variant="ghost" className="-ml-4">
              <a href={url('/#projetos')}>
                <ArrowLeft aria-hidden />
                Projetos
              </a>
            </Button>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.status && <Badge>{project.status}</Badge>}
              <Badge variant="outline">{project.role}</Badge>
            </div>
            <h1 className="titulo-1 mt-4">{project.name}</h1>
            <p className="texto-g mt-4 max-w-[34rem]">{study.headline}</p>
            <BadgeList label="Tecnologias" items={project.technologies} className="mt-8" />
          </div>
        </div>
        {/* Em tela larga, a cena ocupa o lado direito, longe do texto. */}
        <ProjectScene project={project} className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-[42%]" />
      </header>

      <div className="pagina grid gap-x-16 py-12 lg:grid-cols-[14rem_1fr] lg:py-20">
        <CaseIndex items={index} className="sticky top-26 hidden self-start lg:block" />

        <div className="min-w-0">
          <Section title="Contexto" {...study.context} />

          {project.architecture && (
            <div className="mt-16">
              <Architecture data={project.architecture} />
            </div>
          )}

          <section id="decisoes-tecnicas" className="mt-16">
            <h2 className="titulo-2">Decisões técnicas</h2>
            {study.decisions.map((decision) => (
              <Decision key={decision.title} decision={decision} />
            ))}
          </section>

          {/* A parte lisa da estampa fica à esquerda, onde entra o texto. */}
          <div
            data-theme="escuro"
            className="relative mt-16 overflow-hidden rounded-lg bg-noite text-foreground sm:flex sm:min-h-72 sm:items-center"
          >
            <p className="titulo-2 relative z-10 p-6 sm:max-w-[54%] sm:p-10">{study.highlight.text}</p>
            <img
              src={study.highlight.pattern}
              alt=""
              loading="lazy"
              width={1920}
              height={1080}
              className="h-40 w-full object-cover object-right-bottom max-sm:mask-t-from-60% sm:absolute sm:mask-l-from-60% sm:inset-y-0 sm:right-0 sm:h-full sm:w-auto"
            />
          </div>

          {study.sections.map((section) => (
            <Section key={section.title} {...section} />
          ))}

          <section id="linha-do-tempo" className="mt-16">
            <h2 className="titulo-2">Linha do tempo</h2>
            <Timeline className="mt-6">
              {study.timeline.map((event) => (
                <TimelineItem key={event.date}>
                  <div className="grid gap-x-6 sm:grid-cols-[6rem_1fr]">
                    <span className="text-sm font-semibold">{event.date}</span>
                    <span>{event.text}</span>
                  </div>
                </TimelineItem>
              ))}
            </Timeline>
          </section>

          {next && (
            <a
              href={url(`/projetos/${next.slug}/`)}
              className="group mt-20 grid overflow-hidden rounded-lg border bg-card transition-shadow hover:border-input hover:shadow-md sm:grid-cols-[1fr_14rem]"
            >
              <span className="p-6 sm:p-8">
                <span className="block text-sm font-semibold text-primary">Próximo case</span>
                <span className="titulo-2 mt-1 flex items-center gap-3">
                  {next.name}
                  <ArrowRight aria-hidden className="size-6 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="mt-2 block text-muted-foreground">{next.summary}</span>
              </span>
              <img src={next.pattern} alt="" loading="lazy" className="h-32 w-full bg-roxo-profundo object-cover sm:h-full" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

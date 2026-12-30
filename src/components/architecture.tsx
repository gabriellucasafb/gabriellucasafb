import { ArrowLeftRight } from 'lucide-react'
import { Fragment, useState } from 'react'
import { Button } from '@/components/ui/button'
import type {
  Architecture as ArchitectureData,
  ArchitectureLayout,
  ArchitectureNode,
  ArchitectureRows,
} from '@/content/projects'
import { cn } from '@/lib/utils'

function Node({ node, className }: { node: ArchitectureNode; className?: string }) {
  const Icon = node.icon

  return (
    <li className={cn('flex flex-1 gap-3 rounded-lg border bg-secondary p-4', className)}>
      <span className="grid size-10 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground">
        <Icon aria-hidden className="size-5" />
      </span>
      <div className="min-w-0">
        <p className="text-base leading-snug font-bold">{node.title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{node.text}</p>
        {node.parts && (
          <ul aria-label="Tecnologias" className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold text-primary">
            {node.parts.map((part) => (
              <li key={part}>{part}</li>
            ))}
          </ul>
        )}
      </div>
    </li>
  )
}

function Link({ label }: { label: string }) {
  return (
    <div className="flex shrink-0 items-center gap-3 py-2 pl-7 text-xs font-semibold text-primary xl:w-20 xl:flex-col xl:justify-center xl:gap-2 xl:p-0 xl:text-center">
      <span aria-hidden className="ligacao" />
      <span className="flex items-center gap-2 xl:flex-col">
        <ArrowLeftRight aria-hidden className="size-4 rotate-90 xl:rotate-0" />
        {label}
      </span>
    </div>
  )
}

function Layout({ columns, links }: ArchitectureLayout) {
  return (
    <div className="flex flex-col xl:flex-row xl:items-stretch">
      {columns.map(({ label, nodes }, index) => (
        <Fragment key={label}>
          {index > 0 && <Link label={links[index - 1]} />}
          <div className="flex min-w-0 flex-1 flex-col">
            <p className="mb-3 text-xs font-semibold text-muted-foreground">{label}</p>
            <ul className="flex grow flex-col gap-3 sm:max-xl:flex-row">
              {nodes.map((node) => (
                <Node key={node.title} node={node} className="xl:flex-col" />
              ))}
            </ul>
          </div>
        </Fragment>
      ))}
    </div>
  )
}

/** Camadas de cima para baixo. A camada em destaque ganha moldura e fundo roxo. */
function Rows({ rows, links }: ArchitectureRows) {
  return (
    <div>
      {rows.map(({ label, nodes, main }, index) => (
        <Fragment key={label}>
          {index > 0 && (
            <div className="flex items-center gap-3 py-2 pl-7 text-xs font-semibold text-primary">
              <span aria-hidden className="ligacao-vertical" />
              {links[index - 1]}
            </div>
          )}
          <div className={cn(main && 'rounded-lg border-2 border-primary bg-roxo-profundo p-3 sm:p-4')}>
            <p className={cn('mb-3 font-semibold', main ? 'text-sm text-primary' : 'text-xs text-muted-foreground')}>{label}</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {nodes.map((node) => (
                <Node key={node.title} node={node} />
              ))}
            </ul>
          </div>
        </Fragment>
      ))}
    </div>
  )
}

/** Mostra por onde o dado passa. Quando a arquitetura mudou no projeto, um botão troca de fase. */
export function Architecture({ data }: { data: ArchitectureData }) {
  const phases = 'phases' in data ? data.phases : []
  const [current, setCurrent] = useState(phases.length - 1)
  const phase = phases[current]

  return (
    <figure data-theme="escuro" className="rounded-lg bg-noite p-4 text-foreground sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <figcaption className="titulo-3">{data.title}</figcaption>
        {phase && (
          <div role="group" aria-label="Fase do projeto" className="flex gap-1 rounded-lg bg-secondary p-1 max-sm:w-full">
            {phases.map(({ label }, index) => (
              <Button
                key={label}
                size="sm"
                className="max-sm:h-auto max-sm:min-h-11 max-sm:flex-1 max-sm:whitespace-normal"
                variant={index === current ? 'default' : 'ghost'}
                aria-pressed={index === current}
                onClick={() => setCurrent(index)}
              >
                {label}
              </Button>
            ))}
          </div>
        )}
      </div>

      {'phases' in data ? (
        <>
          <div className={cn('mt-6 rounded-lg border-2 p-3 sm:p-4', phase.sameNetwork ? 'border-primary bg-roxo-profundo' : 'border-dashed')}>
            <p className="mb-3 text-sm font-semibold text-primary">{phase.place}</p>
            <Layout columns={phase.columns} links={phase.links} />
          </div>
          <p role="status" className="mt-6 min-h-12 text-sm sm:min-h-0">
            {phase.note}
          </p>
        </>
      ) : (
        <div className="mt-6">
          {'rows' in data ? <Rows {...data} /> : <Layout columns={data.columns} links={data.links} />}
        </div>
      )}
    </figure>
  )
}

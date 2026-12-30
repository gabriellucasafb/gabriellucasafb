import crown from '@/assets/estampas/estampa-coroa-quadrada.avif'
import teeth from '@/assets/estampas/estampa-dentes-quadrada.svg'
import scales from '@/assets/estampas/estampa-escalas-quadrada.svg'
import mosaic from '@/assets/estampas/estampa-mosaico-quadrada.svg'
import swirl from '@/assets/estampas/estampa-redemoinho-quadrada.svg'
import smiles from '@/assets/estampas/estampa-sorriso.svg'
import { AnimatedMascot } from '@/components/animated-mascot'
import { ExternalLink } from '@/components/external-link'
import { PatternTile } from '@/components/pattern-tile'
import { otherProjects } from '@/content/projects'

const firstTile = [mosaic, scales, smiles]
const secondTile = [crown, teeth, swirl]

export function OtherProjects() {
  const cards = otherProjects.map(({ slug, name, summary, role, status, technologies, links, screen }) => (
    <li key={slug} className="flex flex-col overflow-hidden rounded-lg border bg-card">
      {screen && (
        <img
          src={screen}
          alt=""
          width={800}
          height={450}
          loading="lazy"
          className="aspect-video w-full border-b bg-roxo-profundo object-cover"
        />
      )}
      <div className="flex grow flex-col p-6">
        <p className="text-xs text-muted-foreground">{status ? `${role}, ${status.toLowerCase()}` : role}</p>
        <h3 className="titulo-3 mt-1">{name}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{summary}</p>
        <p className="mt-4 text-xs font-medium">{technologies.join(', ')}</p>
        {links && (
          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            {links.demo && (
              <ExternalLink href={links.demo} variant="outline" size="sm">
                Visitar<span className="sr-only"> {name}</span>
              </ExternalLink>
            )}
            {links.repository && (
              <ExternalLink href={links.repository} variant="ghost" size="sm">
                Código<span className="sr-only"> de {name}</span>
              </ExternalLink>
            )}
          </div>
        )}
      </div>
    </li>
  ))
  // Duas estampas completam a grade de doze quadros.
  cards.splice(
    2,
    0,
    <li key="estampa-1">
      <PatternTile patterns={firstTile} />
    </li>,
  )
  cards.splice(
    5,
    0,
    <li key="estampa-2">
      <PatternTile patterns={secondTile} />
    </li>,
  )

  return (
    <section aria-labelledby="outros-titulo" className="bg-secondary">
      <div className="pagina py-16 lg:py-24">
        <div className="flex items-end justify-between gap-4">
          <h2 id="outros-titulo" className="titulo-1 mb-10">
            Outros projetos
          </h2>
          {/* Deitado sobre a borda do primeiro cartão da direita. */}
          <AnimatedMascot
            drawing="deitado"
            className="z-10 -mb-2 h-24 shrink-0 sm:mr-6 sm:h-36"
            buttonClassName="right-full bottom-3 max-sm:right-auto max-sm:bottom-full max-sm:left-0"
          />
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{cards}</ul>
      </div>
      <img src={smiles} alt="" loading="lazy" className="h-32 w-full bg-roxo-profundo object-cover lg:h-44" />
    </section>
  )
}

import { NeuroNoise } from '@/components/shader/neuro-noise'
import { Button } from '@/components/ui/button'
import { site } from '@/content/site'

/** Só a frase e um botão. O cabeçalho passa por cima, por isso a margem negativa da altura dele. */
export function Hero() {
  return (
    <section
      aria-labelledby="titulo"
      data-theme="escuro"
      className="relative -mt-18 flex min-h-svh items-center overflow-hidden bg-noite text-foreground"
    >
      <NeuroNoise />
      <div className="pagina relative py-28 text-center">
        <h1 id="titulo" className="titulo-abertura mx-auto max-w-[26ch]">
          {site.headline}
        </h1>
        <Button asChild size="lg" className="mt-8">
          <a href="#projetos">Ver projetos</a>
        </Button>
      </div>
    </section>
  )
}

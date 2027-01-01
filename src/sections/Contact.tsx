import { useState } from 'react'
import crowd from '@/assets/estampas/estampa-multidao.svg'
import { CopyEmail } from '@/components/copy-email'
import { ExternalLink } from '@/components/external-link'
import { Logo } from '@/components/marca/logo'
import { MascotReaction, type MascotDrawing } from '@/components/marca/mascot'
import { NeuroNoise } from '@/components/shader/neuro-noise'
import { Button } from '@/components/ui/button'
import { profiles, site } from '@/content/site'

interface ContactProps {
  /** Pose de espera. */
  pose: MascotDrawing
}

export function Contact({ pose }: ContactProps) {
  const [reaction, setReaction] = useState<MascotDrawing | null>(null)

  return (
    <>
      <section
        id="contato"
        aria-labelledby="contato-titulo"
        data-theme="escuro"
        className="relative overflow-hidden bg-noite text-foreground"
      >
        <NeuroNoise />
        {/* Escurece atrás do texto, para ele não perder contraste quando um fio claro passa. No celular, o texto ocupa a largura toda. */}
        <div aria-hidden className="absolute inset-0 bg-linear-to-r from-black/45 to-black/45 lg:to-transparent" />
        <div className="pagina relative lg:grid lg:min-h-[36rem] lg:grid-cols-2">
          <div className="relative z-10 flex flex-col justify-center py-16 lg:py-24">
            <h2 id="contato-titulo" className="titulo-1">
              Tem um problema que parece grande demais?
            </h2>
            <p className="texto-g mt-4 max-w-[27rem]">
              Me conte como ele aparece no seu dia. Também respondo sobre vagas e pesquisas.
            </p>
            <p className="mt-8 text-[clamp(1.0625rem,4.6vw,1.75rem)] font-bold tracking-tight">{site.email}</p>
            <div className="mt-6 flex flex-wrap gap-4 [--input:var(--texto)]">
              <Button asChild size="lg">
                <a
                  href={`mailto:${site.email}`}
                  onMouseEnter={() => setReaction('joia')}
                  onMouseLeave={() => setReaction(null)}
                  onFocus={() => setReaction('joia')}
                  onBlur={() => setReaction(null)}
                >
                  Escrever e-mail
                </a>
              </Button>
              <CopyEmail onResult={(copied) => setReaction(copied ? 'comemorando' : 'rosto-grito')} />
            </div>
          </div>
          {/* Só no computador: no celular, a seção fica com o texto. A luz roxa separa o mascote, que é escuro, do fundo. */}
          <div className="relative hidden lg:block">
            <div
              aria-hidden
              className="pointer-events-none absolute top-[56%] left-[62%] size-[46rem] -translate-1/2 bg-[radial-gradient(closest-side,#a98af6,#7a45ee_45%,transparent)]"
            />
            <div className="absolute bottom-0 left-[62%] h-[80%]">
              <MascotReaction
                drawings={[pose, 'joia', 'comemorando', 'rosto-grito']}
                current={reaction ?? pose}
              />
            </div>
          </div>
        </div>
      </section>

      <footer data-theme="escuro" className="bg-noite text-foreground [--fundo-logo:var(--color-noite)]">
        <div className="pagina flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <Logo className="h-12 w-auto" />
            <p className="mt-3 text-xs text-muted-foreground">
              {site.role}. {site.location}.
            </p>
          </div>
          <ul aria-label="Perfis" className="-mx-3 flex flex-wrap">
            {profiles.map((profile) => (
              <li key={profile.label}>
                <ExternalLink href={profile.href} variant="ghost">
                  {profile.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
        <img src={crowd} alt="" loading="lazy" width={1920} height={1080} className="h-48 w-full bg-roxo-profundo object-cover object-bottom lg:h-72" />
      </footer>
    </>
  )
}

import acenando from '@/assets/mascote/acenando.svg'
import andando from '@/assets/mascote/andando.svg'
import apontando from '@/assets/mascote/apontando.svg'
import bracosCruzados from '@/assets/mascote/bracos-cruzados.svg'
import cafe from '@/assets/mascote/cafe.svg'
import comemorando from '@/assets/mascote/comemorando.svg'
import deitado from '@/assets/mascote/deitado.svg'
import joia from '@/assets/mascote/joia.svg'
import pulando from '@/assets/mascote/pulando.svg'
import rostoGrito from '@/assets/mascote/rosto-grito.svg'
import sentado from '@/assets/mascote/sentado.svg'
import { cn } from '@/lib/utils'

/** Desenhos oficiais do mascote: src, largura e altura. Não espelhar nem recolorir. */
const drawings = {
  acenando: [acenando, 360, 450],
  andando: [andando, 376, 500],
  apontando: [apontando, 466, 453],
  'bracos-cruzados': [bracosCruzados, 518, 702],
  cafe: [cafe, 414, 516],
  comemorando: [comemorando, 411, 502],
  deitado: [deitado, 538, 434],
  joia: [joia, 368, 448],
  pulando: [pulando, 435, 464],
  'rosto-grito': [rostoGrito, 506, 340],
  sentado: [sentado, 369, 434],
} as const

export type MascotDrawing = keyof typeof drawings

interface MascotProps {
  drawing: MascotDrawing
  className?: string
  loading?: 'lazy' | 'eager'
}

/** O mascote é decorativo: o texto ao lado já diz o que importa. */
export function Mascot({ drawing, className, loading = 'lazy' }: MascotProps) {
  const [src, width, height] = drawings[drawing]
  return <img src={src} alt="" width={width} height={height} loading={loading} className={className} />
}

interface MascotReactionProps {
  /** Todas as poses possíveis. Ficam carregadas para a troca ser imediata. */
  drawings: readonly MascotDrawing[]
  current: MascotDrawing
}

/** Troca de pose conforme o que a pessoa faz. O bloco em volta define a altura. */
export function MascotReaction({ drawings: options, current }: MascotReactionProps) {
  return options.map((option) => {
    const [src, width, height] = drawings[option]
    return (
      <img
        key={option}
        src={src}
        alt=""
        width={width}
        height={height}
        loading="lazy"
        fetchPriority={option === current ? 'auto' : 'low'}
        className={cn(
          'absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2',
          option === current ? 'pose-ativa' : 'invisible',
        )}
      />
    )
  })
}

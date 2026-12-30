import { cn } from '@/lib/utils'

const patterns = {
  rostos: { escura: 'estampa-rostos', clara: 'estampa-rostos-clara' },
  chamas: { escura: 'estampa-chamas', clara: 'estampa-chamas-clara' },
} as const

interface BrandPatternProps {
  drawing?: keyof typeof patterns
  tone?: 'escura' | 'clara'
  className?: string
}

/** Estampa da marca: um desenho só, pequeno, em xadrez e com muito respiro. Uma por bloco. */
export function BrandPattern({ drawing = 'rostos', tone = 'escura', className }: BrandPatternProps) {
  return <div aria-hidden className={cn(patterns[drawing][tone], className)} />
}

import { useEffect, useRef, type ReactNode } from 'react'
import { followReading } from '@/lib/reading-point'

/** Distância do topo do item ao centro da bolinha. Acompanha o `top-0.5` e o `size-4` dela. */
const DOT_CENTER = 10

/**
 * Lista em que a linha acende conforme a rolagem e liga um item ao outro. Subindo a tela, ela apaga.
 * Sem JavaScript ou com movimento reduzido, aparece inteira acesa.
 */
export function Timeline({ className, children }: { className?: string; children: ReactNode }) {
  const list = useRef<HTMLOListElement>(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const items = [...(list.current?.children ?? [])] as HTMLElement[]

    return followReading(0.62, (point) => {
      const boxes = items.map((item) => item.getBoundingClientRect())
      items.forEach((item, index) => {
        const { top, height } = boxes[index]
        const progress = Math.min(1, Math.max(0, (point - top - DOT_CENTER) / height))
        item.style.setProperty('--avanco', String(progress))
        item.dataset.aceso = String(progress > 0)
        item.dataset.ponta = String(progress > 0 && progress < 1)
      })
    })
  }, [])

  return (
    <ol ref={list} className={className}>
      {children}
    </ol>
  )
}

export function TimelineItem({ children }: { children: ReactNode }) {
  return (
    <li className="group/item relative pb-8 pl-8 last:pb-0">
      <span aria-hidden className="absolute top-2.5 left-[7px] h-full w-0.5 bg-border group-last/item:hidden">
        <span className="trilha block size-full bg-primary" />
        <span className="ponta" />
      </span>
      <span
        aria-hidden
        className="bolinha absolute top-0.5 left-0 size-4 rounded-full border-2 border-primary bg-primary transition-colors duration-200 group-data-[aceso=false]/item:border-input group-data-[aceso=false]/item:bg-background"
      />
      <div className="transition-colors duration-300 group-data-[aceso=false]/item:text-muted-foreground">{children}</div>
    </li>
  )
}

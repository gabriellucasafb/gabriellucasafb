import { useEffect, useRef, useState } from 'react'
import { followReading } from '@/lib/reading-point'
import { cn } from '@/lib/utils'

/** Índice lateral do case. A linha desce até a seção que está sendo lida. */
export function CaseIndex({ items, className }: { items: { id: string; title: string }[]; className?: string }) {
  const [active, setActive] = useState(-1)
  const list = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const links = [...(list.current?.querySelectorAll('a') ?? [])]
    const sections = links.map((link) => document.getElementById(link.hash.slice(1)))

    return followReading(0.3, (point) => {
      const reached = sections.findLastIndex((section) => section && section.getBoundingClientRect().top <= point)
      const link = links[reached]
      list.current?.style.setProperty('--avanco', `${link ? link.offsetTop + link.offsetHeight : 0}px`)
      setActive(reached)
    })
  }, [])

  return (
    <nav aria-label="Neste case" className={className}>
      <p className="text-xs font-semibold text-muted-foreground">Neste case</p>
      <ul ref={list} className="relative mt-3 pl-0.5">
        <li aria-hidden className="absolute inset-y-0 left-0 w-0.5 bg-border">
          <span className="block h-(--avanco) bg-primary transition-[height] duration-300 ease-out" />
        </li>
        {items.map(({ id, title }, index) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={index === active ? 'location' : undefined}
              className={cn(
                'block py-1.5 pl-4 text-sm transition-colors hover:text-primary',
                index === active ? 'text-primary' : index > active && 'text-muted-foreground',
              )}
            >
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

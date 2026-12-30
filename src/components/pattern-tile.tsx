import { RefreshCw } from 'lucide-react'
import { useState } from 'react'

/** Quadro da grade só com estampa. Ao tocar, mostra a próxima. */
export function PatternTile({ patterns }: { patterns: string[] }) {
  const [index, setIndex] = useState(0)

  return (
    <button
      type="button"
      aria-label="Trocar a estampa"
      onClick={() => setIndex((index + 1) % patterns.length)}
      className="group relative size-full min-h-56 cursor-pointer overflow-hidden rounded-lg bg-roxo-profundo outline-hidden focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <img
        key={index}
        src={patterns[index]}
        alt=""
        loading="lazy"
        className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-md bg-white text-[#111]">
        <RefreshCw aria-hidden className="size-4 transition-transform duration-300 group-hover:rotate-90" />
      </span>
    </button>
  )
}

import type { FeaturedProject } from '@/content/projects'
import { cn } from '@/lib/utils'

/** Lado direito da abertura do case: a capa do projeto sobre a estampa dele, cortada pela borda de baixo. */
export function ProjectScene({ project, className }: { project: FeaturedProject; className?: string }) {
  const { cover, pattern } = project

  return (
    <div className={cn('relative isolate flex h-96 justify-center overflow-hidden bg-noite pt-10 lg:h-auto', className)}>
      <img src={pattern} alt="" className="absolute inset-0 -z-10 size-full object-cover" />
      <div
        data-capa
        className={cn(
          'h-full shrink-0 [clip-path:inset(-100px_-100px_0)]',
          cover.width > cover.height ? 'w-[130%]' : 'w-68 lg:w-80',
        )}
      >
        <img
          src={cover.src}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          className="h-auto w-full drop-shadow-[0_30px_40px_rgb(0_0_0/0.45)]"
        />
      </div>
    </div>
  )
}

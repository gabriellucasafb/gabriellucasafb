import type { ProjectImage } from '@/content/projects'
import { cn } from '@/lib/utils'

const themeClass = { claro: 'escuro:hidden', escuro: 'hidden escuro:block' }

interface ProjectFigureProps {
  image: ProjectImage
  sizes?: string
  className?: string
}

export function ProjectFigure({ image, sizes, className }: ProjectFigureProps) {
  return (
    <figure className={cn(image.theme && themeClass[image.theme], className)}>
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={image.srcSet && sizes}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading="lazy"
        decoding="async"
        className="h-auto w-full rounded-lg border bg-muted"
      />
      {image.caption && <figcaption className="mt-3 text-xs text-muted-foreground">{image.caption}</figcaption>}
    </figure>
  )
}

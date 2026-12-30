import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface BadgeListProps {
  label: string
  items: string[]
  className?: string
}

export function BadgeList({ label, items, className }: BadgeListProps) {
  return (
    <ul aria-label={label} className={cn('flex flex-wrap gap-2', className)}>
      {items.map((item) => (
        <li key={item}>
          <Badge variant="secondary">{item}</Badge>
        </li>
      ))}
    </ul>
  )
}

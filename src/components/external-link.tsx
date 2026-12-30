import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button, type ButtonProps } from '@/components/ui/button'

interface ExternalLinkProps extends Pick<ButtonProps, 'variant' | 'size' | 'className'> {
  href: string
  children: ReactNode
  newTabLabel?: string
}

/** Botão que abre outro site em nova aba. */
export function ExternalLink({ href, children, newTabLabel = 'abre em nova aba', ...button }: ExternalLinkProps) {
  return (
    <Button asChild {...button}>
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
        <ArrowUpRight aria-hidden />
        <span className="sr-only"> ({newTabLabel})</span>
      </a>
    </Button>
  )
}

"use client"

/* Base: shadcn/ui (MIT, https://github.com/shadcn-ui/ui), estilo new-york-v4, adaptado aos tokens da marca. */
import * as React from "react"
import { cn } from "@/lib/utils"
import { cva, type VariantProps } from "class-variance-authority"
import { Loader2Icon } from "lucide-react"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md text-sm font-semibold whitespace-nowrap no-underline transition-colors outline-hidden focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 aria-busy:cursor-progress [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-hover",
        outline: "border border-input bg-background text-foreground hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-accent",
        ghost: "text-foreground hover:bg-accent hover:text-accent-foreground",
        link: "px-0! text-primary underline underline-offset-4 hover:text-primary-hover",
      },
      size: {
        sm: "h-8 gap-2 px-3 pointer-coarse:h-12",
        default: "h-10 px-4 pointer-coarse:h-12",
        lg: "h-12 px-6",
        icon: "size-10 pointer-coarse:size-12",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** default: a ação da tela. outline: a alternativa. secondary, ghost e link: menor peso. */
  variant?: "default" | "outline" | "secondary" | "ghost" | "link"
  /** sm 32 px, default 40 px, lg 48 px. Em tela de toque, todos têm 48 px. */
  size?: "sm" | "default" | "lg" | "icon"
  /** Passa o estilo para o filho, como o Link do Next.js. */
  asChild?: boolean
  /** Mostra o giro, ignora novo clique e mantém o foco. */
  loading?: boolean
  /** Texto enquanto carrega, como "Enviando". */
  loadingText?: string
}

/* forwardRef mantém o componente funcionando com React 18 e 19. */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "default", size = "default", asChild = false, loading = false, loadingText, type, onClick, children, ...props },
  ref
) {
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Comp
      ref={ref}
      data-slot="button"
      data-variant={variant}
      type={asChild ? undefined : (type ?? "button")}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
      onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
        if (loading) {
          event.preventDefault()
          return
        }
        onClick?.(event)
      }}
    >
      {asChild ? children : (
        <>
          {loading && <Loader2Icon className="animate-spin" aria-hidden="true" />}
          {loading && loadingText ? loadingText : children}
        </>
      )}
    </Comp>
  )
})

export { Button, buttonVariants }

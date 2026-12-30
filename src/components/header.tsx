import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Logo } from '@/components/marca/logo'
import { Mascot } from '@/components/marca/mascot'
import { Button } from '@/components/ui/button'
import { site } from '@/content/site'
import { isPreview, url } from '@/lib/url'
import { cn } from '@/lib/utils'

const links = [
  { label: 'Projetos', href: url('/#projetos') },
  { label: 'Sobre', href: url('/#sobre') },
  { label: 'Tecnologias', href: url('/#tecnologias') },
  // O currículo atual tem dados de terceiros: fica fora da prévia até ser trocado.
  ...(isPreview ? [] : [{ label: 'Currículo', href: site.resume }]),
]

// Em tela larga, só o essencial. O restante continua no menu do celular e nas seções.
const mainLinks = [links[0], links[1], { label: 'Contato', href: '#contato' }]

function toggleTheme() {
  const root = document.documentElement
  const theme = root.dataset.theme === 'escuro' ? 'claro' : 'escuro'
  root.dataset.theme = theme
  try {
    localStorage.setItem('theme', theme)
  } catch {
    // Sem armazenamento disponível, a escolha vale só para esta visita.
  }
}

interface HeaderProps {
  /** Na página inicial, fica transparente sobre a abertura até a pessoa rolar. */
  overHero: boolean
}

/** O cabeçalho é sempre escuro, para continuar a abertura e as capas. */
export function Header({ overHero }: HeaderProps) {
  const menu = useRef<HTMLDialogElement>(null)
  const [atTop, setAtTop] = useState(true)

  useEffect(() => {
    if (!overHero) return
    const update = () => setAtTop(scrollY < 24)
    update()
    addEventListener('scroll', update, { passive: true })
    return () => removeEventListener('scroll', update)
  }, [overHero])

  return (
    <header
      data-theme="escuro"
      className={cn(
        'sticky top-0 z-30 [view-transition-name:cabecalho] text-foreground transition-colors duration-200 [--fundo-logo:var(--color-noite)]',
        overHero && atTop ? 'bg-transparent' : 'bg-noite',
      )}
    >
      <div className="pagina flex h-18 items-center gap-1 sm:gap-2">
        <a href={url('/')} aria-label={`${site.name}, início`} className="mr-auto">
          <Logo className="h-10 w-auto min-[360px]:h-11" />
        </a>
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex gap-1">
            {mainLinks.map((link) => (
              <li key={link.href}>
                <Button asChild variant="ghost">
                  <a href={link.href}>{link.label}</a>
                </Button>
              </li>
            ))}
          </ul>
        </nav>
        <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Alternar entre tema claro e escuro">
          {/* O cabeçalho é escuro nos dois temas, então o ícone olha para o tema da página. */}
          <Moon aria-hidden className="size-5 [:root[data-theme=escuro]_&]:hidden" />
          <Sun aria-hidden className="hidden size-5 [:root[data-theme=escuro]_&]:block" />
        </Button>
        <Button variant="outline" className="bg-transparent px-3 md:hidden" onClick={() => menu.current?.showModal()}>
          <Menu aria-hidden />
          Menu
        </Button>
      </div>

      <dialog
        ref={menu}
        className="menu"
        aria-labelledby="menu-titulo"
        onClick={(event) => {
          // Fecha ao tocar fora do painel ou ao escolher um link.
          const target = event.target as HTMLElement
          if (target === event.currentTarget || target.closest('a')) menu.current?.close()
        }}
      >
        <div className="flex min-h-full flex-col p-6">
          <div className="flex items-center justify-between">
            <p id="menu-titulo" className="titulo-3">
              Menu
            </p>
            <Button variant="ghost" size="icon" aria-label="Fechar menu" onClick={() => menu.current?.close()}>
              <X aria-hidden className="size-5" />
            </Button>
          </div>
          <nav aria-label="Principal, no celular" className="mt-6">
            <ul className="grid gap-1">
              {links.map((link) => (
                <li key={link.href}>
                  <Button asChild variant="ghost" size="lg" className="w-full justify-start px-3">
                    <a href={link.href}>{link.label}</a>
                  </Button>
                </li>
              ))}
            </ul>
          </nav>
          <Button asChild size="lg" className="mt-6 w-full">
            <a href="#contato">Falar comigo</a>
          </Button>
          {/* Fundo claro para o mascote, que é escuro, aparecer nos dois temas. */}
          <div className="mt-auto pt-6">
            <div className="grid h-40 place-items-end justify-center rounded-lg bg-lilas-claro px-6">
              <Mascot drawing="deitado" className="h-36 w-auto" />
            </div>
          </div>
        </div>
      </dialog>
    </header>
  )
}

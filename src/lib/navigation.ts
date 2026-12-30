import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { pages } from '@/content/pages'
import { base } from '@/lib/url'

const cover = 'capa'

/** A capa do projeto que está na tela liga uma página à outra: ela cresce ou encolhe até o novo lugar. */
function markCover(element: Element | null | undefined) {
  if (!(element instanceof HTMLElement)) return
  const { top, bottom } = element.getBoundingClientRect()
  if (bottom > 0 && top < innerHeight) element.style.viewTransitionName = cover
}

function clearCovers() {
  for (const element of document.querySelectorAll<HTMLElement>('[data-capa]')) element.style.viewTransitionName = ''
}

/** Leva o foco para o começo do novo conteúdo, para leitor de tela e teclado seguirem dali. */
function moveFocus(hash: string) {
  const target = (hash && document.getElementById(hash.slice(1))) || document.querySelector<HTMLElement>('h1')
  if (!target) return
  target.tabIndex = -1
  target.focus({ preventScroll: true })
}

/**
 * Troca de página sem recarregar o site. O navegador continua cuidando do endereço e do histórico.
 * Onde a Navigation API não existe, os links funcionam como links comuns.
 */
export function useNavigation(initialPath: string) {
  const [path, setPath] = useState(initialPath)

  useEffect(() => {
    if (!('navigation' in window)) return
    let clicked: Element | null = null
    // Onde a pessoa estava em cada página do histórico, para o voltar cair no mesmo lugar.
    const positions = new Map<string | undefined, number>()
    const remember = (event: MouseEvent) => {
      clicked = event.target instanceof Element ? event.target.closest('a') : null
    }

    const onNavigate = (event: NavigateEvent) => {
      const from = location.pathname
      const { pathname, hash } = new URL(event.destination.url)
      const link = clicked
      clicked = null
      if (!event.canIntercept || event.downloadRequest !== null || event.formData) return
      if (pathname === from || !(pathname in pages) || !(from in pages)) return

      const show = () => {
        flushSync(() => setPath(pathname))
        document.title = pages[pathname]
        const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
        if (canonical) canonical.href = new URL(pathname, canonical.href).href
        // A troca é imediata: a rolagem suave do site vale só dentro da página.
        const target = hash && document.getElementById(hash.slice(1))
        const saved = event.navigationType === 'traverse' ? positions.get(navigation.currentEntry?.key) : undefined
        if (target && saved === undefined) target.scrollIntoView({ behavior: 'instant' })
        else scrollTo({ top: saved ?? 0, behavior: 'instant' })
        moveFocus(hash)
      }

      // Para uma rolagem suave que ainda esteja em andamento, senão ela continua na página nova.
      scrollTo({ top: scrollY, behavior: 'instant' })
      positions.set(navigation.currentEntry?.key, scrollY)

      event.intercept({
        scroll: 'manual',
        focusReset: 'manual',
        handler: async () => {
          if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
            show()
          } else {
            // Do case para a home, a capa volta para o bloco do projeto. No sentido contrário, sai de onde foi o clique.
            const slug = from.slice(base.length).split('/')[1]
            markCover(slug ? document.querySelector('[data-capa]') : (link?.closest('[data-projeto]') ?? link)?.querySelector('[data-capa]'))
            const transition = document.startViewTransition(() => {
              clearCovers()
              show()
              markCover(document.querySelector(pathname === base ? `[data-projeto="${slug}"] [data-capa]` : '[data-capa]'))
            })
            // Um segundo clique no meio da transição interrompe a primeira. Isso é esperado, não é erro.
            transition.ready.catch(() => {})
            transition.finished.finally(clearCovers)
            await transition.updateCallbackDone
          }
        },
      })
    }

    document.addEventListener('click', remember, true)
    navigation.addEventListener('navigate', onNavigate)
    return () => {
      document.removeEventListener('click', remember, true)
      navigation.removeEventListener('navigate', onNavigate)
    }
  }, [])

  return path
}

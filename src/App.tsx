import { useEffect } from 'react'
import { Header } from './components/header'
import { featuredProjects } from './content/projects'
import { CaseStudyPage } from './pages/CaseStudyPage'
import { HomePage } from './pages/HomePage'
import { useNavigation } from './lib/navigation'
import { preloadImages } from './lib/preload-images'
import { url } from './lib/url'
import { Contact } from './sections/Contact'

export function App({ path: initialPath }: { path: string }) {
  const path = useNavigation(initialPath)
  const project = featuredProjects.find(({ slug }) => path.startsWith(url(`/projetos/${slug}`)))

  // A abertura vem primeiro: as outras imagens da página só começam depois que ela terminou de carregar.
  useEffect(() => {
    if (document.readyState === 'complete') return preloadImages()
    addEventListener('load', preloadImages, { once: true })
    return () => removeEventListener('load', preloadImages)
  }, [path])

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-40 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-4 focus:py-3"
      >
        Pular para o conteúdo
      </a>
      <Header overHero={!project} />
      <main id="conteudo">
        {project?.caseStudy ? <CaseStudyPage key={project.slug} project={project} study={project.caseStudy} /> : <HomePage />}
      </main>
      {/* O conteúdo dos cases segue sóbrio: o mascote só aparece no convite do fim. */}
      <Contact pose={project ? 'cafe' : 'acenando'} />
    </>
  )
}

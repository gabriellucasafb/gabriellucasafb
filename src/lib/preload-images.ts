import { featuredProjects } from '@/content/projects'

/** Quantas imagens são buscadas ao mesmo tempo, para não disputar a rede com o que está na tela. */
const batch = 6

/**
 * Depois que a página abre, busca em segundo plano as imagens de baixo, na ordem em que aparecem.
 * Assim, quem rola rápido não encontra espaço vazio. Por último vêm as estampas da abertura
 * dos cases, para a troca de página já encontrar tudo pronto. Com economia de dados ligada, não busca nada antes.
 */
export function preloadImages() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  if (connection?.saveData) return

  // As escondidas ficam de fora: versão animada com movimento reduzido e versão de outro tema.
  const queue = [...document.images].filter((image) => image.loading === 'lazy' && image.getClientRects().length > 0)

  const next = async (): Promise<void> => {
    const image = queue.shift()
    if (!image) return
    image.loading = 'eager'
    // Já decodificada, aparece no mesmo quadro em que entra na tela. Se falhar, segue para a próxima.
    await image.decode().catch(() => {})
    return next()
  }
  void Promise.all(Array.from({ length: batch }, next)).then(() => {
    for (const { caseStudy, pattern } of featuredProjects) if (caseStudy) new Image().src = pattern
  })
}

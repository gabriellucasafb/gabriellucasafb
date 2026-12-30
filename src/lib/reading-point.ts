/**
 * Avisa, a cada rolagem, em que altura da tela o leitor está, em pixels a partir do topo.
 * `ratio` é a posição normal. Perto do fim da página o ponto desce até a borda de baixo,
 * para a última seção ser alcançada mesmo quando não há mais o que rolar.
 */
export function followReading(ratio: number, update: (point: number) => void) {
  let frame = 0
  const run = () => {
    frame = 0
    const left = document.documentElement.scrollHeight - innerHeight - scrollY
    update(Math.max(innerHeight * ratio, innerHeight - left))
  }
  const schedule = () => {
    frame ||= requestAnimationFrame(run)
  }

  // Imagem que carrega depois muda a altura da página sem haver rolagem.
  const resized = new ResizeObserver(schedule)
  resized.observe(document.body)
  addEventListener('scroll', schedule, { passive: true })
  addEventListener('resize', schedule)

  return () => {
    cancelAnimationFrame(frame)
    resized.disconnect()
    removeEventListener('scroll', schedule)
    removeEventListener('resize', schedule)
  }
}

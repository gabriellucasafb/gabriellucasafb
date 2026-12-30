import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import lyingStill from '@/assets/mascote/deitado.svg'
import lyingVideo from '@/assets/mascote/deitado.webm'
import lyingAnimated from '@/assets/mascote/deitado.webp'
import laptopStill from '@/assets/mascote/notebook-parado.webp'
import laptopVideo from '@/assets/mascote/notebook.webm'
import laptopAnimated from '@/assets/mascote/notebook.webp'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/** A imagem parada define o tamanho. `frame` encaixa o vídeo sobre ela, com a sobra que o movimento pede. */
const animations = {
  notebook: {
    still: laptopStill,
    width: 480,
    height: 480,
    video: laptopVideo,
    animated: laptopAnimated,
    frame: 'inset-0 size-full',
  },
  deitado: {
    still: lyingStill,
    width: 538,
    height: 434,
    video: lyingVideo,
    animated: lyingAnimated,
    frame: '-bottom-[0.3%] -left-[5.9%] h-auto w-[125.7%] max-w-none',
  },
} as const

interface AnimatedMascotProps {
  drawing: keyof typeof animations
  className?: string
  /** Posição do botão de pausa. */
  buttonClassName?: string
  /** Texto do botão: pausar e continuar. */
  labels?: readonly [string, string]
}

/**
 * O Safari toca o WebM, mas pinta o fundo de preto, e no iPhone nem começa a baixar o vídeo sozinho.
 * Vale para todos os navegadores do iPhone, que usam o mesmo motor.
 */
const lacksTransparentVideo = () => navigator.vendor.startsWith('Apple')

/**
 * Mascote em loop. Só baixa o vídeo perto de aparecer e para fora da tela.
 * No Safari e no iPhone, usa a imagem animada. Com redução de movimento, fica a imagem parada.
 */
export function AnimatedMascot({
  drawing,
  className,
  buttonClassName,
  labels = ['Pausar a animação do mascote', 'Continuar a animação do mascote'],
}: AnimatedMascotProps) {
  const { still, width, height, video, animated, frame } = animations[drawing]
  const box = useRef<HTMLDivElement>(null)
  const player = useRef<HTMLVideoElement>(null)
  const [near, setNear] = useState(false)
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(false)
  const [source, setSource] = useState<'still' | 'video' | 'image'>('still')
  // A imagem parada só sai quando a animação está pronta, para o mascote não sumir na troca.
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const element = box.current
    if (!element || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const loading = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        loading.disconnect()
        if (lacksTransparentVideo()) setSource('image')
        else setNear(true)
      },
      { rootMargin: '600px' },
    )
    const seen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    loading.observe(element)
    seen.observe(element)
    return () => {
      loading.disconnect()
      seen.disconnect()
    }
  }, [])

  useEffect(() => {
    const element = player.current
    if (!element || source !== 'video') return
    if (!visible || paused) element.pause()
    // O navegador pode recusar, como no modo de pouca energia: o botão passa a oferecer o início.
    else element.play().catch((error: DOMException) => error.name === 'NotAllowedError' && setPaused(true))
  }, [source, visible, paused])

  const showImage = source === 'image' && !paused

  return (
    <div ref={box} data-pausado={paused || undefined} className={cn('relative', className)}>
      <img
        src={still}
        alt=""
        width={width}
        height={height}
        loading="lazy"
        className={cn('h-full w-auto', started && (source === 'video' || showImage) && 'invisible')}
      />
      {showImage && <img src={animated} alt="" onLoad={() => setStarted(true)} className={cn('absolute', frame)} />}
      {near && source !== 'image' && (
        <video
          ref={player}
          src={video}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
          onLoadedData={() => setSource('video')}
          onPlaying={() => setStarted(true)}
          onError={() => setSource('image')}
          className={cn('absolute', frame, source !== 'video' && 'invisible')}
        />
      )}
      {source !== 'still' && (
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setPaused(!paused)}
          aria-label={labels[Number(paused)]}
          className={cn('absolute right-0 bottom-0', buttonClassName)}
        >
          {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
        </Button>
      )}
    </div>
  )
}

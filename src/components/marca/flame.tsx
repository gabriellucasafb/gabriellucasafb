import { useState } from 'react'
import animated from '@/assets/marca/foguinho.avif'
import still from '@/assets/marca/foguinho-parado.webp?inline'
import { cn } from '@/lib/utils'

/**
 * Foguinho em loop, do vídeo feito no Kling. A imagem parada vem junto com a página e segura o lugar
 * até a animada chegar. Volta a ela com o botão de pausa do mascote e com movimento reduzido.
 */
export function Flame({ className }: { className?: string }) {
  const [ready, setReady] = useState(false)

  return (
    <span aria-hidden data-pronto={ready || undefined} className={cn('foguinho', className)}>
      <img src={still} alt="" width={132} height={180} className="parado h-auto w-full" />
      <img
        // Na página pronta, a imagem pode terminar de carregar antes do React.
        ref={(image) => {
          if (image?.complete && image.naturalWidth) setReady(true)
        }}
        src={animated}
        alt=""
        width={132}
        height={180}
        loading="lazy"
        onLoad={() => setReady(true)}
        className="em-movimento absolute inset-0 h-auto w-full"
      />
    </span>
  )
}

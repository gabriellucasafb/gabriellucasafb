import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { site } from '@/content/site'

export function CopyEmail({ onResult }: { onResult: (copied: boolean) => void }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email)
      setStatus('copied')
      onResult(true)
    } catch {
      setStatus('failed')
      onResult(false)
    }
  }

  return (
    <>
      <Button size="lg" variant="outline" className="bg-transparent" onClick={copy}>
        {status === 'copied' ? <Check aria-hidden /> : <Copy aria-hidden />}
        {status === 'copied' ? 'Copiado' : 'Copiar e-mail'}
      </Button>
      <p role="status" className={status === 'failed' ? 'basis-full text-sm' : 'sr-only'}>
        {status === 'copied' && 'E-mail copiado'}
        {status === 'failed' && 'Erro: o navegador não deixou copiar. Selecione o e-mail acima.'}
      </p>
    </>
  )
}

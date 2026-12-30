import { process } from '@/content/process'
import { cn } from '@/lib/utils'

// Cada quadro é menor que o anterior: o problema diminui até o tamanho real.
const sizes = [
  'w-full lg:h-[31rem]',
  'w-[84%] lg:h-[20.5rem] lg:w-full',
  'w-[68%] lg:h-[14rem] lg:w-full',
]

const columns = ['lg:col-start-1', 'lg:col-start-2', 'lg:col-start-3']

export function Process() {
  return (
    <section aria-labelledby="etapas-titulo" className="bg-secondary">
      <div className="pagina py-16 lg:grid lg:grid-cols-[1.45fr_1.15fr_1fr] lg:grid-rows-[auto_auto] lg:gap-6 lg:py-24">
        <h2 id="etapas-titulo" className="titulo-1 lg:col-span-2 lg:col-start-2 lg:row-start-1">
          Como um problema volta ao tamanho real
        </h2>
        {/* Em tela larga, os quadros entram na grade de fora, com o título no vão acima dos menores. */}
        <ol role="list" className="mt-10 grid gap-10 lg:contents">
          {process.map((step, index) => (
            <li key={step.title} className={cn('lg:row-span-2 lg:row-start-1 lg:grid lg:grid-rows-subgrid', columns[index])}>
              <img
                src={step.image}
                alt=""
                width={344}
                height={300}
                loading="lazy"
                className={cn('rounded-lg bg-roxo-profundo object-cover object-bottom lg:self-end', sizes[index])}
              />
              <div className="mt-4 lg:mt-0">
                <h3 className="titulo-3">
                  <span className="mr-2 text-primary">{index + 1}</span>
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[38ch] text-muted-foreground">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

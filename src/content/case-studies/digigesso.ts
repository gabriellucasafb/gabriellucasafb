import placa from '../../assets/digigesso-placa.avif'
import servidor from '../../assets/digigesso-servidor.avif'
import totem from '../../assets/digigesso-totem.avif'
import totemEmUso from '../../assets/digigesso-totem-em-uso.avif'
import highlightPattern from '../../assets/estampas/estampa-gigante.svg'
import type { CaseStudy } from '../projects'

export const digigessoCaseStudy: CaseStudy = {
  title: 'DigiGesso: gestão para fábrica de gesso | Gabriel Lucas',
  headline: 'Da produção riscada em placa de gesso ao estoque consultado de qualquer lugar.',
  context: {
    paragraphs: [
      'Uma fábrica do polo gesseiro do Araripe registrava a produção riscando uma placa de gesso. Para saber o estoque, a gestora precisava ir até lá.',
      'O DigiGesso registra a produção em um totem, no chão de fábrica, e mostra estoque e pedidos em um painel. Aqui estão as decisões de engenharia por trás dele.',
    ],
    image: {
      src: placa,
      width: 800,
      height: 995,
      alt: 'Placa de gesso na parede da fábrica, coberta por uma grade riscada à mão com quantidades de produção.',
      caption: 'O registro de produção, riscado na própria placa.',
    },
  },
  decisions: [
    {
      title: 'Uma rede própria, porque não havia internet',
      problem: 'A fábrica não tinha internet, e o registro da produção não podia esperar por ela.',
      choice:
        'Servidor e roteador dentro da fábrica, configurados para funcionar offline, com o totem na mesma rede. Quando a internet chegou, o servidor passou para o escritório, na cidade, e o totem passou a enviar os dados por ela.',
      cost: 'Na primeira fase, os dados não saíam da fábrica: consultar o estoque ainda exigia ir até lá.',
      image: {
        src: servidor,
        width: 720,
        height: 963,
        alt: 'Computador usado como servidor, com um roteador em cima, e um monitor exibindo a tela de entrada do DigiGesso.',
        caption: 'Instalação do servidor na fábrica, em maio de 2026.',
      },
    },
    {
      title: 'Uma única porta de escrita no estoque',
      problem: 'Produção, venda e correção mexem no mesmo saldo. Dois lançamentos ao mesmo tempo podem deixar o número errado.',
      choice:
        'Um só serviço altera o estoque. Ele grava o movimento e o saldo na mesma transação, com trava no banco: ou os dois são gravados, ou nenhum.',
      cost: 'Lançamentos do mesmo produto esperam a vez, um de cada vez.',
    },
    {
      title: 'Corrigir o lançamento original',
      problem: 'A correção entrava com a data do dia em que era feita e caía no período errado do relatório.',
      alternative: 'Criar uma linha de ajuste para cada correção. Era o modelo anterior.',
      choice:
        'A correção altera o próprio registro, e o valor antigo fica em um histórico separado. O cancelamento continua gerando um movimento contrário.',
      cost: 'O lançamento deixa de ser imutável. Quem quiser saber o que mudou depende do histórico.',
      image: {
        src: totemEmUso,
        width: 460,
        height: 360,
        alt: 'Mão de um operário tocando a tela do totem, que mostra a confirmação de um registro de produção.',
        caption: 'O operário corrige o próprio último lançamento no totem.',
      },
    },
    {
      title: 'Concorrência testada no PostgreSQL de verdade',
      problem: 'A disputa por uma mesma linha não aparece em um teste com SQLite, nem dentro de uma transação única.',
      choice:
        'Uma suíte à parte abre conexões separadas, que disputam a mesma linha no PostgreSQL. Se o banco não for o de teste, ela para antes de começar.',
      cost: 'Exige um banco próprio e limpeza manual, por isso roda separada da suíte rápida.',
    },
    {
      title: 'O mesmo cálculo no navegador e no servidor',
      problem: 'O valor é calculado na tela e de novo no servidor. Os dois podem divergir em centavos.',
      choice: 'Os dois lados são testados contra o mesmo arquivo de casos. Se um deles mudar sozinho, o teste falha.',
      cost: 'A regra existe em duas linguagens, e toda mudança precisa ser feita nas duas.',
    },
  ],
  highlight: {
    text: 'Dois lançamentos ao mesmo tempo, um saldo certo.',
    pattern: highlightPattern,
  },
  sections: [
    {
      title: 'Onde está hoje',
      paragraphs: [
        'O sistema está em uso efetivo desde julho de 2026: a gestora no painel e os operários no totem. O estoque é consultado de qualquer lugar.',
      ],
      image: {
        src: totem,
        width: 600,
        height: 820,
        alt: 'Totem do DigiGesso preso à parede da fábrica, com a tela pedindo que o operário toque no próprio nome.',
        caption: 'O totem na parede da fábrica. Nomes ocultados.',
      },
    },
    {
      title: 'Minha participação',
      paragraphs: [
        'Desenvolvi o sistema do levantamento à operação: modelagem, API, painel, totem e módulo de pedidos. Um colega da equipe cuidou de parte da configuração de implantação, de ajustes de login em produção e dos scripts de backup.',
      ],
    },
  ],
  timeline: [
    { date: 'Jan 2026', text: 'Início do desenvolvimento.' },
    { date: 'Mar 2026', text: 'Sistema preparado para rodar na rede local da fábrica.' },
    { date: 'Abr 2026', text: 'Totem com identificação por PIN.' },
    { date: 'Mai 2026', text: 'Servidor instalado na fábrica.' },
    { date: 'Jun 2026', text: 'Totem instalado na parede da produção.' },
    { date: 'Jul 2026', text: 'Uso efetivo na fábrica. O operário passa a corrigir o próprio lançamento.' },
    { date: 'Set 2026', text: 'Pedidos com baixa de estoque e PDF.' },
    { date: 'Nov 2026', text: 'PDF configurável pela empresa.' },
  ],
}

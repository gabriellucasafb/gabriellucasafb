import {
  Clock,
  Database,
  Layers,
  LayoutDashboard,
  Route,
  ScrollText,
  Server,
  ShieldCheck,
  Tablet,
  UserRound,
  type LucideIcon,
} from 'lucide-react'
import digigessoCover from '../assets/capas/digigesso.webp'
import orbCover from '../assets/capas/orb.webp'
import vitaworkCover from '../assets/capas/vitawork.webp'
import hornPattern from '../assets/estampas/estampa-chifre.svg'
import teethPattern from '../assets/estampas/estampa-dentes.svg'
import insidePattern from '../assets/estampas/estampa-por-dentro.svg'
import starkeScreen from '../assets/outros/starke-vision.avif'
import cartorioScreen from '../assets/outros/cartorio-alto-longa.avif'
import coneccScreen from '../assets/outros/conecc.avif'
import manivisScreen from '../assets/outros/manivis.avif'
import manihotScreen from '../assets/outros/manihot.avif'
import myrabotScreen from '../assets/outros/myrabot.avif'
import { digigessoCaseStudy } from './case-studies/digigesso'
import { vitaworkCaseStudy } from './case-studies/vitawork'

// Para adicionar um projeto, inclua um item em `projects`. A categoria define
// em qual seção ele aparece; a ordem da lista é a ordem na página.

type ProjectStatus = 'Em produção' | 'Em teste' | 'Em desenvolvimento' | 'No ar' | 'Concluído'

export interface ProjectImage {
  src: string
  srcSet?: string
  width: number
  height: number
  alt: string
  caption?: string
  /** Mostra a imagem só em um dos temas. Sem valor, aparece nos dois. */
  theme?: 'claro' | 'escuro'
}

export interface ArchitectureNode {
  title: string
  text: string
  icon: LucideIcon
  /** Tecnologias que formam a peça. */
  parts?: string[]
}

/** Colunas na ordem em que o dado passa, com o nome da ligação entre uma e outra. */
export interface ArchitectureLayout {
  columns: { label: string; nodes: ArchitectureNode[] }[]
  links: string[]
}

export interface ArchitecturePhase extends ArchitectureLayout {
  /** Texto do botão que mostra a fase. */
  label: string
  /** Onde ficam as peças. Com `sameNetwork`, a moldura cheia mostra que nada sai dali. */
  place: string
  sameNetwork?: boolean
  note: string
}

/** Para sistemas em camadas: de cima para baixo, com o nome da ligação entre uma e outra. */
export interface ArchitectureRows {
  rows: { label: string; nodes: ArchitectureNode[]; /** Camada em destaque. */ main?: boolean }[]
  links: string[]
}

/** Um caminho só, um por fase (a última é a atual) ou camadas. */
export type Architecture = { title: string } & (ArchitectureLayout | { phases: ArchitecturePhase[] } | ArchitectureRows)

/** A foto é opcional, uma por seção ou decisão, ao lado do texto. */
interface CaseSection {
  title: string
  paragraphs: string[]
  image?: ProjectImage
}

/** Só entra o que aconteceu: sem alternativa avaliada, o campo fica de fora. */
export interface CaseDecision {
  title: string
  problem: string
  alternative?: string
  choice: string
  cost: string
  image?: ProjectImage
}

/**
 * Com um study case, o projeto ganha a página /projetos/<slug>/. A ordem é igual em todos:
 * abertura com a capa do projeto, contexto, arquitetura, decisões técnicas, frase, situação atual,
 * participação e linha do tempo. O produto cabe no contexto; o corpo do case são as decisões.
 */
export interface CaseStudy {
  /** Título da aba. O mesmo do HTML em projetos/<slug>/. */
  title: string
  headline: string
  /** Frase do próprio case, em destaque sobre uma estampa de fundo liso à esquerda. */
  highlight: { text: string; pattern: string }
  /** O produto em poucas linhas, sem detalhar funcionalidades nem regras de negócio. */
  context: Omit<CaseSection, 'title'>
  decisions: CaseDecision[]
  /** Depois das decisões: "Onde está hoje" e "Minha participação". */
  sections: CaseSection[]
  timeline: { date: string; text: string }[]
}

interface BaseProject {
  slug: string
  name: string
  summary: string
  role: string
  status?: ProjectStatus
  technologies: string[]
  links?: { demo?: string; repository?: string }
}

export interface FeaturedProject extends BaseProject {
  category: 'principal'
  /** Frase da capa: o problema ou a virada, para dar vontade de abrir o case. */
  hook: string
  /** Tela do projeto, com fundo transparente. A mesma na home e na abertura do case. */
  cover: ProjectImage
  /** Estampa da marca usada no cartão e na capa da página. */
  pattern: string
  period: string
  problem: string
  audience: string
  contribution: string
  /** Só para projeto sem case. Com case, as decisões ficam nele. */
  decisions?: { title: string; reason: string }[]
  architecture?: Architecture
  caseStudy?: CaseStudy
}

export interface OtherProject extends BaseProject {
  category: 'complementar'
  /** Tela do site no ar, 800 x 450. Sem tela pública, o cartão fica só com texto. */
  screen?: string
}

type Project = FeaturedProject | OtherProject

const projects: Project[] = [
  {
    slug: 'digigesso',
    name: 'DigiGesso Araripe',
    category: 'principal',
    cover: {
      src: digigessoCover,
      width: 738,
      height: 1150,
      alt: 'Totem do DigiGesso com a tela que pede para o operário tocar no próprio nome.',
    },
    pattern: hornPattern,
    hook: 'A produção era riscada em placa de gesso. Hoje é um toque no totem.',
    summary: 'Gestão de produção, estoque e vendas para fábricas de placas de gesso.',
    role: 'Desenvolvedor principal, na Starke Vision',
    status: 'Em produção',
    period: '2026',
    technologies: ['Laravel', 'Vue', 'PostgreSQL', 'Redis', 'Nginx', 'Docker'],
    problem:
      'A produção era riscada em uma placa de gesso, na própria fábrica. Para saber o estoque, a gestora precisava ir até lá, longe da cidade e do escritório.',
    audience: 'A gestora e os operários de uma fábrica do polo gesseiro do Araripe, em Pernambuco.',
    contribution:
      'Do levantamento à operação: modelagem, API, painel, totem e módulo de pedidos.',
    architecture: {
      title: 'O caminho do dado, do totem à gestora',
      phases: [
        {
          label: 'Antes, sem internet',
          place: 'Tudo dentro da fábrica, em rede própria',
          sameNetwork: true,
          columns: [
            {
              label: 'Produção',
              nodes: [{ title: 'Totem', text: 'O operário registra a produção.', icon: Tablet }],
            },
            {
              label: 'Servidor',
              nodes: [
                {
                  title: 'Servidor e roteador',
                  text: 'Configurados para funcionar offline, em uma rede só do DigiGesso.',
                  icon: Server,
                  parts: ['Nginx', 'Laravel', 'PostgreSQL', 'Redis'],
                },
              ],
            },
            {
              label: 'Gestão',
              nodes: [
                { title: 'Painel', text: 'A gestora só via os dados conectada a essa rede.', icon: LayoutDashboard },
              ],
            },
          ],
          links: ['Rede local', 'Rede local'],
          note: 'Os dados não saíam da fábrica. Para consultar, a gestora precisava ir até lá.',
        },
        {
          label: 'Depois, com internet',
          place: 'Totem e servidor em lugares diferentes, ligados pela internet',
          columns: [
            {
              label: 'Na fábrica',
              nodes: [{ title: 'Totem', text: 'O operário registra a produção.', icon: Tablet }],
            },
            {
              label: 'No escritório, na cidade',
              nodes: [
                {
                  title: 'Servidor',
                  text: 'Recebe os dados do totem sem estar na mesma rede.',
                  icon: Server,
                  parts: ['Nginx', 'Laravel', 'PostgreSQL', 'Redis'],
                },
              ],
            },
            {
              label: 'De onde a gestora estiver',
              nodes: [{ title: 'Painel', text: 'Produção, estoque e pedidos.', icon: LayoutDashboard }],
            },
          ],
          links: ['Internet', 'Internet'],
          note: 'O servidor saiu da fábrica, e a consulta deixou de custar uma viagem. O backup vai para o Google Drive.',
        },
      ],
    },
    caseStudy: digigessoCaseStudy,
  },
  {
    slug: 'vitawork',
    name: 'VitaWork UPE',
    category: 'principal',
    cover: {
      src: vitaworkCover,
      width: 614,
      height: 1151,
      alt: 'Celular com o início do portal do colaborador: teleconsulta marcada, atestados, exames, documentos, agenda e uma campanha.',
    },
    pattern: insidePattern,
    hook: 'Feito para três hospitais cuidarem de quem trabalha neles.',
    summary:
      'Saúde ocupacional e gestão de pessoas para o Complexo Hospitalar da Universidade de Pernambuco.',
    role: 'Desenvolvedor principal, na Starke Vision',
    status: 'Em teste',
    period: '2026',
    technologies: ['TypeScript', 'Next.js', 'PostgreSQL', 'Prisma', 'Zod', 'WebRTC', 'Vitest', 'Docker'],
    problem:
      'Exames, atestados, afastamentos e acidentes de trabalho são controlados em processos manuais e sistemas separados por hospital, sem uma visão única de cada trabalhador.',
    audience:
      'Equipes de RH e de saúde ocupacional, e os próprios servidores do HUOC, do PROCAPE e do CISAM.',
    contribution:
      'Modelagem do domínio, arquitetura, desenvolvimento, testes e preparação da instalação em servidor próprio. As regras foram definidas com o time da UPE e a coordenação técnica.',
    architecture: {
      title: 'O caminho de um pedido, da tela ao banco',
      rows: [
        {
          label: 'No navegador',
          nodes: [
            { title: 'Portal do colaborador', text: 'Cada pessoa vê o que é seu.', icon: UserRound },
            { title: 'Painel das equipes', text: 'RH e saúde ocupacional.', icon: LayoutDashboard },
          ],
        },
        {
          label: 'Na aplicação, em camadas',
          main: true,
          nodes: [
            { title: 'Rotas e validação', text: 'Recebem o pedido e conferem o formato dos dados.', icon: Route, parts: ['Next.js', 'Zod'] },
            { title: 'Verificação de acesso', text: 'Produz o tipo que as funções protegidas exigem.', icon: ShieldCheck, parts: ['TypeScript'] },
            { title: 'Regras de negócio', text: 'Ficam fora das telas, em uma camada própria.', icon: Layers, parts: ['TypeScript'] },
            { title: 'Auditoria', text: 'Se o registro falha, a leitura do dado clínico também falha.', icon: ScrollText },
          ],
        },
        {
          label: 'Dados e segundo plano',
          nodes: [
            { title: 'Banco de dados', text: 'Um só, preparado para os três hospitais.', icon: Database, parts: ['PostgreSQL', 'Prisma'] },
            { title: 'Agendador', text: 'Processo separado, na mesma imagem da aplicação.', icon: Clock, parts: ['Docker'] },
          ],
        },
      ],
      links: ['Pedido', 'Leitura e gravação'],
    },
    caseStudy: vitaworkCaseStudy,
  },
  {
    slug: 'orb',
    name: 'Orb',
    category: 'principal',
    cover: {
      src: orbCover,
      width: 1365,
      height: 900,
      alt: 'Tela inicial do Orb com saldo do mês, entradas, gastos e calendário. Dados fictícios.',
    },
    pattern: teethPattern,
    hook: 'Quanto do próximo salário já está comprometido?',
    summary: 'Finanças pessoais com faturas, parcelas e um assistente de IA que não decide sozinho.',
    role: 'Projeto pessoal',
    status: 'Em desenvolvimento',
    period: '2026',
    technologies: ['Node.js', 'Next.js', 'React', 'PostgreSQL', 'Better Auth', 'Tailwind CSS'],
    problem:
      'Compras parceladas e datas de fechamento escondem quanto do próximo salário já está comprometido.',
    audience: 'Uso pessoal, no próprio computador ou hospedado para abrir no celular.',
    contribution: 'Produto, design e desenvolvimento.',
    decisions: [
      {
        title: 'A IA interpreta, a pessoa confirma',
        reason:
          'Uma frase como “almoço 32,50 no pix” vira um lançamento preenchido. Nada é gravado sem um toque em Registrar.',
      },
      {
        title: 'Fatura montada pelas compras',
        reason:
          'O dia de fechamento define em qual fatura cada parcela cai. Pagar a fatura não conta como uma nova despesa.',
      },
      {
        title: 'Dinheiro em centavos inteiros',
        reason: 'Valores nunca passam por ponto flutuante no banco, então as somas sempre fecham.',
      },
      {
        title: 'Provedor de IA substituível',
        reason:
          'O assistente funciona com serviços externos ou com um modelo local, caso em que nenhum dado sai do computador.',
      },
    ],
  },
  {
    slug: 'starke-vision',
    name: 'Site da Starke Vision',
    category: 'complementar',
    screen: starkeScreen,
    summary: 'Site institucional da empresa, com cases, formulários e conteúdo em três idiomas.',
    role: 'Desenvolvedor',
    status: 'No ar',
    technologies: ['React', 'Tailwind CSS', 'PHP', 'Docker'],
    links: { demo: 'https://starkevision.com.br/' },
  },
  {
    slug: 'cartorio-alto-longa',
    name: 'Cartório Alto Longá',
    category: 'complementar',
    screen: cartorioScreen,
    summary: 'Site institucional de um cartório no Piauí, com foco em serviços e acessibilidade.',
    role: 'Desenvolvedor',
    status: 'No ar',
    technologies: ['Next.js'],
    links: { demo: 'https://www.cartorioaltolonga.com.br/' },
  },
  {
    slug: 'conecc',
    name: 'Conecc',
    category: 'complementar',
    screen: coneccScreen,
    summary: 'Página do congresso de especialidades clínicas e cirúrgicas.',
    role: 'Desenvolvedor',
    status: 'No ar',
    technologies: ['Landing page', 'SEO'],
    links: { demo: 'https://www.conecc.com.br/' },
  },
  {
    slug: 'manivis',
    name: 'Manivis',
    category: 'complementar',
    screen: manivisScreen,
    summary: 'Página de uma startup que desenvolve soluções a partir da manipueira.',
    role: 'Desenvolvedor',
    status: 'No ar',
    technologies: ['Next.js', 'React', 'TypeScript'],
    links: { demo: 'https://manivis-ureg.vercel.app/' },
  },
  {
    slug: 'manihot',
    name: 'Manihot',
    category: 'complementar',
    screen: manihotScreen,
    summary: 'Apresentação de uma proposta de aproveitamento da manipueira.',
    role: 'Desenvolvedor',
    status: 'No ar',
    technologies: ['React', 'Vite'],
    links: {
      demo: 'https://manihot-three.vercel.app/',
      repository: 'https://github.com/manihot1/manihot',
    },
  },
  {
    slug: 'myrabot',
    name: 'MyraBot',
    category: 'complementar',
    screen: myrabotScreen,
    summary: 'Site de documentação de um bot para Discord. Contribuí com páginas e interface.',
    role: 'Colaborador',
    status: 'No ar',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    links: {
      demo: 'https://myrasite.vercel.app/',
      repository: 'https://github.com/empt1xz/myra',
    },
  },
  {
    slug: 'smartgesso-controlgesso',
    name: 'SmartGesso e ControlGesso',
    category: 'complementar',
    summary:
      'Automação do ensacamento de gesso com balança inteligente. Mapeei os processos em campo e participei da implantação.',
    role: 'Colaborador técnico',
    technologies: ['Automação industrial', 'Sensores'],
  },
  {
    slug: 'delegacia-5-0',
    name: 'Delegacia 5.0',
    category: 'complementar',
    summary:
      'Assistente de IA para organizar registros de ocorrência na Polícia Civil de Pernambuco. Atuei na definição de escopo e na validação.',
    role: 'Colaborador técnico',
    technologies: ['IA aplicada'],
  },
  {
    slug: 'resumos-operacionais',
    name: 'Resumos operacionais com IA',
    category: 'complementar',
    summary: 'Automação que gera e distribui resumos diários da operação por mensagem.',
    role: 'Desenvolvedor',
    technologies: ['n8n', 'LLMs', 'PostgreSQL', 'Redis'],
  },
  {
    slug: 'vitatrack',
    name: 'VitaTrack',
    category: 'complementar',
    summary: 'Controle de finanças pessoais, projeto final do CS50, de Harvard.',
    role: 'Desenvolvedor',
    status: 'Concluído',
    technologies: ['Python', 'Flask'],
    links: { repository: 'https://github.com/gabriellucasafb/vitatrack' },
  },
]

export const featuredProjects = projects.filter((project) => project.category === 'principal')
export const otherProjects = projects.filter((project) => project.category === 'complementar')

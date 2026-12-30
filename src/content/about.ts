import type { MascotDrawing } from '../components/marca/mascot'

export const about = [
  'Sou engenheiro de software na Starke Vision, em Araripina, no sertão de Pernambuco. Trabalho em projetos para a indústria do gesso e para instituições públicas, alguns deles aprovados em editais de inovação da FACEPE.',
  'Antes disso, passei um ano na Receita Federal, no suporte técnico, e desenvolvi aplicações web para uma empresa de Corumbá e para o núcleo de tecnologia da UniFAP. Curso Análise e Desenvolvimento de Sistemas e tenho interesse crescente em pesquisa aplicada.',
]

export const approach: { title: string; text: string; drawing: MascotDrawing }[] = [
  {
    title: 'Começo pela operação',
    drawing: 'andando',
    text: 'Vou até onde o trabalho acontece antes de modelar o sistema. No DigiGesso, o ponto de partida foi a placa de gesso em que a produção era riscada.',
  },
  {
    title: 'Registro as decisões',
    drawing: 'apontando',
    text: 'Escolhas de arquitetura ficam documentadas no repositório, com o motivo e o custo de voltar atrás.',
  },
  {
    title: 'Penso no dia seguinte ao deploy',
    drawing: 'cafe',
    text: 'Backup, atualização e recuperação entram no projeto junto com as funcionalidades.',
  },
]

export const experience: {
  role: string
  company: string
  period: string
  text: string
  projects?: string[]
}[] = [
  {
    role: 'Software Engineer',
    company: 'Starke Vision',
    period: 'Dez 2025 – atual',
    text: 'Sistemas de gestão, automação e IA, da arquitetura à operação em produção.',
    projects: ['digigesso', 'vitawork'],
  },
  {
    role: 'Estagiário de TI',
    company: 'Receita Federal',
    period: 'Dez 2024 – dez 2025',
    text: 'Suporte a usuários, manutenção de estações de trabalho e relatórios técnicos.',
  },
  {
    role: 'Desenvolvedor full stack voluntário',
    company: 'NexTI UniFAP',
    period: 'Abr – dez 2025',
    text: 'Plataforma Learn Skills em React e migração do back-end de Flask para Laravel.',
  },
  {
    role: 'Desenvolvedor full stack',
    company: 'Carbon Cycle',
    period: 'Mar – out 2025',
    text: 'Aplicações web com Next.js e TypeScript, em equipe remota.',
  },
]

import highlightPattern from '../../assets/estampas/estampa-aproximacao.svg'
import type { CaseStudy } from '../projects'

export const vitaworkCaseStudy: CaseStudy = {
  title: 'VitaWork UPE: saúde ocupacional hospitalar | Gabriel Lucas',
  headline: 'Um sistema para três hospitais em que ver um dado de saúde exige permissão e deixa registro.',
  context: {
    paragraphs: [
      'O complexo hospitalar da UPE reúne três hospitais: HUOC, PROCAPE e CISAM. O VitaWork junta a saúde ocupacional e a gestão de pessoas dos três, hoje em processos manuais e separados.',
      'É um sistema grande, com dado sensível em quase toda tela. Por isso, boa parte das decisões é sobre quem pode ver o quê e sobre o que acontece quando algo falha.',
    ],
  },
  decisions: [
    {
      title: 'Uma nova base, com usuário e empregado separados',
      problem:
        'Na primeira versão, em PHP, usuário e empregado ocupavam a mesma tabela. Um médico terceirizado precisava existir como empregado para entrar no sistema.',
      choice: 'Uma nova base em TypeScript e Next.js, com os dois cadastros separados desde o início.',
      cost: 'Refazer o que já funcionava antes de avançar.',
    },
    {
      title: 'O compilador barra o acesso ao dado de outra pessoa',
      problem: 'Conferir se o dado pertence a quem pediu dependia de alguém lembrar de escrever a conferência.',
      alternative: 'Um repositório separado para esses dados ou uma regra de lint.',
      choice:
        'Um tipo do TypeScript que só a função de verificação produz. As funções protegidas exigem esse tipo: sem a verificação, o código não compila.',
      cost: 'A proteção só vale para as funções que pedem esse tipo.',
    },
    {
      title: 'Sem registro do acesso, não há acesso',
      problem: 'Uma consulta a dado clínico poderia acontecer sem deixar rastro.',
      alternative: 'Registrar quando desse certo e seguir em frente, como nas notificações.',
      choice: 'Se o registro na auditoria falha, a leitura também falha.',
      cost: 'Um problema na auditoria impede a consulta, mesmo para quem tem permissão.',
    },
    {
      title: 'Totais que não revelam pessoas',
      problem: 'Em um painel, dá para descobrir o número de um grupo pequeno subtraindo os outros do total.',
      alternative: 'Esconder só o número pequeno, o que se mostrou insuficiente.',
      choice: 'O sistema esconde também os valores que permitiriam fazer essa conta.',
      cost: 'O painel mostra menos informação.',
    },
    {
      title: 'Agendador próprio no lugar do n8n',
      problem: 'A própria instituição vai operar o sistema, sem a nossa ferramenta de automação.',
      alternative: 'Manter as tarefas agendadas no n8n.',
      choice:
        'Um processo separado, na mesma imagem da aplicação. O PostgreSQL garante uma única execução em cada janela de tempo.',
      cost: 'Se o processo cair no meio de uma tarefa, a execução daquela janela se perde.',
    },
    {
      title: 'Testes que se recusam a rodar no banco errado',
      problem: 'Testes que apagam dados podiam atingir o banco de desenvolvimento.',
      alternative: 'Uma trava em cada arquivo de teste. Era assim, e alguns arquivos não tinham.',
      choice: 'Três verificações automáticas antes de qualquer teste começar.',
      cost: 'É preciso manter um banco só para os testes.',
    },
  ],
  highlight: {
    text: 'Sem registro do acesso, não há acesso.',
    pattern: highlightPattern,
  },
  sections: [
    {
      title: 'Onde está hoje',
      paragraphs: [
        'O sistema está em fase de teste, com dados fictícios, e ainda não é usado nos hospitais. No início de dezembro de 2026, o projeto registrava 1.275 testes automatizados passando.',
        'A instalação foi preparada para o servidor da própria instituição e funciona sem depender de internet para instalar ou atualizar.',
      ],
    },
    {
      title: 'Minha participação',
      paragraphs: [
        'Desenvolvi a base atual: modelagem, arquitetura, interface, testes e preparação da instalação. As regras de negócio foram definidas junto com o time da UPE e a coordenação técnica. A primeira versão, em PHP, foi iniciada por outro desenvolvedor.',
      ],
    },
  ],
  timeline: [
    { date: 'Abr 2026', text: 'Início do projeto, em PHP.' },
    { date: 'Mai 2026', text: 'Entro no projeto e começo a nova base em Next.js.' },
    { date: 'Ago 2026', text: 'Trilha de auditoria.' },
    { date: 'Out 2026', text: 'Teleconsulta.' },
  ],
}

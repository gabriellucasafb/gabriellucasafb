# Portfólio

Site estático em React 19, Vite, TypeScript e Tailwind CSS 4. O `README.md` é o perfil do GitHub, por isso as instruções ficam aqui.

## Comandos

| Comando | O que faz |
|---|---|
| `pnpm dev` | Servidor de desenvolvimento |
| `pnpm build` | Verifica os tipos, compila e grava o HTML pronto em `dist/` |
| `pnpm preview` | Serve o `dist/` localmente |
| `pnpm lint` | ESLint |

## Onde mexer

| Para mudar | Arquivo |
|---|---|
| Projetos | `src/content/projects.ts` |
| Apresentação, e-mail e perfis | `src/content/site.ts` |
| Endereço da prévia | `src/content/preview.ts` |
| Tela de construção, em português e inglês | `src/pages/ConstructionPage.tsx` e os HTML de `construcao/` |
| Etapas de trabalho | `src/content/process.ts` |
| Trajetória e experiência (`projects` liga o emprego aos cases) | `src/content/about.ts` |
| Tecnologias | `src/content/stack.ts` |
| Cores e medidas da marca | `src/styles/tokens.css`, copiado do Design System |
| Estilos de texto e sombra da abertura | `src/styles.css` |
| Fundo animado da abertura e do contato (cores, velocidade) | `src/components/shader/neuro-noise.tsx` |
| Botão e etiqueta (base shadcn/ui) | `src/components/ui/` |
| Logo e mascote | `src/components/marca/` |
| Estampas (rostos, chamas e labareda) | `src/components/marca/brand-pattern.tsx` e `estampa-*`, em `src/styles.css` |
| Estampas, mascote e etapas | `src/assets/estampas/`, `src/assets/mascote/`, `src/assets/marca/` |
| Estampas que trocam ao toque, em Outros projetos | `firstTile` e `secondTile`, em `src/sections/OtherProjects.tsx` |
| Pose de cada momento e reações do mascote | `src/components/marca/mascot.tsx` e `src/sections/Contact.tsx` |
| Vídeos do mascote, em Sobre e em Outros projetos (WebM, WebP animado para o Safari e imagem parada) | `animations`, em `src/components/animated-mascot.tsx` |
| Tela de cada projeto, na home e na abertura do case | `cover`, em `src/content/projects.ts` |
| Foguinho do emprego atual (AVIF animado e imagem parada) | `src/components/marca/flame.tsx` |
| Frase em destaque de cada case | `highlight`, em `src/content/case-studies/` |
| Diagrama de cada case | `architecture`, em `src/content/projects.ts` |
| Título, descrição e Open Graph | `index.html` e os HTML de `projetos/` |
| Dados estruturados, `llms.txt`, `llms-full.txt` e `sitemap.xml` | gerados no build por `src/seo.ts`, a partir de `src/content` |

Um projeto com `category: 'principal'` aparece em destaque e exige problema, público e participação. Com `category: 'complementar'`, entra na grade compacta, com a tela do site em `screen` (800 x 450, em `src/assets/outros/`). Sem site no ar, o cartão fica só com texto; deixe esses no fim da lista. A ordem da lista é a ordem na página.

## Prévia

Enquanto `src/content/preview.ts` tiver um endereço, a raiz do domínio (`/` e `/en/`) mostra a tela de construção e o site fica em `/<endereço>/`, com `noindex`. Na prévia não saem `llms.txt`, `llms-full.txt` nem o currículo, e o `sitemap.xml` lista só a raiz. É um endereço não divulgado, não uma área protegida: o repositório é público.

`pnpm dev` usa os mesmos endereços: `localhost:5173/` e `localhost:5173/previa/`.

Para lançar o site:

1. Deixe `previewSlug` vazio.
2. Em `vercel.json`, troque o redirecionamento para `/en/` por dois: `/en/` e `/<endereço>/:path*` para `/`. O build falha se o de `/en/` continuar lá.
3. Troque `public/resume.pdf`, que tem telefone e contatos de terceiros.
4. Apague `construcao/`, `src/construction.tsx` e `src/pages/ConstructionPage.tsx`, se não forem mais usados.

## Study cases

Um projeto principal com `caseStudy` ganha a página `/projetos/<slug>/`. Para criar outro:

1. Escreva o texto em `src/content/case-studies/<slug>.ts` e ligue em `projects.ts`.
2. Copie `projetos/digigesso/index.html` para `projetos/<slug>/` e ajuste título, descrição e endereço.
3. Inclua a página em `vite.config.ts` e crie `public/og-<slug>.png` (1200 x 630).

Todo case segue a mesma ordem, montada por `CaseStudyPage.tsx`:

| Parte | Conteúdo |
| --- | --- |
| Abertura | Situação, papel, nome, frase, tecnologias e a capa do projeto sobre a estampa |
| Contexto | O produto em poucas linhas, sem listar funcionalidades nem regras de negócio |
| Arquitetura | Diagrama do sistema, não dos módulos do produto. Opcional |
| Decisões técnicas | O corpo do case. Cada uma com problema, alternativa (só se foi avaliada), escolha e custo |
| Frase em destaque | Uma frase do próprio case |
| Situação e participação | "Onde está hoje" e "Minha participação" |
| Linha do tempo | Antes do convite para o próximo case |

Foto é opcional: uma por seção ou decisão, ao lado do texto que ela comprova, com legenda. A abertura não recebe foto.

## Troca de página

`src/lib/navigation.ts` troca de página sem recarregar o site, com a Navigation API e a View Transitions API. Sem elas, os links funcionam como links comuns; com movimento reduzido, a troca é direta. A capa do projeto (`data-capa`) anda de uma página para a outra, a partir do bloco com `data-projeto`. O título da aba fica no conteúdo do case e no HTML dele: o build falha se forem diferentes.

## Imagens e domínio

Imagens de projeto ficam em `src/assets`, em AVIF, com no máximo 1440 px de largura.

Imagens abaixo da abertura usam `loading="lazy"`. Depois que a página abre, `src/lib/preload-images.ts` busca todas em segundo plano, na ordem da página, para não aparecer espaço vazio na rolagem.

O domínio está em `index.html`, nas páginas de `projetos/`, `src/seo.ts` e `public/robots.txt`. Os cabeçalhos de segurança estão em `vercel.json`: a política de conteúdo não permite scripts nem estilos embutidos no HTML.

# Documentação Completa da Landing Page — Cassio Cortelini

Este documento explica **toda a arquitetura, cada pasta, cada arquivo, cada variável, estado, hook, tipo TypeScript e componente React** da sua landing page atualizada. O projeto foi estruturado **100% em português** para que você consiga ler, entender e evoluir qualquer parte do código com total clareza.

---

## Sumário

1. [Visão Geral e Stack Utilizada](#1-visão-geral-e-stack-utilizada)
2. [Estrutura de Pastas e Função de Cada Arquivo](#2-estrutura-de-pastas-e-função-de-cada-arquivo)
3. [Como Executar Localmente e Publicar na Vercel](#3-como-executar-localmente-e-publicar-na-vercel)
4. [Fluxo de Funcionamento da Aplicação](#4-fluxo-de-funcionamento-da-aplicação)
5. [Estilos Globais e Variáveis CSS (`src/estilos/global.css`)](#5-estilos-globais-e-variáveis-css-srcestilosglobalcss)
6. [Tipos TypeScript (`src/tipos/portfolio.ts`)](#6-tipos-typescript-srctiposportfoliots)
7. [Variáveis e Dados Centralizados (`src/dados/dadosPortfolio.ts`)](#7-variáveis-e-dados-centralizados-srcdadosdadosportfoliots)
8. [Hooks Customizados (`src/hooks/`)](#8-hooks-customizados-srchooks)
9. [Componentes React Detalhados (`src/componentes/`)](#9-componentes-react-detalhados-srccomponentes)
10. [Guia Rápido de Manutenção (Passo a Passo)](#10-guia-rápido-de-manutenção-passo-a-passo)

---

## 1. Visão Geral e Stack Utilizada

A landing page anterior (HTML, CSS e JavaScript puros — preservada intacta dentro da pasta `backup-antigo/`) foi migrada para uma aplicação moderna com a mesma stack do seu projeto **CalkPro**, com **alternância de tema Claro (padrão: Creme Marfim `#EDE6D6` + Ouro Metálico) e Escuro (Preto Obsidiana `#0b0b0b` + Ouro Metálico)**:

| Tecnologia | Versão / Função | Papel no Projeto |
| :--- | :--- | :--- |
| **React** | `^19.3.1` | Construção da interface modular em componentes reutilizáveis e interativos. |
| **TypeScript** | `~7.0.2` | Tipagem estática para evitar erros de digitação em dados, props e estados. |
| **Vite** | `^8.3.5` | Servidor local ultrarrápido (`npm run dev`) e empacotamento otimizado para produção (`npm run build`). |
| **Tailwind CSS v4** | `^4.3.3` | Estilização utilitária moderna integrada via plugin oficial `@tailwindcss/vite`. |
| **Lucide React** | `^1.63.0` | Biblioteca leve de ícones vetoriais (setas, troféu, maleta, copiar e-mail, localização, zoom, etc.). |
| **Google Fonts** | `Manrope` + `DM Mono` | Tipografia editorial principal (`Manrope`) e técnica/monoespaçada (`DM Mono`), carregadas diretamente no `index.html`. |

---

## 2. Estrutura de Pastas e Função de Cada Arquivo

```text
Landingpage_cassio/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml        # Workflow automático que compila (dist/) e publica no GitHub Pages
├── backup-antigo/                  # Cópia completa da versão antiga (HTML, CSS, JS, CNAME e imagens)
├── public/
│   ├── CNAME                       # Copiado para dist/CNAME no build para manter cassio-cortelini.com.br no GitHub Pages
│   └── imagens/                    # Arquivos estáticos servidos diretamente em "/imagens/..."
│       ├── fav_icon.jpg            # Ícone exibido na aba do navegador
│       ├── imagem_perfil.jpg       # Foto circular exibida no Hero
│       ├── logo_campus_ifrs.jpg    # Logo oficial do IFRS Campus Veranópolis
│       └── logo_madre.png          # Logo oficial do Instituto Madre Gentília Clivatti
├── src/
│   ├── principal.tsx               # Ponto de entrada: conecta o React à <div id="raiz"> do index.html
│   ├── Aplicacao.tsx               # Componente raiz que organiza a página inteira (01 → 07)
│   ├── vite-env.d.ts               # Declarações de tipos do Vite (permite importar CSS e assets no TS)
│   ├── estilos/
│   │   └── global.css              # Importação do Tailwind, tokens/variáveis CSS (Preto + Dourado) e animações
│   ├── tipos/
│   │   └── portfolio.ts            # Todas as interfaces e tipos TypeScript do portfólio
│   ├── dados/
│   │   └── dadosPortfolio.ts       # ÚNICO arquivo de conteúdo: textos, links, projetos, tecnologias, experiência e contatos
│   ├── hooks/
│   │   ├── useRevelarAoRolar.ts    # Hook que anima blocos suavemente quando entram na tela
│   │   ├── useSecaoAtiva.ts        # Hook que detecta a seção atual e calcula o progresso da rolagem
│   │   └── useTema.ts              # Hook que alterna Claro (padrão) / Escuro e salva no localStorage
│   └── componentes/
│       ├── Cabecalho.tsx           # Menu fixo, barra de progresso, destaque da seção ativa e menu mobile
│       ├── Hero.tsx                # Primeira dobra pessoal (Front-end & Web, evolução em Back-end, foto orbital e CTAs)
│       ├── FaixaTecnologias.tsx    # Faixa dourada animada contínua (marquee) com pausa no hover
│       ├── SecaoSobre.tsx          # Seção 01 — Sobre mim e 3 pilares técnicos
│       ├── SecaoTecnologias.tsx    # Seção 02 — Filtros por categoria e nível (Domínio vs. Explorando)
│       ├── SecaoProjetos.tsx       # Seção 03 — Destaque da Extensão/MEPE (Top 5) + CalkPro + Escala + Calculadora v1
│       ├── SecaoExtensao.tsx       # Seção 04 — Extensão IFRS concluída, Nota 9.0/10 MEPE, Top 5 e zoom nos logos
│       ├── SecaoExperiencia.tsx    # Seção 05 — Experiência profissional dedicada (Medabil), editável no dadosPortfolio.ts
│       ├── SecaoTrajetoria.tsx     # Seção 06 — Linha do tempo vertical
│       ├── SecaoContato.tsx        # Seção 07 — Cartão dourado, WhatsApp, copiar e-mail e grade de 5 canais
│       └── Rodape.tsx              # Rodapé com ano automático e atalho "Voltar ao topo"
├── index.html                      # HTML base com SEO, Open Graph, Google Fonts e #raiz
├── package.json                    # Lista de dependências e scripts (dev, build, preview)
├── tsconfig.json                   # Referência raiz do TypeScript
├── tsconfig.app.json               # Regras estritas do TypeScript para os arquivos em src/
├── tsconfig.node.json              # Regras do TypeScript para o vite.config.ts
├── vite.config.ts                  # Configuração do Vite (plugins React e Tailwind v4)
├── vercel.json                     # Configuração pronta para deploy automático na Vercel
├── CNAME                           # Registro do domínio personalizado (cassio-cortelini.com.br)
├── README.md                       # Resumo principal exibido na página inicial do GitHub
└── DOCUMENTACAO_LANDING_PAGE.md    # Este guia completo
```

---

## 3. Como Executar Localmente e Publicar na Vercel

### Rodar no seu computador
```bash
# 1. Instalar as dependências (necessário apenas na primeira vez ou ao adicionar pacotes)
npm install

# 2. Abrir o servidor de desenvolvimento local com recarregamento instantâneo
npm run dev
```
O Vite exibirá no terminal o endereço local (normalmente `http://localhost:5173`).

### Gerar a versão de produção e testar localmente
```bash
# Verifica todos os tipos TypeScript (tsc -b) e gera a pasta dist/ otimizada
npm run build

# Visualiza exatamente o resultado final que irá ao ar
npm run preview
```

### Publicar no GitHub Pages (domínio `cassio-cortelini.com.br`)
Como projetos em React + TypeScript precisam ser compilados pelo Vite antes de ir ao ar, o repositório conta com o workflow automático `.github/workflows/deploy-pages.yml` e o arquivo `public/CNAME`:

1. No GitHub, abra **Settings → Pages** do repositório `Landingpage_cassio`.
2. Em **Build and deployment → Source**, selecione **GitHub Actions** (no lugar de *Deploy from a branch*).
3. A cada `git push` na branch `main`, o GitHub executa `npm ci` + `npm run build` e publica automaticamente a pasta `dist/` já compilada em `https://cassio-cortelini.com.br`.

### Publicar na Vercel (alternativa)
1. Importe o repositório `RaaaV50/Landingpage_cassio` na Vercel.
2. Como o arquivo `vercel.json` já declara `"framework": "vite"`, `"buildCommand": "npm run build"` e `"outputDirectory": "dist"`, a Vercel compila e publica automaticamente.
3. Caso migre o domínio para a Vercel, basta apontar o DNS de `cassio-cortelini.com.br` em **Settings → Domains**.

---

## 4. Fluxo de Funcionamento da Aplicação

O carregamento acontece nesta ordem:

1. O navegador abre `index.html`, carrega as fontes `Manrope` e `DM Mono` e executa `src/principal.tsx`.
2. `src/principal.tsx` localiza o elemento `<div id="raiz"></div>` na variável `elementoRaiz`, importa `src/estilos/global.css` e renderiza `<Aplicacao />` dentro do `<StrictMode>` do React.
3. `src/Aplicacao.tsx` executa dois hooks globais:
   - `useRevelarAoRolar()`: procura todos os elementos com a classe `.revelar` e aplica `.visivel` assim que aparecem na janela.
   - `useSecaoAtiva()`: devolve `{ secaoAtiva, progressoRolagem, paginaRolada }` em tempo real conforme o visitante rola a página.
4. `<Aplicacao />` repassa esses valores para `<Cabecalho />` e renderiza todas as seções na sequência editorial `01` a `07`, todas alimentadas pelos dados centralizados de `src/dados/dadosPortfolio.ts`.

---

## 5. Estilos Globais e Variáveis CSS (`src/estilos/global.css`)

As cores e fontes são definidas simultaneamente no bloco `@theme` (para o Tailwind CSS v4) e no bloco `:root` (variáveis CSS padrão). **Trocar uma variável aqui altera automaticamente a página inteira.**

### Tabela completa de variáveis CSS

| Variável CSS | Valor Atual | Onde é usada e o que controla |
| :--- | :--- | :--- |
| `--cor-fundo` | `#0b0b0b` | Fundo escuro principal (preto obsidiana) de toda a página e cartões padrão. |
| `--cor-fundo-suave` | `#11110f` | Tom de fundo secundário suavemente elevado. |
| `--cor-superficie` | `#161512` | Fundo de cartões destacados (painel de filtros, Extensão, Experiência e hover de itens). |
| `--cor-superficie-elevada` | `#1e1c18` | Tom de elevação extra para contraste sutil. |
| `--cor-superficie-clara` | `#f3f0e6` | Fundo claro (marfim quente) usado no cartão do Instituto Madre Gentília e no botão principal do Contato. |
| `--cor-texto` | `#f2f0e8` | Cor principal de títulos, nomes e links de maior destaque. |
| `--cor-texto-suave` | `#a8a498` | Cor dos parágrafos, descrições e textos secundários. |
| `--cor-texto-fraco` | `#7c786d` | Cor de metadados, rótulos discretos, rodapé e tecnologias em nível "Explorando". |
| `--cor-tinta` | `#14130f` | Cor escura de texto aplicada sobre fundos claros (`--cor-superficie-clara`) ou sobre o dourado (`--cor-destaque`). |
| `--cor-destaque` | `#e0b952` | **Cor base do dourado metálico**: bordas finas, ícones e brilhos dinâmicos (`color-mix`). |
| `--cor-destaque-clara` | `#fae8a4` | Ponto de luz champanhe usado em reflexos, realces e hover. |
| `--cor-destaque-escura` | `#8a6415` | Ouro bronze profundo usado em destaques sobre fundos claros (`--cor-superficie-clara`). |
| `--gradiente-dourado-texto` | `linear-gradient(118deg, ...)` | Gradiente metálico luminoso (ouro + brilho champanhe `#fff5cc` + bronze) aplicado em títulos e números via `.texto-dourado`. |
| `--gradiente-dourado-superficie` | `linear-gradient(132deg, ...)` | Acabamento de ouro escovado metálico aplicado em botões, marca `C.`, faixa animada e cartão de contato via `.superficie-dourada` / `.botao-dourado`. |
| `--gradiente-dourado-linha` | `linear-gradient(90deg, ...)` | Gradiente horizontal brilhante aplicado em barras finas, barra de progresso e sublinhado do sobrenome via `.linha-dourada`. |
| `--cor-linha` | `rgba(242, 240, 232, 0.13)` | Linhas arquitetônicas finas que separam seções, grades e cartões no fundo escuro. |
| `--cor-linha-forte` | `rgba(242, 240, 232, 0.25)` | Borda de maior visibilidade em interações. |
| `--cor-linha-escura` | `rgba(20, 19, 15, 0.16)` | Linhas divisórias dentro do cartão claro da Extensão Curricular. |
| `--fonte-principal` | `"Manrope", Arial, sans-serif` | Tipografia principal de títulos e textos corridos. |
| `--fonte-mono` | `"DM Mono", "Courier New", monospace` | Tipografia técnica usada em números (`01` a `07`), tags, código, rótulos e rodapé. |
| `--rotacao-cartao` | `-4deg` / `3deg` (inline no Hero) | Variável CSS local usada pela animação `@keyframes flutuar-suave` para manter a inclinação de cada cartão de código enquanto ele flutua. |

### Classes utilitárias e animações definidas no `global.css`

- `.texto-dourado`: aplica reflexo metálico de ouro nos títulos em destaque e na nota `9.0 / 10` da MEPE usando `background-clip: text` e brilho sutil (`drop-shadow`).
- `.superficie-dourada`: cria o efeito de placa de ouro metálico escovado (gradiente + luz superior interna `inset`) na marca `C.`, faixa animada, aba ativa e cartão de contato.
- `.linha-dourada`: aplica reflexo dourado em linhas finas, barra de progresso de rolagem e barra superior dos cartões de domínio.
- `.botao-dourado`: botão em ouro metálico com animação de feixe de brilho especular diagonal (`::after`) ao passar o mouse.
- `.textura-ruido`: camada fixa com SVG de ruído fotográfico bem discreto (`opacity: 0.028`) sem bloquear cliques (`pointer-events: none`).
- `.container-secao`: limita a largura máxima do conteúdo em `1180px` com margem lateral responsiva.
- `.destaque-sobrenome`: aplica o sublinhado dourado inclinado abaixo do sobrenome `CORTELINI` no Hero.
- `.revelar`, `.revelar.visivel`, `.atraso-1`, `.atraso-2`, `.atraso-3`: controlam o fade-in com subida suave (`translateY(22px) -> 0`) acionado pelo hook `useRevelarAoRolar`.
- `@keyframes deslizar-faixa` e `.trilho-faixa`: movem a faixa dourada de tecnologias continuamente (`-50%`), pausando quando o mouse passa sobre `.faixa-tecnologias`.
- `@keyframes pulsar-status` e `.ponto-status`: criam o anel pulsante dourado no ponto de "Disponível para oportunidades" e na etapa atual da linha do tempo.
- `@keyframes flutuar-suave`: flutuação suave dos cartões de código no Hero.
- `@media (prefers-reduced-motion: reduce)`: desativa automaticamente animações caso o visitante tenha essa opção de acessibilidade ligada no sistema operacional.

---

## 6. Tipos TypeScript (`src/tipos/portfolio.ts`)

Cada `type` e `interface` define exatamente o formato obrigatório dos dados, garantindo alerta imediato no editor caso algum campo obrigatório falte.

| Tipo / Interface | Propriedades e Significado |
| :--- | :--- |
| `IdSecao` | União literal dos IDs válidos da página: `"topo"`, `"sobre"`, `"tecnologias"`, `"projetos"`, `"extensao"`, `"experiencia"`, `"trajetoria"`, `"contato"`. |
| `ItemNavegacao` | `idSecao` (destino da âncora), `rotulo` (texto exibido), `numero` (`"01"` a `"07"`), `ehDestaqueContato?` (ativa seta destacada no link "Falar comigo"). |
| `NivelDominio` | Aceita apenas `"dominio"` (tecnologias que você domina) ou `"explorando"` (contato / estudo). |
| `CategoriaTecnologia` | Categorias do filtro: `"todas"`, `"frontend"`, `"dados-observabilidade"`, `"backend-linguagens"`, `"infra-devops"`. |
| `AbaCategoriaTecnologia` | `id` (valor de `CategoriaTecnologia`) e `rotulo` (texto do botão da aba). |
| `Tecnologia` | `id`, `nome`, `categoria`, `nivel`, `resumo`, `urlOficial`, `slugIcone?` (nome no CDN Simple Icons), `corIcone?` (hex sem `#`) e `siglaFallback` (2 letras exibidas se o ícone externo não carregar). |
| `PilarHabilidade` | `numero`, `titulo`, `descricao` — usado nos 3 cartões da seção "Sobre mim". |
| `Projeto` | `id`, `numero`, `titulo`, `status`, `seloDestaque?`, `descricao`, `tecnologias` (lista de tags), `urlPrincipal`, `rotuloAcaoPrincipal`, `ehLinkInterno?` (abre na mesma aba quando aponta para `#extensao`), `urlRepositorio?` (link do GitHub), `destaquePrincipal?` (ativa o estilo visual de destaque MEPE). |
| `ItemFichaExtensao` | `numero`, `rotulo`, `valor` — cada linha da ficha técnica clara na seção 04. |
| `DadosExtensaoCurricular` | Reúne todos os campos da extensão IFRS + premiação MEPE (`notaMepe`, `posicaoMepe`, `tituloPremiacao`, `resumoPremiacao`, caminhos e `alt` dos logos, tags e `fichaTecnica`). |
| `ExperienciaProfissional` | `id`, `numero`, `empresa`, `cargo`, `periodo`, `localizacao`, `ehAtual?`, `resumo`, `atividades` (lista de tópicos) e `areas` (etiquetas). |
| `EtapaTrajetoria` | `id`, `periodo`, `titulo`, `descricao`, `ehAtual?` (acende o ponto dourado pulsante no topo da timeline). |
| `CanalContato` | `id`, `nome`, `identificador` (handle/e-mail exibido abaixo do nome), `url` e `externo` (`true` abre em nova aba). |

---

## 7. Variáveis e Dados Centralizados (`src/dados/dadosPortfolio.ts`)

Este é o **cérebro de conteúdo** da landing page. Quase todas as alterações de texto, links, experiências, projetos e skills são feitas aqui, sem precisar mexer na lógica React.

| Constante Exportada | Tipo | O que controla na página |
| :--- | :--- | :--- |
| `CONFIGURACAO_GERAL` | Objeto `as const` | Nome completo, iniciais (`C`), título principal (`Desenvolvedor / Front-end & Web`), `subtituloEvolucaoHero` (`Foco em Front-end · evoluindo em Back-end e DevOps`), flag `disponivelParaOportunidades`, selo do topo, localização (`Nova Bassano, RS`), caminho da `fotoPerfil`, texto do Hero, `linkWhatsapp` (`https://wa.link/zb8n40`), `emailContato`, `linkLattes` (CNPq), links de redes e textos dos 2 cartões flutuantes de código do Hero (`stackPrincipal` e `<MEPE nota={9.0} /> · top 5 da banca · IFRS`). |
| `ITENS_NAVEGACAO` | `ItemNavegacao[]` | Lista dos 7 links do menu superior desktop e da gaveta mobile (`01` a `07`). |
| `ITENS_FAIXA_TECNOLOGIAS` | `string[]` | Palavras que deslizam na faixa dourada horizontal logo abaixo do Hero. |
| `DADOS_SOBRE` | Objeto `as const` | Subtítulo, título principal, array `paragrafos` com sua apresentação pessoal e rótulo do link do GitHub. |
| `PILARES_HABILIDADES` | `PilarHabilidade[]` | Os 3 cartões de pilares técnicos: `01 Front-end Moderno`, `02 Bancos de Dados & Back-end`, `03 Infraestrutura & DevOps`. |
| `ABAS_CATEGORIAS_TECNOLOGIAS` | `AbaCategoriaTecnologia[]` | As 5 abas de filtro da seção 02 (`Todas`, `Front-end`, `Dados & Observabilidade`, `Back-end & Linguagens`, `Infraestrutura & DevOps`). |
| `LISTA_TECNOLOGIAS` | `Tecnologia[]` | Todas as **21 tecnologias** organizadas entre `nivel: "dominio"` (React, TypeScript, Tailwind CSS, Vite, JavaScript, HTML5, CSS3, PostgreSQL, SQLite) e `nivel: "explorando"` (Grafana, Python, Django, C/C++, Android Studio, PowerShell, Git & GitHub, Docker, Linux, Ubuntu, Debian, Microsoft Azure). |
| `LISTA_PROJETOS` | `Projeto[]` | Os 4 projetos em ordem estratégica: `01` Extensão IFRS / Destaque MEPE (9.0/10 · Top 5), `02` CalkPro, `03` Escala para Enfermagem e `04` Calculadora de Investimentos (v1). |
| `DADOS_EXTENSAO` | `DadosExtensaoCurricular` | Todos os dados oficiais do projeto do IFRS Campus Veranópolis / Instituto Madre Gentília Clivatti (FEV/2026 — DEZ/2026), conclusão com certificado e premiação MEPE (`9.0 / 10` e `Top 5 da Banca`). |
| `EXPERIENCIAS_PROFISSIONAIS` | `ExperienciaProfissional[]` | Lista de experiências profissionais exibida na seção 05 (iniciando com **Medabil — Sistemas Construtivos S/A** em formato discreto pronto para personalizar cargo, período e tópicos). |
| `ETAPAS_TRAJETORIA` | `EtapaTrajetoria[]` | As 5 etapas cronológicas da seção 06 (da mais recente para o ponto de partida). |
| `CANAIS_CONTATO` | `CanalContato[]` | Os 6 canais da barra inferior de contato na seção 07: GitHub, LinkedIn, Currículo Lattes (CNPq), E-mail, Instagram e WhatsApp. |

---

## 8. Hooks Customizados (`src/hooks/`)

### `useRevelarAoRolar(limiarVisibilidade = 0.12)` — `src/hooks/useRevelarAoRolar.ts`
Substitui o antigo `IntersectionObserver` do `script.js` dentro do ciclo de vida do React (`useEffect`).

- **Parâmetro `limiarVisibilidade`**: fração do elemento que precisa aparecer na tela para disparar a animação (padrão `0.12`, ou seja, 12%).
- **Variável `elementosParaRevelar`**: busca todos os elementos com a classe `.revelar`.
- **Variável `prefereMenosMovimento`**: consulta `window.matchMedia("(prefers-reduced-motion: reduce)").matches`. Se ativo, revela tudo na hora sem animação.
- **Variável `observador`**: instância de `IntersectionObserver` que adiciona `.visivel` assim que `entrada.isIntersecting` for `true` e para de observar o elemento (`unobserve`) para economizar CPU.
- **Limpeza (`return () => observador.disconnect()`)**: desconecta o observador automaticamente se o componente for desmontado.

### `useTema()` — `src/hooks/useTema.ts`
Controla a troca entre **Tema Claro (Branco + Ouro Metálico — padrão)** e **Tema Escuro (Preto + Ouro Metálico)**:

- **Tipo `TemaPagina`**: `"claro" | "escuro"`.
- **Constante `CHAVE_TEMA_STORAGE`**: `"portfolio-cassio-tema"` (chave gravada no `localStorage`).
- **Estado `tema`**: inicia lendo a preferência salva do visitante (ou `"claro"` na primeira visita).
- **Efeito (`useEffect`)**: aplica `document.documentElement.dataset.tema = tema`, atualiza `<meta name="theme-color">` (`#ede6d6` no claro, `#0b0b0b` no escuro) e grava a escolha no `localStorage`. Um script curto no `index.html` também lê essa chave antes da primeira renderização para evitar qualquer piscada ao recarregar.
- **Função `alternarTema()`**: inverte o tema atual ao clicar no botão **Claro / Escuro** no cabeçalho.

### `useSecaoAtiva()` — `src/hooks/useSecaoAtiva.ts`
Monitora a rolagem da página e retorna um objeto `ResultadoSecaoAtiva`:

- **Constante `ORDEM_SECOES`**: ordem vertical dos IDs das seções (`topo`, `sobre`, `tecnologias`, `projetos`, `extensao`, `experiencia`, `trajetoria`, `contato`).
- **Estado `secaoAtiva` (`useState<IdSecao>`)**: armazena qual seção está visível no terço superior da janela (`linhaReferencia = deslocamentoVertical + window.innerHeight * 0.32`). Usado para sublinhar o link ativo no menu.
- **Estado `progressoRolagem` (`useState<number>`)**: percentual calculado de `0` a `100` (`deslocamentoVertical / alturaTotalRolavel * 100`). Alimenta a barra fina dourada no topo da tela.
- **Estado `paginaRolada` (`useState<boolean>`)**: vira `true` quando `window.scrollY > 24`, aplicando o efeito translúcido (`backdrop-blur`) no cabeçalho fixo.

---

## 9. Componentes React Detalhados (`src/componentes/`)

### 1. `Cabecalho.tsx`
- **Props recebidas (`PropsCabecalho`)**: `secaoAtiva`, `progressoRolagem` e `paginaRolada`.
- **Estado interno**: `menuMobileAberto` (`boolean`, inicia em `false`) controla se o menu suspenso do celular está aberto.
- **Funções internas**: `alternarMenuMobile()` e `fecharMenuMobile()` (também acionada pela tecla `Escape`).
- **Acessibilidade**: gerencia `aria-expanded`, `aria-controls="navegacao-principal"` e `aria-label`.

### 2. `Hero.tsx`
- Componente focado 100% na sua **marca pessoal** (sem selos de empresa).
- Exibe o selo de disponibilidade, o título principal `CASSIO CORTELINI / Desenvolvedor / Front-end & Web.`, o subtítulo discreto `subtituloEvolucaoHero` indicando evolução em Back-end e DevOps, botões de ação e o painel orbital com foto, localização (`Nova Bassano, RS`) e os cartões flutuantes (`stackPrincipal` e `<MEPE nota={9.0} /> · top 5 da banca · IFRS`).

### 3. `FaixaTecnologias.tsx`
- **Variável `listasDuplicadas = [0, 1]`**: renderiza `ITENS_FAIXA_TECNOLOGIAS` duas vezes lado a lado dentro de `.trilho-faixa` (a segunda cópia com `aria-hidden={true}` para acessibilidade) criando o loop infinito sem cortes.

### 4. `SecaoSobre.tsx`
- Consome `DADOS_SOBRE`, `CONFIGURACAO_GERAL.linkGithub` e `PILARES_HABILIDADES`.
- Organiza o texto em duas colunas no desktop e uma grade arquitetônica de 3 colunas (`gap-px`) para os pilares técnicos.

### 5. `SecaoTecnologias.tsx`
- **Subcomponente `IconeTecnologia`**: controla o estado `erroAoCarregar` (`boolean`) para mostrar `tecnologia.siglaFallback` automaticamente caso o ícone externo não carregue.
- **Estados internos**:
  - `categoriaSelecionada` (`CategoriaTecnologia`, padrão `"todas"`): aba de área ativa.
  - `nivelSelecionado` (`FiltroNivel`, padrão `"todos"`): filtro entre `"todos"`, `"dominio"` e `"explorando"`.
- **Variáveis memorizadas (`useMemo`)**: `totalDominio` (`9`), `totalExplorando` (`12`) e `tecnologiasFiltradas`.
- **Função `contarPorCategoria(categoria)`**: recalcula dinamicamente os números exibidos nas abas.
- **Diferenciação visual**: cartões com `ehDominio === true` recebem barra superior dourada, fundo quente escuro (`#15130f`) e selo `"Domínio"`.

### 6. `SecaoProjetos.tsx`
- Percorre `LISTA_PROJETOS`.
- **Variável local `ehPrincipal = Boolean(projeto.destaquePrincipal)`**: destaca a Extensão Curricular IFRS / MEPE (`Nota 9.0/10 · Top 5 da Banca`) com faixa lateral dourada, selo com troféu e âncora direta para `#extensao`.
- Os demais projetos (`CalkPro`, `Escala para Enfermagem` e `Calculadora de Investimentos v1`) exibem botão para abrir o projeto no ar e botão para o repositório no GitHub.

### 7. `SecaoExtensao.tsx`
- **Estado interno `imagemAmpliada` (`ImagemVisualizada | null`)**: abre um modal acessível (`role="dialog"`, fecha com `Escape` ou clique fora) ao clicar nos logos do IFRS ou do Instituto Madre Gentília Clivatti.
- Exibe o bloco dedicado à premiação **MEPE (`9.0 / 10` e `Top 5 da Banca` · `Certificado`)** e o painel lateral claro contrastante (`--cor-superficie-clara`) com detalhes em dourado bronze (`#8a6512`).

### 8. `SecaoExperiencia.tsx`
- Seção `05` dedicada exclusivamente ao seu histórico profissional (`EXPERIENCIAS_PROFISSIONAIS`), mantendo a Medabil separada da vitrine pessoal do Hero.
- Renderiza um cartão editorial por experiência com faixa dourada lateral (quando `ehAtual: true`), empresa, cargo, período, localização, resumo, lista de atividades e etiquetas de áreas.

### 9. `SecaoTrajetoria.tsx`
- Seção `06` que percorre `ETAPAS_TRAJETORIA` em linha do tempo vertical, com título fixo à esquerda no desktop (`lg:sticky lg:top-28`) e ponto dourado pulsante na etapa atual (`ehAtual: true`).

### 10. `SecaoContato.tsx`
- Seção `07` com cartão principal em dourado editorial (`--cor-destaque`) e alto contraste escuro (`#14130f` e `#3d2d09`).
- **Estado interno `emailCopiado` (`boolean`)** e função `copiarEmailParaAreaTransferencia()` para copiar `cassio_cortelini@hotmail.com` com feedback instantâneo `"E-mail copiado!"`.
- Grade inferior com os 5 canais de `CANAIS_CONTATO` (GitHub, LinkedIn, E-mail, Instagram e WhatsApp).

### 11. `Rodape.tsx`
- **Variável local `anoAtual = new Date().getFullYear()`**: mantém o ano dos direitos autorais atualizado automaticamente.

---

## 10. Guia Rápido de Manutenção (Passo a Passo)

### Quero personalizar minha experiência na Medabil (cargo, datas ou atividades)
Abra `src/dados/dadosPortfolio.ts`, localize a constante `EXPERIENCIAS_PROFISSIONAIS` e edite `cargo`, `periodo`, `resumo`, `atividades` e `areas`. Para incluir futuras experiências, basta adicionar outro objeto ao array.

### Quero mudar o link do WhatsApp
Abra `src/dados/dadosPortfolio.ts` e altere apenas `CONFIGURACAO_GERAL.linkWhatsapp`. Tanto o botão principal quanto o item da grade inferior de contatos serão atualizados juntos.

### Quero promover uma tecnologia de "Explorando" para "Domínio"
Abra `src/dados/dadosPortfolio.ts`, encontre a tecnologia em `LISTA_TECNOLOGIAS` e troque:
```ts
nivel: "explorando",
```
para:
```ts
nivel: "dominio",
```
Os contadores, filtros e o destaque visual dourado serão recalculados automaticamente pelo React.

### Quero adicionar uma nova tecnologia ou projeto
- **Tecnologia:** adicione um objeto em `LISTA_TECNOLOGIAS` dentro de `src/dados/dadosPortfolio.ts`.
- **Projeto:** adicione um objeto em `LISTA_PROJETOS` dentro de `src/dados/dadosPortfolio.ts`.

### Quero ajustar o tom do dourado ou trocar a cor principal
Abra `src/estilos/global.css` e altere `--cor-destaque`, `--cor-destaque-clara` e `--cor-destaque-escura` (tanto no bloco `@theme` quanto no `:root`).

### Quero trocar a foto de perfil ou logos
Substitua os arquivos dentro de `public/imagens/` mantendo os mesmos nomes, ou adicione novos arquivos e atualize o caminho correspondente em `src/dados/dadosPortfolio.ts`.

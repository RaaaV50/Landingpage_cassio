import type {
  AbaCategoriaTecnologia,
  CanalContato,
  DadosExtensaoCurricular,
  EtapaTrajetoria,
  ExperienciaProfissional,
  ItemNavegacao,
  PilarHabilidade,
  Projeto,
  Tecnologia,
} from "../tipos/portfolio";

/**
 * ============================================================================
 * DADOS CENTRALIZADOS DO PORTFÓLIO DE CASSIO CORTELINI
 * Edite apenas este arquivo para atualizar textos, links, experiências,
 * projetos, tecnologias, conquistas e contatos em toda a landing page.
 * ============================================================================
 */

/** Informações principais do perfil, links globais e cabeçalho/hero */
export const CONFIGURACAO_GERAL = {
  nomeCompleto: "Cassio Cortelini",
  primeiroNome: "CASSIO",
  sobrenome: "CORTELINI",
  iniciaisMarca: "C",
  linhaCargoSuperior: "Desenvolvedor",
  linhaCargoInferior: "Front-end & Web",
  subtituloEvolucaoHero: "Foco em Front-end · evoluindo em Back-end e DevOps",
  disponivelParaOportunidades: true,
  textoSeloStatus: "Disponível para oportunidades",
  localizacao: "Nova Bassano, RS",
  fotoPerfil: "./imagens/imagem_perfil.jpg",
  textoIntroHero:
    "Olá, eu sou o Cassio! Construo interfaces modernas com React, TypeScript e Tailwind CSS, trabalho com bancos de dados relacionais e sigo evoluindo em back-end para transformar ideias em projetos reais.",
  /** Link centralizado do WhatsApp (usado nos botões de contato) */
  linkWhatsapp: "https://wa.link/zb8n40",
  emailContato: "cassio_cortelini@hotmail.com",
  linkGithub: "https://github.com/RaaaV50",
  linkLinkedin: "https://www.linkedin.com/in/cassio-cortelini",
  linkInstagram: "https://instagram.com/cassiocorte_",
  linkLattes: "https://busca-cv-lattes.cnpq.br/curriculo/4202832690080697",
  /** Texto dos cartões decorativos de código flutuantes no Hero */
  cartaoCodigoTopoChave: "stackPrincipal",
  cartaoCodigoTopoValor: "['React', 'TS', 'Tailwind']",
  cartaoCodigoBaseTag: "<MEPE nota={9.0} />",
  cartaoCodigoBaseLegenda: "top 5 da banca · IFRS",
} as const;

/** Itens do menu superior (desktop e mobile) */
export const ITENS_NAVEGACAO: ItemNavegacao[] = [
  { idSecao: "sobre", rotulo: "Sobre", numero: "01" },
  { idSecao: "tecnologias", rotulo: "Tecnologias", numero: "02" },
  { idSecao: "projetos", rotulo: "Projetos", numero: "03" },
  { idSecao: "extensao", rotulo: "Extensão", numero: "04" },
  { idSecao: "experiencia", rotulo: "Experiência", numero: "05" },
  { idSecao: "trajetoria", rotulo: "Trajetória", numero: "06" },
  {
    idSecao: "contato",
    rotulo: "Falar comigo",
    numero: "07",
    ehDestaqueContato: true,
  },
];

/** Itens da faixa animada horizontal (marquee) logo abaixo do Hero */
export const ITENS_FAIXA_TECNOLOGIAS: string[] = [
  "REACT",
  "TYPESCRIPT",
  "TAILWIND CSS",
  "VITE",
  "JAVASCRIPT",
  "HTML5 & CSS3",
  "POSTGRESQL",
  "SQLITE",
  "PYTHON & DJANGO",
  "DOCKER",
  "LINUX",
  "AZURE",
  "GRAFANA",
  "APRENDIZADO CONTÍNUO",
];

/** Conteúdo da seção 01 — Sobre mim */
export const DADOS_SOBRE = {
  subtituloCurto: "Código com propósito e curiosidade.",
  tituloNormal: "Aprender e construir é o meu",
  tituloDestaque: "projeto principal.",
  paragrafos: [
    "Minha jornada começou criando interfaces e pequenos projetos para entender como boas ideias ganham forma na tela. Hoje, domino o desenvolvimento front-end moderno com React, TypeScript, Vite e Tailwind CSS, além de bancos de dados relacionais com PostgreSQL e SQLite.",
    "Sigo expandindo minha base em back-end (Python e Django) e infraestrutura & DevOps (Docker, Linux, Azure e Grafana), aplicando cada aprendizado em entregas reais — como a extensão universitária no IFRS premiada na MEPE (nota 9.0/10, Top 5 da banca) e plataformas próprias como o CalkPro.",
  ],
  rotuloLinkGithub: "Conheça meu GitHub",
} as const;

/** Três pilares principais exibidos na grade da seção "Sobre mim" */
export const PILARES_HABILIDADES: PilarHabilidade[] = [
  {
    numero: "01",
    titulo: "Front-end Moderno",
    descricao:
      "Interfaces rápidas, responsivas e bem estruturadas com React, TypeScript, Vite, Tailwind CSS, HTML5 e CSS3.",
  },
  {
    numero: "02",
    titulo: "Bancos de Dados & Back-end",
    descricao:
      "Domínio em PostgreSQL e SQLite, integração com APIs reais (Banco Central, B3) e evolução constante em Python & Django.",
  },
  {
    numero: "03",
    titulo: "Infraestrutura & DevOps",
    descricao:
      "Contato prático com Docker, Linux (Ubuntu e Debian), Microsoft Azure, Grafana e scripts de automação.",
  },
];

/** Abas de categorias disponíveis no filtro interativo da seção 02 */
export const ABAS_CATEGORIAS_TECNOLOGIAS: AbaCategoriaTecnologia[] = [
  { id: "todas", rotulo: "Todas" },
  { id: "frontend", rotulo: "Front-end" },
  { id: "dados-observabilidade", rotulo: "Dados & Observabilidade" },
  { id: "backend-linguagens", rotulo: "Back-end & Linguagens" },
  { id: "infra-devops", rotulo: "Infraestrutura & DevOps" },
];

/**
 * Lista completa de tecnologias, linguagens e frameworks.
 * - nivel: "dominio" -> tecnologias que você já domina e utiliza com segurança.
 * - nivel: "explorando" -> tecnologias que já teve contato ou está aprofundando.
 */
export const LISTA_TECNOLOGIAS: Tecnologia[] = [
  // ==================== FRONT-END (DOMÍNIO) ====================
  {
    id: "react",
    nome: "React",
    categoria: "frontend",
    nivel: "dominio",
    resumo: "Componentização, hooks, estados e interfaces reativas modernas.",
    urlOficial: "https://react.dev/",
    slugIcone: "react",
    corIcone: "61dafb",
    siglaFallback: "RE",
  },
  {
    id: "typescript",
    nome: "TypeScript",
    categoria: "frontend",
    nivel: "dominio",
    resumo: "Tipagem estática para projetos seguros, legíveis e escaláveis.",
    urlOficial: "https://www.typescriptlang.org/",
    slugIcone: "typescript",
    corIcone: "3178c6",
    siglaFallback: "TS",
  },
  {
    id: "tailwind",
    nome: "Tailwind CSS",
    categoria: "frontend",
    nivel: "dominio",
    resumo: "Estilização utilitária ágil, consistente e responsiva (v4).",
    urlOficial: "https://tailwindcss.com/",
    slugIcone: "tailwindcss",
    corIcone: "06b6d4",
    siglaFallback: "TW",
  },
  {
    id: "vite",
    nome: "Vite",
    categoria: "frontend",
    nivel: "dominio",
    resumo: "Empacotamento instantâneo e ambiente de desenvolvimento moderno.",
    urlOficial: "https://vite.dev/",
    slugIcone: "vite",
    corIcone: "646cff",
    siglaFallback: "VT",
  },
  {
    id: "javascript",
    nome: "JavaScript",
    categoria: "frontend",
    nivel: "dominio",
    resumo: "Lógica, manipulação de DOM, consumo de APIs e aplicações web.",
    urlOficial: "https://developer.mozilla.org/pt-BR/docs/Web/JavaScript",
    slugIcone: "javascript",
    corIcone: "f7df1e",
    siglaFallback: "JS",
  },
  {
    id: "html5",
    nome: "HTML5",
    categoria: "frontend",
    nivel: "dominio",
    resumo: "Estrutura semântica, acessível e preparada para motores de busca.",
    urlOficial: "https://developer.mozilla.org/pt-BR/docs/Web/HTML",
    slugIcone: "html5",
    corIcone: "e34f26",
    siglaFallback: "H5",
  },
  {
    id: "css3",
    nome: "CSS3",
    categoria: "frontend",
    nivel: "dominio",
    resumo: "Layouts responsivos com Grid e Flexbox, animações e tokens visuais.",
    urlOficial: "https://developer.mozilla.org/pt-BR/docs/Web/CSS",
    slugIcone: "css",
    corIcone: "38bdf8",
    siglaFallback: "C3",
  },

  // ==================== BANCOS DE DADOS (DOMÍNIO) ====================
  {
    id: "postgresql",
    nome: "PostgreSQL",
    categoria: "dados-observabilidade",
    nivel: "dominio",
    resumo: "Modelagem relacional, consultas SQL e integridade de dados.",
    urlOficial: "https://www.postgresql.org/",
    slugIcone: "postgresql",
    corIcone: "4169e1",
    siglaFallback: "PG",
  },
  {
    id: "sqlite",
    nome: "SQLite",
    categoria: "dados-observabilidade",
    nivel: "dominio",
    resumo: "Banco relacional leve para aplicações locais, estudos e sistemas ágeis.",
    urlOficial: "https://www.sqlite.org/",
    slugIcone: "sqlite",
    corIcone: "38bdf8",
    siglaFallback: "SQ",
  },

  // ==================== OBSERVABILIDADE (EXPLORANDO) ====================
  {
    id: "grafana",
    nome: "Grafana",
    categoria: "dados-observabilidade",
    nivel: "explorando",
    resumo: "Dashboards de métricas, visualização e observabilidade de sistemas.",
    urlOficial: "https://grafana.com/",
    slugIcone: "grafana",
    corIcone: "f46800",
    siglaFallback: "GF",
  },

  // ==================== BACK-END & LINGUAGENS (EXPLORANDO) ====================
  {
    id: "python",
    nome: "Python",
    categoria: "backend-linguagens",
    nivel: "explorando",
    resumo: "Aplicado no projeto de extensão do IFRS e em rotinas de lógica e dados.",
    urlOficial: "https://www.python.org/",
    slugIcone: "python",
    corIcone: "3776ab",
    siglaFallback: "PY",
  },
  {
    id: "django",
    nome: "Django",
    categoria: "backend-linguagens",
    nivel: "explorando",
    resumo: "Framework web Python utilizado no sistema social da extensão curricular.",
    urlOficial: "https://www.djangoproject.com/",
    slugIcone: "django",
    corIcone: "44b78b",
    siglaFallback: "DJ",
  },
  {
    id: "c-cpp",
    nome: "C / C++",
    categoria: "backend-linguagens",
    nivel: "explorando",
    resumo: "Fundamentos de algoritmos, memória e estrutura de dados na graduação.",
    urlOficial: "https://isocpp.org/",
    slugIcone: "cplusplus",
    corIcone: "00599c",
    siglaFallback: "C+",
  },
  {
    id: "android-studio",
    nome: "Android Studio",
    categoria: "backend-linguagens",
    nivel: "explorando",
    resumo: "Contato inicial com desenvolvimento de aplicativos móveis Android.",
    urlOficial: "https://developer.android.com/studio",
    slugIcone: "androidstudio",
    corIcone: "3ddc84",
    siglaFallback: "AS",
  },
  {
    id: "powershell",
    nome: "PowerShell",
    categoria: "backend-linguagens",
    nivel: "explorando",
    resumo: "Scripts de automação de rotinas e agendamento de tarefas no Windows.",
    urlOficial: "https://learn.microsoft.com/pt-br/powershell/",
    siglaFallback: "PS",
  },

  // ==================== INFRAESTRUTURA & DEVOPS (EXPLORANDO) ====================
  {
    id: "github",
    nome: "Git & GitHub",
    categoria: "infra-devops",
    nivel: "explorando",
    resumo: "Controle de versão, organização de repositórios e publicação contínua.",
    urlOficial: "https://github.com/RaaaV50",
    slugIcone: "github",
    corIcone: "ffffff",
    siglaFallback: "GH",
  },
  {
    id: "docker",
    nome: "Docker",
    categoria: "infra-devops",
    nivel: "explorando",
    resumo: "Contêineres para padronizar ambientes de desenvolvimento e execução.",
    urlOficial: "https://www.docker.com/",
    slugIcone: "docker",
    corIcone: "2496ed",
    siglaFallback: "DK",
  },
  {
    id: "linux",
    nome: "Linux",
    categoria: "infra-devops",
    nivel: "explorando",
    resumo: "Linha de comando, serviços e fundamentos de ambientes Unix/Linux.",
    urlOficial: "https://www.kernel.org/",
    slugIcone: "linux",
    corIcone: "fcc624",
    siglaFallback: "LX",
  },
  {
    id: "ubuntu",
    nome: "Ubuntu",
    categoria: "infra-devops",
    nivel: "explorando",
    resumo: "Administração prática e ambientes de desenvolvimento baseados em Ubuntu.",
    urlOficial: "https://ubuntu.com/",
    slugIcone: "ubuntu",
    corIcone: "e95420",
    siglaFallback: "UB",
  },
  {
    id: "debian",
    nome: "Debian",
    categoria: "infra-devops",
    nivel: "explorando",
    resumo: "Contato com servidores estáveis e gerenciamento de pacotes Linux.",
    urlOficial: "https://www.debian.org/",
    slugIcone: "debian",
    corIcone: "d70a53",
    siglaFallback: "DB",
  },
  {
    id: "azure",
    nome: "Microsoft Azure",
    categoria: "infra-devops",
    nivel: "explorando",
    resumo: "Exploração de serviços em nuvem e infraestrutura corporativa.",
    urlOficial: "https://azure.microsoft.com/",
    siglaFallback: "AZ",
  },
];

/** Projetos selecionados na seção 03 (com a Extensão Curricular / MEPE em destaque principal) */
export const LISTA_PROJETOS: Projeto[] = [
  {
    id: "extensao-ifrs-mepe",
    numero: "01",
    titulo: "Sistema Colaborativo de Medicação e Estoque · IFRS",
    status: "Concluído · Com Certificado",
    seloDestaque: "Projeto Destaque MEPE · 9.0/10 · Top 5 da Banca",
    descricao:
      "Projeto de extensão curricular pelo IFRS Campus Veranópolis desenvolvido para o Instituto Madre Gentília Clivatti. Tecnologia social voltada ao controle de medicação e estoque em instituição de longa permanência para idosos, concluído com certificado e reconhecido como Projeto Destaque na MEPE.",
    tecnologias: ["Python", "Django", "Web", "Tecnologia Social"],
    urlPrincipal: "#extensao",
    rotuloAcaoPrincipal: "Ver conquista e detalhes",
    ehLinkInterno: true,
    destaquePrincipal: true,
  },
  {
    id: "calk-pro",
    numero: "02",
    titulo: "CalkPro · Inteligência & Simulação Financeira",
    status: "Em produção",
    seloDestaque: "Evolução da Calculadora de Investimentos",
    descricao:
      "Plataforma web moderna integrada em tempo real às APIs do Banco Central (CDI, Selic e IPCA) e da B3 (Brapi). Reúne juros compostos, comparador de renda fixa, FIIs (Número Mágico), ações (Método Décio Bazin), metas, aposentadoria e financiamentos.",
    tecnologias: [
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Vite",
      "Zustand",
      "Recharts",
      "APIs BCB & B3",
    ],
    urlPrincipal: "https://calkpro.cassio-cortelini.com.br/simulador",
    rotuloAcaoPrincipal: "Abrir CalkPro",
    urlRepositorio: "https://github.com/RaaaV50/Calk-Pro",
  },
  {
    id: "escala-enfermagem",
    numero: "03",
    titulo: "Escala para Enfermagem",
    status: "Disponível",
    descricao:
      "Sistema web para geração automática de escalas mensais de enfermagem. Distribui plantões (manhã, tarde e noite 12×36h) respeitando folgas, férias e feriados nacionais direto no navegador, sem servidor ou instalação.",
    tecnologias: ["HTML5", "CSS3", "JavaScript"],
    urlPrincipal: "https://escala.cassio-cortelini.com.br",
    rotuloAcaoPrincipal: "Abrir sistema",
    urlRepositorio: "https://github.com/RaaaV50/Projeto_Escala",
  },
  {
    id: "calculadora-investimentos-v1",
    numero: "04",
    titulo: "Calculadora de Investimentos (v1)",
    status: "Versão anterior ao CalkPro",
    descricao:
      "Projeto precursor que deu origem ao CalkPro. Desenvolvido em JavaScript puro como laboratório pessoal para transformar lógica financeira em uma ferramenta simples, com consulta automatizada da taxa CDI direto do Banco Central.",
    tecnologias: ["JavaScript", "HTML5", "CSS3", "API BCB"],
    urlPrincipal: "https://invest.cassio-cortelini.com.br",
    rotuloAcaoPrincipal: "Ver versão original",
    urlRepositorio: "https://github.com/RaaaV50/Calculadora-de-Investimentos",
  },
];

/** Dados completos da seção 04 — Extensão Curricular e Premiação MEPE */
export const DADOS_EXTENSAO: DadosExtensaoCurricular = {
  numeroProjeto: "01",
  tipoProjeto: "Extensão Curricular Concluída · Certificada",
  anoConclusao: "2026",
  tituloOficial:
    "Tecnologia Social para o Cuidado: Sistema Colaborativo de Apoio ao Controle de Medicação e Estoque em Instituições de Longa Permanência para Idosos",
  instituicaoEnsino: "IFRS — Campus Veranópolis",
  instituicaoParceira: "Instituto Madre Gentília Clivatti",
  periodo: "FEV/2026 — DEZ/2026",
  statusConclusao: "Concluído com Certificado",
  notaMepe: "9.0 / 10",
  posicaoMepe: "Top 5 da Banca",
  tituloPremiacao: "Certificado de Projeto Destaque na MEPE",
  resumoPremiacao:
    "Reconhecido pela banca avaliadora entre os 5 melhores projetos apresentados na Mostra de Ensino, Pesquisa e Extensão (MEPE), com nota 9.0/10.",
  tituloRelato: "Impacto real e aprendizado prático",
  relatoExperiencia:
    "Este é o projeto que mais representa minha trajetória até aqui: uniu propósito social, trabalho colaborativo e entrega real certificada. Nele, aprofundei minha visão de sistema de ponta a ponta e tive meu primeiro contato prático com Python e o framework Django aplicados a uma necessidade concreta da comunidade.",
  caminhoLogoIfrs: "./imagens/logo_campus_ifrs.jpg",
  altLogoIfrs: "Logo do IFRS Campus Veranópolis",
  caminhoLogoMadre: "./imagens/logo_madre.png",
  altLogoMadre: "Logo do Instituto Madre Gentília Clivatti",
  tagsTecnologias: [
    "Python",
    "Django",
    "Desenvolvimento Web",
    "Certificado IFRS",
    "Destaque MEPE",
  ],
  fichaTecnica: [
    {
      numero: "01",
      rotulo: "Instituição",
      valor: "Instituto Federal do Rio Grande do Sul (Campus Veranópolis)",
    },
    {
      numero: "02",
      rotulo: "Entidade atendida",
      valor: "Instituto Madre Gentília Clivatti",
    },
    {
      numero: "03",
      rotulo: "Período & Status",
      valor: "FEV/2026 – DEZ/2026 · Concluído com Certificado",
    },
    {
      numero: "04",
      rotulo: "Reconhecimento MEPE",
      valor: "Projeto Destaque · Nota 9.0/10 · Top 5 da Banca",
    },
  ],
};

/**
 * ============================================================================
 * EXPERIÊNCIAS PROFISSIONAIS (Seção 05)
 * Edite facilmente abaixo o cargo, período, resumo, atividades e áreas de
 * atuação — ou adicione novos objetos ao array para incluir outras empresas.
 * ============================================================================
 */
export const EXPERIENCIAS_PROFISSIONAIS: ExperienciaProfissional[] = [
  {
    id: "medabil",
    numero: "01",
    empresa: "Medabil — Sistemas Construtivos S/A",
    cargo: "Atuação em Tecnologia da Informação",
    periodo: "Atuação atual",
    localizacao: "Nova Bassano, RS",
    ehAtual: true,
    resumo:
      "Vivência diária em ambiente corporativo de TI, apoiando a operação tecnológica, a organização de rotinas técnicas e a evolução contínua de processos e sistemas internos.",
    atividades: [
      "Apoio técnico e acompanhamento de demandas de TI no dia a dia corporativo.",
      "Contato prático com ambientes de infraestrutura, automação de rotinas e melhoria de processos.",
      "Aplicação de visão analítica e boas práticas de desenvolvimento para resolver problemas reais.",
    ],
    areas: [
      "TI Corporativa",
      "Infraestrutura",
      "Automação de Rotinas",
      "Suporte & Processos",
    ],
  },
];

/** Etapas da linha do tempo na seção 06 — Trajetória */
export const ETAPAS_TRAJETORIA: EtapaTrajetoria[] = [
  {
    id: "agora-react-fullstack",
    periodo: "agora",
    titulo: "Domínio em Front-end & evolução para Back-end",
    descricao:
      "Consolidando domínio em React, TypeScript, Tailwind CSS, Vite, PostgreSQL e SQLite — construindo aplicações completas como o CalkPro enquanto aprofundo estudos em back-end e arquitetura.",
    ehAtual: true,
  },
  {
    id: "extensao-mepe",
    periodo: "2026 · conquista",
    titulo: "Extensão IFRS concluída & Destaque na MEPE",
    descricao:
      "Conclusão certificada do projeto de extensão para o Instituto Madre Gentília Clivatti, premiado como Projeto Destaque na MEPE com nota 9.0/10 (Top 5 da banca).",
  },
  {
    id: "infra-devops",
    periodo: "evolução contínua",
    titulo: "Base prática em Infraestrutura & DevOps",
    descricao:
      "Explorando Docker, Linux (Ubuntu e Debian), Microsoft Azure e observabilidade com Grafana para entender o que sustenta aplicações confiáveis em produção.",
  },
  {
    id: "projetos-automacao",
    periodo: "prática real",
    titulo: "Sistemas práticos & automação",
    descricao:
      "Da Calculadora de Investimentos (v1) à Escala de Enfermagem e scripts em PowerShell e Python, transformando necessidades reais em ferramentas úteis.",
  },
  {
    id: "ponto-de-partida",
    periodo: "ponto de partida",
    titulo: "Primeiro contato com a web",
    descricao:
      "HTML, CSS e JavaScript foram a porta de entrada para criar minhas primeiras interfaces e descobrir que código também é design, lógica e impacto.",
  },
];

/** Canais de contato e perfis exibidos na grade da seção 07 — Contato */
export const CANAIS_CONTATO: CanalContato[] = [
  {
    id: "github",
    nome: "GitHub",
    identificador: "@RaaaV50",
    url: CONFIGURACAO_GERAL.linkGithub,
    externo: true,
  },
  {
    id: "linkedin",
    nome: "LinkedIn",
    identificador: "in/cassio-cortelini",
    url: CONFIGURACAO_GERAL.linkLinkedin,
    externo: true,
  },
  {
    id: "lattes",
    nome: "Currículo Lattes",
    identificador: "CNPq · ID 4202832690080697",
    url: CONFIGURACAO_GERAL.linkLattes,
    externo: true,
  },
  {
    id: "email",
    nome: "E-mail",
    identificador: CONFIGURACAO_GERAL.emailContato,
    url: `mailto:${CONFIGURACAO_GERAL.emailContato}`,
    externo: false,
  },
  {
    id: "instagram",
    nome: "Instagram",
    identificador: "@cassiocorte_",
    url: CONFIGURACAO_GERAL.linkInstagram,
    externo: true,
  },
  {
    id: "whatsapp",
    nome: "WhatsApp",
    identificador: "Mensagem direta",
    url: CONFIGURACAO_GERAL.linkWhatsapp,
    externo: true,
  },
];

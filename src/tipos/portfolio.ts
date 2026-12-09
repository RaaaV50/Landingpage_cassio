/**
 * ============================================================================
 * TIPOS TYPESCRIPT DO PORTFÓLIO (100% em Português)
 * Centraliza todas as estruturas de dados usadas pelos componentes da página.
 * ============================================================================
 */

/** Identificadores válidos das seções navegáveis da landing page */
export type IdSecao =
  | "topo"
  | "sobre"
  | "tecnologias"
  | "projetos"
  | "extensao"
  | "experiencia"
  | "trajetoria"
  | "contato";

/** Item exibido no menu de navegação principal */
export interface ItemNavegacao {
  idSecao: Exclude<IdSecao, "topo">;
  rotulo: string;
  numero: string;
  ehDestaqueContato?: boolean;
}

/** Nível de domínio declarado para cada tecnologia */
export type NivelDominio = "dominio" | "explorando";

/** Categorias disponíveis nos filtros interativos de tecnologias */
export type CategoriaTecnologia =
  | "todas"
  | "frontend"
  | "dados-observabilidade"
  | "backend-linguagens"
  | "infra-devops";

/** Definição de uma aba de categoria na seção de tecnologias */
export interface AbaCategoriaTecnologia {
  id: CategoriaTecnologia;
  rotulo: string;
}

/** Representa uma linguagem, framework ou ferramenta exibida no portfólio */
export interface Tecnologia {
  id: string;
  nome: string;
  categoria: Exclude<CategoriaTecnologia, "todas">;
  nivel: NivelDominio;
  resumo: string;
  urlOficial: string;
  /** Slug usado no CDN Simple Icons (opcional — há fallback visual automático) */
  slugIcone?: string;
  /** Cor hexadecimal sem '#' aplicada ao ícone no Simple Icons */
  corIcone?: string;
  /** Sigla curta exibida caso o ícone externo não carregue */
  siglaFallback: string;
}

/** Cartão de pilar técnico na seção "Sobre mim" */
export interface PilarHabilidade {
  numero: string;
  titulo: string;
  descricao: string;
}

/** Projeto exibido na seção "Projetos selecionados" */
export interface Projeto {
  id: string;
  numero: string;
  titulo: string;
  status: string;
  seloDestaque?: string;
  descricao: string;
  tecnologias: string[];
  urlPrincipal: string;
  rotuloAcaoPrincipal: string;
  ehLinkInterno?: boolean;
  urlRepositorio?: string;
  destaquePrincipal?: boolean;
}

/** Item da ficha técnica do painel lateral de Extensão Curricular */
export interface ItemFichaExtensao {
  numero: string;
  rotulo: string;
  valor: string;
}

/** Estrutura completa da seção de Extensão Curricular e Premiação MEPE */
export interface DadosExtensaoCurricular {
  numeroProjeto: string;
  tipoProjeto: string;
  anoConclusao: string;
  tituloOficial: string;
  instituicaoEnsino: string;
  instituicaoParceira: string;
  periodo: string;
  statusConclusao: string;
  notaMepe: string;
  posicaoMepe: string;
  tituloPremiacao: string;
  resumoPremiacao: string;
  tituloRelato: string;
  relatoExperiencia: string;
  caminhoLogoIfrs: string;
  altLogoIfrs: string;
  caminhoLogoMadre: string;
  altLogoMadre: string;
  tagsTecnologias: string[];
  fichaTecnica: ItemFichaExtensao[];
}

/** Experiência profissional exibida na seção dedicada "Experiência" */
export interface ExperienciaProfissional {
  id: string;
  numero: string;
  empresa: string;
  cargo: string;
  periodo: string;
  localizacao: string;
  ehAtual?: boolean;
  resumo: string;
  atividades: string[];
  areas: string[];
}

/** Marco na linha do tempo da seção "Trajetória" */
export interface EtapaTrajetoria {
  id: string;
  periodo: string;
  titulo: string;
  descricao: string;
  ehAtual?: boolean;
}

/** Canal de contato exibido na grade inferior da seção "Contato" */
export interface CanalContato {
  id: string;
  nome: string;
  identificador: string;
  url: string;
  externo: boolean;
}

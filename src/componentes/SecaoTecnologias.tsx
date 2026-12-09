import { useMemo, useState } from "react";
import { ArrowUpRight, CheckCircle2, Compass } from "lucide-react";
import {
  ABAS_CATEGORIAS_TECNOLOGIAS,
  LISTA_TECNOLOGIAS,
} from "../dados/dadosPortfolio";
import type {
  CategoriaTecnologia,
  NivelDominio,
  Tecnologia,
} from "../tipos/portfolio";

type FiltroNivel = "todos" | NivelDominio;

/**
 * Subcomponente responsável por renderizar o ícone de cada tecnologia.
 * Se o ícone externo (Simple Icons) falhar ao carregar ou não existir,
 * exibe automaticamente uma sigla estilizada sem quebrar o layout.
 */
function IconeTecnologia({ tecnologia }: { tecnologia: Tecnologia }) {
  const [erroAoCarregar, setErroAoCarregar] = useState(false);

  const deveUsarImagem = Boolean(tecnologia.slugIcone) && !erroAoCarregar;
  const urlImagem = tecnologia.slugIcone
    ? `https://cdn.simpleicons.org/${tecnologia.slugIcone}/${tecnologia.corIcone ?? "ffffff"}`
    : "";

  return (
    <span
      className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg border transition-transform duration-250 group-hover:-translate-y-0.5 ${
        tecnologia.nivel === "dominio"
          ? "border-[var(--cor-destaque)]/55 bg-[#181611]"
          : "border-[#2a2721] bg-[#1c1b18]"
      }`}
    >
      {deveUsarImagem ? (
        <img
          src={urlImagem}
          alt=""
          loading="lazy"
          onError={() => setErroAoCarregar(true)}
          className="h-6 w-6 object-contain"
        />
      ) : (
        <span className="font-mono text-xs font-semibold tracking-tight text-[var(--cor-destaque)]">
          {tecnologia.siglaFallback}
        </span>
      )}
    </span>
  );
}

/**
 * ============================================================================
 * COMPONENTE: SecaoTecnologias
 * Seção 02: exibe todas as linguagens, frameworks e ferramentas com abas
 * interativas por categoria e filtro de nível ("Domínio" vs "Explorando").
 * ============================================================================
 */
export function SecaoTecnologias() {
  const [categoriaSelecionada, setCategoriaSelecionada] =
    useState<CategoriaTecnologia>("todas");
  const [nivelSelecionado, setNivelSelecionado] =
    useState<FiltroNivel>("todos");

  // Contadores gerais usados na legenda e nos botões de filtro
  const totalDominio = useMemo(
    () => LISTA_TECNOLOGIAS.filter((item) => item.nivel === "dominio").length,
    []
  );

  const totalExplorando = useMemo(
    () =>
      LISTA_TECNOLOGIAS.filter((item) => item.nivel === "explorando").length,
    []
  );

  // Filtra dinamicamente as tecnologias conforme a categoria e o nível ativos
  const tecnologiasFiltradas = useMemo(() => {
    return LISTA_TECNOLOGIAS.filter((tecnologia) => {
      const combinaCategoria =
        categoriaSelecionada === "todas" ||
        tecnologia.categoria === categoriaSelecionada;
      const combinaNivel =
        nivelSelecionado === "todos" || tecnologia.nivel === nivelSelecionado;
      return combinaCategoria && combinaNivel;
    });
  }, [categoriaSelecionada, nivelSelecionado]);

  // Calcula quantos itens existem em cada aba de categoria (respeitando o filtro de nível)
  const contarPorCategoria = (categoria: CategoriaTecnologia): number => {
    return LISTA_TECNOLOGIAS.filter((tecnologia) => {
      const combinaCategoria =
        categoria === "todas" || tecnologia.categoria === categoria;
      const combinaNivel =
        nivelSelecionado === "todos" || tecnologia.nivel === nivelSelecionado;
      return combinaCategoria && combinaNivel;
    }).length;
  };

  return (
    <section
      id="tecnologias"
      className="container-secao scroll-mt-24 border-t border-[var(--cor-linha)] py-20 sm:py-28 lg:py-32"
    >
      {/* Cabeçalho numerado da seção */}
      <div className="revelar flex items-center gap-5 border-b border-[var(--cor-linha)] pb-5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--cor-texto-fraco)]">
        <span className="text-[var(--cor-destaque)]">02</span>
        <span>Tecnologias, linguagens &amp; infraestrutura</span>
      </div>

      {/* Introdução e resumo visual de níveis */}
      <div className="revelar grid grid-cols-1 lg:grid-cols-2 items-end gap-8 lg:gap-20 pt-12 pb-10 sm:pt-14 sm:pb-12">
        <div>
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--cor-destaque)]">
            Stack técnica &amp; evolução
          </p>
          <h2 className="max-w-[540px] text-[clamp(2.2rem,4.8vw,4.3rem)] font-bold leading-[0.98] tracking-[-0.07em] text-[var(--cor-texto)]">
            O que eu já domino e o que{" "}
            <span className="texto-dourado">venho explorando.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-5 lg:items-end">
          <p className="max-w-[410px] text-xs sm:text-[13px] leading-[1.8] text-[var(--cor-texto-suave)]">
            Use os filtros abaixo para navegar por área ou separar as
            tecnologias que já utilizo com domínio diário daquelas com que tive
            contato em projetos acadêmicos, estudos e infraestrutura.
          </p>

          {/* Legenda rápida de contadores */}
          <div className="flex flex-wrap gap-3 font-mono text-[10px] uppercase">
            <span className="inline-flex items-center gap-2 border border-[var(--cor-destaque)]/45 bg-[var(--cor-destaque)]/10 px-3 py-1.5 text-[var(--cor-destaque)]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {totalDominio} em Domínio
            </span>
            <span className="inline-flex items-center gap-2 border border-[var(--cor-linha)] bg-[var(--cor-superficie)] px-3 py-1.5 text-[var(--cor-texto-suave)]">
              <Compass className="h-3.5 w-3.5 text-[var(--cor-texto-fraco)]" />
              {totalExplorando} Explorando / Contato
            </span>
          </div>
        </div>
      </div>

      {/* Painel de filtros interativos em React */}
      <div className="revelar atraso-1 mb-8 flex flex-col gap-4 border border-[var(--cor-linha)] bg-[var(--cor-superficie)]/70 p-4 sm:p-5">
        {/* Abas de categoria */}
        <div
          role="tablist"
          aria-label="Filtrar tecnologias por categoria"
          className="flex flex-wrap gap-2"
        >
          {ABAS_CATEGORIAS_TECNOLOGIAS.map((aba) => {
            const selecionada = categoriaSelecionada === aba.id;
            const quantidade = contarPorCategoria(aba.id);

            return (
              <button
                key={aba.id}
                type="button"
                role="tab"
                aria-selected={selecionada}
                onClick={() => setCategoriaSelecionada(aba.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.06em] transition-all duration-200 cursor-pointer border ${
                  selecionada
                    ? "superficie-dourada border-[#fff1bc]/50 text-[var(--cor-tinta)] font-semibold"
                    : "border-[var(--cor-linha)] bg-[var(--cor-fundo)] text-[var(--cor-texto-suave)] hover:border-[var(--cor-destaque)]/50 hover:text-[var(--cor-texto)]"
                }`}
              >
                <span>{aba.rotulo}</span>
                <span
                  className={`px-1.5 py-0.5 text-[9px] ${
                    selecionada
                      ? "bg-[var(--cor-tinta)]/15 text-[var(--cor-tinta)]"
                      : "bg-[var(--cor-texto)]/[0.06] text-[var(--cor-texto-fraco)]"
                  }`}
                >
                  {quantidade}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filtro de nível de domínio */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--cor-linha)] pt-3.5">
          <div
            role="group"
            aria-label="Filtrar por nível de domínio"
            className="flex flex-wrap items-center gap-2"
          >
            <span className="mr-1 font-mono text-[10px] uppercase text-[var(--cor-texto-fraco)]">
              Nível:
            </span>

            {(
              [
                { id: "todos", rotulo: "Todos os níveis" },
                { id: "dominio", rotulo: "Domínio" },
                { id: "explorando", rotulo: "Explorando / Contato" },
              ] as const
            ).map((opcao) => {
              const ativo = nivelSelecionado === opcao.id;

              return (
                <button
                  key={opcao.id}
                  type="button"
                  onClick={() => setNivelSelecionado(opcao.id)}
                  className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.05em] transition-colors cursor-pointer border ${
                    ativo
                      ? opcao.id === "dominio"
                        ? "border-[var(--cor-destaque)] bg-[var(--cor-destaque)]/15 text-[var(--cor-destaque)]"
                        : "border-[var(--cor-texto)]/60 bg-[var(--cor-texto)]/10 text-[var(--cor-texto)]"
                      : "border-transparent bg-transparent text-[var(--cor-texto-fraco)] hover:text-[var(--cor-texto)]"
                  }`}
                >
                  {opcao.rotulo}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[10px] uppercase text-[var(--cor-texto-fraco)]">
            Exibindo{" "}
            <strong className="text-[var(--cor-texto)]">
              {tecnologiasFiltradas.length}
            </strong>{" "}
            {tecnologiasFiltradas.length === 1 ? "item" : "itens"}
          </span>
        </div>
      </div>

      {/* Grade de cartões das tecnologias filtradas */}
      {tecnologiasFiltradas.length === 0 ? (
        <div className="border border-[var(--cor-linha)] bg-[var(--cor-superficie)] p-10 text-center">
          <p className="text-sm text-[var(--cor-texto-suave)]">
            Nenhuma tecnologia encontrada para essa combinação de filtros.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoriaSelecionada("todas");
              setNivelSelecionado("todos");
            }}
            className="mt-4 inline-flex items-center gap-2 border border-[var(--cor-destaque)] px-4 py-2 font-mono text-[10px] uppercase text-[var(--cor-destaque)] hover:bg-[var(--cor-destaque)] hover:text-[var(--cor-tinta)] transition-colors cursor-pointer"
          >
            Limpar filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px border border-[var(--cor-linha)] bg-[var(--cor-linha)]">
          {tecnologiasFiltradas.map((tecnologia) => {
            const ehDominio = tecnologia.nivel === "dominio";

            return (
              <a
                key={tecnologia.id}
                href={tecnologia.urlOficial}
                target="_blank"
                rel="noreferrer"
                className={`group relative flex flex-col justify-between p-5 sm:p-6 transition-all duration-250 ${
                  ehDominio
                    ? "bg-[var(--cor-cartao-dominio)] hover:bg-[var(--cor-cartao-dominio-hover)]"
                    : "bg-[var(--cor-fundo)] hover:bg-[var(--cor-superficie)]"
                }`}
              >
                {/* Linha dourada metálica superior para tecnologias de domínio */}
                {ehDominio && (
                  <span
                    aria-hidden="true"
                    className="linha-dourada absolute top-0 left-0 right-0 h-[2px]"
                  />
                )}

                <div>
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <IconeTecnologia tecnologia={tecnologia} />
                      <div>
                        <h3 className="text-base font-bold tracking-[-0.02em] text-[var(--cor-texto)] group-hover:text-[var(--cor-destaque-clara)] transition-colors">
                          {tecnologia.nome}
                        </h3>
                        <span
                          className={`mt-1 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.06em] ${
                            ehDominio
                              ? "text-[var(--cor-destaque)]"
                              : "text-[var(--cor-texto-fraco)]"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              ehDominio
                                ? "bg-[var(--cor-destaque)]"
                                : "bg-[var(--cor-texto-fraco)]"
                            }`}
                          />
                          {ehDominio ? "Domínio" : "Explorando / Contato"}
                        </span>
                      </div>
                    </div>

                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--cor-texto-fraco)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--cor-destaque)]" />
                  </div>

                  <p className="text-xs leading-[1.7] text-[var(--cor-texto-suave)]">
                    {tecnologia.resumo}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      )}
    </section>
  );
}

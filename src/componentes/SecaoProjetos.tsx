import { ArrowDown, ArrowUpRight, Code2, Trophy } from "lucide-react";
import { LISTA_PROJETOS } from "../dados/dadosPortfolio";

/**
 * ============================================================================
 * COMPONENTE: SecaoProjetos
 * Seção 03: destaca os projetos principais de Cassio, dando ênfase especial à
 * Extensão Curricular certificada e premiada na MEPE, seguida pelo CalkPro,
 * Escala para Enfermagem e Calculadora de Investimentos (v1).
 * ============================================================================
 */
export function SecaoProjetos() {
  return (
    <section
      id="projetos"
      className="container-secao scroll-mt-24 border-t border-[var(--cor-linha)] py-20 sm:py-28 lg:py-32"
    >
      {/* Cabeçalho numerado da seção */}
      <div className="revelar flex items-center gap-5 border-b border-[var(--cor-linha)] pb-5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--cor-texto-fraco)]">
        <span className="text-[var(--cor-destaque)]">03</span>
        <span>Projetos selecionados</span>
      </div>

      {/* Título e introdução */}
      <div className="revelar flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-12 pb-12 sm:pt-14 sm:pb-16">
        <h2 className="text-[clamp(2.35rem,5.2vw,4.9rem)] font-bold leading-[0.97] tracking-[-0.07em] text-[var(--cor-texto)]">
          Projetos reais.
          <br />
          <span className="texto-dourado">
            Resultados concretos.
          </span>
        </h2>

        <p className="max-w-[290px] text-xs sm:text-[13px] leading-[1.75] text-[var(--cor-texto-suave)]">
          Da extensão universitária premiada na MEPE a aplicações completas em
          React e TypeScript no ar.
        </p>
      </div>

      {/* Lista editorial de projetos */}
      <div className="border-t border-[var(--cor-linha)]">
        {LISTA_PROJETOS.map((projeto) => {
          const ehPrincipal = Boolean(projeto.destaquePrincipal);

          return (
            <article
              key={projeto.id}
              className={`revelar group relative grid grid-cols-1 md:grid-cols-[72px_1fr_auto] gap-5 md:gap-7 items-start border-b border-[var(--cor-linha)] py-7 sm:py-9 transition-all duration-300 ${ehPrincipal
                  ? "bg-gradient-to-r from-[var(--cor-destaque)]/[0.08] via-[var(--cor-superficie)]/70 to-transparent px-4 sm:px-6 -mx-0 border-l-2 border-l-[var(--cor-destaque)]"
                  : "hover:bg-[var(--cor-destaque)]/[0.03] md:hover:px-4"
                }`}
            >
              {/* Número editorial */}
              <div className="flex items-center justify-between md:block pt-0.5">
                <span className="font-mono text-[11px] font-medium text-[var(--cor-destaque)]">
                  {projeto.numero}
                </span>
                {ehPrincipal && (
                  <span className="superficie-dourada inline-flex md:hidden items-center gap-1.5 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase text-[var(--cor-tinta)]">
                    <Trophy className="h-3 w-3" />
                    Destaque MEPE
                  </span>
                )}
              </div>

              {/* Conteúdo principal do projeto */}
              <div className="min-w-0">
                {/* Metadados e selos */}
                <div className="mb-3 flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.05em]">
                  <span className="text-[var(--cor-destaque)] font-medium">
                    {projeto.status}
                  </span>

                  {projeto.seloDestaque && (
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[9px] ${ehPrincipal
                          ? "border border-[var(--cor-destaque)]/50 bg-[var(--cor-destaque)]/15 text-[var(--cor-destaque-clara)] font-semibold"
                          : "border border-[var(--cor-linha)] bg-[var(--cor-texto)]/[0.05] text-[var(--cor-texto-suave)]"
                        }`}
                    >
                      {ehPrincipal && <Trophy className="h-3 w-3 shrink-0" />}
                      {projeto.seloDestaque}
                    </span>
                  )}
                </div>

                {/* Título do projeto */}
                <h3 className="mb-3 text-[clamp(1.35rem,2.4vw,2rem)] font-semibold leading-[1.15] tracking-[-0.045em] text-[var(--cor-texto)] group-hover:text-[var(--cor-destaque-clara)] transition-colors">
                  {projeto.titulo}
                </h3>

                {/* Descrição */}
                <p className="mb-5 max-w-[600px] text-xs sm:text-[13px] leading-[1.75] text-[var(--cor-texto-suave)]">
                  {projeto.descricao}
                </p>

                {/* Etiquetas de tecnologias utilizadas */}
                <div className="flex flex-wrap gap-2">
                  {projeto.tecnologias.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[var(--cor-linha)] bg-[var(--cor-fundo)]/80 px-2.5 py-1 font-mono text-[10px] text-[var(--cor-texto-suave)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Ações do projeto (site ao vivo / detalhes + código no GitHub) */}
              <div className="flex flex-wrap md:flex-col items-stretch md:items-end gap-2.5 pt-1">
                <a
                  href={projeto.urlPrincipal}
                  target={projeto.ehLinkInterno ? undefined : "_blank"}
                  rel={projeto.ehLinkInterno ? undefined : "noreferrer"}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.05em] transition-all duration-200 ${ehPrincipal
                      ? "botao-dourado"
                      : "border border-[var(--cor-destaque)]/55 text-[var(--cor-texto)] hover:bg-[var(--cor-destaque)] hover:text-[var(--cor-tinta)]"
                    }`}
                >
                  <span>{projeto.rotuloAcaoPrincipal}</span>
                  {projeto.ehLinkInterno ? (
                    <ArrowDown className="h-3.5 w-3.5" />
                  ) : (
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  )}
                </a>

                {projeto.urlRepositorio && (
                  <a
                    href={projeto.urlRepositorio}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-[var(--cor-linha)] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.05em] text-[var(--cor-texto-suave)] transition-colors hover:border-[var(--cor-texto)]/40 hover:text-[var(--cor-texto)]"
                  >
                    <Code2 className="h-3.5 w-3.5 text-[var(--cor-destaque)]" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

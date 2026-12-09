import { ArrowUpRight } from "lucide-react";
import {
  CONFIGURACAO_GERAL,
  DADOS_SOBRE,
  PILARES_HABILIDADES,
} from "../dados/dadosPortfolio";

/**
 * ============================================================================
 * COMPONENTE: SecaoSobre
 * Seção 01: apresenta o resumo pessoal, o foco em Front-end e evolução para
 * Back-end, o link direto para o GitHub e os 3 pilares técnicos principais.
 * ============================================================================
 */
export function SecaoSobre() {
  return (
    <section
      id="sobre"
      className="container-secao scroll-mt-24 py-20 sm:py-28 lg:py-32"
    >
      {/* Cabeçalho numerado da seção */}
      <div className="revelar flex items-center gap-5 border-b border-[var(--cor-linha)] pb-5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--cor-texto-fraco)]">
        <span className="text-[var(--cor-destaque)]">01</span>
        <span>Sobre mim</span>
      </div>

      {/* Texto principal em duas colunas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24 pt-12 sm:pt-14">
        <div className="revelar">
          <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--cor-destaque)]">
            {DADOS_SOBRE.subtituloCurto}
          </p>
          <h2 className="max-w-[490px] text-[clamp(2.35rem,5vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.07em] text-[var(--cor-texto)]">
            {DADOS_SOBRE.tituloNormal}{" "}
            <span className="texto-dourado">
              {DADOS_SOBRE.tituloDestaque}
            </span>
          </h2>
        </div>

        <div className="revelar atraso-1 max-w-[465px] lg:pt-2">
          {DADOS_SOBRE.paragrafos.map((paragrafo, indice) => (
            <p
              key={indice}
              className="mb-5 text-sm leading-[1.85] text-[var(--cor-texto-suave)]"
            >
              {paragrafo}
            </p>
          ))}

          <a
            href={CONFIGURACAO_GERAL.linkGithub}
            target="_blank"
            rel="noreferrer"
            className="group mt-3 inline-flex items-center gap-2.5 border-b border-[var(--cor-destaque)] pb-2 text-xs font-bold text-[var(--cor-texto)] transition-colors hover:text-[var(--cor-destaque)]"
          >
            <span>{DADOS_SOBRE.rotuloLinkGithub}</span>
            <ArrowUpRight className="h-4 w-4 text-[var(--cor-destaque)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* Grade dos 3 pilares técnicos */}
      <div className="revelar atraso-2 mt-14 sm:mt-20 grid grid-cols-1 md:grid-cols-3 gap-px border border-[var(--cor-linha)] bg-[var(--cor-linha)]">
        {PILARES_HABILIDADES.map((pilar) => (
          <article
            key={pilar.numero}
            className="group flex min-h-[175px] sm:min-h-[198px] flex-col bg-[var(--cor-fundo)] p-6 transition-colors duration-250 hover:bg-[var(--cor-superficie)]"
          >
            <span className="mb-auto font-mono text-[10px] text-[var(--cor-destaque)]">
              {pilar.numero}
            </span>
            <h3 className="mt-6 mb-2.5 text-lg font-bold tracking-[-0.03em] text-[var(--cor-texto)]">
              {pilar.titulo}
            </h3>
            <p className="max-w-[260px] text-xs leading-[1.7] text-[var(--cor-texto-suave)]">
              {pilar.descricao}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

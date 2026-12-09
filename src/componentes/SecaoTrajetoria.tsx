import { ETAPAS_TRAJETORIA } from "../dados/dadosPortfolio";

/**
 * ============================================================================
 * COMPONENTE: SecaoTrajetoria
 * Seção 06: linha do tempo vertical mostrando a evolução de Cassio desde os
 * primeiros passos em HTML/CSS/JS até React, TypeScript, Back-end e MEPE.
 * ============================================================================
 */
export function SecaoTrajetoria() {
  return (
    <section
      id="trajetoria"
      className="container-secao scroll-mt-24 border-t border-[var(--cor-linha)] py-20 sm:py-28 lg:py-32"
    >
      {/* Cabeçalho numerado da seção */}
      <div className="revelar flex items-center gap-5 border-b border-[var(--cor-linha)] pb-5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--cor-texto-fraco)]">
        <span className="text-[var(--cor-destaque)]">06</span>
        <span>Trajetória</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 pt-12 sm:pt-14">
        {/* Coluna esquerda fixa no desktop */}
        <div className="revelar lg:sticky lg:top-28 lg:self-start">
          <h2 className="max-w-[440px] mb-6 text-[clamp(2.35rem,5vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.07em] text-[var(--cor-texto)]">
            Da interface à infraestrutura,{" "}
            <span className="texto-dourado">
              camada por camada.
            </span>
          </h2>
          <p className="max-w-[330px] text-xs sm:text-[13px] leading-[1.8] text-[var(--cor-texto-suave)]">
            Minha trajetória acontece na prática: cada projeto amplia o que
            consigo entregar e revela uma nova camada da engenharia de software.
          </p>
        </div>

        {/* Coluna direita: linha do tempo vertical */}
        <div className="revelar atraso-1 relative pl-8">
          {/* Linha guia vertical */}
          <span
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[4px] w-px bg-[var(--cor-linha)]"
          />

          <div className="flex flex-col gap-10">
            {ETAPAS_TRAJETORIA.map((etapa) => (
              <div key={etapa.id} className="relative">
                {/* Marcador circular da etapa */}
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 -left-8 h-[9px] w-[9px] rounded-full border ${
                    etapa.ehAtual
                      ? "ponto-status border-[var(--cor-destaque)] bg-[var(--cor-destaque)]"
                      : "border-[var(--cor-texto-fraco)] bg-[var(--cor-fundo)]"
                  }`}
                />

                <span className="mb-2 block font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--cor-destaque)]">
                  {etapa.periodo}
                </span>

                <h3 className="mb-2 text-base font-semibold tracking-[-0.03em] text-[var(--cor-texto)]">
                  {etapa.titulo}
                </h3>

                <p className="max-w-[400px] text-xs sm:text-[13px] leading-[1.75] text-[var(--cor-texto-suave)]">
                  {etapa.descricao}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

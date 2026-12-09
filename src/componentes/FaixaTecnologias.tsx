import { ITENS_FAIXA_TECNOLOGIAS } from "../dados/dadosPortfolio";

/**
 * ============================================================================
 * COMPONENTE: FaixaTecnologias
 * Faixa horizontal animada (marquee) em destaque dourado exibindo as
 * tecnologias e frentes de estudo. Pausa suavemente ao passar o mouse.
 * ============================================================================
 */
export function FaixaTecnologias() {
  // Duplicamos os itens para criar o efeito de rolagem contínua sem cortes
  const listasDuplicadas = [0, 1];

  return (
    <section
      aria-label="Tecnologias utilizadas"
      className="faixa-tecnologias superficie-dourada overflow-hidden border-y border-[#fff1bc]/30 text-[var(--cor-tinta)] select-none"
    >
      <div className="trilho-faixa py-4 font-mono text-[10px] font-medium tracking-[0.1em]">
        {listasDuplicadas.map((copia) => (
          <div
            key={copia}
            aria-hidden={copia === 1}
            className="flex items-center gap-6 pr-6"
          >
            {ITENS_FAIXA_TECNOLOGIAS.map((item) => (
              <span key={`${copia}-${item}`} className="inline-flex items-center gap-6">
                <span className="whitespace-nowrap font-semibold">{item}</span>
                <b className="text-sm font-normal opacity-75">✳</b>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

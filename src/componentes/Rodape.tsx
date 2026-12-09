import { ArrowUp } from "lucide-react";
import { CONFIGURACAO_GERAL } from "../dados/dadosPortfolio";

/**
 * ============================================================================
 * COMPONENTE: Rodape
 * Exibe os direitos autorais com o ano atualizado automaticamente, a stack
 * utilizada na página e o atalho para voltar suavemente ao topo.
 * ============================================================================
 */
export function Rodape() {
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="container-secao flex flex-wrap items-center justify-between gap-4 border-t border-[var(--cor-linha)] py-7 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.06em] text-[var(--cor-texto-fraco)]">
      <span>
        © {anoAtual} {CONFIGURACAO_GERAL.nomeCompleto}
      </span>

      <span>
        Construído com React, TypeScript &amp; curiosidade{" "}
        <i className="not-italic text-[var(--cor-destaque)]">✳</i>
      </span>

      <a
        href="#topo"
        className="group inline-flex items-center gap-1.5 text-[var(--cor-texto-suave)] transition-colors hover:text-[var(--cor-destaque)]"
      >
        <span>Voltar ao topo</span>
        <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
      </a>
    </footer>
  );
}

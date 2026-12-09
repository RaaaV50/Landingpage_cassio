import { useEffect, useState } from "react";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { CONFIGURACAO_GERAL, ITENS_NAVEGACAO } from "../dados/dadosPortfolio";
import type { TemaPagina } from "../hooks/useTema";
import type { IdSecao } from "../tipos/portfolio";

interface PropsCabecalho {
  /** ID da seção atualmente visível na tela */
  secaoAtiva: IdSecao;
  /** Porcentagem de leitura da página (0 a 100) */
  progressoRolagem: number;
  /** Indica se a página já foi rolada para aplicar fundo translúcido */
  paginaRolada: boolean;
  /** Tema atual ("claro" ou "escuro") */
  tema: TemaPagina;
  /** Função que alterna entre tema claro e escuro */
  aoAlternarTema: () => void;
}

/**
 * ============================================================================
 * COMPONENTE: Cabecalho
 * Exibe a barra de progresso de leitura no topo, a marca pessoal, a navegação
 * principal (desktop), o botão Claro/Escuro e o menu responsivo (mobile).
 * ============================================================================
 */
export function Cabecalho({
  secaoAtiva,
  progressoRolagem,
  paginaRolada,
  tema,
  aoAlternarTema,
}: PropsCabecalho) {
  const [menuMobileAberto, setMenuMobileAberto] = useState(false);

  // Fecha o menu mobile ao pressionar a tecla Escape
  useEffect(() => {
    const aoPressionarTecla = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") {
        setMenuMobileAberto(false);
      }
    };

    window.addEventListener("keydown", aoPressionarTecla);
    return () => window.removeEventListener("keydown", aoPressionarTecla);
  }, []);

  const alternarMenuMobile = () => {
    setMenuMobileAberto((estadoAnterior) => !estadoAnterior);
  };

  const fecharMenuMobile = () => {
    setMenuMobileAberto(false);
  };

  const estaEscuro = tema === "escuro";

  return (
    <header
      className={`sticky top-0 z-30 transition-colors duration-300 ${
        paginaRolada
          ? "bg-[var(--cor-cabecalho-rolado)] backdrop-blur-md border-b border-[var(--cor-linha)]"
          : "bg-transparent"
      }`}
    >
      {/* Barra fina dourada metálica de progresso de rolagem no topo */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent overflow-hidden"
      >
        <div
          className="linha-dourada h-full transition-[width] duration-150 ease-out shadow-[0_0_10px_rgba(216,174,66,0.45)]"
          style={{ width: `${progressoRolagem}%` }}
        />
      </div>

      <div
        className={`container-secao relative flex min-h-[78px] md:min-h-[86px] items-center justify-between gap-4 ${
          paginaRolada ? "" : "border-b border-[var(--cor-linha)]"
        }`}
      >
        {/* Marca / Logotipo pessoal */}
        <a
          href="#topo"
          onClick={fecharMenuMobile}
          aria-label="Voltar ao início da página"
          className="inline-flex items-center gap-3 group shrink-0"
        >
          <span className="superficie-dourada grid h-8 w-8 place-items-center text-[var(--cor-tinta)] font-mono text-sm font-semibold tracking-[-2px] transition-transform duration-200 group-hover:-translate-y-0.5">
            {CONFIGURACAO_GERAL.iniciaisMarca}
            <span className="text-[#4a3204]">.</span>
          </span>
          <span className="text-xs font-bold tracking-[-0.02em] text-[var(--cor-texto)] max-w-[155px] truncate sm:max-w-none">
            {CONFIGURACAO_GERAL.nomeCompleto}
          </span>
        </a>

        {/* Ações mobile: alternador de tema + botão hambúrguer */}
        <div className="flex items-center gap-2.5 md:hidden">
          <button
            type="button"
            onClick={aoAlternarTema}
            aria-label={
              estaEscuro ? "Ativar tema claro" : "Ativar tema escuro"
            }
            title={estaEscuro ? "Mudar para tema claro" : "Mudar para tema escuro"}
            className="grid h-9 w-9 place-items-center border border-[var(--cor-linha)] bg-[var(--cor-superficie)] text-[var(--cor-destaque)] transition-colors hover:border-[var(--cor-destaque)] cursor-pointer"
          >
            {estaEscuro ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={alternarMenuMobile}
            aria-expanded={menuMobileAberto}
            aria-controls="navegacao-principal"
            aria-label={menuMobileAberto ? "Fechar menu" : "Abrir menu"}
            className="flex h-9 w-9 flex-col items-end justify-center gap-1.5 cursor-pointer"
          >
            <span
              className={`block h-[1.5px] w-5 bg-[var(--cor-texto)] transition-transform duration-250 ${
                menuMobileAberto ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] bg-[var(--cor-texto)] transition-all duration-250 ${
                menuMobileAberto
                  ? "w-5 -translate-y-[4px] -rotate-45"
                  : "w-3.5"
              }`}
            />
          </button>
        </div>

        {/* Navegação Desktop + Botão de Tema */}
        <div className="hidden md:flex items-center gap-5 lg:gap-7">
          <nav
            aria-label="Navegação principal"
            className="flex items-center gap-5 lg:gap-6 text-[11px] font-semibold"
          >
            {ITENS_NAVEGACAO.map((item) => {
              const estaAtiva = secaoAtiva === item.idSecao;

              if (item.ehDestaqueContato) {
                return (
                  <a
                    key={item.idSecao}
                    href={`#${item.idSecao}`}
                    className="inline-flex items-center gap-1.5 text-[var(--cor-texto)] group transition-colors hover:text-[var(--cor-destaque)]"
                  >
                    <span>{item.rotulo}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--cor-destaque)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                );
              }

              return (
                <a
                  key={item.idSecao}
                  href={`#${item.idSecao}`}
                  className={`relative py-1 transition-colors duration-200 ${
                    estaAtiva
                      ? "text-[var(--cor-texto)]"
                      : "text-[var(--cor-texto-suave)] hover:text-[var(--cor-texto)]"
                  }`}
                >
                  {item.rotulo}
                  <span
                    aria-hidden="true"
                    className={`linha-dourada absolute left-0 right-0 -bottom-0.5 h-[1.5px] transition-transform duration-250 origin-left ${
                      estaAtiva ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Alternador minimalista Claro / Escuro */}
          <button
            type="button"
            onClick={aoAlternarTema}
            aria-label={
              estaEscuro ? "Ativar tema claro" : "Ativar tema escuro"
            }
            title={estaEscuro ? "Mudar para tema claro" : "Mudar para tema escuro"}
            className="inline-flex items-center gap-2 border border-[var(--cor-linha)] bg-[var(--cor-superficie)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--cor-texto-suave)] transition-colors hover:border-[var(--cor-destaque)] hover:text-[var(--cor-texto)] cursor-pointer"
          >
            {estaEscuro ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[var(--cor-destaque)]" />
                <span>Claro</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[var(--cor-destaque)]" />
                <span>Escuro</span>
              </>
            )}
          </button>
        </div>

        {/* Navegação Mobile (gaveta suspensa) */}
        <nav
          id="navegacao-principal"
          aria-label="Navegação mobile"
          className={`md:hidden absolute top-[calc(100%+1px)] left-0 right-0 z-20 flex flex-col border border-[var(--cor-linha)] bg-[var(--cor-superficie)] px-5 py-2 shadow-2xl transition-all duration-250 ${
            menuMobileAberto
              ? "visible opacity-100 translate-y-0"
              : "invisible opacity-0 -translate-y-2 pointer-events-none"
          }`}
        >
          {ITENS_NAVEGACAO.map((item, indice) => {
            const ehUltimo = indice === ITENS_NAVEGACAO.length - 1;
            const estaAtiva = secaoAtiva === item.idSecao;

            return (
              <a
                key={item.idSecao}
                href={`#${item.idSecao}`}
                onClick={fecharMenuMobile}
                className={`flex items-center justify-between py-3.5 text-xs font-semibold transition-colors ${
                  ehUltimo ? "" : "border-b border-[var(--cor-linha)]"
                } ${
                  estaAtiva || item.ehDestaqueContato
                    ? "text-[var(--cor-texto)]"
                    : "text-[var(--cor-texto-suave)]"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-[var(--cor-destaque)]">
                    {item.numero}
                  </span>
                  <span>{item.rotulo}</span>
                </span>
                {item.ehDestaqueContato && (
                  <ArrowUpRight className="h-4 w-4 text-[var(--cor-destaque)]" />
                )}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

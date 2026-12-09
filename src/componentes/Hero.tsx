import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { CONFIGURACAO_GERAL } from "../dados/dadosPortfolio";

/**
 * ============================================================================
 * COMPONENTE: Hero
 * Primeira dobra da landing page: apresenta a marca pessoal, foco principal em
 * Front-end com evolução em Back-end, status de disponibilidade, botões de ação
 * e o painel visual orbital com foto.
 * ============================================================================
 */
export function Hero() {
  return (
    <section
      id="topo"
      className="container-secao relative grid grid-cols-1 lg:grid-cols-[minmax(0,1.08fr)_minmax(350px,0.92fr)] items-center gap-y-12 lg:gap-x-16 pt-16 pb-20 lg:pt-28 lg:pb-28 lg:min-h-[680px]"
    >
      {/* Coluna esquerda: apresentação pessoal e CTAs */}
      <div className="revelar relative z-10">
        {CONFIGURACAO_GERAL.disponivelParaOportunidades && (
          <div className="mb-7 inline-flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--cor-destaque)]">
              <span className="ponto-status h-2 w-2 rounded-full bg-[var(--cor-destaque)]" />
              {CONFIGURACAO_GERAL.textoSeloStatus}
            </span>
          </div>
        )}

        <h1 className="max-w-[740px] mb-5 text-[clamp(2.85rem,6.8vw,6rem)] font-bold leading-[0.95] tracking-[-0.075em] text-[var(--cor-texto)]">
          {CONFIGURACAO_GERAL.primeiroNome}{" "}
          <em className="destaque-sobrenome">
            {CONFIGURACAO_GERAL.sobrenome}
          </em>
          <br />
          {CONFIGURACAO_GERAL.linhaCargoSuperior}
          <br />
          {CONFIGURACAO_GERAL.linhaCargoInferior}
          <span className="texto-dourado">.</span>
        </h1>

        {/* Linha editorial discreta reforçando a evolução para Back-end */}
        <p className="mb-6 inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.03em] text-[var(--cor-destaque-clara)]">
          <span
            aria-hidden="true"
            className="linha-dourada h-px w-6"
          />
          <span>{CONFIGURACAO_GERAL.subtituloEvolucaoHero}</span>
        </p>

        <p className="max-w-[470px] mb-9 text-sm leading-[1.82] text-[var(--cor-texto-suave)]">
          {CONFIGURACAO_GERAL.textoIntroHero}
        </p>

        {/* Botões principais de navegação */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <a
            href="#projetos"
            className="botao-dourado inline-flex min-h-[48px] items-center justify-center gap-7 px-5 text-xs font-bold tracking-[-0.01em]"
          >
            <span>Ver projetos</span>
            <ArrowDown className="h-4 w-4" />
          </a>

          <a
            href="#contato"
            className="group inline-flex min-h-[44px] items-center justify-center sm:justify-start gap-2 text-xs font-bold text-[var(--cor-texto)] transition-colors hover:text-[var(--cor-destaque)]"
          >
            <span>Vamos conversar</span>
            <ArrowUpRight className="h-4 w-4 text-[var(--cor-destaque)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href={CONFIGURACAO_GERAL.linkLattes}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-[44px] items-center justify-center gap-2 border border-[var(--cor-linha)] bg-[var(--cor-superficie)]/70 px-4 font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--cor-texto-suave)] transition-colors hover:border-[var(--cor-destaque)]/60 hover:text-[var(--cor-destaque-clara)]"
          >
            <span>Currículo Lattes</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--cor-destaque)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* Coluna direita: composição visual orbital com foto e cartões de código */}
      <div
        className="revelar atraso-1 relative mx-auto w-full max-w-[430px] lg:max-w-none min-h-[340px] sm:min-h-[420px] lg:min-h-[440px]"
        aria-label="Painel visual de apresentação do desenvolvedor"
      >
        {/* Órbita externa */}
        <div
          aria-hidden="true"
          className="absolute top-3 right-0 sm:top-5 sm:right-2 h-[250px] w-[290px] sm:h-[330px] sm:w-[385px] rounded-full border border-[var(--cor-linha)] -rotate-[34deg]"
        />

        {/* Órbita interna com destaque dourado */}
        <div
          aria-hidden="true"
          className="absolute top-16 -right-3 sm:top-24 sm:-right-4 h-[175px] w-[270px] sm:h-[215px] sm:w-[340px] rounded-full border border-[var(--cor-destaque)]/25 rotate-[48deg]"
        />

        {/* Círculo principal com a foto de perfil e aro dourado metálico */}
        <div
          className="absolute top-9 right-5 sm:top-14 sm:right-14 z-10 grid h-[205px] w-[205px] sm:h-[270px] sm:w-[270px] place-items-center overflow-hidden rounded-full border-2 border-[var(--cor-destaque)]/75"
          style={{
            background:
              "radial-gradient(circle at 42% 35%, #463718 0, #231c0e 32%, #12110e 72%)",
            boxShadow:
              "0 0 85px color-mix(in srgb, var(--cor-destaque) 22%, transparent), inset 0 0 45px color-mix(in srgb, var(--cor-destaque) 14%, transparent)",
          }}
        >
          <img
            src={CONFIGURACAO_GERAL.fotoPerfil}
            alt={CONFIGURACAO_GERAL.nomeCompleto}
            className="h-full w-full object-cover object-[center_30%] saturate-[0.86] contrast-[1.04]"
          />
          {/* Pontos luminosos decorativos sobre a moldura */}
          <span
            aria-hidden="true"
            className="absolute top-6 right-12 z-20 h-2 w-2 rounded-full bg-[var(--cor-destaque)]"
            style={{
              boxShadow:
                "0 0 20px 6px color-mix(in srgb, var(--cor-destaque) 45%, transparent)",
            }}
          />
          <span
            aria-hidden="true"
            className="absolute bottom-8 left-9 z-20 h-1.5 w-1.5 rounded-full bg-[var(--cor-destaque)]/70"
          />
        </div>

        {/* Cartão de código superior */}
        <div
          className="cartao-codigo-flutuante absolute top-6 left-0 sm:top-12 sm:left-2 z-20 border border-[var(--cor-linha)] bg-[var(--cor-cartao-flutuante)] px-3.5 py-2.5 sm:px-4 sm:py-3 font-mono text-[9px] sm:text-[10px] leading-[1.6] backdrop-blur-sm"
          style={
            {
              "--rotacao-cartao": "-4deg",
              boxShadow:
                "10px 10px 0 color-mix(in srgb, var(--cor-destaque) 12%, transparent)",
            } as React.CSSProperties
          }
        >
          <span className="mb-1.5 block h-1 w-1 rounded-full bg-[var(--cor-destaque)]" />
          <span className="text-[var(--cor-texto-fraco)]">const</span>{" "}
          <span className="text-[var(--cor-texto)]">
            {CONFIGURACAO_GERAL.cartaoCodigoTopoChave}
          </span>{" "}
          <span className="text-[var(--cor-texto-fraco)]">=</span>
          <br />
          <span className="text-[var(--cor-destaque)]">
            {CONFIGURACAO_GERAL.cartaoCodigoTopoValor}
          </span>
        </div>

        {/* Cartão de código inferior (destaque da premiação MEPE — Top 5) */}
        <div
          className="cartao-codigo-flutuante-lento absolute right-0 bottom-7 sm:bottom-12 z-20 border border-[var(--cor-destaque)]/45 bg-[var(--cor-cartao-flutuante)] px-3.5 py-2.5 sm:px-4 sm:py-3 font-mono text-[9px] sm:text-[10px] leading-[1.6] backdrop-blur-sm"
          style={
            {
              "--rotacao-cartao": "3deg",
              boxShadow:
                "10px 10px 0 color-mix(in srgb, var(--cor-destaque) 14%, transparent)",
            } as React.CSSProperties
          }
        >
          <span className="mb-1.5 block h-1 w-1 rounded-full bg-[var(--cor-destaque)]" />
          <span className="text-[var(--cor-destaque)]">
            {CONFIGURACAO_GERAL.cartaoCodigoBaseTag}
          </span>
          <br />
          <span className="text-[var(--cor-texto-suave)]">
            {CONFIGURACAO_GERAL.cartaoCodigoBaseLegenda}
          </span>
        </div>

        {/* Chip de localização */}
        <div className="absolute bottom-0 left-2 sm:left-10 z-20 inline-flex items-center gap-1.5 font-mono text-[10px] text-[var(--cor-texto-suave)]">
          <MapPin className="h-3.5 w-3.5 text-[var(--cor-destaque)]" />
          <span>{CONFIGURACAO_GERAL.localizacao}</span>
        </div>
      </div>

      {/* Rodapé do Hero com indicador de rolagem */}
      <div className="revelar atraso-2 lg:col-span-2 flex items-center gap-4 pt-4 lg:pt-6 font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--cor-texto-fraco)]">
        <span>Role a tela para explorar</span>
        <div className="relative h-px w-16 sm:w-20 bg-[var(--cor-linha)]">
          <span className="absolute -top-[1px] left-0 h-[3px] w-6 bg-[var(--cor-destaque)]" />
        </div>
        <span className="ml-auto hidden sm:inline text-[var(--cor-texto)]">
          01 <i className="not-italic text-[var(--cor-texto-fraco)]">/ 07</i>
        </span>
      </div>
    </section>
  );
}

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { CANAIS_CONTATO, CONFIGURACAO_GERAL } from "../dados/dadosPortfolio";

/**
 * ============================================================================
 * COMPONENTE: SecaoContato
 * Seção 07: cartão editorial dourado minimalista com chamada para WhatsApp,
 * botão interativo para copiar o e-mail e grade com todos os 5 canais
 * (GitHub, LinkedIn, E-mail, Instagram e WhatsApp).
 * ============================================================================
 */
export function SecaoContato() {
  const [emailCopiado, setEmailCopiado] = useState(false);

  const copiarEmailParaAreaTransferencia = async () => {
    try {
      await navigator.clipboard.writeText(CONFIGURACAO_GERAL.emailContato);
      setEmailCopiado(true);
      window.setTimeout(() => setEmailCopiado(false), 2600);
    } catch {
      // Caso o navegador bloqueie clipboard em contexto inseguro, abre o cliente de e-mail
      window.location.href = `mailto:${CONFIGURACAO_GERAL.emailContato}`;
    }
  };

  return (
    <section
      id="contato"
      className="container-secao scroll-mt-24 pt-20 pb-20 sm:pt-28 sm:pb-24"
    >
      {/* Cartão principal em ouro metálico escovado com reflexo de luz */}
      <div className="revelar superficie-dourada relative overflow-hidden p-6 sm:p-8 lg:min-h-[455px] text-[var(--cor-tinta)]">
        {/* Reflexo luminoso sutil no canto superior esquerdo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#fff9dc]/45 blur-3xl"
        />
        {/* Linha superior */}
        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.06em]">
          <span className="font-medium">07 / contato</span>
          <span className="font-semibold text-[#3d2d09]">● online</span>
        </div>

        {/* Conteúdo central do cartão */}
        <div className="relative z-10 pt-14 pb-6 sm:pt-18 lg:pl-[7%]">
          <p className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#3d2d09]">
            Tem uma ideia ou oportunidade?
          </p>

          <h2 className="text-[clamp(2.7rem,6.2vw,5.8rem)] font-bold leading-[0.96] tracking-[-0.075em] text-[var(--cor-tinta)]">
            Vamos construir
            <br />
            <em className="not-italic">o próximo passo.</em>
          </h2>

          <p className="mt-6 mb-7 max-w-[390px] text-xs sm:text-sm font-medium leading-[1.68] text-[#3d2d09]">
            Se você quer trocar uma ideia sobre tecnologia, projetos em React,
            infraestrutura ou oportunidades profissionais, pode me chamar
            diretamente.
          </p>

          {/* Ações diretas: WhatsApp, Copiar E-mail e Currículo Lattes */}
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href={CONFIGURACAO_GERAL.linkWhatsapp}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-[48px] items-center justify-center gap-6 bg-[var(--cor-superficie-clara)] px-5 text-xs font-bold tracking-[-0.01em] text-[var(--cor-tinta)] transition-all duration-250 hover:-translate-y-0.5 hover:bg-[var(--cor-tinta)] hover:text-[var(--cor-superficie-clara)]"
            >
              <span>Chamar no WhatsApp</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={copiarEmailParaAreaTransferencia}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-[var(--cor-tinta)]/40 bg-transparent px-4 font-mono text-[11px] font-medium text-[var(--cor-tinta)] transition-colors hover:bg-[var(--cor-tinta)] hover:text-[var(--cor-superficie-clara)] cursor-pointer"
            >
              {emailCopiado ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>E-mail copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{CONFIGURACAO_GERAL.emailContato}</span>
                </>
              )}
            </button>

            <a
              href={CONFIGURACAO_GERAL.linkLattes}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 border border-[var(--cor-tinta)]/40 bg-transparent px-4 font-mono text-[11px] font-medium text-[var(--cor-tinta)] transition-colors hover:bg-[var(--cor-tinta)] hover:text-[var(--cor-superficie-clara)]"
            >
              <span>Currículo Lattes</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Asterisco decorativo gigante no canto inferior */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -right-12 -bottom-20 sm:-right-6 sm:-bottom-24 rotate-12 text-[250px] sm:text-[350px] leading-none text-black/12"
        >
          ✳
        </div>
      </div>

      {/* Grade inferior com todos os 6 canais e perfis (2 linhas x 3 colunas no desktop) */}
      <div className="revelar atraso-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px border-x border-b border-[var(--cor-linha)] bg-[var(--cor-linha)]">
        {CANAIS_CONTATO.map((canal) => (
          <a
            key={canal.id}
            href={canal.url}
            target={canal.externo ? "_blank" : undefined}
            rel={canal.externo ? "noreferrer" : undefined}
            className="group flex items-center justify-between gap-3 bg-[var(--cor-fundo)] px-5 py-5 transition-colors duration-200 hover:bg-[var(--cor-superficie)]"
          >
            <div className="min-w-0">
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[var(--cor-texto)] group-hover:text-[var(--cor-destaque)] transition-colors">
                {canal.nome}
              </span>
              <span className="mt-1 block truncate font-mono text-[10px] text-[var(--cor-texto-fraco)]">
                {canal.identificador}
              </span>
            </div>

            <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--cor-destaque)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        ))}
      </div>
    </section>
  );
}

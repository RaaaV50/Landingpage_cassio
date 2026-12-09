import { useEffect, useState } from "react";
import { ArrowUpRight, Award, CheckCircle2, Trophy, X, ZoomIn } from "lucide-react";
import { CONFIGURACAO_GERAL, DADOS_EXTENSAO } from "../dados/dadosPortfolio";

interface ImagemVisualizada {
  caminho: string;
  titulo: string;
}

/**
 * ============================================================================
 * COMPONENTE: SecaoExtensao
 * Seção 04: apresenta em destaque o projeto de Extensão Curricular concluído
 * com certificado (IFRS / Instituto Madre Gentília Clivatti) e a premiação
 * de Projeto Destaque na MEPE (nota 9.0/10 · Top 5 da banca).
 * ============================================================================
 */
export function SecaoExtensao() {
  const [imagemAmpliada, setImagemAmpliada] =
    useState<ImagemVisualizada | null>(null);

  // Permite fechar o modal de visualização de imagem com a tecla Escape
  useEffect(() => {
    if (!imagemAmpliada) return;

    const aoPressionarTecla = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") {
        setImagemAmpliada(null);
      }
    };

    window.addEventListener("keydown", aoPressionarTecla);
    return () => window.removeEventListener("keydown", aoPressionarTecla);
  }, [imagemAmpliada]);

  return (
    <section
      id="extensao"
      className="container-secao scroll-mt-24 border-t border-[var(--cor-linha)] py-20 sm:py-28 lg:py-32"
    >
      {/* Cabeçalho numerado da seção */}
      <div className="revelar flex items-center gap-5 border-b border-[var(--cor-linha)] pb-5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--cor-texto-fraco)]">
        <span className="text-[var(--cor-destaque)]">04</span>
        <span>Extensão curricular &amp; premiação MEPE</span>
      </div>

      {/* Introdução */}
      <div className="revelar grid grid-cols-1 lg:grid-cols-2 items-end gap-8 lg:gap-24 pt-12 pb-12 sm:pt-14 sm:pb-16">
        <div>
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--cor-destaque)]">
            Aprendizado que circula e gera impacto.
          </p>
          <h2 className="max-w-[500px] text-[clamp(2.35rem,5vw,4.6rem)] font-bold leading-[0.98] tracking-[-0.07em] text-[var(--cor-texto)]">
            Conhecimento em{" "}
            <span className="texto-dourado">movimento.</span>
          </h2>
        </div>

        <p className="max-w-[380px] text-xs sm:text-[13px] leading-[1.8] text-[var(--cor-texto-suave)]">
          O marco acadêmico e técnico que mais representa minha formação:
          concluído com certificado oficial e premiado entre os melhores
          trabalhos da banca avaliadora.
        </p>
      </div>

      {/* Grade assimétrica principal (cartão escuro + ficha clara contrastante) */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.16fr)_minmax(300px,0.84fr)] gap-px border border-[var(--cor-linha)] bg-[var(--cor-linha)]">
        {/* Coluna esquerda: relato, premiação MEPE e logo IFRS */}
        <article className="revelar relative overflow-hidden bg-[var(--cor-superficie)] p-6 sm:p-8">
          {/* Barra lateral dourada metálica */}
          <span
            aria-hidden="true"
            className="superficie-dourada absolute top-0 bottom-0 left-0 w-[3px]"
          />

          {/* Linha superior de metadados */}
          <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.06em] text-[var(--cor-texto-fraco)]">
            <span className="text-[var(--cor-destaque)]">
              {DADOS_EXTENSAO.numeroProjeto}
            </span>
            <span className="truncate">{DADOS_EXTENSAO.tipoProjeto}</span>
            <span className="text-[var(--cor-texto)] font-medium">
              {DADOS_EXTENSAO.anoConclusao}
            </span>
          </div>

          {/* Bloco de destaque da Premiação MEPE (9.0/10 · Top 5) */}
          <div className="mt-6 border border-[var(--cor-destaque)]/45 bg-[var(--cor-destaque)]/[0.08] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[var(--cor-destaque-clara)]">
                <Trophy className="h-4 w-4 text-[var(--cor-destaque)]" />
                {DADOS_EXTENSAO.tituloPremiacao}
              </span>
              <span className="superficie-dourada inline-flex items-center gap-1.5 px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase text-[var(--cor-tinta)]">
                <Award className="h-3 w-3" />
                Certificado
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-3">
              <div className="border border-[var(--cor-destaque)]/30 bg-[var(--cor-fundo)]/70 px-3.5 py-2.5">
                <span className="block font-mono text-[9px] uppercase text-[var(--cor-texto-fraco)]">
                  Avaliação da banca
                </span>
                <strong className="texto-dourado font-mono text-xl sm:text-2xl font-bold">
                  {DADOS_EXTENSAO.notaMepe}
                </strong>
              </div>
              <div className="border border-[var(--cor-destaque)]/30 bg-[var(--cor-fundo)]/70 px-3.5 py-2.5">
                <span className="block font-mono text-[9px] uppercase text-[var(--cor-texto-fraco)]">
                  Classificação MEPE
                </span>
                <strong className="font-mono text-lg sm:text-xl font-bold text-[var(--cor-texto)]">
                  {DADOS_EXTENSAO.posicaoMepe}
                </strong>
              </div>
            </div>

            <p className="text-xs leading-[1.65] text-[var(--cor-texto-suave)]">
              {DADOS_EXTENSAO.resumoPremiacao}
            </p>
          </div>

          {/* Moldura do logo IFRS */}
          <div
            className="my-6 flex h-[165px] items-center justify-center border border-dashed border-[var(--cor-destaque)]/40 p-4"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--cor-destaque) 14%, transparent), transparent 65%), repeating-linear-gradient(135deg, transparent 0, transparent 10px, color-mix(in srgb, var(--cor-destaque) 4%, transparent) 10px, color-mix(in srgb, var(--cor-destaque) 4%, transparent) 11px)",
            }}
          >
            <button
              type="button"
              onClick={() =>
                setImagemAmpliada({
                  caminho: DADOS_EXTENSAO.caminhoLogoIfrs,
                  titulo: DADOS_EXTENSAO.instituicaoEnsino,
                })
              }
              aria-label={`Ampliar ${DADOS_EXTENSAO.altLogoIfrs}`}
              className="group relative flex h-[106px] w-[min(88%,400px)] items-center justify-center overflow-hidden border border-[var(--cor-destaque)]/30 bg-white px-5 py-3 transition-all duration-250 hover:-translate-y-0.5 hover:shadow-xl cursor-pointer"
            >
              <img
                src={DADOS_EXTENSAO.caminhoLogoIfrs}
                alt={DADOS_EXTENSAO.altLogoIfrs}
                className="h-full w-full object-contain"
              />
              <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 bg-black/75 px-2 py-0.5 font-mono text-[9px] text-white opacity-0 transition-opacity group-hover:opacity-100">
                <ZoomIn className="h-3 w-3" />
                Ampliar
              </span>
            </button>
          </div>

          {/* Detalhes e relato pessoal */}
          <div className="max-w-[580px]">
            <p className="mb-2 font-mono text-[10px] uppercase leading-[1.6] text-[var(--cor-destaque)]">
              {DADOS_EXTENSAO.tituloOficial}
            </p>
            <p className="mb-4 font-mono text-[10px] uppercase text-[var(--cor-texto-fraco)]">
              {DADOS_EXTENSAO.instituicaoEnsino}
            </p>

            <h3 className="mb-3 text-[clamp(1.45rem,2.4vw,2rem)] font-semibold tracking-[-0.05em] text-[var(--cor-texto)]">
              {DADOS_EXTENSAO.tituloRelato}
            </h3>

            <p className="mb-6 text-xs sm:text-[13px] leading-[1.75] text-[var(--cor-texto-suave)]">
              {DADOS_EXTENSAO.relatoExperiencia}
            </p>

            <div className="flex flex-wrap gap-2">
              {DADOS_EXTENSAO.tagsTecnologias.map((tag) => (
                <span
                  key={tag}
                  className="border border-[var(--cor-linha)] bg-[var(--cor-fundo)]/70 px-2.5 py-1.5 font-mono text-[10px] text-[var(--cor-texto-suave)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href={CONFIGURACAO_GERAL.linkLattes}
              target="_blank"
              rel="noreferrer"
              className="group mt-6 inline-flex items-center gap-2 border-b border-[var(--cor-destaque)]/60 pb-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--cor-texto)] transition-colors hover:text-[var(--cor-destaque-clara)]"
            >
              <span>Ver trajetória acadêmica no Currículo Lattes</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--cor-destaque)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </article>

        {/* Coluna direita: painel contrastante (escuro no tema Claro, marfim no tema Escuro) */}
        <aside className="revelar atraso-1 flex flex-col justify-between bg-[var(--cor-painel-contraste-fundo)] p-6 sm:p-8 text-[var(--cor-painel-contraste-texto)] transition-colors duration-300">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 border border-[var(--cor-painel-contraste-destaque)]/35 bg-[var(--cor-painel-contraste-destaque)]/12 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[var(--cor-painel-contraste-destaque)]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {DADOS_EXTENSAO.statusConclusao}
            </span>

            <h3 className="mb-1 text-[clamp(1.7rem,3vw,2.5rem)] font-bold leading-[1.02] tracking-[-0.06em] text-[var(--cor-painel-contraste-texto)]">
              Instituto
              <br />
              <span className="text-[var(--cor-painel-contraste-destaque)]">
                Madre Gentília Clivatti
              </span>
            </h3>

            {/* Moldura do logo do Instituto */}
            <div className="my-6 flex h-[170px] items-center justify-center border border-dashed border-[var(--cor-painel-contraste-destaque)]/35 bg-[var(--cor-painel-contraste-moldura)] p-4">
              <button
                type="button"
                onClick={() =>
                  setImagemAmpliada({
                    caminho: DADOS_EXTENSAO.caminhoLogoMadre,
                    titulo: DADOS_EXTENSAO.instituicaoParceira,
                  })
                }
                aria-label={`Ampliar ${DADOS_EXTENSAO.altLogoMadre}`}
                className="group relative flex h-[112px] w-[min(88%,320px)] items-center justify-center overflow-hidden border border-[var(--cor-painel-contraste-destaque)]/25 bg-white px-5 py-3 transition-all duration-250 hover:-translate-y-0.5 hover:shadow-lg cursor-pointer"
              >
                <img
                  src={DADOS_EXTENSAO.caminhoLogoMadre}
                  alt={DADOS_EXTENSAO.altLogoMadre}
                  className="h-full w-full object-contain"
                />
                <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 bg-black/75 px-2 py-0.5 font-mono text-[9px] text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-3 w-3" />
                  Ampliar
                </span>
              </button>
            </div>
          </div>

          {/* Ficha técnica numerada */}
          <ol className="m-0 list-none border-t border-[var(--cor-painel-contraste-linha)] p-0">
            {DADOS_EXTENSAO.fichaTecnica.map((item) => (
              <li
                key={item.numero}
                className="flex items-start gap-4 border-b border-[var(--cor-painel-contraste-linha)] py-3.5"
              >
                <span className="font-mono text-[10px] font-semibold text-[var(--cor-painel-contraste-destaque)] pt-0.5">
                  {item.numero}
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[9px] uppercase tracking-[0.06em] text-[var(--cor-painel-contraste-suave)]">
                    {item.rotulo}
                  </span>
                  <span className="mt-0.5 block font-mono text-[11px] font-medium uppercase text-[var(--cor-painel-contraste-texto)]">
                    {item.valor}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </div>

      {/* Modal leve em React para ampliar os logos institucionais */}
      {imagemAmpliada && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={imagemAmpliada.titulo}
          onClick={() => setImagemAmpliada(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(evento) => evento.stopPropagation()}
            className="relative w-full max-w-xl border border-[var(--cor-linha)] bg-[var(--cor-superficie)] p-5 shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <span className="font-mono text-xs uppercase text-[var(--cor-texto)]">
                {imagemAmpliada.titulo}
              </span>
              <button
                type="button"
                onClick={() => setImagemAmpliada(null)}
                aria-label="Fechar visualização"
                className="grid h-8 w-8 place-items-center border border-[var(--cor-linha)] text-[var(--cor-texto-suave)] hover:border-[var(--cor-destaque)] hover:text-[var(--cor-destaque)] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex max-h-[65vh] items-center justify-center bg-white p-6">
              <img
                src={imagemAmpliada.caminho}
                alt={imagemAmpliada.titulo}
                className="max-h-[55vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import { Briefcase, MapPin } from "lucide-react";
import { EXPERIENCIAS_PROFISSIONAIS } from "../dados/dadosPortfolio";

/**
 * ============================================================================
 * COMPONENTE: SecaoExperiencia
 * Seção 05: apresenta o histórico profissional separado da marca pessoal do
 * Hero, permitindo adicionar ou personalizar cargos e atividades diretamente
 * em src/dados/dadosPortfolio.ts.
 * ============================================================================
 */
export function SecaoExperiencia() {
  return (
    <section
      id="experiencia"
      className="container-secao scroll-mt-24 border-t border-[var(--cor-linha)] py-20 sm:py-28 lg:py-32"
    >
      {/* Cabeçalho numerado da seção */}
      <div className="revelar flex items-center gap-5 border-b border-[var(--cor-linha)] pb-5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--cor-texto-fraco)]">
        <span className="text-[var(--cor-destaque)]">05</span>
        <span>Experiência profissional</span>
      </div>

      {/* Introdução */}
      <div className="revelar grid grid-cols-1 lg:grid-cols-2 items-end gap-8 lg:gap-24 pt-12 pb-12 sm:pt-14 sm:pb-16">
        <div>
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--cor-destaque)]">
            Vivência corporativa em TI
          </p>
          <h2 className="max-w-[510px] text-[clamp(2.35rem,5vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.07em] text-[var(--cor-texto)]">
            Experiência no{" "}
            <span className="texto-dourado">dia a dia real.</span>
          </h2>
        </div>

        <p className="max-w-[380px] text-xs sm:text-[13px] leading-[1.8] text-[var(--cor-texto-suave)]">
          Atuação prática em ambiente corporativo que complementa minha
          formação acadêmica e meus projetos pessoais em desenvolvimento web.
        </p>
      </div>

      {/* Lista de experiências profissionais */}
      <div className="flex flex-col gap-6">
        {EXPERIENCIAS_PROFISSIONAIS.map((experiencia) => (
          <article
            key={experiencia.id}
            className="revelar relative overflow-hidden border border-[var(--cor-linha)] bg-[var(--cor-superficie)] p-6 sm:p-8 lg:p-10 transition-colors duration-250 hover:border-[var(--cor-destaque)]/40"
          >
            {/* Faixa lateral dourada metálica para experiência atual */}
            {experiencia.ehAtual && (
              <span
                aria-hidden="true"
                className="superficie-dourada absolute top-0 bottom-0 left-0 w-[3px]"
              />
            )}

            {/* Linha superior: número, status e localização */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--cor-linha)] pb-4 font-mono text-[10px] uppercase tracking-[0.06em]">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[var(--cor-destaque)] font-medium">
                  {experiencia.numero}
                </span>
                {experiencia.ehAtual && (
                  <span className="inline-flex items-center gap-2 border border-[var(--cor-destaque)]/40 bg-[var(--cor-destaque)]/10 px-2.5 py-0.5 text-[9px] font-semibold text-[var(--cor-destaque-clara)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--cor-destaque)]" />
                    {experiencia.periodo}
                  </span>
                )}
              </div>

              <span className="inline-flex items-center gap-1.5 text-[var(--cor-texto-fraco)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--cor-destaque)]" />
                {experiencia.localizacao}
              </span>
            </div>

            {/* Corpo principal em duas colunas no desktop */}
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-8 lg:gap-14">
              {/* Identificação da empresa e cargo */}
              <div>
                <div className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.07em] text-[var(--cor-destaque)]">
                  <Briefcase className="h-3.5 w-3.5" />
                  <span>{experiencia.empresa}</span>
                </div>

                <h3 className="mb-4 text-[clamp(1.45rem,2.6vw,2.15rem)] font-bold leading-[1.1] tracking-[-0.045em] text-[var(--cor-texto)]">
                  {experiencia.cargo}
                </h3>

                <p className="max-w-[440px] text-xs sm:text-[13px] leading-[1.8] text-[var(--cor-texto-suave)]">
                  {experiencia.resumo}
                </p>
              </div>

              {/* Atividades e áreas de atuação */}
              <div className="flex flex-col justify-between gap-6">
                <div>
                  <span className="mb-3.5 block font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--cor-texto-fraco)]">
                    Frentes de atuação
                  </span>
                  <ul className="m-0 flex list-none flex-col gap-3 p-0">
                    {experiencia.atividades.map((atividade, indice) => (
                      <li
                        key={indice}
                        className="flex items-start gap-3 text-xs sm:text-[13px] leading-[1.7] text-[var(--cor-texto-suave)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-[1.5px] w-3 shrink-0 bg-[var(--cor-destaque)]"
                        />
                        <span>{atividade}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Etiquetas de áreas */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {experiencia.areas.map((area) => (
                    <span
                      key={area}
                      className="border border-[var(--cor-linha)] bg-[var(--cor-fundo)]/80 px-2.5 py-1 font-mono text-[10px] text-[var(--cor-texto-suave)]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

import { Cabecalho } from "./componentes/Cabecalho";
import { FaixaTecnologias } from "./componentes/FaixaTecnologias";
import { Hero } from "./componentes/Hero";
import { Rodape } from "./componentes/Rodape";
import { SecaoContato } from "./componentes/SecaoContato";
import { SecaoExperiencia } from "./componentes/SecaoExperiencia";
import { SecaoExtensao } from "./componentes/SecaoExtensao";
import { SecaoProjetos } from "./componentes/SecaoProjetos";
import { SecaoSobre } from "./componentes/SecaoSobre";
import { SecaoTecnologias } from "./componentes/SecaoTecnologias";
import { SecaoTrajetoria } from "./componentes/SecaoTrajetoria";
import { useRevelarAoRolar } from "./hooks/useRevelarAoRolar";
import { useSecaoAtiva } from "./hooks/useSecaoAtiva";
import { useTema } from "./hooks/useTema";

/**
 * ============================================================================
 * COMPONENTE RAIZ: Aplicacao
 * Orquestra os hooks globais (tema, rolagem e animações) e monta todas as
 * seções da landing page de Cassio Cortelini na ordem editorial 01 → 07.
 * ============================================================================
 */
export function Aplicacao() {
  // Ativa as animações de entrada suaves quando os blocos entram na tela
  useRevelarAoRolar();

  // Monitora a seção visível, o percentual de rolagem e o estado do cabeçalho
  const { secaoAtiva, progressoRolagem, paginaRolada } = useSecaoAtiva();

  // Controla o tema Claro (Branco + Ouro) e Escuro (Preto + Ouro)
  const { tema, alternarTema } = useTema();

  return (
    <div className="relative min-h-screen bg-[var(--cor-fundo)] text-[var(--cor-texto)] transition-colors duration-300">
      {/* Textura visual de ruído fotográfico sobre a página */}
      <div className="textura-ruido" aria-hidden="true" />

      <Cabecalho
        secaoAtiva={secaoAtiva}
        progressoRolagem={progressoRolagem}
        paginaRolada={paginaRolada}
        tema={tema}
        aoAlternarTema={alternarTema}
      />

      <main>
        <Hero />
        <FaixaTecnologias />
        <SecaoSobre />
        <SecaoTecnologias />
        <SecaoProjetos />
        <SecaoExtensao />
        <SecaoExperiencia />
        <SecaoTrajetoria />
        <SecaoContato />
      </main>

      <Rodape />
    </div>
  );
}

export default Aplicacao;

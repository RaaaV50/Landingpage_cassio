import { useEffect, useState } from "react";
import type { IdSecao } from "../tipos/portfolio";

interface ResultadoSecaoAtiva {
  /** ID da seção atualmente visível na tela */
  secaoAtiva: IdSecao;
  /** Porcentagem de rolagem da página (0 a 100) para a barra de progresso */
  progressoRolagem: number;
  /** Indica se o usuário já rolou além do topo (para estilizar o cabeçalho) */
  paginaRolada: boolean;
}

const ORDEM_SECOES: IdSecao[] = [
  "topo",
  "sobre",
  "tecnologias",
  "projetos",
  "extensao",
  "experiencia",
  "trajetoria",
  "contato",
];

/**
 * ============================================================================
 * HOOK: useSecaoAtiva
 * Monitora a rolagem da página para:
 * 1) Destacar no menu qual seção o visitante está lendo no momento;
 * 2) Calcular o progresso de leitura (0% a 100%);
 * 3) Ativar o fundo translúcido do cabeçalho quando a página é rolada.
 * ============================================================================
 */
export function useSecaoAtiva(): ResultadoSecaoAtiva {
  const [secaoAtiva, setSecaoAtiva] = useState<IdSecao>("topo");
  const [progressoRolagem, setProgressoRolagem] = useState<number>(0);
  const [paginaRolada, setPaginaRolada] = useState<boolean>(false);

  useEffect(() => {
    const atualizarEstadoRolagem = () => {
      const deslocamentoVertical = window.scrollY;
      const alturaTotalRolavel =
        document.documentElement.scrollHeight - window.innerHeight;

      setPaginaRolada(deslocamentoVertical > 24);

      if (alturaTotalRolavel > 0) {
        const percentualCalculado = Math.min(
          100,
          Math.max(0, (deslocamentoVertical / alturaTotalRolavel) * 100)
        );
        setProgressoRolagem(percentualCalculado);
      }

      // Ponto de referência no terço superior da janela para trocar o item ativo do menu
      const linhaReferencia = deslocamentoVertical + window.innerHeight * 0.32;
      let secaoEncontrada: IdSecao = "topo";

      for (const idSecao of ORDEM_SECOES) {
        const elementoSecao = document.getElementById(idSecao);
        if (elementoSecao && elementoSecao.offsetTop <= linhaReferencia) {
          secaoEncontrada = idSecao;
        }
      }

      setSecaoAtiva(secaoEncontrada);
    };

    atualizarEstadoRolagem();
    window.addEventListener("scroll", atualizarEstadoRolagem, { passive: true });
    window.addEventListener("resize", atualizarEstadoRolagem, { passive: true });

    return () => {
      window.removeEventListener("scroll", atualizarEstadoRolagem);
      window.removeEventListener("resize", atualizarEstadoRolagem);
    };
  }, []);

  return { secaoAtiva, progressoRolagem, paginaRolada };
}

import { useEffect, useState } from "react";

export type TemaPagina = "claro" | "escuro";

const CHAVE_TEMA_STORAGE = "portfolio-cassio-tema";

interface ResultadoTema {
  /** Tema atualmente ativo na página ("claro" por padrão ou "escuro") */
  tema: TemaPagina;
  /** Alterna entre o tema Claro (Branco + Dourado) e Escuro (Preto + Dourado) */
  alternarTema: () => void;
}

/**
 * Lê o tema salvo no navegador do visitante.
 * Caso ainda não exista preferência salva, inicia no tema "claro" (padrão).
 */
function obterTemaInicial(): TemaPagina {
  if (typeof window === "undefined") {
    return "claro";
  }

  try {
    const temaSalvo = window.localStorage.getItem(CHAVE_TEMA_STORAGE);
    if (temaSalvo === "escuro" || temaSalvo === "claro") {
      return temaSalvo;
    }
  } catch {
    // Se o localStorage estiver bloqueado pelo navegador, usa o padrão claro
  }

  return "claro";
}

/**
 * ============================================================================
 * HOOK: useTema
 * Controla a alternância entre Tema Claro (Branco + Ouro Metálico) e
 * Tema Escuro (Preto + Ouro Metálico), salvando a escolha no localStorage e
 * atualizando o atributo data-tema no elemento <html>.
 * ============================================================================
 */
export function useTema(): ResultadoTema {
  const [tema, setTema] = useState<TemaPagina>(obterTemaInicial);

  useEffect(() => {
    const elementoHtml = document.documentElement;
    elementoHtml.dataset.tema = tema;

    // Atualiza também a cor da barra superior em navegadores mobile
    const metaCorTema = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]'
    );
    if (metaCorTema) {
      metaCorTema.content = tema === "escuro" ? "#0b0b0b" : "#ede6d6";
    }

    try {
      window.localStorage.setItem(CHAVE_TEMA_STORAGE, tema);
    } catch {
      // Ignora erro de armazenamento em modo privado restrito
    }
  }, [tema]);

  const alternarTema = () => {
    setTema((temaAtual) => (temaAtual === "claro" ? "escuro" : "claro"));
  };

  return { tema, alternarTema };
}

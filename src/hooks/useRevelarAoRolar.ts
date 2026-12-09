import { useEffect } from "react";

/**
 * ============================================================================
 * HOOK: useRevelarAoRolar
 * Observa todos os elementos com a classe CSS ".revelar" usando
 * IntersectionObserver e adiciona a classe ".visivel" assim que entram na tela.
 * ============================================================================
 */
export function useRevelarAoRolar(limiarVisibilidade = 0.12): void {
  useEffect(() => {
    const elementosParaRevelar = document.querySelectorAll<HTMLElement>(".revelar");

    // Se o navegador não suportar IntersectionObserver ou o usuário preferir menos movimento,
    // revela tudo imediatamente para garantir acessibilidade.
    const prefereMenosMovimento = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefereMenosMovimento || !("IntersectionObserver" in window)) {
      elementosParaRevelar.forEach((elemento) => elemento.classList.add("visivel"));
      return;
    }

    const observador = new IntersectionObserver(
      (entradas, instanciaObservador) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            instanciaObservador.unobserve(entrada.target);
          }
        });
      },
      {
        threshold: limiarVisibilidade,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    elementosParaRevelar.forEach((elemento) => observador.observe(elemento));

    return () => {
      observador.disconnect();
    };
  }, [limiarVisibilidade]);
}

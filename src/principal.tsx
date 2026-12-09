import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Aplicacao } from "./Aplicacao";
import "./estilos/global.css";

/**
 * Ponto de entrada da aplicação React.
 * Localiza a div #raiz no index.html e monta o componente <Aplicacao />.
 */
const elementoRaiz = document.getElementById("raiz");

if (!elementoRaiz) {
  throw new Error(
    "Elemento '#raiz' não encontrado no index.html. Verifique a montagem da aplicação."
  );
}

createRoot(elementoRaiz).render(
  <StrictMode>
    <Aplicacao />
  </StrictMode>
);

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Configuração principal do Vite com suporte a React e Tailwind CSS v4.
// base: "./" garante que os arquivos compilados funcionem tanto em domínio próprio
// (cassio-cortelini.com.br) quanto em subcaminho do GitHub Pages (/Landingpage_cassio/).
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});

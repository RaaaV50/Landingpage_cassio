import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Configuração principal do Vite com suporte a React e Tailwind CSS v4.
export default defineConfig({
  plugins: [react(), tailwindcss()],
});

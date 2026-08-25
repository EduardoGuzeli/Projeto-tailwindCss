// Importar a função de configuração do vite
import { defineConfig } from "vite";

// Importar plugin oficial do tailwindcss para o vite
import tailwindcss from "@tailwindcss/vite";

// Exportar a configuração do projeto 
export default defineConfig({
    // Lista de plugins utilizados pelo vite
    plugins: [
    tailwind()
    ]
})
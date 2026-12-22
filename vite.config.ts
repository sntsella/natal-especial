
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuração do Vite para publicação no GitHub Pages.
export default defineConfig({
  // Caminho do repositório no GitHub.
  base: '/natal-especial/',

  plugins: [react()],
})

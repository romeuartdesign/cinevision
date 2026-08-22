import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Raiz do dominio. Se for publicar dentro de uma subpasta,
  // troque para o caminho da subpasta, ex.: base: '/cinevision/'.
  base: '/',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0, // nunca embutir midia em base64
  },
});

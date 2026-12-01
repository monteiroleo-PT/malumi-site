import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://malumi.pt',
  // Proporção texto/HTML (aviso SEMrush, Dez 2026): CSS e JS em ficheiros externos,
  // e estilos com âmbito por classe em vez de atributos data-astro-cid em cada elemento.
  build: { inlineStylesheets: 'never' },
  scopedStyleStrategy: 'class',
  vite: { build: { assetsInlineLimit: 0 } },
});

import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function spaFallback404() {
  let outDir = 'dist';

  return {
    name: 'spa-fallback-404',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const indexHtml = resolve(outDir, 'index.html');
      const fallbackHtml = resolve(outDir, '404.html');
      if (existsSync(indexHtml)) {
        copyFileSync(indexHtml, fallbackHtml);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), spaFallback404()],
});

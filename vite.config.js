import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

// Makes dist/index.html work when opened directly from disk (file://).
// Browsers block ES module scripts on file://, so the bundle is emitted as a
// classic IIFE script with `defer` and the module/crossorigin attributes removed.
function fileProtocolFriendly() {
  return {
    name: 'file-protocol-friendly',
    apply: 'build',
    closeBundle() {
      const file = path.resolve('dist/index.html');
      let html = fs.readFileSync(file, 'utf8');
      html = html
        .replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/g, '<script defer src="$1"></script>')
        .replace(/<link rel="modulepreload"[^>]*>\n?/g, '');
      fs.writeFileSync(file, html);
    },
  };
}

export default defineConfig({
  plugins: [react(), fileProtocolFriendly()],
  base: './',
  build: {
    rollupOptions: {
      output: { format: 'iife', inlineDynamicImports: true },
    },
  },
});

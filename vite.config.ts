import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  define: {
    __HAS_AUDIO__: existsSync(fileURLToPath(new URL('./public/audio/manifest.json', import.meta.url))),
  },
});

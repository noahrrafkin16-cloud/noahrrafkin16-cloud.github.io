import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://bonusbandit.win',
  outDir: 'dist',
  publicDir: 'public',
  cacheDir: '.astro-cache',
  devToolbar: {
    enabled: false,
  },
  vite: {
    cacheDir: '.vite-cache',
    resolve: {
      preserveSymlinks: true,
    },
  },
});

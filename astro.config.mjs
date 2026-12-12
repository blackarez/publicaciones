// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://blackarez.github.io',
  base: '/publicaciones', // nombre exacto del repositorio,
  vite: {
    plugins: [tailwindcss()],
  },
});

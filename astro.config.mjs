import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://visitishan.github.io',
  base: '/ishanjain-portfolio',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});

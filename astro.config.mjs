import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://zinoo.pro',
  output: 'static',
  build: {
    format: 'file',
  },
});

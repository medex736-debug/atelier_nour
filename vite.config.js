import { defineConfig, mergeConfig } from 'vite';
import path from 'node:path';
import svgr from 'vite-plugin-svgr';

const src = path.resolve(__dirname, 'src');

export default defineConfig({
  root: src,
  publicDir: path.resolve(__dirname, 'public'),
  build: {
    outDir: path.resolve(__dirname, 'dist'),
    emptyOutDir: true,
    sourcemap: true,
    minify: 'esbuild',
    rollupOptions: {
      input: {
        index: path.resolve(src, 'index.html'),
        about: path.resolve(src, 'about.html'),
        portfolio: path.resolve(src, 'portfolio.html'),
        services: path.resolve(src, 'services.html'),
        booking: path.resolve(src, 'booking.html'),
        contact: path.resolve(src, 'contact.html'),
        'case-study': path.resolve(src, 'case-study.html'),
        journal: path.resolve(src, 'journal.html'),
        article: path.resolve(src, 'article.html'),
      },
    },
  },
  server: {
    port: 8080,
    open: true,
  },
  css: {
    preprocessorOptions: {
      scss: {
        silenceDeprecations: ['legacy-js-api'],
        loadPaths: [path.resolve(src, 'styles')],
      },
    },
  },
  plugins: [svgr()],
});

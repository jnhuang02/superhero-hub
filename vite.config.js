import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// Static site: the data lives in data/gifts.js, so there is no API server to proxy.
export default defineConfig({
  // base path for GitHub Pages: https://<user>.github.io/superhero-hub/
  base: '/superhero-hub/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        gift: resolve(import.meta.dirname, 'gift.html'),
      },
    },
  },
})

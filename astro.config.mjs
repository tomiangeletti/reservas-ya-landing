import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://reservas-ya.com.ar',
  build: {
    // The whole stylesheet is small: inlining it removes a render-blocking request.
    inlineStylesheets: 'always',
  },
})

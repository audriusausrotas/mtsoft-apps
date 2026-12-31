import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  experimental: { viewTransition: true },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  runtimeConfig: { public: { siteUrl: 'http://localhost:3000' } }, // NUXT_PUBLIC_SITE_URL
  app: {
    head: {
      htmlAttrs: { lang: 'lt' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg?v=2' }],
    },
  },
  routeRules: {
    // Senas adresas
    '/platforma': { redirect: { to: '/inosoft', statusCode: 301 } },
    '/platforma/**': { redirect: { to: '/inosoft/**', statusCode: 301 } },
    '/instrukcijos/tiekejai': { redirect: { to: '/instrukcijos/klientai', statusCode: 301 } },
    '/img/**': { headers: { 'cache-control': 'public, max-age=2592000' } },
  },
})

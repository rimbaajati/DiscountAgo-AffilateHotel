import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: ['@nuxtjs/sitemap', '@nuxtjs/robots', '@nuxt/eslint'],

  devtools: { enabled: true },

  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      meta: [{ name: 'theme-color', content: '#ffffff' }],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        {
          rel: 'preload',
          as: 'font',
          type: 'font/ttf',
          href: '/fonts/jawa-palsu.ttf',
          crossorigin: 'anonymous',
        },
      ],
    },
  },

  css: ['~/assets/css/main.css'],

  // Nama komponen tanpa prefix folder (SiteHeader, bukan LayoutSiteHeader)
  components: [{ path: '~/components', pathPrefix: false }],

  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    name: 'Afiliasi Hotel',
  },

  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000',
      // Isi dengan domain skrip analitik (Plausible/Umami). Kosong = analitik nonaktif.
      analyticsDomain: process.env.NUXT_PUBLIC_ANALYTICS_DOMAIN || '',
      analyticsSrc: process.env.NUXT_PUBLIC_ANALYTICS_SRC || '',
    },
  },

  routeRules: {
    '/**': { prerender: true },
  },

  compatibilityDate: '2026-11-30',

  vite: {
    plugins: [tailwindcss()],
  },

  typescript: {
    strict: true,
    typeCheck: false,
  },

  eslint: {
    config: {
      // Prettier yang mengatur format; ESLint fokus pada kebenaran kode.
      stylistic: false,
    },
  },
})

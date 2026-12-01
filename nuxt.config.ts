import tailwindcss from '@tailwindcss/vite'

const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://discountago.tubatechno.web.id'

export default defineNuxtConfig({
  modules: ['@nuxtjs/sitemap', '@nuxtjs/robots', '@nuxt/eslint'],

  devtools: { enabled: true },

  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      meta: [{ name: 'theme-color', content: '#ffffff' }],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg?v=2' },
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

  components: [{ path: '~/components', pathPrefix: false }],

  site: {
    url: siteUrl,
    name: 'DISCOUNTAGO',
  },

  runtimeConfig: {
    public: {
      siteUrl,
      analyticsDomain: process.env.NUXT_PUBLIC_ANALYTICS_DOMAIN || '',
      analyticsSrc: process.env.NUXT_PUBLIC_ANALYTICS_SRC || '',
    },
  },

  routeRules: {
    '/**': { prerender: true },
  },

  compatibilityDate: '2026-11-30',

  nitro: {
    preset: 'cloudflare_module',
    cloudflare: {
      deployConfig: true,
      nodeCompat: true,
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },

  typescript: {
    strict: true,
    typeCheck: false,
  },

  eslint: {
    config: {
      stylistic: false,
    },
  },
})

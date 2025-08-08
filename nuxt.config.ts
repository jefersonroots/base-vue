// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  modules: [
    '@nuxt/ui',
    '@pinia/nuxt',
    '@nuxt/test-utils',
    '@nuxt/eslint',
    '@nuxt/devtools',
    '@nuxtjs/i18n',
    '@nuxtjs/google-fonts',
    '@nuxt/image',
    '@formkit/auto-animate',
    '@vee-validate/nuxt',
    'nuxt-chatgpt',
    'nuxt-zod-i18n',
  ],
  i18n: {
    locales: [{
      code: 'pt-BR',
      name: 'Português',
      file: 'pt-BR.ts',
    }, {
      code: 'en-US',
      name: 'English',
      file: 'en-US.ts',
    }],
    defaultLocale: 'pt-BR',
    langDir: 'locales',
  },
  ui: {
    theme: {
      colors: [
        'primary',
        'secondary',
        'tertiary',
        'info',
        'success',
        'warning',
        'error'
      ]
    }
  }

})
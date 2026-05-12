// https://nuxt.com/docs/api/configuration/nuxt-config
// Triggering dev server reload...
import 'dotenv/config';
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  modules: ['@nuxtjs/tailwindcss'],

  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],

  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css',
    configPath: 'tailwind.config.ts',
    exposeConfig: false,
    viewer: true,
  },

  runtimeConfig: {
    aistudioApiKey: process.env.NUXT_SERVER_AISTUDIO_API_KEY,
    public: {
      aistudioApiKey: process.env.NUXT_PUBLIC_AISTUDIO_API_KEY,
      hfToken: process.env.NUXT_PUBLIC_HF_TOKEN
    }
  },
})

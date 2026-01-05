// https://v3.nuxtjs.org/api/configuration/nuxt.config
export default defineNuxtConfig({
  compatibilityDate: "2026-01-01",
  modules: ["@nuxt/content"],
  content: {
    highlight: { theme: "github-light" },
  },
});

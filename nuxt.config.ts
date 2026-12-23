import { copyFile } from "node:fs/promises";
import { join } from "node:path";

// Для GitHub Pages сайт лежит в подпапке (/mol/), базовый путь передаётся из CI
const baseURL = process.env.NUXT_APP_BASE_URL || "/";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  app: {
    baseURL,
    head: {
      htmlAttrs: { lang: "en" },
      link: [{ rel: "icon", href: `${baseURL}favicon.ico` }],
    },
  },

  modules: ["@nuxt/eslint", "@nuxt/image", "@nuxt/ui", "@nuxtjs/i18n"],
  css: ["~/assets/css/main.css"],

  hooks: {
    "nitro:init"(nitro) {
      nitro.hooks.hook("prerender:done", async () => {
        const dir = nitro.options.output.publicDir;
        await copyFile(join(dir, "200.html"), join(dir, "index.html"));
      });
    },
  },

  i18n: {
    locales: [
      { code: "en", name: "English", language: "en-US", file: "en.json" },
      { code: "ru", name: "Русский", language: "ru-RU", file: "ru.json" },
      { code: "tg", name: "Тоҷикӣ", language: "tg-TJ", file: "tg.json" },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "i18n_redirected",
      redirectOn: "root",
    },
    strategy: "prefix",
    defaultLocale: "en",
  },
});

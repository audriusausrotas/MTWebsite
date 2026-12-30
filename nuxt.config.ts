import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",

  ssr: true,

  // Preset'as nenurodomas: Vercel'yje parenkamas „vercel", GitHub Actions build'e (savas serveris) – „node-server".
  // Savame serveryje puslapiai generuojami užklausos metu (MTSoft duomenys – su 10 min. kešu),
  // todėl išankstinis generavimas paliktas tik Vercel'iui.
  nitro: {
    prerender: {
      crawlLinks: Boolean(process.env.VERCEL),
    },
  },

  // Metalinių tvorų nebesiūlome – senos nuorodos (ir iš paieškos sistemų) nukreipiamos į tvorų puslapį
  routeRules: {
    "/tvoros/metalines-tvoros": { redirect: { to: "/tvoros", statusCode: 301 } },
    "/en/fences/metal-fence": { redirect: { to: "/en/fences", statusCode: 301 } },

    // Statiniai failai (ikonos, nuotraukos, video) naršyklės podėlyje laikomi 30 d. (failų vardai be versijos,
    // todėl ne ilgiau; pakeitus nuotrauką tuo pačiu vardu lankytojas naują pamatys vėliausiai po 30 d.)
    "/icons/**": { headers: { "cache-control": "public, max-age=2592000" } },
    "/images/**": { headers: { "cache-control": "public, max-age=2592000" } },
    "/video/**": { headers: { "cache-control": "public, max-age=2592000" } },
    "/favicon.ico": { headers: { "cache-control": "public, max-age=2592000" } },
  },

  devtools: { enabled: true },

  // MTSoft API adresas (naudojamas tik serveryje). Galima perrašyti per NUXT_API_BASE.
  runtimeConfig: {
    apiBase: process.env.NODE_ENV === "development" ? "http://localhost:3001" : "https://mtsoft.lt",
    public: {
      // MTSoft užklausų servisas (meta-gateway): pokalbių langas ir skaičiuoklės užklausos. Galima perrašyti per
      // NUXT_PUBLIC_GATEWAY_BASE. Tinklapio adresas turi būti įrašytas serviso WEB_ORIGINS sąraše.
      gatewayBase: "https://hooks.mtsoft.lt",
    },
  },

  css: ["./app/assets/css/main.css"],

  vite: {
    plugins: [tailwindcss()],
  },

  pages: true,

  modules: ["@nuxtjs/i18n", "@nuxt/image", "@nuxt/fonts", "vue3-carousel-nuxt", "@nuxt/content"],

  image: {
    // ipx (žemiau) + Platformoje įkeltos nuotraukos /media/…
    provider: "site",
    providers: { site: { provider: "~/providers/site.ts", options: { modifiers: { format: "webp" } } } },
    format: ["webp"],
    quality: 80,
    ipx: {
      // sumažintos nuotraukos naršyklės podėlyje – 30 d. (numatyta buvo 60 s)
      maxAge: 60 * 60 * 24 * 30,
      // visos <NuxtImg> nuotraukos siunčiamos WebP (viršuje esantis `format` galioja tik <NuxtPicture>)
      modifiers: { format: "webp" },
    },
  },

  i18n: {
    defaultLocale: "lt",
    baseUrl: "https://modernitvora.lt",
    strategy: "prefix_except_default",
    customRoutes: "config",

    // visada atidaroma lietuviška versija, kalbą lankytojas keičia pats
    detectBrowserLanguage: false,

    locales: [
      { code: "lt", iso: "lt-LT", name: "Lietuvių", file: "lt.json" },
      { code: "en", iso: "en-US", name: "English", file: "en.json" },
    ],

    pages: {
      tvoros: { en: "/fences", lt: "/tvoros" },
      galerija: { en: "/gallery", lt: "/galerija" },
      kontaktai: { en: "/contacts", lt: "/kontaktai" },
      taisykles: { en: "/rules", lt: "/taisykles" },
      parduotuve: { en: "/shop", lt: "/parduotuve" },
      straipsniai: { en: "/articles", lt: "/straipsniai" },
      "kiemo-vartai": { en: "/yard-gates", lt: "/kiemo-vartai" },
      "lauko-zaliuzes": { en: "/outdoor-blinds", lt: "/lauko-zaliuzes" },
      "apie-mus": { en: "/about-us", lt: "/apie-mus" },
      "tvoros-tvoralentes": { en: "/fences/fenceboards", lt: "/tvoros/tvoralentes" },
      "tvoru-skaiciuokle": { en: "/fence-calculator", lt: "/tvoru-skaiciuokle" },
      // LAIKINA: nauja skaičiuoklė su 3D
      "skaiciuokle-plus": { en: "/calculator-plus", lt: "/skaiciuokle-plus" },
      "privatumo-politika": { en: "/privacy-policy", lt: "/privatumo-politika" },
      "pristatymas-ir-grazinimas": { en: "/shipping-and-return", lt: "/pristatymas-ir-grazinimas" },
      "finansuojamas-projektas": { en: "/funded-project", lt: "/finansuojamas-projektas" },
      "straipsniai/[slug]": { en: "/articles/[slug]", lt: "/straipsniai/[slug]" },
      "tvoros-skardines-tvoros": {
        en: "/fences/sheet-metal-fence",
        lt: "/tvoros/skardines-tvoros",
      },
      "tvoros-segmentines-tvoros": {
        en: "/fences/segment-fence",
        lt: "/tvoros/segmentines-tvoros",
      },
    },
  },

  fonts: {
    families: [
      {
        name: "Inter",
        provider: "google",
        weights: ["400", "500", "600", "700", "800"],
        styles: ["normal"],
      },
    ],
    defaults: { subsets: ["latin", "latin-ext"] },
  },
});

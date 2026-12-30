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

  runtimeConfig: {
    // Tvoros, galerija ir kainos – iš MTSoft (naudojama tik serveryje). Galima perrašyti per NUXT_API_BASE.
    apiBase: process.env.NODE_ENV === "development" ? "http://localhost:3001" : "https://mtsoft.lt",
    // Redaktoriumi pakeistas turinys ir įkeltos nuotraukos – iš Platformos. Galima perrašyti per NUXT_CONTENT_BASE.
    contentBase: process.env.NODE_ENV === "development" ? "http://localhost:3001" : "https://mtsoft.mtsoft-apps.lt",
    public: {
      // MTSoft užklausų servisas (meta-gateway): pokalbių langas ir skaičiuoklės užklausos. Galima perrašyti per
      // NUXT_PUBLIC_GATEWAY_BASE. Tinklapio adresas turi būti įrašytas serviso WEB_ORIGINS sąraše.
      gatewayBase: "https://hooks.mtsoft.lt",
      // Platforma, kurios „Tinklapis“ lange redaguojamas šis tinklapis (kas gali jį įdėti į peržiūros langą)
      platformUrl: process.env.NODE_ENV === "development" ? "http://localhost:5173" : "https://mtsoft.mtsoft-apps.lt",
    },
  },

  css: ["~/assets/css/main.css"],

  vite: {
    plugins: [tailwindcss()],
  },

  pages: true,

  modules: ["@nuxtjs/i18n", "@nuxt/image", "@nuxt/fonts", "vue3-carousel-nuxt"],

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

    // visada atidaroma lietuviška versija, kalbą lankytojas keičia pats
    detectBrowserLanguage: false,

    locales: [
      { code: "lt", iso: "lt-LT", name: "Lietuvių", file: "lt.json" },
      { code: "en", iso: "en-US", name: "English", file: "en.json" },
    ],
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

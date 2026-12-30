# MTWebsite – modernitvora.lt

„Moderni Tvora“ svetainė (Nuxt 4, Tailwind 4, @nuxtjs/i18n). Turinį klientas keičia Platformoje, lange „Tinklapis“.

## Paleidimas

```bash
npm install
npm run dev        # http://localhost:3000, duomenys iš http://localhost:3001
npm run typecheck
npm run build
```

| Aplinkos kintamasis        | Kam                                                             | Numatyta (serveryje)            |
| -------------------------- | --------------------------------------------------------------- | ------------------------------- |
| `NUXT_API_BASE`            | MTSoft: tvoros, galerija, skaičiuoklės parinktys ir kainos      | `https://mtsoft.lt`             |
| `NUXT_CONTENT_BASE`        | Platforma: redaktoriumi pakeistas turinys ir įkeltos nuotraukos | `https://mtsoft.mtsoft-apps.lt` |
| `NUXT_PUBLIC_PLATFORM_URL` | Platformos adresas, kurio lange rodoma redaktoriaus peržiūra    | `https://mtsoft.mtsoft-apps.lt` |
| `NUXT_PUBLIC_GATEWAY_BASE` | Pokalbių langas ir skaičiuoklės užklausos                       | `https://hooks.mtsoft.lt`       |

## Diegimas

Push į `main` → `.github/workflows/deploy.yml` sukompiliuoja ir įdiegia serveryje; naujai versijai nepasileidus lieka ankstesnė. Versijos ir
būklė – Platformos valdymo skyde, „Tinklapiai“. Kanoninis adresas visur – `https://modernitvora.lt` (`shared/site.ts`).

## Puslapiai ir redaktorius

Bendros taisyklės (laukų rūšys, aprašas `/platforma.json`, peržiūra) – Platformos README „Tinklapio redaktorius“.

- **`app/svetaine/`** – pradinis turinys: `puslapiai.ts` (puslapiai, adresai ir SEO abiem kalbomis), `straipsniai.json`, `taisykles.json`
  (teisiniai tekstai), `laukai.ts` (meniu, spalva, kontaktai ir kiti bendri laukai), `kalbos.ts`. Klientui puslapį ar lauką pakeitus, rodomas jo
  variantas. Puslapių, blokų ir laukų `id` / `key` nekeisti – pagal juos randami kliento pakeitimai.
- **`app/blokai/`** – blokai, iš kurių dedami puslapiai: `index.ts` aprašo laukus, `<type>.vue` – kaip blokas atrodo. Naujas blokas – įrašas
  `index.ts` ir failas šalia; Platforma jį pamato pati.
- **Suprogramuotos dalys** (`fixed`): tvorų modeliai, vartų nuotraukos, galerija, finansuojamo projekto plakatai ir abi skaičiuoklės. Klientas
  keičia tik tekstus aplink jas.
- **`app/pages/[...slug].vue`** rodo visus puslapius; straipsnius – `components/Articles/Page.vue`.
- **`server/utils/content.ts`** sudeda pradinį turinį su pakeitimais iš Platformos. Platformai neatsakant rodomas paskutinis gautas turinys.
- **Kalbos:** lietuvių be priešdėlio, anglų – `/en`. Anglų kalbos tekstas – tas pats raktas su `_en`; jo nėra – rodomas lietuviškas.
  Neverčiami redaktoriuje užrašai (mygtukai, skaičiuoklės, paieška) – `i18n/locales`.
- **Nuotraukos** iš redaktoriaus – `/media/…` (`server/routes/media`), jų dydžius parenka `app/providers/site.ts`.

## Duomenys iš MTSoft

- **Tvoros, galerija, vartų nuotraukos, finansuojamas projektas** – MTSoft „Tinklapio nustatymai“ ir tvorų nustatymas „Rodyti tinklapyje“.
  Serveris juos ima per `server/api/site-data.get.ts` → `server/utils/siteData.ts`: paliekami tik vieši laukai (be kainų ir savikainos), atsakymas
  laikomas 1 min.; MTSoft nepasiekiamas – svetainė veikia toliau be šių duomenų.
- **Galerijos filtrai** sudaromi iš nuotraukų pavadinimų: vienodai pavadintos patenka į vieną filtrą.
- **Skaičiuoklė** (`/tvoru-skaiciuokle`): parinktys ir kaina – iš MTSoft (`server/api/calculator.get.ts`, `estimate.post.ts`); naršyklė į MTSoft
  tiesiogiai nesikreipia. Pasirinkimų taisyklės – `app/composables/useCalculator.ts`, žingsniai – `app/components/Calculator/`. `/skaiciuokle-plus` –
  laikina: su sklypu ir 3D vaizdu, kol pakeis senąją.
- **Paieška** – `server/api/search.get.ts` (tvorų pavadinimai, straipsnių pavadinimai ir aprašymai).

## SEO

Pavadinimas, aprašymas, canonical, hreflang ir Open Graph – `composables/usePageSeo.ts` (redaktoriuje „SEO ir adresas“); bendra `<head>` dalis –
`useSiteHead.ts`; `sitemap.xml` – `server/routes/sitemap.xml.ts`. Neužbaigti puslapiai – `NOINDEX` ir `NOT_IN_SITEMAP` (`app/svetaine/index.ts`).

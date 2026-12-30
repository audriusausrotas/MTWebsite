import { blocks } from "../blokai";
import { ARTICLES, expand, languages } from "./kalbos";
import { fields, groups } from "./laukai";
import { pages } from "./puslapiai";

// Šį aprašą naudoja tik serveris: į naršyklę visi puslapiai ir straipsniai nesiunčiami.
export { blocks, fields, pages };

/** Neužbaigta parduotuvė: paieškos sistemoms nerodoma. „Skaičiuoklė plus“ – laikina, todėl tik ne sitemap'e. */
export const NOINDEX = ["parduotuve"];
export const NOT_IN_SITEMAP = [...NOINDEX, "skaiciuokle-plus"];

/** Visas aprašas – jį skaito Platforma (server/routes/platforma.json.get.ts) */
export const schema = {
  languages: languages.map(({ id, title, path }) => ({ id, title, path })),
  // kuo prasideda naujas straipsnis
  articles: {
    path: ARTICLES,
    langs: { en: pages.find((page) => page.path === ARTICLES)!.langs!.en!.path },
    blocks: [{ id: "tekstas", type: "ilgas-tekstas", data: {} }],
  },
  groups,
  fields: expand(fields),
  blocks: blocks.map((block) => ({ ...block, fields: expand(block.fields) })),
  pages,
  // adresai, kurių naujas puslapis užimti negali
  reserved: ["/api", "/media", "/images", "/icons", "/video"],
};

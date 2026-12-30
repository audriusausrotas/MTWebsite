// Tinklapio aprašas Platformai (/platforma.json): kokius blokus, puslapius ir bendrus laukus klientas gali redaguoti.
// Laukų rūšys ir taisyklės – Platformos README „Tinklapio redaktorius“.

/** Nuotrauka: tinklapio (/img/<vardas>-<plotis>.webp) arba įkelta Platformoje (/media/…) */
export interface SiteImage {
  src: string;
  alt?: string;
  category?: string;
}

export interface RichRun {
  text: string;
  bold?: boolean;
  italic?: boolean;
  href?: string;
}

/** Formatuotas tekstas: pastraipos (p), paantraštės (h, mažesnė – h3), sąrašai (ul, ol – po eilutę punktui) ir linija (hr, be eilučių) */
export interface RichNode {
  kind: "p" | "h" | "h3" | "ul" | "ol" | "hr";
  lines: RichRun[][];
}

export type Data = { [key: string]: unknown };

/** Pasirinkimas. Redaktoriuje: color – spalvos langelis (#rrggbb, accent arba tint), sketch – maža schema */
export interface Choice {
  id: string;
  label: string;
  color?: string;
  sketch?: string[];
}

export interface Field {
  key: string;
  label: string;
  type: "text" | "textarea" | "rich" | "images" | "color" | "link" | "select" | "bool" | "group";
  group?: string;
  default?: unknown;
  required?: boolean;
  format?: "email" | "url";
  hint?: string;
  max?: number;
  options?: Choice[];
  /** select: tinka ir sava spalva (#rrggbb) */
  custom?: boolean;
  fields?: Field[];
  /** Tekstas visoms kalboms tas pats (telefonas, įmonės kodas) */
  shared?: boolean;
  /** Numatytoji reikšmė kitomis kalbomis: { en: 'More' } */
  defaultIn?: Record<string, unknown>;
  /** Kurios kalbos tekstas – surašo expand (kalbos.ts) */
  lang?: string;
}

export interface BlockDef {
  type: string;
  title: string;
  hint?: string;
  /** Suprogramuota konkretaus puslapio dalis: pridėti kitur ar pašalinti negalima */
  fixed?: boolean;
  /** Maža schema redaktoriui: eilutės iš dalių, raidė – kas joje, ilgis – plotis (Platformos README „Tinklapio redaktorius“) */
  sketch?: string[];
  fields: Field[];
}

export interface Block {
  id: string;
  type: string;
  data: Data;
}

/** Puslapis kita kalba */
export interface Translation {
  title: string;
  path: string;
  seoTitle?: string;
  description?: string;
}

/** Puslapis, kaip jis saugomas: tekstai visomis kalbomis (title, title_en) */
export interface SitePage {
  id: string;
  path: string;
  title: string;
  seo: { title: string; description: string; image?: SiteImage[] };
  langs?: Record<string, Translation>;
  /** Straipsnis: seo.description – ir trumpas aprašymas sąraše */
  article?: boolean;
  /** Tik peržiūroje: paslėptas – atidaromas, bet meniu nerodomas */
  off?: boolean;
  /** 2026-12-30 */
  date?: string;
  cover?: SiteImage[];
  blocks: Block[];
}

/** Straipsnis sąraše */
export interface ArticleCard {
  path: string;
  title: string;
  text: string;
  image?: SiteImage;
}

/** Puslapis rodymui viena kalba (server/api/page.get.ts) */
export interface PageView {
  path: string;
  title: string;
  seo: { title: string; description: string; image?: SiteImage };
  noindex: boolean;
  article: boolean;
  date?: string;
  cover?: SiteImage;
  blocks: Block[];
  /** Kelias iki puslapio: aukštesni puslapiai ir jis pats */
  crumbs: { title: string; path: string }[];
  /** Straipsnio „Kiti straipsniai“ */
  related: ArticleCard[];
}

export interface MenuLink {
  title: string;
  link: string;
}

/** Visam tinklapiui bendri dalykai (server/api/site.get.ts) */
export interface Site {
  /** Kalba → bendri laukai ta kalba */
  fields: Record<string, Data>;
  /** Kiekvieno puslapio adresai: kalba → adresas */
  paths: Record<string, string>[];
}

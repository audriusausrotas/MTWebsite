// Turinys: tinklapio pradinis (app/svetaine) ir ant jo – Platformoje (modulis „website“) paskelbti pakeitimai. Platformai neatsakant
// rodomas paskutinis gautas, o jo dar nesant – pradinis: tinklapis veikia ir be Platformos.
import { createHash } from "node:crypto";
import type { H3Event } from "h3";
import { blocks, fields, NOINDEX, pages, schema } from "~~/app/svetaine";
import { ARTICLES, languages, localize, mainLanguage } from "~~/app/svetaine/kalbos";
import type { ArticleCard, Data, MenuLink, PageView, Site, SitePage } from "~~/app/svetaine/tipai";

/** Aprašas Platformai ir jo maiša: pagal ją Platforma žino, kad tinklapis pasikeitė, ir aprašą pasiima iš naujo */
export const schemaText = JSON.stringify(schema);
const schemaHash = createHash("sha256").update(schemaText).digest("hex");

interface Content {
  fields: Data;
  pages: SitePage[];
  /** Lankytojams rodomi puslapiai – pagal juos ir meniu: ne paslėpti, o straipsnių – kai yra bent vienas */
  listed: SitePage[];
}
/** Platformos atsakymas: tik kas pakeista; hidden – paslėpti pačio tinklapio straipsniai */
interface Changes extends Omit<Content, "listed"> {
  hidden?: string[];
}

/** preview – redaktorius mato ir dar tuščią straipsnių puslapį */
const merge = (changes: Changes, preview = false): Content => {
  const changed = new Map(changes.pages.map((page) => [page.id, page]));
  const ids = new Set(pages.map((page) => page.id));
  const all = [...pages.map((page) => changed.get(page.id) ?? page), ...changes.pages.filter((page) => !ids.has(page.id))].filter(
    (page) => !changes.hidden?.includes(page.id),
  );
  const defaults = Object.fromEntries(
    schema.fields.filter((field) => field.default !== undefined).map((field) => [field.key, field.default]),
  );
  const listed = all.filter(
    (page) => !page.off && (page.path !== ARTICLES || all.some((other) => other.article && !other.off)),
  );
  return { fields: { ...defaults, ...changes.fields }, pages: preview ? all : listed, listed };
};

/** Puslapio adresas ta kalba; neišverstas – be adreso */
const pathOf = (page: SitePage, lang: string) => (lang === mainLanguage.id ? page.path : page.langs?.[lang]?.path) || undefined;

const split = (href: string): [string, string] => {
  const at = href.search(/[?#]/);
  return at < 0 ? [href, ""] : [href.slice(0, at), href.slice(at)];
};

/** Nuorodos ta kalba: į neišverstą puslapį – jo adresas pagrindine kalba */
const linker = (content: Content, lang: string) => (href: string) => {
  const [path, rest] = split(href);
  const page = lang !== mainLanguage.id && content.pages.find((page) => page.path === path);
  return page ? (pathOf(page, lang) ?? path) + rest : href;
};

/** Nuorodos be vedančių į puslapius, kurių ta kalba nėra (nepaskelbtas, ištrintas, neišverstas) */
const existing = (items: MenuLink[], content: Content, lang: string) =>
  items.filter(({ link }) => !link.startsWith("/") || content.listed.some((page) => pathOf(page, lang) === split(link)[0]));

export const siteView = (content: Content): Site => ({
  fields: Object.fromEntries(
    languages.map(({ id }) => {
      const data = localize(fields, content.fields, id, linker(content, id));
      return [
        id,
        { ...data, ...Object.fromEntries(["menu", "footer.links"].map((key) => [key, existing(data[key] as MenuLink[], content, id)])) },
      ];
    }),
  ),
  paths: content.pages.map((page) =>
    Object.fromEntries(
      languages.flatMap(({ id }) => {
        const path = pathOf(page, id);
        return path ? [[id, path]] : [];
      }),
    ),
  ),
});

/** Puslapio antraštė ir aprašymas ta kalba */
const headOf = (page: SitePage, lang: string) => {
  const other = lang === mainLanguage.id ? undefined : page.langs?.[lang];
  return {
    title: other ? other.title || page.title : page.title,
    seoTitle: (other ? other.seoTitle : page.seo.title) ?? "",
    description: (other ? other.description : page.seo.description) ?? "",
  };
};

const plain = (page: SitePage, lang: string): ArticleCard => {
  const { title, description } = headOf(page, lang);
  return { path: pathOf(page, lang)!, title, text: description, image: page.cover?.[0] };
};

/** Straipsniai ta kalba: naujausi – pradžioje */
export const articlesOf = (content: Content, lang: string): ArticleCard[] =>
  content.pages
    .filter((page) => page.article && !page.off && pathOf(page, lang))
    .map((page) => ({ date: page.date ?? "", card: plain(page, lang) }))
    .sort((a, b) => b.date.localeCompare(a.date) || a.card.title.localeCompare(b.card.title, lang))
    .map(({ card }) => card);

/** Bloko „straipsniai“ kortelės: visos, pasirinktos arba trys naujausios */
const picked = (data: Data, articles: ArticleCard[]) => {
  if (data.show === "all") return articles;
  const chosen = (data.items as { link: string }[]).flatMap(({ link }) => articles.find(({ path }) => path === link) ?? []);
  return chosen.length ? chosen : articles.slice(0, 3);
};

/** Aukštesni puslapiai pagal adresą (/tvoros/tvoralentes → /tvoros) ir pats puslapis */
const crumbsOf = (content: Content, path: string, lang: string) =>
  path
    .split("/")
    .map((_, i, parts) => parts.slice(0, i + 1).join("/"))
    .flatMap((part) => {
      if (!part || languages.some((language) => language.path === part)) return [];
      const page = content.pages.find((item) => pathOf(item, lang) === part);
      return page ? [{ title: headOf(page, lang).title, path: part }] : [];
    });

export const pageView = (content: Content, path: string): PageView | undefined => {
  for (const { id: lang } of languages) {
    const page = content.pages.find((item) => pathOf(item, lang) === path);
    if (!page) continue;
    const { title, seoTitle, description } = headOf(page, lang);
    const link = linker(content, lang);
    const articles = articlesOf(content, lang);
    const at = articles.findIndex((item) => item.path === path);
    return {
      path,
      title,
      seo: { title: seoTitle, description, image: page.seo.image?.[0] },
      noindex: NOINDEX.includes(page.id),
      article: !!page.article,
      date: page.date,
      cover: page.cover?.[0],
      blocks: page.blocks.flatMap(({ id, type, data }) => {
        const def = blocks.find((block) => block.type === type);
        if (!def) return [];
        const local = localize(def.fields, data, lang, link);
        return [{ id, type, data: type === "straipsniai" ? { ...local, articles: picked(local, articles) } : local }];
      }),
      crumbs: crumbsOf(content, path, lang),
      // trys sąraše einantys po šio (sąrašo gale – nuo pradžios)
      related: page.article ? [...articles.slice(at + 1), ...articles.slice(0, at)].slice(0, 3) : [],
    };
  }
};

async function load(token?: string): Promise<Content> {
  const url = new URL("/api/website/site", useRuntimeConfig().contentBase);
  url.searchParams.set("v", schemaHash);
  if (token) url.searchParams.set("perziura", token);
  const body = await $fetch<{ success?: boolean; data?: Changes; message?: string }>(url.href, {
    timeout: 4000,
    retry: 0,
  });
  if (!body?.success || !Array.isArray(body.data?.pages)) throw new Error(body?.message || "netikėtas atsakymas");
  return merge(body.data, !!token);
}

// Vienam puslapiui turinio prireikia kelis kartus (laukai, puslapis), todėl Platformos klausiama ne dažniau kaip kas FRESH_MS
const FRESH_MS = 3000;
let last: Content = merge({ fields: {}, pages: [] });
let asked = 0;
let current: Promise<Content> | null = null;
let failed = false;
/** Platformai stringant lankytojas ilgiau nelaukia: gauna paskutinį turimą turinį */
const WAIT_MS = 1000;

export async function readContent(event: H3Event): Promise<Content> {
  setHeader(event, "cache-control", "no-store");
  const token = getQuery(event).perziura;
  if (typeof token === "string" && token) {
    try {
      return await load(token);
    } catch (error) {
      const status = (error as { statusCode?: number }).statusCode;
      throw createError({
        statusCode: status === 403 ? 403 : 503,
        statusMessage: status === 403 ? "Preview expired" : "Preview unavailable",
      });
    }
  }
  if (!current && Date.now() - asked < FRESH_MS) return last;
  current ??= load()
    .then((content) => {
      failed = false;
      return (last = content);
    })
    .catch((error) => {
      if (!failed) console.error("[content] nepavyko nuskaityti turinio:", error instanceof Error ? error.message : error);
      failed = true;
      return last;
    })
    .finally(() => {
      asked = Date.now();
      current = null;
    });
  return Promise.race([current, new Promise<Content>((done) => setTimeout(() => done(last), WAIT_MS))]);
}

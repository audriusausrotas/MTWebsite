// Tinklapio kalbos. Pirmoji – pagrindinė (adresai be pradžios). Laukai aprašomi vieną kartą, o tekstai redaktoriuje gauna ir kitos
// kalbos laukus (title → title_en); ko neišversta – rodoma lietuviškai. Neverčiami užrašai (mygtukai, skaičiuoklė) – i18n/locales.
import type { Data, Field, RichNode } from "./tipai";

export interface Language {
  id: string;
  title: string;
  /** og:locale */
  locale: string;
  /** Adresų pradžia („/en“); pagrindinės – nėra */
  path?: string;
}

export const languages: Language[] = [
  { id: "lt", title: "Lietuvių", locale: "lt_LT" },
  { id: "en", title: "English", locale: "en_US", path: "/en" },
];
export const mainLanguage = languages[0]!;

/** Straipsnių adresų pradžia; šiuo adresu turi būti puslapis su bloku „straipsniai“ (jo adresas kita kalba – ir straipsnių pradžia ta kalba) */
export const ARTICLES = "/straipsniai";

export const languageOf = (path: string): Language =>
  languages.find((lang) => lang.path && (path === lang.path || path.startsWith(`${lang.path}/`))) ?? mainLanguage;

const translated = (field: Field) => !field.shared && ["text", "textarea", "rich"].includes(field.type);

/** Laukai Platformai: tekstas kiekvienai kalbai – atskiras laukas (title, title_en) */
export const expand = (fields: Field[]): Field[] =>
  fields.flatMap(({ shared, defaultIn, ...field }): Field[] => {
    if (field.fields) return [{ ...field, fields: expand(field.fields) }];
    if (languages.length < 2 || !translated({ ...field, shared })) return [field];
    return languages.map((lang) =>
      lang === mainLanguage
        ? { ...field, lang: lang.id }
        : {
            ...field,
            key: `${field.key}_${lang.id}`,
            lang: lang.id,
            required: undefined,
            default: defaultIn?.[lang.id],
          },
    );
  });

const empty = (field: Field): unknown => {
  if (field.default !== undefined) return field.default;
  if (field.type === "bool") return false;
  if (field.type === "select") return field.options?.[0]?.id ?? "";
  return ["rich", "images", "group"].includes(field.type) ? [] : "";
};
const filled = (value: unknown) => (Array.isArray(value) ? value.length > 0 : !!value);

/** Laukų reikšmės viena kalba: raktai be kalbos, ko nėra – numatytoji ar pagrindinės kalbos. link – nuorodos ta kalba. */
export const localize = (fields: Field[], data: Data, lang: string, link: (href: string) => string): Data =>
  Object.fromEntries(
    fields.map((field) => {
      let value = data[field.key] ?? empty(field);
      if (lang !== mainLanguage.id && translated(field)) {
        const own = data[`${field.key}_${lang}`] ?? field.defaultIn?.[lang];
        if (filled(own)) value = own;
      }
      if (field.type === "link") value = link(value as string);
      if (field.type === "rich")
        value = (value as RichNode[]).map((node) => ({
          ...node,
          lines: node.lines.map((line) => line.map((run) => (run.href ? { ...run, href: link(run.href) } : run))),
        }));
      if (field.type === "group") value = (value as Data[]).map((item) => localize(field.fields ?? [], item, lang, link));
      return [field.key, value];
    }),
  );

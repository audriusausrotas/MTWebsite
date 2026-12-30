import type { SearchResult } from "#shared/types/website";

// „egle“ randa „Eglė“: lyginama be diakritikų ir be didžiųjų raidžių
const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

export default defineEventHandler(async (event): Promise<SearchResult[]> => {
  const query = getQuery(event);
  const term = normalize(String(query.q ?? "").trim()).slice(0, 100);
  if (term.length < 2) return [];

  const [{ fences }, content] = await Promise.all([getSiteData(), readContent(event)]);
  return [
    ...fences
      .filter((fence) => normalize(fence.name).includes(term))
      .map((fence) => ({ type: "fence" as const, title: fence.name, category: fence.category })),
    ...articlesOf(content, query.locale === "en" ? "en" : "lt")
      .filter((article) => normalize(`${article.title} ${article.text}`).includes(term))
      .slice(0, 10)
      .map((article) => ({ type: "article" as const, title: article.title, path: article.path })),
  ];
});

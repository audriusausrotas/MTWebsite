import { SITE_URL } from "#shared/site";
import { NOT_IN_SITEMAP } from "~~/app/svetaine";

const escapeXml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const loc = (path: string) => escapeXml(SITE_URL + encodeURI(path));

export default defineEventHandler(async (event) => {
  const { pages } = await readContent(event);
  const urls = pages
    .filter((page) => !NOT_IN_SITEMAP.includes(page.id))
    .flatMap((page) => {
      const en = page.langs?.en?.path;
      const alternate = (lang: string, path: string) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${loc(path)}"/>`;
      const alternates = en ? alternate("lt", page.path) + alternate("en", en) + alternate("x-default", page.path) : "";
      const lastmod = page.date ? `<lastmod>${page.date}</lastmod>` : "";
      return [page.path, ...(en ? [en] : [])].map((path) => `<url><loc>${loc(path)}</loc>${lastmod}${alternates}</url>`);
    });

  setHeader(event, "content-type", "application/xml; charset=utf-8");
  setHeader(event, "cache-control", "public, max-age=3600");
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    "</urlset>",
  ].join("\n");
});

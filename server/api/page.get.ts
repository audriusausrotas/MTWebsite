// Vienas puslapis jo adreso kalba (pages/[...slug].vue)
export default defineEventHandler(async (event) => {
  const page = pageView(await readContent(event), String(getQuery(event).path ?? ""));
  if (!page) throw createError({ statusCode: 404, statusMessage: "Not Found" });
  return page;
});

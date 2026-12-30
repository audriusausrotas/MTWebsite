// Platformoje įkeltos nuotraukos – tuo pačiu svetainės adresu. Dydžiai (?w=) ir vardai – Platformos server/core/files/sitemedia.go.
export default defineEventHandler(async (event) => {
  const name = getRouterParam(event, "name") ?? "";
  if (!/^[a-z2-7]{26}-\d{1,4}x\d{1,4}\.jpg$/.test(name)) throw createError({ statusCode: 404, statusMessage: "Nuotrauka nerasta" });
  const width = String(getQuery(event).w ?? "");
  const { contentBase } = useRuntimeConfig(event);
  const url = new URL(`/api/siteMedia/${name}`, contentBase);
  if (width === "480" || width === "960") url.searchParams.set("w", width);
  let photo: Blob;
  try {
    photo = await $fetch<Blob>(url.href, { responseType: "blob", timeout: 10000 });
  } catch {
    // nesaugoma naršyklėje: Platforma gali būti trumpam nepasiekiama
    setHeader(event, "cache-control", "no-store");
    throw createError({ statusCode: 404, statusMessage: "Nuotrauka nerasta" });
  }
  setHeaders(event, { "content-type": "image/jpeg", "cache-control": "public, max-age=31536000, immutable" });
  return photo;
});

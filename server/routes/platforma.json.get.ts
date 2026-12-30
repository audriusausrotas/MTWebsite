// Svetainės aprašas Platformos redaktoriui: blokai, puslapiai, bendri laukai
export default defineEventHandler((event) => {
  setHeaders(event, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-robots-tag": "noindex",
  });
  return schemaText;
});

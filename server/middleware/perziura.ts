// Redaktoriaus peržiūra (?perziura=<žetonas>): puslapį į savo langą įsideda tik Platforma, paieškos sistemos jo nemato
export default defineEventHandler((event) => {
  if (!getQuery(event).perziura) return;
  setHeaders(event, {
    "content-security-policy": `frame-ancestors ${useRuntimeConfig(event).public.platformUrl}`,
    "x-robots-tag": "noindex",
    // žetonas adrese – kitiems tinklapiams (žemėlapis, nuorodos) jo nesiųsti
    "referrer-policy": "same-origin",
    "cache-control": "no-store",
  });
});

// Nuotraukų mažinimas (/_ipx/…) – tik tokie dydžiai, kokių prašo pati svetainė. Be šios ribos svetimas adresas, pvz.
// /_ipx/enlarge_true&w_30000/…, priverstų serverį kurti milžiniškas nuotraukas.
const MAX_SIDE = 4096;

export default defineEventHandler((event) => {
  const path = event.path.split("?")[0]!;
  if (!path.startsWith("/_ipx/")) return;
  const allowed = path
    .slice("/_ipx/".length)
    .split("/")[0]!
    .replaceAll("&amp;", "&")
    .split(/&|%26/)
    .every((part) => {
      if (/^(_|f_webp|q_\d{2}|fit_(inside|cover))$/.test(part)) return true;
      const size = part.match(/^w_(\d+)$/) ?? part.match(/^s_(\d+)x(\d+)$/);
      return !!size && size.slice(1).every((side) => Number(side) <= MAX_SIDE);
    });
  if (!allowed) throw createError({ statusCode: 404, statusMessage: "Nuotrauka nerasta" });
});

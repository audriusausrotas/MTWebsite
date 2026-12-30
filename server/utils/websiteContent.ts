// Platformoje („Tinklapis“) pakeisti tekstai, nuotraukos ir spalva: { "lt.home.title": "…", "images.hero.galerija": [...] }.
// Laukų sąrašas – Platformos clients/mtsoft/website.json. Grąžinama tik tai, kas pakeista; visa kita rodo svetainės numatytuosius,
// todėl Platformai neatsakius (ar joje šio modulio dar nesant) svetainė veikia kaip veikusi.
export type WebsiteContent = Record<string, unknown>;

const FRESH_MS = 30_000;

let saved: WebsiteContent = {};
let readAt = 0;
let reading: Promise<void> | null = null;

const read = async () => {
  const { apiBase } = useRuntimeConfig();
  try {
    const body = await $fetch<{ success?: boolean; data?: WebsiteContent; message?: string }>(
      `${apiBase}/api/website/content?saved=1`,
      { timeout: 3000 },
    );
    if (!body?.success || !body.data || typeof body.data !== "object" || Array.isArray(body.data)) {
      throw new Error(body?.message || "netikėtas atsakymas");
    }
    saved = body.data;
  } catch (error) {
    console.error("Nepavyko gauti tinklapio pakeitimų:", error instanceof Error ? error.message : error);
  }
  readAt = Date.now();
};

// Lankytojas laukia tik pirmo skaitymo; vėliau gauna turimą reikšmę, o nauja nuskaitoma fone
export const getWebsiteContent = async (): Promise<WebsiteContent> => {
  if (Date.now() - readAt > FRESH_MS) reading ??= read().finally(() => (reading = null));
  if (!readAt) await reading;
  return saved;
};

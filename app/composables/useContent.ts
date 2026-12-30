// Visam tinklapiui bendri laukai (svetaine/laukai.ts) puslapio kalba. Užkraunami vieną kartą app.vue.
import type { MenuLink, Site } from "../svetaine/tipai";

const KEY = "site";

/** Redaktoriaus peržiūros žetonas (?perziura=…): su juo rodomi juodraščiai */
export const usePreviewToken = () => {
  const { perziura } = useRoute().query;
  return typeof perziura === "string" && perziura ? perziura : undefined;
};

export const useSiteLoad = () => useFetch("/api/site", { key: KEY, query: { perziura: usePreviewToken() } });
export const useSiteContent = () => useNuxtData<Site>(KEY).data;

export const useContent = () => {
  const site = useSiteContent();
  const { lang } = useLang();
  const fields = computed(() => site.value?.fields[lang.value.id] ?? {});

  return {
    text: (key: string) => (fields.value[key] as string | undefined) ?? "",
    image: (key: string) => (fields.value[key] as { src: string }[] | undefined)?.[0]?.src,
    links: (key: string) => (fields.value[key] as MenuLink[] | undefined) ?? [],
    telHref: computed(() => `tel:${String(fields.value["company.phone"] ?? "").replaceAll(" ", "")}`),
  };
};

import { REVIEWS, WEBSITE_IMAGES, type WebsiteImage, type WebsiteImageKey } from "~/data/website";

// Platformoje („Tinklapis“) pakeistos reikšmės – į būseną jas įdeda plugins/website.ts; tekstai ten pat įrašomi į i18n
export const useWebsiteSaved = () => useState<Record<string, unknown>>("website", () => ({}));

export const useWebsite = () => {
  const saved = useWebsiteSaved();

  const images = (key: WebsiteImageKey): WebsiteImage[] => {
    const value = saved.value[`images.${key}`];
    return Array.isArray(value) ? (value as WebsiteImage[]) : WEBSITE_IMAGES[key];
  };
  const image = (key: WebsiteImageKey) => images(key)[0]?.src ?? WEBSITE_IMAGES[key][0]!.src;
  // Viršutinės juostos nuotrauka pagal puslapio definePageMeta({ breadcrumb })
  const hero = (breadcrumb: unknown) => {
    const key = `hero.${breadcrumb}`;
    return image((key in WEBSITE_IMAGES ? key : "hero.kita") as WebsiteImageKey);
  };

  const reviews = computed(() => {
    const value = saved.value.reviews;
    return Array.isArray(value) ? (value as typeof REVIEWS) : REVIEWS;
  });
  const color = computed(() => {
    const value = saved.value["theme.color"];
    return typeof value === "string" && /^#[0-9a-f]{6}$/.test(value) ? value : "";
  });

  return { images, image, hero, reviews, color };
};

export const SITE_URL = "https://modernitvora.lt";
export const SITE_NAME = "Moderni Tvora";
export const DEFAULT_OG_IMAGE = "/images/og-default.jpg";

// MTSoft tvoros kategorija -> svetainės puslapis (lietuviškas adresas, useLang().local jį išverčia)
export const FENCE_CATEGORY_PAGES: Record<string, string> = {
  Tvora: "/tvoros/skardines-tvoros",
  Tvoralentė: "/tvoros/tvoralentes",
  Segmentas: "/tvoros/segmentines-tvoros",
};

export const absoluteUrl = (path: string) => (/^https?:\/\//.test(path) ? path : SITE_URL + path);


import { absoluteUrl } from "#shared/site";
import type { PageView } from "../svetaine/tipai";

/** Puslapio <title>, aprašymas, adresai kitomis kalbomis ir Open Graph – visur vienodai (bendri dalykai – app.vue) */
export const usePageSeo = (page: () => PageView | undefined) => {
  const { image } = useContent();
  const { versions } = useLang();
  const url = () => absoluteUrl(page()?.path ?? "/");
  const title = () => page()?.seo.title || page()?.title;
  const description = () => page()?.seo.description || undefined;
  const ogImage = () => {
    const src = page()?.seo.image?.src ?? page()?.cover?.src ?? image("images.og");
    return src && absoluteUrl(src);
  };

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: () => (page()?.article ? "article" : "website"),
    ogUrl: url,
    ogImage,
    robots: () => (page()?.noindex ? "noindex, follow" : undefined),
  });
  useHead({
    link: () => [
      { rel: "canonical", href: url() },
      ...(versions.value.length > 1
        ? [...versions.value, { id: "x-default", path: versions.value[0]!.path }].map(({ id, path }) => ({
            rel: "alternate" as const,
            hreflang: id,
            href: absoluteUrl(path),
          }))
        : []),
    ],
  });
};

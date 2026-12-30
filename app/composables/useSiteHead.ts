import { SITE_NAME, absoluteUrl } from "#shared/site";

/** Visiems puslapiams (ir klaidos) bendra <head> dalis: spalva, kalba, pavadinimo galūnė, pokalbių langas */
export const useSiteHead = () => {
  const { lang, local } = useLang();
  const { text } = useContent();
  const { gatewayBase } = useRuntimeConfig().public;
  const color = computed(() => (/^#[0-9a-f]{6}$/.test(text("theme.color")) ? `--color-red-main:${text("theme.color")}` : undefined));

  useHead({
    htmlAttrs: { lang: () => lang.value.id, style: color },
    // Pavadinimai su „Moderni Tvora“ (pvz. straipsnių) nedubliuojami
    titleTemplate: (title?: string) => (!title ? SITE_NAME : /moderni\s*tvora/i.test(title) ? title : `${title} | ${SITE_NAME}`),
    // MTSoft pokalbių langas (tas pats kaip sename tinklapyje): žinutės keliauja į MTSoft „Užklausas“, atsako AI
    script: [
      {
        key: "mtsoft-chat",
        src: `${gatewayBase}/web/chat/widget.js`,
        async: true,
        "data-privacy": () => absoluteUrl(local("/privatumo-politika")),
        tagPosition: "bodyClose",
      },
    ],
  });

  useSeoMeta({
    ogSiteName: SITE_NAME,
    ogLocale: () => lang.value.locale,
    ogLocaleAlternate: () => (lang.value.path ? "lt_LT" : "en_US"),
    twitterCard: "summary_large_image",
  });
};

import { ARTICLES, languageOf, languages, mainLanguage } from "../svetaine/kalbos";

/** Puslapio kalba (iš adreso) ir puslapių adresai kitomis kalbomis */
export const useLang = () => {
  const route = useRoute();
  const site = useSiteContent();
  const lang = computed(() => languageOf(route.path));
  const path = computed(() => route.path.replace(/(.)\/+$/, "$1"));
  const pathIn = (main: string, id: string) => site.value?.paths.find((paths) => paths[mainLanguage.id] === main)?.[id];
  /** Adresas pagrindine kalba → šio puslapio kalba */
  const local = (main: string) => pathIn(main, lang.value.id) ?? main;
  const home = computed(() => lang.value.path ?? "/");

  /** Kalbos, kuriomis yra šis puslapis */
  const versions = computed(() => {
    const paths = site.value?.paths.find((item) => item[lang.value.id] === path.value) ?? {};
    return languages.flatMap(({ id }) => (paths[id] ? [{ id, path: paths[id] }] : []));
  });
  /** Kalbų perjungimui: neišverstas straipsnis veda į straipsnių sąrašą, kitas puslapis – į pradinį */
  const switcher = computed(() =>
    languages.map((language) => {
      const list = path.value.startsWith(`${local(ARTICLES)}/`) ? pathIn(ARTICLES, language.id) : undefined;
      return { id: language.id, to: versions.value.find(({ id }) => id === language.id)?.path ?? list ?? language.path ?? "/" };
    }),
  );

  return { lang, local, home, versions, switcher };
};

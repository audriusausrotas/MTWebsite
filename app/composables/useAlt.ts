import type { SiteImage } from "../svetaine/tipai";

/** Nuotraukos aprašymas rašomas lietuviškai, todėl anglų kalba vietoje jo – antraštė */
export const useAlt = () => {
  const { lang } = useLang();
  return (image: SiteImage | undefined, title: string) => (lang.value.path ? title : image?.alt || title);
};

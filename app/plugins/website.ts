// Platformoje pakeisti tekstai uždedami ant i18n/locales/*.json. Raktai: „lt.…“ ir „en.…“ – vienos kalbos, „all.…“ – abiejų.
type Messages = Record<string, unknown>;

export default defineNuxtPlugin({
  name: "website",
  dependsOn: ["i18n:plugin:route-locale-detect"],
  async setup(nuxtApp) {
    const saved = useWebsiteSaved();
    if (import.meta.server) saved.value = await $fetch("/api/website");

    const i18n = nuxtApp.$i18n;

    const apply = (locale: "lt" | "en") => {
      let messages = i18n.getLocaleMessage(locale) as Messages;
      // kita kalba įsikelia tik ją pasirinkus
      if (!Object.keys(messages).length) return;
      for (const [key, value] of Object.entries(saved.value)) {
        const [scope, ...path] = key.split(".");
        if (typeof value !== "string" || (scope !== locale && scope !== "all")) continue;
        messages = withValue(messages, path, value);
      }
      i18n.setLocaleMessage(locale, messages as never);
    };

    apply("lt");
    apply("en");
    nuxtApp.hook("i18n:localeSwitched", ({ newLocale }) => apply(newLocale));
  },
});

// Kopijuojami tik kelyje esantys objektai: i18n tekstų objektas serveryje bendras visoms užklausoms.
// Reikšmė – funkcija, kad įrašyti { } @ | ženklai būtų rodomi, o ne suprasti kaip i18n sintaksė.
const withValue = (node: Messages, [key, ...rest]: string[], value: string): Messages => ({
  ...node,
  [key!]: rest.length ? withValue((node[key!] ?? {}) as Messages, rest, value) : () => value,
});

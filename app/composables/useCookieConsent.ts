import { mainLanguage } from "../svetaine/kalbos";

// Slapukų juosta (Platformoje – „Slapukų juosta“). Kas naudoja kitų įmonių slapukus (žemėlapis, statistika, reklama), įkeliama tik kai
// `allowed`; juostai esant išjungtai jis visada false.
const KEY = "slapukai";

export const useCookieConsent = () => {
  const site = useSiteContent();
  const preview = usePreviewToken();
  const choice = useState<"" | "taip" | "ne">(KEY, () => "");
  const ready = useState(`${KEY}-ready`, () => false);
  const enabled = computed(() => site.value?.fields[mainLanguage.id]?.["cookies.show"] === true);

  // naršyklė gali neleisti nieko įsiminti – tada pasirinkimas galioja iki puslapio perkrovimo; redaktoriaus peržiūroje neįsimenama
  const store = (value: string) => {
    if (preview) return;
    try {
      localStorage.setItem(KEY, value);
    } catch {}
  }

  return {
    enabled,
    allowed: computed(() => enabled.value && choice.value === "taip"),
    /** Juosta matoma, kol nepasirinkta */
    asking: computed(() => enabled.value && ready.value && !choice.value),
    restore: () => {
      try {
        const saved = preview ? "" : localStorage.getItem(KEY);
        if (saved === "taip" || saved === "ne") choice.value = saved;
      } catch {}
      ready.value = true;
    },
    choose: (value: "taip" | "ne") => {
      choice.value = value;
      store(value);
    },
    /** „Slapukų pasirinkimas“: klausiama iš naujo, o kas jau įkelta – pašalinama perkraunant */
    reset: () => {
      const loaded = choice.value === "taip";
      choice.value = "";
      store("");
      if (loaded && !preview) location.reload();
    },
  };
};

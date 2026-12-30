<script setup lang="ts">
import type { CalculatorConfig } from "#shared/types/calculator";

// LAIKINAS blokas: skaičiuoklė su sklypu ir 3D vaizdu. Kai bus baigta, pakeis „skaiciuokle“.
// Parinktys ir kaina – iš MTSoft, kaip ir ten.
const { config, ensureDefaults, restoreShare } = usePlusCalculator();
const route = useRoute();
const router = useRouter();
// Nuoroda su pasirinkimais (?c=…, „Dalintis nuoroda“ ar užklausa vadybininkui): atkuriama vieną kartą – serveryje,
// o naršyklėje parametras nuimamas, kad tolesni pakeitimai nebūtų „perrašyti“ atnaujinus puslapį.
const shared = typeof route.query.c === "string" ? route.query.c : "";
const restored = useState("plusShareRestored", () => "");
onMounted(() => {
  if (shared) router.replace({ query: { ...route.query, c: undefined } });
});

const { data } = await useFetch<CalculatorConfig>("/api/calculator", { key: "calculator-config" });
config.value = data.value ?? null;
if (shared && restored.value !== shared && restoreShare(shared)) restored.value = shared;
ensureDefaults();
</script>

<template>
  <section class="max-w-[1600px] w-full m-auto px-4 -mt-2">
    <LazyCalculatorPlusMain v-if="config" />
    <CalculatorUnavailable v-else />
  </section>
</template>

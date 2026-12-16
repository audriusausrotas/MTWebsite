<script setup lang="ts">
import type { CalculatorConfig } from "#shared/types/calculator";

// LAIKINAS puslapis: „Skaičiuoklė plus“ – tvoros skaičiuoklė su sklypu ir 3D vaizdu. Kai bus baigta,
// pakeis /tvoru-skaiciuokle, o šis puslapis bus ištrintas. Parinktys ir kaina – iš MTSoft, kaip ir ten.
definePageMeta({
  breadcrumb: "skaiciuokle-plus",
});

useSeo("skaiciuokle-plus");

const { config, ensureDefaults, restoreShare } = usePlusCalculator();
const route = useRoute();
const router = useRouter();

const { data } = await useFetch<CalculatorConfig>("/api/calculator", { key: "calculator-config" });
config.value = data.value ?? null;

// Nuoroda su pasirinkimais (?c=…, „Dalintis nuoroda“ ar užklausa vadybininkui): atkuriama vieną kartą – serveryje,
// o naršyklėje parametras nuimamas, kad tolesni pakeitimai nebūtų „perrašyti“ atnaujinus puslapį.
const shared = typeof route.query.c === "string" ? route.query.c : "";
const restored = useState("plusShareRestored", () => "");
if (shared && restored.value !== shared && restoreShare(shared)) restored.value = shared;
ensureDefaults();

onMounted(() => {
  if (shared) router.replace({ query: { ...route.query, c: undefined } });
});
</script>

<template>
  <BaseWrapper custom-styles="!max-w-[1600px] !pt-6">
    <CalculatorPlusMain v-if="config" />
    <div v-else class="flex flex-col gap-12">
      <p class="text-lg">{{ $t("calc.unavailable") }}</p>
      <ContactsBlock />
    </div>
  </BaseWrapper>
</template>

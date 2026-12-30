<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();

const { t } = useI18n();
const { home } = useLang();
// Atidarius neegzistuojantį adresą app.vue nepaleidžiamas, todėl bendri laukai užkraunami ir čia.
// Bendrų laukų nėra (nebegalioja redaktoriaus peržiūra) – be meniu ir apačios, kad nebūtų tuščių vietų
const hasContent = !!(await useSiteLoad()).data.value;
if (hasContent) useSiteHead();

const notFound = computed(() => props.error.statusCode === 404);
const title = computed(() => (notFound.value ? t("error.notFoundTitle") : hasContent ? t("error.title") : "Peržiūra nebegalioja"));

useSeoMeta({ title, robots: "noindex, follow" });

const goHome = () => clearError({ redirect: home.value });
</script>

<template>
  <NuxtLayout v-if="hasContent">
    <BaseHeroImage :name="title" :heading="false" />
    <div class="flex flex-col items-center gap-8 max-w-default w-full m-auto px-4 pt-28 pb-28 text-center">
      <p class="text-8xl font-bold text-red-main">{{ error.statusCode }}</p>
      <h1 class="text-3xl font-medium">{{ title }}</h1>
      <p class="max-w-120">{{ notFound ? $t("error.notFoundText") : $t("error.text") }}</p>
      <BaseButton width="w-60" @click="goHome">{{ $t("error.back") }}</BaseButton>
    </div>
  </NuxtLayout>
  <main v-else class="grid min-h-dvh place-items-center px-5 text-center">
    <div class="flex flex-col gap-4">
      <h1 class="text-3xl font-medium">{{ title }}</h1>
      <p>Atnaujinkite redaktoriaus langą.</p>
    </div>
  </main>
</template>

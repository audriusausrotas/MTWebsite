<script setup lang="ts">
// Visi puslapiai: blokai iš svetaine/puslapiai.ts arba Platformos (klientui pakeitus ar sukūrus naują puslapį)
import type { Component } from "vue";

// Naujas komponentas kiekvienam puslapiui – kad SEO ir turinys persikurtų pereinant iš vieno į kitą
definePageMeta({ key: (route) => route.path });

const components = Object.fromEntries(
  Object.entries(import.meta.glob<Component>("../blokai/*.vue", { eager: true, import: "default" })).map(([file, component]) => [
    file.slice("../blokai/".length, -".vue".length),
    component,
  ]),
);

// adresas gali ateiti koduotas (pvz. lietuviškos raidės)
const decode = (path: string) => {
  try {
    return decodeURI(path);
  } catch {
    return path;
  }
};
const path = decode(useRoute().path).replace(/(.)\/+$/, "$1");
const { data: page, error } = await useFetch("/api/page", { key: `page:${path}`, query: { path, perziura: usePreviewToken() } });
if (!page.value) {
  const statusCode = error.value?.statusCode ?? 500;
  throw createError({ statusCode, message: statusCode === 404 ? "Page not found" : "Error", fatal: import.meta.client });
}

usePageSeo(() => page.value);

const first = computed(() => page.value?.blocks[0]?.type);
const last = computed(() => page.value?.blocks.at(-1));
</script>

<template>
  <ArticlesPage v-if="page?.article" :page="page">
    <component :is="components[block.type]" v-for="block in page.blocks" :key="block.id" v-bind="block.data" :data-blokas="block.id" />
  </ArticlesPage>
  <!-- meniu – virš puslapio: jei jis prasideda ne nuotrauka, viršuje paliekama vieta -->
  <div
    v-else-if="page"
    class="flex flex-col"
    :class="[
      first === 'didysis-vaizdas' ? 'gap-24' : 'gap-20',
      ['didysis-vaizdas', 'virsus'].includes(first ?? '') ? '' : 'pt-32',
      last?.type === 'zemelapis' && last.data.wide ? '' : 'pb-20',
    ]"
  >
    <component
      :is="components[block.type]"
      v-for="(block, i) in page.blocks"
      :key="block.id"
      v-bind="{
        ...block.data,
        ...(['virsus', 'didysis-vaizdas'].includes(block.type) && { first: i === 0 }),
        ...(i === 0 && block.type === 'virsus' && { crumbs: page.crumbs }),
      }"
      :data-blokas="block.id"
    />
  </div>
</template>

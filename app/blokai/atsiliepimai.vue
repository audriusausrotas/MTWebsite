<script setup lang="ts">
defineProps<{
  look: "strip" | "cards" | "quotes" | "rows";
  title: string;
  background: string;
  items: { name: string; text: string }[];
}>();
</script>

<template>
  <BaseSection v-if="items.length" :title="look === 'strip' ? '' : title" :background="background">
    <HomeReviews v-if="look === 'strip'" :title="title" :reviews="items" />

    <!-- visos kortelės iš karto, stulpeliais -->
    <ul v-else-if="look === 'cards'" class="columns-1 sm:columns-2 lg:columns-3 gap-6 -mb-6">
      <li v-for="(item, i) in items" :key="i" class="paper bg-gray-100 rounded-lg p-8 mb-6 flex flex-col gap-4 break-inside-avoid">
        <BaseQuote />
        <p class="whitespace-pre-line">{{ item.text }}</p>
        <p class="pt-2 text-xl font-medium">{{ item.name }}</p>
      </li>
    </ul>

    <!-- didelės citatos viena po kitos -->
    <ul v-else-if="look === 'quotes'" class="flex flex-col gap-14 max-w-200 w-full mx-auto py-4">
      <li v-for="(item, i) in items" :key="i" class="flex flex-col items-center gap-5 text-center">
        <BaseQuote />
        <p class="text-xl sm:text-2xl leading-relaxed whitespace-pre-line">{{ item.text }}</p>
        <p class="font-semibold">{{ item.name }}</p>
      </li>
    </ul>

    <!-- eilutės: vardas kairėje, atsiliepimas dešinėje -->
    <ul v-else class="flex flex-col divide-y divide-gray-200 border-y border-gray-200">
      <li v-for="(item, i) in items" :key="i" class="grid sm:grid-cols-[14rem_1fr] gap-x-10 gap-y-2 py-7">
        <p class="text-xl font-medium">{{ item.name }}</p>
        <p class="whitespace-pre-line">{{ item.text }}</p>
      </li>
    </ul>
  </BaseSection>
</template>

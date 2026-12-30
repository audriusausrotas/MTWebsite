<script setup lang="ts">
import type { SiteImage } from "../svetaine/tipai";

defineProps<{
  title: string;
  text: string;
  items: { name: string; text: string; kits: { title: string; models: string; image: SiteImage[] }[] }[];
  points: string;
}>();
const altOf = useAlt();
</script>

<template>
  <BaseSection :title="title">
    <p v-if="text" class="max-w-200 whitespace-pre-line">{{ text }}</p>
    <div v-if="items.length" class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div v-for="(brand, i) in items" :key="i" class="flex flex-col gap-6 shadow-lg p-4 md:p-8 rounded-lg border border-gray-100">
        <h3 class="text-3xl font-medium">{{ brand.name }}</h3>
        <p v-if="brand.text" class="whitespace-pre-line">{{ brand.text }}</p>
        <div v-if="brand.kits.length" class="grid grid-cols-2 gap-4 mt-auto">
          <div v-for="(kit, j) in brand.kits" :key="j" class="flex flex-col gap-2 text-center">
            <NuxtImg
              v-if="kit.image[0]"
              :src="kit.image[0].src"
              :alt="altOf(kit.image[0], `${brand.name} – ${kit.title}`)"
              sizes="sm:50vw md:25vw lg:260px"
              loading="lazy"
              class="w-full aspect-4/3 object-contain"
            />
            <span class="font-medium">{{ kit.title }}</span>
            <span class="text-sm text-gray-600">{{ kit.models }}</span>
          </div>
        </div>
      </div>
    </div>
    <BasePoints :text="points" class="grid grid-cols-1 sm:grid-cols-2" />
  </BaseSection>
</template>

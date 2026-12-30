<script setup lang="ts">
import type { SiteImage } from "../svetaine/tipai";

defineProps<{ title: string; items: { title: string; text: string; points: string; image: SiteImage[] }[] }>();
const altOf = useAlt();
</script>

<template>
  <BaseSection v-if="items.length" :title="title" gap="gap-12">
    <div v-for="(item, i) in items" :key="i" class="grid grid-cols-1 gap-8 items-center" :class="item.image[0] ? 'md:grid-cols-2' : ''">
      <div v-if="item.image[0]" class="bg-gray-100 rounded-lg overflow-hidden" :class="i % 2 ? 'md:order-2' : ''">
        <!-- gaminių vaizdai turi daug tuščio fono – šiek tiek priartinami -->
        <NuxtImg
          :src="item.image[0].src"
          :alt="altOf(item.image[0], item.title)"
          sizes="sm:100vw md:50vw lg:600px"
          loading="lazy"
          class="w-full aspect-4/3 object-contain scale-110"
        />
      </div>
      <div class="flex flex-col gap-6">
        <h3 class="text-3xl font-medium text-center md:text-left">{{ item.title }}</h3>
        <p v-if="item.text" class="whitespace-pre-line">{{ item.text }}</p>
        <BasePoints :text="item.points" class="flex flex-col" />
      </div>
    </div>
  </BaseSection>
</template>

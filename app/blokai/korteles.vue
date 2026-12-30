<script setup lang="ts">
import type { SiteImage } from "../svetaine/tipai";

defineProps<{ title: string; items: { title: string; text: string; image: SiteImage[] }[] }>();
const altOf = useAlt();
</script>

<template>
  <BaseSection v-if="items.length" :title="title">
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
      <div v-for="(item, i) in items" :key="i" class="flex flex-col flex-1 min-w-48 h-full">
        <div class="relative">
          <NuxtImg
            v-if="item.image[0]"
            :src="item.image[0].src"
            :alt="altOf(item.image[0], item.title)"
            sizes="sm:100vw md:50vw lg:300px"
            loading="lazy"
            class="object-cover w-full aspect-3/2"
          />
          <div
            class="flex items-center justify-center text-center bg-red-main text-white font-medium px-4 min-h-16 max-w-[85%]"
            :class="item.image[0] ? '-translate-y-1/2' : 'mb-6'"
          >
            {{ item.title }}
          </div>
        </div>
        <p class="whitespace-pre-line">{{ item.text }}</p>
      </div>
    </div>
  </BaseSection>
</template>

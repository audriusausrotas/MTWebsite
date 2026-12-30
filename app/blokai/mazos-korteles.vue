<script setup lang="ts">
import type { SiteImage } from "../svetaine/tipai";

defineProps<{ title: string; text: string; items: { title: string; image: SiteImage[]; link: string }[] }>();
</script>

<template>
  <BaseSection v-if="items.length" :title="title">
    <p v-if="text" class="max-w-200 whitespace-pre-line">{{ text }}</p>
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      <BaseLink v-for="(item, i) in items" :key="i" :to="item.link" class="group flex flex-col gap-2 text-center font-medium">
        <div class="overflow-hidden rounded-lg bg-gray-100 aspect-square">
          <NuxtImg
            v-if="item.image[0]"
            :src="item.image[0].src"
            :alt="item.title"
            sizes="sm:50vw md:33vw lg:200px"
            loading="lazy"
            class="w-full aspect-square object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <span class="group-hover:text-red-main transition-colors">{{ item.title }}</span>
      </BaseLink>
    </div>
  </BaseSection>
</template>

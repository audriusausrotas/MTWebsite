<script setup lang="ts">
import type { SiteImage } from "../svetaine/tipai";

defineProps<{ title: string; images: SiteImage[]; text: string }>();
</script>

<template>
  <BaseSection v-if="images.length" :title="title">
    <ul class="grid grid-cols-2 sm:grid-cols-4 gap-4">
      <li v-for="(color, i) in images" :key="i" class="flex flex-col gap-2 text-center font-medium">
        <NuxtImg :src="color.src" :alt="color.alt ?? ''" width="292" height="126" loading="lazy" class="w-full h-auto rounded" />
        <span v-if="color.alt">{{ color.alt }}</span>
      </li>
    </ul>
    <p v-if="text" class="whitespace-pre-line">{{ text }}</p>
  </BaseSection>
</template>

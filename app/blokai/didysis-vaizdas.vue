<script setup lang="ts">
import type { SiteImage } from "../svetaine/tipai";

defineProps<{
  title: string;
  text: string;
  image: SiteImage[];
  button: string;
  link: string;
  secondButton: string;
  secondLink: string;
  first?: boolean;
}>();
</script>

<template>
  <div class="relative">
    <!-- aukštis – 900px, bet ne daugiau nei ekranas (telefone neužima daugiau nei vieno ekrano) -->
    <BaseVideo :height="900" :photo="image[0]?.src" />
    <div class="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-black/20"></div>
    <div class="absolute inset-0 flex items-end">
      <div class="max-w-default w-full mx-auto px-4 pb-14 md:pb-28 flex flex-col gap-6 text-white">
        <component :is="first ? 'h1' : 'h2'" class="text-4xl md:text-5xl md:leading-tight font-medium tracking-wide max-w-160">
          {{ title }}
        </component>
        <p v-if="text" class="text-lg max-w-140 whitespace-pre-line">{{ text }}</p>
        <div v-if="(button && link) || (secondButton && secondLink)" class="flex flex-wrap gap-4 pt-2">
          <BaseLink
            v-if="button && link"
            :to="link"
            class="h-12 px-6 flex items-center border-2 border-red-main bg-red-main font-bold transition-colors hover:bg-white hover:border-white hover:text-red-main"
          >
            {{ button }}
          </BaseLink>
          <BaseLink
            v-if="secondButton && secondLink"
            :to="secondLink"
            class="h-12 px-6 flex items-center border-2 border-white font-bold transition-colors hover:bg-white hover:text-black"
          >
            {{ secondButton }}
          </BaseLink>
        </div>
      </div>
    </div>
  </div>
</template>

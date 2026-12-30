<script setup lang="ts">
import type { RichNode, SiteImage } from "../svetaine/tipai";

defineProps<{
  title: string;
  text: RichNode[];
  image: SiteImage[];
  side: "right" | "left";
  look: "top" | "middle";
  button: string;
  link: string;
}>();
const altOf = useAlt();
</script>

<template>
  <BaseSection>
    <div class="grid grid-cols-1 gap-8" :class="look === 'middle' ? 'md:grid-cols-2 md:gap-16 items-center' : 'sm:grid-cols-2'">
      <div
        class="flex flex-col w-full"
        :class="[look === 'middle' ? 'gap-8' : 'gap-12 sm:max-w-100', side === 'left' && image[0] ? 'sm:order-2' : 'sm:order-1']"
      >
        <h2 v-if="title" class="font-medium text-4xl text-center" :class="look === 'middle' ? 'md:text-left' : 'sm:text-left'">
          {{ title }}
        </h2>
        <RichText v-if="text.length" :nodes="text" />
        <BaseArrowButton v-if="button && link" :name="button" :to="link" />
      </div>
      <NuxtImg
        v-if="image[0]"
        :src="image[0].src"
        :alt="altOf(image[0], title)"
        sizes="sm:100vw md:50vw lg:600px"
        loading="lazy"
        :class="[
          look === 'middle' ? 'w-full h-auto rounded-lg' : 'max-w-150 w-full h-auto object-cover',
          side === 'left' ? 'order-1' : 'order-2',
        ]"
      />
    </div>
  </BaseSection>
</template>

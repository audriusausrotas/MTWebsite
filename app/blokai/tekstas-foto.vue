<script setup lang="ts">
import type { RichNode, SiteImage } from "../svetaine/tipai";

defineProps<{
  variant: "split" | "panel" | "wide";
  title: string;
  text: RichNode[];
  image: SiteImage[];
  side: "right" | "left";
  look: "top" | "middle";
  background: string;
  button: string;
  link: string;
}>();
const altOf = useAlt();
</script>

<template>
  <BaseSection :background="background">
    <!-- tekstas – kortelėje ant nuotraukos krašto -->
    <div
      v-if="variant === 'panel' && image[0]"
      class="flex flex-col lg:items-center"
      :class="side === 'left' ? 'lg:flex-row' : 'lg:flex-row-reverse'"
    >
      <NuxtImg
        :src="image[0].src"
        :alt="altOf(image[0], title)"
        sizes="sm:100vw md:100vw lg:800px"
        loading="lazy"
        class="w-full lg:w-2/3 aspect-4/3 object-cover rounded-lg"
      />
      <div
        class="paper relative bg-white rounded-lg shadow-lg flex flex-col gap-6 p-7 sm:p-10 -mt-16 mx-4 lg:mt-0 lg:mx-0 lg:w-5/12"
        :class="side === 'left' ? 'lg:-ml-[8.333%]' : 'lg:-mr-[8.333%]'"
      >
        <h2 v-if="title" class="font-medium text-3xl">{{ title }}</h2>
        <RichText v-if="text.length" :nodes="text" />
        <BaseArrowButton v-if="button && link" :name="button" :to="link" />
      </div>
    </div>

    <!-- nuotrauka per visą plotį, tekstas po ja -->
    <div v-else-if="variant === 'wide' && image[0]" class="flex flex-col gap-10">
      <NuxtImg
        :src="image[0].src"
        :alt="altOf(image[0], title)"
        sizes="sm:100vw md:100vw lg:1200px"
        loading="lazy"
        class="w-full aspect-3/2 sm:aspect-21/9 object-cover rounded-lg"
      />
      <div class="grid gap-x-16 gap-y-6" :class="title ? 'lg:grid-cols-[1fr_2fr]' : ''">
        <h2 v-if="title" class="font-medium text-4xl">{{ title }}</h2>
        <div class="flex flex-col gap-8">
          <RichText v-if="text.length" :nodes="text" />
          <BaseArrowButton v-if="button && link" :name="button" :to="link" />
        </div>
      </div>
    </div>

    <div v-else class="grid grid-cols-1 gap-8" :class="look === 'middle' ? 'md:grid-cols-2 md:gap-16 items-center' : 'sm:grid-cols-2'">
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

<script setup lang="ts">
import type { SiteImage } from "../svetaine/tipai";

defineProps<{ title: string; text: string; button: string; link: string; image: SiteImage[] }>();
</script>

<template>
  <section class="flex lg:flex-row flex-col text-white w-full max-w-default px-4 m-auto">
    <NuxtImg
      v-if="image[0]"
      :src="image[0].src"
      alt=""
      sizes="sm:100vw md:100vw lg:800px"
      loading="lazy"
      class="w-full object-cover max-h-100"
    />
    <div
      class="bg-red-main p-8 w-full flex flex-col gap-8 justify-center"
      :class="image[0] ? 'max-w-[calc(100%-32px)] lg:max-w-100 mx-auto -mt-40 lg:m-0' : ''"
    >
      <div class="flex gap-4">
        <img src="/icons/calculator.svg" alt="" />
        <h2 class="text-4xl">{{ title }}</h2>
      </div>
      <p v-if="text" class="whitespace-pre-line">{{ text }}</p>
      <BaseArrowButton v-if="button && link" :name="button" variant="secondary" :to="link" />
    </div>
  </section>
</template>

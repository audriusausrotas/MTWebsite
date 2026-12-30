<script setup lang="ts">
import type { SiteImage } from "../svetaine/tipai";

defineProps<{
  look: "label" | "overlay" | "rows" | "numbers";
  title: string;
  background: string;
  items: { title: string; text: string; image: SiteImage[] }[];
}>();
const altOf = useAlt();
</script>

<template>
  <BaseSection v-if="items.length" :title="title" :background="background">
    <!-- užrašas ir tekstas ant nuotraukos -->
    <div v-if="look === 'overlay'" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="(item, i) in items"
        :key="i"
        class="group relative isolate overflow-hidden rounded-lg bg-neutral-700 text-white min-h-72 p-7 flex flex-col justify-end gap-2"
      >
        <template v-if="item.image[0]">
          <NuxtImg
            :src="item.image[0].src"
            :alt="altOf(item.image[0], item.title)"
            sizes="sm:100vw md:50vw lg:400px"
            loading="lazy"
            class="absolute inset-0 -z-10 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span class="absolute inset-0 -z-10 bg-linear-to-t from-black/80 to-black/20"></span>
        </template>
        <h3 class="text-2xl font-medium">{{ item.title }}</h3>
        <p class="whitespace-pre-line">{{ item.text }}</p>
      </div>
    </div>

    <!-- eilutės: nuotrauka kairėje, tekstas dešinėje -->
    <div v-else-if="look === 'rows'" class="flex flex-col divide-y divide-gray-200 border-y border-gray-200">
      <div v-for="(item, i) in items" :key="i" class="grid sm:grid-cols-[16rem_1fr] gap-x-10 gap-y-4 items-center py-6">
        <NuxtImg
          v-if="item.image[0]"
          :src="item.image[0].src"
          :alt="altOf(item.image[0], item.title)"
          sizes="sm:100vw md:260px"
          loading="lazy"
          class="object-cover w-full aspect-3/2 rounded-lg"
        />
        <div class="flex flex-col gap-2" :class="item.image[0] ? '' : 'sm:col-span-2'">
          <h3 class="text-2xl font-medium">{{ item.title }}</h3>
          <p class="whitespace-pre-line">{{ item.text }}</p>
        </div>
      </div>
    </div>

    <!-- sunumeruota: žingsniai ar privalumai, be nuotraukų -->
    <ol v-else-if="look === 'numbers'" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
      <li v-for="(item, i) in items" :key="i" class="flex flex-col gap-3 border-t-2 border-red-main pt-5">
        <span class="text-5xl font-medium text-red-main" aria-hidden="true">{{ i + 1 }}</span>
        <h3 class="text-xl font-medium">{{ item.title }}</h3>
        <p class="whitespace-pre-line">{{ item.text }}</p>
      </li>
    </ol>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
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
            class="flex items-center justify-center text-center bg-red-main text-(--on-red,#fff) font-medium px-4 min-h-16 max-w-[85%]"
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

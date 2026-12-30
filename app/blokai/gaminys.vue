<script setup lang="ts">
import type { SiteImage } from "../svetaine/tipai";

defineProps<{ title: string; text: string; image: SiteImage[]; rows: { label: string; value: string }[]; points: string }>();
const altOf = useAlt();
</script>

<template>
  <BaseSection :title="title">
    <p v-if="text" class="max-w-200 whitespace-pre-line">{{ text }}</p>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
      <NuxtImg
        v-if="image[0]"
        :src="image[0].src"
        :alt="altOf(image[0], title)"
        sizes="sm:100vw md:50vw lg:600px"
        loading="lazy"
        class="w-full aspect-4/3 object-cover rounded-lg shadow-lg"
      />
      <div class="flex flex-col gap-8">
        <dl v-if="rows.length" class="flex flex-col divide-y divide-gray-200 border-y border-gray-200">
          <div v-for="(row, i) in rows" :key="i" class="flex justify-between gap-4 py-3">
            <dt class="text-gray-600">{{ row.label }}</dt>
            <dd class="font-medium text-right">{{ row.value }}</dd>
          </div>
        </dl>
        <BasePoints :text="points" class="flex flex-col" />
      </div>
    </div>
  </BaseSection>
</template>

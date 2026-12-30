<script setup lang="ts">
import type { SiteImage } from "../svetaine/tipai";

const props = defineProps<{ title: string; items: { title: string; image: SiteImage[]; link: string }[] }>();
// po tris eilutėje, o jei nesidalija – pirmos didesnės, po dvi (penkios: dvi viršuje, trys apačioje)
const big = computed(() => (props.items.length === 1 ? 0 : [0, 4, 2][props.items.length % 3]!));
</script>

<template>
  <BaseSection v-if="items.length" :title="title" gap="gap-10">
    <div class="grid grid-cols-1 md:grid-cols-6 gap-4">
      <HomeProductCard
        v-for="(item, i) in items"
        :key="i"
        :class="items.length === 1 ? 'md:col-span-6' : i < big ? 'md:col-span-3' : 'md:col-span-2'"
        :title="item.title"
        :url="item.image[0]?.src"
        :to="item.link"
      />
    </div>
  </BaseSection>
</template>

<script setup lang="ts">
import type { SiteImage } from "../svetaine/tipai";

const props = defineProps<{ title: string; images: SiteImage[]; button: string; link: string }>();
const slides = computed(() => props.images.map(({ src, alt }) => ({ url: src, name: alt })));
</script>

<template>
  <BaseSection v-if="images.length" gap="gap-10">
    <BaseSectionHead :title="title" :button="button" :link="link" />
    <LazyHomeCrousel :arr="slides" />
  </BaseSection>
</template>

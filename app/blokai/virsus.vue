<script setup lang="ts">
import type { PageView, SiteImage } from "../svetaine/tipai";

defineProps<{ title: string; image: SiteImage[]; first?: boolean; crumbs?: PageView["crumbs"] }>();
</script>

<template>
  <!-- turinys po juosta – arčiau nei kiti blokai vienas nuo kito -->
  <BaseHeroImage :name="title" :url="image[0]?.src" :heading="first" :crumbs="crumbs" :class="crumbs ? '-mb-12' : ''" />
</template>

<script setup lang="ts">
import type { SiteImage } from "../svetaine/tipai";

defineProps<{ image: SiteImage[] }>();
</script>

<template>
  <BaseSection><BaseVideo :photo="image[0]?.src" /></BaseSection>
</template>

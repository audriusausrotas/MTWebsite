<script setup lang="ts">
definePageMeta({
  breadcrumb: "galerija",
});

useSeo("galerija", useWebsite().image("hero.galerija"));

await loadSiteData("gallery");
</script>

<template>
  <BaseWrapper>
    <GalleryMain filters />
  </BaseWrapper>
</template>

<style scoped></style>

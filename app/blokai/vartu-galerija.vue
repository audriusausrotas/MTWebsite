<script setup lang="ts">
defineProps<{ title: string }>();
const { gateImages } = useGates();
await loadSiteData("gates");
</script>

<template>
  <BaseSection v-if="gateImages.length" :title="title"><GalleryMain :images="gateImages" /></BaseSection>
</template>

<script setup lang="ts">
defineProps<{ title: string; items: { name: string; text: string }[] }>();
</script>

<template>
  <BaseSection v-if="items.length">
    <HomeReviews :title="title" :reviews="items" />
  </BaseSection>
</template>

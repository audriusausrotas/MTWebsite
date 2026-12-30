<script setup lang="ts">
// Punktai su raudonais kvadratėliais: kiekviena teksto eilutė – punktas
const props = defineProps<{ text: string }>();
const points = computed(() =>
  props.text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean),
);
</script>

<template>
  <ul v-if="points.length" class="gap-3 font-medium">
    <li v-for="(point, i) in points" :key="i" class="flex gap-3">
      <span class="mt-2 w-2 h-2 shrink-0 bg-red-main"></span>
      <span>{{ point }}</span>
    </li>
  </ul>
</template>

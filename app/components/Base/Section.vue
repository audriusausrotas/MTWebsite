<script setup lang="ts">
// Puslapio skiltis: turinio plotis, antraštė ir tarpas iki turinio
withDefaults(defineProps<{ title?: string; gap?: string }>(), { title: "", gap: "gap-8" });
</script>

<template>
  <section class="flex flex-col max-w-default w-full m-auto px-4" :class="gap">
    <h2 v-if="title" class="text-4xl font-medium text-center sm:text-left">{{ title }}</h2>
    <slot />
  </section>
</template>

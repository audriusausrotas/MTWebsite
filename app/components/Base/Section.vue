<script setup lang="ts">
// Puslapio skiltis: turinio plotis, antraštė ir tarpas iki turinio. Spalvotas fonas – per visą ekrano plotį.
const props = withDefaults(defineProps<{ title?: string; gap?: string; background?: string }>(), {
  title: "",
  gap: "gap-8",
  background: "",
});
const colors = useBackground(() => props.background);
</script>

<template>
  <section
    class="flex flex-col w-full"
    :class="[gap, colors ? 'py-16 px-[max(1rem,calc((100%-1200px)/2+1rem))]' : 'max-w-default m-auto px-4']"
    v-bind="colors"
  >
    <h2 v-if="title" class="text-4xl font-medium text-center sm:text-left">{{ title }}</h2>
    <slot />
  </section>
</template>

<script setup lang="ts">
// Nuoroda, kurią įrašė klientas: puslapis ar svetimas adresas (atveriamas naujame lange)
const props = defineProps<{ to: string }>();
const external = computed(() => /^https?:/.test(props.to));
</script>

<template>
  <NuxtLink
    :to="to"
    :external="!to.startsWith('/')"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
  >
    <slot />
  </NuxtLink>
</template>

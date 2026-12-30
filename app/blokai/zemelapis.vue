<script setup lang="ts">
defineProps<{ wide: boolean }>();
</script>

<template>
  <ContactsMap v-if="wide" />
  <BaseSection v-else><ContactsMap /></BaseSection>
</template>

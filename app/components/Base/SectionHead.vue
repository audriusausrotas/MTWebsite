<script setup lang="ts">
// Skilties antraštė su nuoroda dešinėje (telefone – tik rodyklė)
defineProps<{ title: string; button: string; link: string }>();
</script>

<template>
  <div v-if="title || (button && link)" class="flex sm:justify-between justify-center flex-wrap gap-8 items-center">
    <h2 v-if="title" class="text-4xl font-medium">{{ title }}</h2>
    <BaseArrowButton v-if="button && link" :name="button" :to="link" custom-text="hidden sm:block" />
  </div>
</template>

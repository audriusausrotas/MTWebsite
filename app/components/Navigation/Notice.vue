<script setup lang="ts">
const { text } = useContent();
</script>

<template>
  <!-- Skelbimas (Platformoje – „Įmonės duomenys“); viršuje – vieta fiksuotam meniu -->
  <div v-if="text('notice.text')" class="pt-20 bg-stone-900 print:hidden">
    <p class="bg-red-main px-4 py-2.5 text-center font-bold whitespace-pre-line text-white">{{ text("notice.text") }}</p>
  </div>
</template>

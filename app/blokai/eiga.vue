<script setup lang="ts">
defineProps<{ title: string; items: { title: string; text: string }[] }>();
</script>

<template>
  <BaseSection v-if="items.length" :title="title">
    <ol class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      <li v-for="(item, i) in items" :key="i" class="flex flex-col gap-4">
        <span class="flex items-center justify-center w-14 h-14 bg-red-main text-white text-2xl font-bold">{{ i + 1 }}</span>
        <h3 class="text-xl font-bold">{{ item.title }}</h3>
        <p class="whitespace-pre-line">{{ item.text }}</p>
      </li>
    </ol>
  </BaseSection>
</template>

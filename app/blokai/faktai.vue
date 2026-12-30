<script setup lang="ts">
defineProps<{ title: string; items: { title: string; text: string }[] }>();
</script>

<template>
  <BaseSection v-if="items.length" :title="title">
    <ul class="grid grid-cols-1 sm:grid-cols-3 gap-8">
      <li v-for="(item, i) in items" :key="i" class="flex flex-col gap-2 border-l-4 border-red-main pl-6 py-2">
        <span class="text-2xl font-bold">{{ item.title }}</span>
        <span>{{ item.text }}</span>
      </li>
    </ul>
  </BaseSection>
</template>

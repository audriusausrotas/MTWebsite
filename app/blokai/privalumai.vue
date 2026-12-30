<script setup lang="ts">
defineProps<{ title: string; background: string; items: { title: string; text: string }[] }>();
</script>

<template>
  <BaseSection v-if="items.length" :title="title" :background="background">
    <ul class="grid grid-cols-1 sm:grid-cols-2 gap-8">
      <li v-for="(item, i) in items" :key="i" class="flex gap-4">
        <span class="mt-2 w-3 h-3 shrink-0 bg-red-main"></span>
        <div class="flex flex-col gap-2">
          <h3 class="text-xl font-bold">{{ item.title }}</h3>
          <p class="whitespace-pre-line">{{ item.text }}</p>
        </div>
      </li>
    </ul>
  </BaseSection>
</template>

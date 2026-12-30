<script setup lang="ts">
defineProps<{ title: string; items: { title: string; link: string }[] }>();
</script>

<template>
  <BaseSection v-if="items.length" :title="title" gap="gap-6">
    <ul class="flex flex-col gap-3">
      <li v-for="(item, i) in items" :key="i">
        <BaseLink :to="item.link" class="text-red-main font-semibold hover:underline">{{ item.title }}</BaseLink>
      </li>
    </ul>
  </BaseSection>
</template>

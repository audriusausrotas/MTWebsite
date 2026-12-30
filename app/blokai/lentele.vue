<script setup lang="ts">
defineProps<{ title: string; text: string; rows: { label: string; value: string }[] }>();
</script>

<template>
  <BaseSection :title="title">
    <p v-if="text" class="max-w-200 whitespace-pre-line">{{ text }}</p>
    <dl v-if="rows.length" class="max-w-200 flex flex-col divide-y divide-gray-200 border-y border-gray-200">
      <div v-for="(row, i) in rows" :key="i" class="grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-4 py-3">
        <dt class="text-gray-600">{{ row.label }}</dt>
        <dd class="font-medium">{{ row.value }}</dd>
      </div>
    </dl>
  </BaseSection>
</template>

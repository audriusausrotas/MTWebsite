<script setup lang="ts">
defineProps<{ title: string; items: { role: string; name: string; phone: string; email: string }[] }>();
</script>

<template>
  <BaseSection v-if="items.length" :title="title">
    <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <li v-for="(person, i) in items" :key="i" class="flex flex-col gap-3 p-6 rounded-lg border border-gray-100 shadow-lg">
        <span v-if="person.role" class="text-sm font-semibold text-red-main uppercase tracking-wide">{{ person.role }}</span>
        <span class="text-2xl font-medium">{{ person.name }}</span>
        <a v-if="person.phone" :href="`tel:${person.phone.replaceAll(' ', '')}`" class="font-medium hover:text-red-main transition-colors">
          {{ person.phone }}
        </a>
        <a v-if="person.email" :href="`mailto:${person.email}`" class="break-all hover:text-red-main transition-colors">{{
          person.email
        }}</a>
      </li>
    </ul>
  </BaseSection>
</template>

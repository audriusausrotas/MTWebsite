<script setup lang="ts">
defineProps<{ title: string; text: string; button: string; link: string; phone: boolean; look: "red" | "grey" }>();
const { text: field, telHref } = useContent();
</script>

<template>
  <BaseSection>
    <div
      class="p-8 md:p-12 flex flex-col gap-6 items-center text-center"
      :class="look === 'grey' ? 'bg-gray-100' : 'bg-red-main text-white'"
    >
      <h2 class="text-4xl font-medium">{{ title }}</h2>
      <p v-if="text" class="max-w-150 whitespace-pre-line">{{ text }}</p>
      <div v-if="(button && link) || phone" class="flex flex-col sm:flex-row gap-8 items-center">
        <BaseArrowButton v-if="button && link" :name="button" :variant="look === 'grey' ? 'primary' : 'secondary'" :to="link" />
        <a
          v-if="phone"
          :href="telHref"
          class="text-2xl font-bold"
          :class="look === 'grey' ? 'hover:text-red-main transition-colors' : 'hover:underline'"
        >
          {{ field("company.phone") }}
        </a>
      </div>
    </div>
  </BaseSection>
</template>

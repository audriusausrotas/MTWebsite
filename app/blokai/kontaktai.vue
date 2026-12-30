<script setup lang="ts">
const props = defineProps<{ title: string; text: string; button: string }>();
const { text: field } = useContent();
const { t } = useI18n();
useBusinessSchema();

// Kol nėra užklausų formos – laiškas įmonei
const inquiry = computed(() => `mailto:${field("company.email")}?subject=${encodeURIComponent(t("contacts.emailSubject"))}`);
</script>

<template>
  <BaseSection>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div class="flex flex-col gap-8">
        <h2 v-if="title" class="text-4xl font-medium text-center md:text-left">{{ title }}</h2>
        <p v-if="props.text" class="w-full md:max-w-100 whitespace-pre-line">{{ props.text }}</p>
        <BaseButton v-if="button" :href="inquiry" width="w-full md:w-48">{{ button }}</BaseButton>
      </div>
      <ContactsDetails />
    </div>
  </BaseSection>
</template>

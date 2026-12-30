<script setup lang="ts">
definePageMeta({
  breadcrumb: "kontaktai",
});

useSeo("kontaktai");
useBusinessSchema();
</script>

<template>
  <BaseWrapper customStyles="gap-20">
    <ContactsBlock class="w-full px-0!" />
    <ContactsTeam />
    <ContactsMap />
  </BaseWrapper>
</template>

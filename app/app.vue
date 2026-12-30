<script setup lang="ts">
// Bendri laukai – prieš piešiant bet kurį puslapį. Klaida galima tik redaktoriaus peržiūroje (nebegalioja žetonas).
const { error } = await useSiteLoad();
if (error.value)
  throw createError({ statusCode: error.value.statusCode ?? 503, message: "Peržiūra nepasiekiama", fatal: import.meta.client });

useSiteHead();
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage class="font-sans" />
  </NuxtLayout>
</template>

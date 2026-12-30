<script setup lang="ts">
const { funded } = useFunded();
const { lang } = useLang();
await loadSiteData("funded");
</script>

<template>
  <BaseSection v-if="funded.length">
    <div class="max-w-200 w-full m-auto flex flex-col gap-20">
      <NuxtImg
        v-for="item in funded"
        :key="item.url"
        :src="item.url.trim()"
        :alt="(lang.path ? item.altEN : item.alt) || item.name"
        sizes="sm:100vw md:800px"
        class="w-full shadow-2xl rounded-lg"
      />
    </div>
  </BaseSection>
</template>

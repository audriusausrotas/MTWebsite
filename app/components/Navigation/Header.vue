<script setup lang="ts">
const { t } = useI18n();
const route = useRoute();
const { home } = useLang();
const { links } = useContent();

// aktyvus ir tėvinis punktas (pvz. „Tvoros“ esant /tvoros/skardines-tvoros)
const isActive = (path: string) => route.path === path || route.path.startsWith(path + "/");
</script>

<template>
  <header
    class="hidden lg:flex fixed top-0 left-0 z-50 w-full h-20 px-6 items-center justify-between gap-6 text-white bg-black/75 backdrop-blur-md"
  >
    <NuxtLink :to="home" :aria-label="t('nav.home')" class="shrink-0">
      <img src="/icons/logo.svg" :alt="t('nav.home')" width="100" height="50" />
    </NuxtLink>

    <nav class="flex gap-4 xl:gap-8 text-sm font-medium items-center">
      <BaseLink
        v-for="item in links('menu')"
        :key="item.link"
        :to="item.link"
        class="transition-colors whitespace-nowrap"
        :class="isActive(item.link) ? 'text-red-500' : 'hover:text-red-300'"
      >
        {{ item.title }}
      </BaseLink>
    </nav>

    <NavigationLangSelector class="shrink-0" />
  </header>
</template>

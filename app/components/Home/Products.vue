<script setup lang="ts">
const localePath = useLocalePath();
const { image } = useWebsite();
</script>

<template>
  <div class="w-full max-w-default px-4 m-auto flex flex-col gap-10">
    <h2 class="text-4xl font-medium text-center sm:text-left">{{ $t("home.products") }}</h2>
    <!-- penkios kortelės: dvi didesnės viršuje, trys apačioje -->
    <div class="grid grid-cols-1 md:grid-cols-6 gap-4">
      <HomeProductCard
        class="md:col-span-3"
        :title="$t('menu.skardines-tvoros')"
        :url="image('card.skardines-tvoros')"
        :to="localePath('/tvoros/skardines-tvoros')"
      />
      <HomeProductCard
        class="md:col-span-3"
        :title="$t('menu.tvoralentes')"
        :url="image('card.tvoralentes')"
        :to="localePath('/tvoros/tvoralentes')"
      />
      <HomeProductCard
        class="md:col-span-2"
        :title="$t('menu.segmentines-tvoros')"
        :url="image('card.segmentines-tvoros')"
        :to="localePath('/tvoros/segmentines-tvoros')"
      />
      <HomeProductCard
        class="md:col-span-2"
        :title="$t('menu.kiemo-vartai')"
        :url="image('card.kiemo-vartai')"
        :to="localePath('/kiemo-vartai')"
      />
      <HomeProductCard
        class="md:col-span-2"
        :title="$t('menu.lauko-zaliuzes')"
        :url="image('card.lauko-zaliuzes')"
        :to="localePath('/lauko-zaliuzes')"
      />
    </div>
  </div>
</template>

<style scoped></style>

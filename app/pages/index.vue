<script setup lang="ts">
useSeo("home");
useBusinessSchema();
const localePath = useLocalePath();

const { images, image, reviews } = useWebsite();
const projects = computed(() => images("home.projects").map((item) => ({ url: item.src, name: item.alt })));
</script>

<template>
  <div class="flex flex-col gap-24">
    <HomeHeroVideo />

    <section>
      <HomeProducts />
    </section>

    <section>
      <HomeCalculator />
    </section>

    <section class="flex flex-col gap-10 max-w-default px-4 m-auto">
      <div class="flex sm:justify-between justify-center flex-wrap gap-8 items-center">
        <h2 class="text-4xl font-medium">{{ $t("home.projects") }}</h2>
        <BaseArrowButton
          :name="$t('home.seeMore')"
          :to="localePath('/galerija')"
          custom-text="hidden sm:block"
        />
      </div>
      <HomeCrousel :arr="projects" />
    </section>

    <section class="flex flex-col gap-20 w-full max-w-default px-4 m-auto">
      <AboutBlock
        :title="$t('menu.apie-mus')"
        :text="$t('about.aprasymas.text')"
        :url="image('about.box1')"
      >
        <BaseArrowButton :name="$t('home.more')" :to="localePath('/apie-mus')" />
      </AboutBlock>
    </section>

    <section class="max-w-default w-full m-auto px-4">
      <AboutCards />
    </section>

    <section class="max-w-default w-full px-4 m-auto">
      <HomeReviews :reviews="reviews" />
    </section>

    <HomeArticles />

    <section>
      <ContactsBlock />
    </section>

    <section>
      <ContactsMap />
    </section>
  </div>
</template>

<style scoped></style>

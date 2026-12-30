<script setup lang="ts">
import { absoluteUrl, SITE_NAME } from "#shared/site";
import type { PageView } from "../../svetaine/tipai";

// Straipsnis: viršus su pavadinimu, viršelis, blokai (slot), kvietimas susisiekti ir kiti straipsniai
const props = defineProps<{ page: PageView }>();
const { text, image } = useContent();
const { lang, local } = useLang();
provide("article", true);

useHead(() => ({
  script: [
    {
      key: "article-ld",
      type: "application/ld+json",
      innerHTML: jsonLd({
        "@type": "Article",
        headline: props.page.title,
        description: props.page.seo.description,
        image: props.page.cover && absoluteUrl(props.page.cover.src),
        datePublished: props.page.date,
        inLanguage: lang.value.id,
        mainEntityOfPage: absoluteUrl(props.page.path),
        publisher: { "@type": "Organization", name: SITE_NAME },
      }),
    },
  ],
}));
</script>

<template>
  <div class="flex flex-col">
    <BaseHeroImage :name="page.title" :url="image('article.hero')" small :crumbs="page.crumbs" />
    <div class="flex flex-col gap-20 pt-8 pb-20">
      <article class="flex flex-col gap-8 max-w-228 w-full m-auto">
        <div v-if="page.cover" class="px-4">
          <NuxtImg
            :src="page.cover.src"
            :alt="page.title"
            sizes="sm:100vw md:100vw lg:900px"
            class="rounded-lg w-full max-h-130 object-cover object-center"
          />
        </div>
        <slot />
      </article>

      <BaseSection v-if="text('article.title')">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-220 w-full m-auto bg-gray-100 rounded-lg overflow-hidden">
          <div class="flex flex-col gap-4 justify-center p-8">
            <h2 class="font-medium text-2xl">{{ text("article.title") }}</h2>
            <p class="whitespace-pre-line">{{ text("article.text") }}</p>
            <BaseButton v-if="text('article.button')" :to="local('/kontaktai')" width="w-full md:w-48" class="bg-white">
              {{ text("article.button") }}
            </BaseButton>
          </div>
          <NuxtImg
            v-if="image('article.image')"
            :src="image('article.image')"
            alt=""
            sizes="sm:100vw md:600px"
            loading="lazy"
            class="w-full h-full max-h-80 md:max-h-none object-cover"
          />
        </div>
      </BaseSection>

      <BaseSection v-if="page.related.length" :title="$t('articles.related')">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <ArticlesCard v-for="item in page.related" :key="item.path" :article="item" tag="h3" />
        </div>
      </BaseSection>
    </div>
  </div>
</template>

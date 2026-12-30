<script setup lang="ts">
import type { ArticleCard } from "../svetaine/tipai";

// articles – jau parinkti serveryje (server/utils/content.ts)
defineProps<{ title: string; show: "picked" | "all"; articles: ArticleCard[]; button: string; link: string }>();
</script>

<template>
  <BaseSection v-if="articles.length" :gap="show === 'all' ? 'gap-8' : 'gap-10'">
    <BaseSectionHead :title="title" :button="button" :link="link" />
    <ArticlesMain v-if="show === 'all'" :articles="articles" />
    <div v-else class="grid grid-cols-1 sm:grid-cols-3 gap-8">
      <NuxtLink v-for="article in articles" :key="article.path" :to="article.path" class="group flex flex-col gap-4">
        <div class="overflow-hidden rounded-lg bg-gray-100">
          <NuxtImg
            v-if="article.image"
            :src="article.image.src"
            :alt="article.title"
            sizes="sm:100vw md:33vw lg:400px"
            loading="lazy"
            class="w-full aspect-3/2 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <h3 class="text-xl font-medium group-hover:text-red-main transition-colors">{{ article.title }}</h3>
      </NuxtLink>
    </div>
  </BaseSection>
</template>

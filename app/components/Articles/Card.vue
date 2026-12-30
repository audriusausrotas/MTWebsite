<script setup lang="ts">
import type { ArticleCard } from "../../svetaine/tipai";

// Straipsnio kortelė (sąraše ir „Kiti straipsniai“): visa kortelė – nuoroda
withDefaults(defineProps<{ article: ArticleCard; tag?: "h2" | "h3" }>(), {
  tag: "h2",
});
</script>

<template>
  <NuxtLink
    :to="article.path"
    class="group flex flex-col h-full rounded-lg overflow-hidden bg-white border border-gray-100 shadow-lg transition-shadow hover:shadow-xl"
  >
    <div class="overflow-hidden bg-gray-100">
      <NuxtImg
        v-if="article.image"
        :src="article.image.src"
        :alt="article.title"
        sizes="sm:100vw md:50vw lg:400px"
        loading="lazy"
        class="w-full aspect-3/2 object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
    <div class="flex flex-col gap-3 flex-1 p-6">
      <component
        :is="tag"
        class="text-xl font-medium transition-colors group-hover:text-red-main"
      >
        {{ article.title }}
      </component>
      <p v-if="article.text" class="text-gray-700 line-clamp-3">
        {{ article.text }}
      </p>
      <span class="mt-auto pt-2 font-bold text-red-main">
        {{ $t("articles.pagination.read-more") }}
      </span>
    </div>
  </NuxtLink>
</template>

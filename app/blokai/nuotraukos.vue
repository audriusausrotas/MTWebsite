<script setup lang="ts">
import type { SiteImage } from "../svetaine/tipai";

const props = defineProps<{ title: string; images: SiteImage[]; look: "grid" | "small" }>();
// Nuotraukos aprašymas – ir jos pavadinimas galerijoje
const photos = computed(() => props.images.map(({ src, alt = "" }) => ({ url: src, name: alt, alt })));
const open = ref<number>();
const article = inject("article", false);
</script>

<template>
  <BaseSection v-if="images.length" :title="title">
    <GalleryMain v-if="look === 'grid'" :images="photos" />
    <template v-else>
      <ul class="grid grid-cols-2 sm:grid-cols-4 gap-4" :class="article ? 'max-w-190 w-full m-auto' : ''">
        <li v-for="(photo, i) in photos" :key="i">
          <button
            type="button"
            :aria-label="photo.name || $t('gallery.enlarge')"
            class="flex flex-col gap-2 w-full text-center font-medium hover:cursor-zoom-in"
            @click="open = i"
          >
            <NuxtImg
              :src="photo.url"
              :alt="photo.name"
              sizes="sm:50vw md:25vw lg:300px"
              loading="lazy"
              class="w-full aspect-7/3 object-cover rounded"
            />
            <span v-if="photo.name">{{ photo.name }}</span>
          </button>
        </li>
      </ul>
      <BaseGalleryFullscreen v-if="open !== undefined" :images="photos" :current-image="open" @close-modal="open = undefined" />
    </template>
  </BaseSection>
</template>

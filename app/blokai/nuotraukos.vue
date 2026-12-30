<script setup lang="ts">
import type { SiteImage } from "../svetaine/tipai";

const props = defineProps<{ title: string; images: SiteImage[]; look: "grid" | "small" | "masonry" | "strip"; background: string }>();
// Nuotraukos aprašymas – ir jos pavadinimas galerijoje
const photos = computed(() => props.images.map(({ src, alt = "" }) => ({ url: src, name: alt, alt })));
const open = ref<number>();
const track = ref<HTMLElement>();
const scroll = (direction: 1 | -1) => {
  const item = track.value?.firstElementChild as HTMLElement | null;
  if (item) track.value!.scrollBy({ left: direction * (item.offsetWidth + 16), behavior: "smooth" });
};
const article = inject("article", false);
</script>

<template>
  <BaseSection v-if="images.length" :title="title" :background="background">
    <GalleryMain v-if="look === 'grid'" :images="photos" />
    <template v-else>
      <!-- natūralių proporcijų stulpeliai -->
      <ul v-if="look === 'masonry'" class="columns-2 lg:columns-3 gap-4 -mb-4">
        <li v-for="(photo, i) in photos" :key="i" class="mb-4 break-inside-avoid">
          <button
            type="button"
            :aria-label="photo.name || $t('gallery.enlarge')"
            class="block w-full hover:cursor-zoom-in"
            @click="open = i"
          >
            <NuxtImg :src="photo.url" :alt="photo.name" sizes="sm:50vw md:50vw lg:400px" loading="lazy" class="w-full h-auto rounded" />
          </button>
        </li>
      </ul>

      <!-- slenkama juosta: pirštu arba rodyklėmis -->
      <div v-else-if="look === 'strip'" class="flex flex-col gap-6">
        <ul
          ref="track"
          class="flex gap-4 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <li v-for="(photo, i) in photos" :key="i" class="snap-start shrink-0 w-[85%] sm:w-[calc(50%-8px)]">
            <button
              type="button"
              :aria-label="photo.name || $t('gallery.enlarge')"
              class="block w-full hover:cursor-zoom-in"
              @click="open = i"
            >
              <NuxtImg
                :src="photo.url"
                :alt="photo.name"
                sizes="sm:85vw md:50vw lg:600px"
                loading="lazy"
                class="w-full aspect-3/2 object-cover rounded"
              />
            </button>
          </li>
        </ul>
        <div v-if="photos.length > 1" class="flex gap-2">
          <button
            v-for="direction in [-1, 1] as const"
            :key="direction"
            type="button"
            :aria-label="direction === -1 ? $t('articles.pagination.previous') : $t('articles.pagination.next')"
            class="w-14 h-14 flex items-center justify-center border-2 border-red-main text-red-main transition-colors duration-100 hover:bg-red-main hover:text-(--on-red,#fff) hover:cursor-pointer"
            @click="scroll(direction)"
          >
            <svg
              class="w-6 h-6 fill-none stroke-current stroke-2"
              :class="direction === -1 ? 'rotate-180' : ''"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 6 l8 6 -8 6 M4 12 h14" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <ul v-else class="grid grid-cols-2 sm:grid-cols-4 gap-4" :class="article ? 'max-w-190 w-full m-auto' : ''">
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

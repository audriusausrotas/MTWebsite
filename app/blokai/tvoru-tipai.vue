<script setup lang="ts">
import type { SiteImage } from "../svetaine/tipai";

const props = defineProps<{
  title: string;
  items: { title: string; text: string; image: SiteImage[]; link: string; models: string }[];
}>();

// Modelių pavadinimai kortelėse – iš MTSoft
const { groupsOf } = useFences();
if (props.items.some((item) => item.models)) await loadSiteData("fences");
</script>

<template>
  <BaseSection v-if="items.length" :title="title">
    <div class="grid grid-cols-1 gap-8" :class="items.length % 2 ? 'md:grid-cols-3 gap-y-12' : 'sm:grid-cols-2'">
      <FencesCategoryCard
        v-for="(item, i) in items"
        :key="i"
        :title="item.title"
        :text="item.text"
        :image="item.image[0]?.src"
        :to="item.link"
        :models="item.models ? groupsOf(item.models).map((group) => group.name) : []"
      />
    </div>
  </BaseSection>
</template>

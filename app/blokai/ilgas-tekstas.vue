<script setup lang="ts">
import type { RichNode } from "../svetaine/tipai";

defineProps<{ text: RichNode[] }>();
// straipsnyje – didesnis šriftas per vidurį, kituose puslapiuose (taisyklės) – siauresnis stulpelis kairėje
const article = inject("article", false);
</script>

<template>
  <BaseSection>
    <RichText :nodes="text" prose :class="article ? 'prose-lg max-w-190 w-full m-auto' : 'prose-page max-w-200 w-full'" />
  </BaseSection>
</template>

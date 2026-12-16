<script setup lang="ts">
import { FENCE_MARKS } from "~/composables/usePlusCalculator";

// Kai tvorų kelios – kurią redaguojame (spalvotas taškas – kaip kraštinės plane)
const { t } = useI18n();
const { plus, modelOf } = usePlusCalculator();
</script>

<template>
  <div v-if="plus.fences.length > 1" class="flex flex-wrap gap-2" role="tablist">
    <button
      v-for="(item, index) in plus.fences"
      :key="item.id"
      type="button"
      role="tab"
      :aria-selected="plus.active === index"
      class="flex items-center gap-2 min-h-11 px-3 py-1.5 border-2 rounded-lg text-sm font-bold transition-colors hover:cursor-pointer"
      :class="plus.active === index ? 'border-black bg-black text-white' : 'border-gray-300 bg-white hover:border-black'"
      @click="plus.active = index"
    >
      <span class="w-3 h-3 rounded-full" :style="{ backgroundColor: FENCE_MARKS[index] }"></span>
      {{ t("calc.fences.tab", { n: index + 1 }) }}
      <span v-if="modelOf(item)" class="font-normal opacity-70">· {{ modelOf(item)!.category === "Segmentas" ? t("calc.model.segment") : modelOf(item)!.name }}</span>
    </button>
  </div>
</template>

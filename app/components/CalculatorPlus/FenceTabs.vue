<script setup lang="ts">
import { FENCE_MARKS } from "~/composables/usePlusCalculator";

// Tvorų skirtukai (spalvotas taškas – kaip kraštinės plane): po 2 eilutėje, vienodo dydžio, užpildo visą plotį.
// manage – 2 žingsnyje: prie kiekvienos tvoros „×“ (pašalinti) ir „+ Pridėti kitą tvorą“ kaip tokio pat dydžio laukelis.
const props = defineProps<{ manage?: boolean }>();

const { t } = useI18n();
const { plus, modelOf, canAddPlusFence, addPlusFence, removePlusFence } = usePlusCalculator();

const shown = computed(() => plus.value.fences.length > 1 || (props.manage && canAddPlusFence.value));
const nameOf = (index: number) => {
  const entry = modelOf(plus.value.fences[index]!);
  if (!entry) return t("calc.summary.chooseModel");
  return entry.category === "Segmentas" ? t("calc.model.segment") : entry.name;
};
</script>

<template>
  <div v-if="shown" class="flex flex-wrap gap-2 *:grow *:basis-[calc(50%-0.25rem)]" role="tablist">
    <div v-for="(item, index) in plus.fences" :key="item.id" class="relative min-w-0">
      <button
        type="button"
        role="tab"
        :aria-selected="plus.active === index"
        class="w-full h-full flex flex-col items-start justify-center gap-0.5 min-h-14 pl-3 py-2 border-2 rounded-lg text-left transition-colors hover:cursor-pointer"
        :class="[
          plus.active === index ? 'border-black bg-black text-white' : 'border-gray-300 bg-white hover:border-black',
          manage && plus.fences.length > 1 ? 'pr-10' : 'pr-3',
        ]"
        @click="plus.active = index"
      >
        <span class="flex items-center gap-2 text-sm font-bold">
          <span class="w-3 h-3 shrink-0 rounded-full" :style="{ backgroundColor: FENCE_MARKS[index] }"></span>
          {{ t("calc.fences.tab", { n: index + 1 }) }}
        </span>
        <span class="w-full text-xs truncate" :class="plus.active === index ? 'text-white/75' : 'text-gray-500'">{{ nameOf(index) }}</span>
      </button>
      <button
        v-if="manage && plus.fences.length > 1"
        type="button"
        class="absolute top-1 right-1 w-8 h-8 flex items-center justify-center rounded-md text-xl leading-none hover:cursor-pointer"
        :class="plus.active === index ? 'text-white/80 hover:text-white hover:bg-white/15' : 'text-gray-400 hover:text-red-main hover:bg-gray-100'"
        :aria-label="t('calcPlus.fence.remove', { n: index + 1 })"
        :title="t('calcPlus.fence.remove', { n: index + 1 })"
        @click="removePlusFence(index)"
      >
        ×
      </button>
    </div>
    <button
      v-if="manage && canAddPlusFence"
      type="button"
      class="min-h-14 px-3 py-2 border-2 border-dashed border-gray-300 rounded-lg text-sm font-bold text-gray-700 hover:border-red-main hover:text-red-main hover:cursor-pointer"
      @click="addPlusFence"
    >
      + {{ t("calc.fences.add") }}
    </button>
  </div>
</template>

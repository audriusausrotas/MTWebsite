<script setup lang="ts">
// 3 žingsnis – skarda (Premium / Eco) ir spalva redaguojamai tvorai. Spalvos – tos, kurias MTSoft šiam modeliui leidžia.
const { t } = useI18n();
const { plusFence, plusModel, colorsOf, selectPlusSteel } = usePlusCalculator();

const colors = computed(() => colorsOf(plusFence.value));
const color = computed({
  get: () => plusFence.value.color,
  set: (value: string) => (plusFence.value.color = value),
});
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col gap-1">
      <h2 class="text-xl font-bold">{{ plusModel && !plusModel.steel ? t("calcPlus.steps.color") : t("calc.steps.color") }}</h2>
      <p class="text-sm text-gray-600">{{ t("calcPlus.color.help") }}</p>
    </div>

    <CalculatorPlusFenceTabs />

    <p v-if="!plusModel" class="text-gray-600">{{ t("calc.model.first") }}</p>

    <template v-else>
      <div v-if="plusModel.steel" class="flex flex-col gap-2">
        <h3 class="text-xs font-bold tracking-widest text-gray-500 uppercase">{{ t("calc.steel.title") }}</h3>
        <div class="grid grid-cols-2 gap-2">
          <button
            v-for="steel in (['premium', 'eco'] as const)"
            :key="steel"
            type="button"
            :disabled="steel === 'eco' && !plusModel.eco"
            :aria-pressed="plusFence.steel === steel"
            class="flex flex-col gap-1 p-3 text-left border-2 rounded-lg transition-colors hover:cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            :class="plusFence.steel === steel ? 'border-red-main' : 'border-gray-200 hover:border-gray-400'"
            @click="selectPlusSteel(plusFence, steel)"
          >
            <span class="font-bold" :class="plusFence.steel === steel ? 'text-red-main' : ''">{{ t(`calc.steel.${steel}`) }}</span>
            <span class="text-xs text-gray-600">{{ t(`calc.steel.${steel}Text`) }}</span>
          </button>
        </div>
      </div>

      <div class="flex flex-col gap-2">
        <h3 class="text-xs font-bold tracking-widest text-gray-500 uppercase">{{ t("calc.color.title") }}</h3>
        <CalculatorColors v-model="color" :colors="colors" />
        <p v-if="plusModel.steel && plusFence.steel === 'eco'" class="text-sm text-gray-600">{{ t("calc.color.ecoNote") }}</p>
      </div>
    </template>
  </div>
</template>

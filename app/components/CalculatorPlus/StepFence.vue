<script setup lang="ts">
import type { CalculatorCategory, CalculatorModel } from "#shared/types/calculator";
import { bindingsChoice, FENCE_MARKS, type PlinthNeed, type PolesNeed } from "~/composables/usePlusCalculator";

// 2 žingsnis – tvora: kurioms kraštinėms, modelis, pramatomumas, aukštis, stulpai, pamatėliai ir apkaustai.
// Skirtingoms kraštinėms – skirtingos tvoros („+ Pridėti kitą tvorą“ ir „×“ – viršuje, prie tvorų skirtukų),
// iki MTSoft leidžiamo skaičiaus.
const { t, locale } = useI18n();
const {
  config,
  plus,
  plusFence,
  plusModel,
  sideLength,
  assignSide,
  heightChoices,
  heightOf,
  heightValid,
  selectPlusModel,
  selectSeeThrough,
  fenceLength,
  fenceIndexOf,
} = usePlusCalculator();

// Kraštinių mygtukai – tik kai tvorų kelios (su viena tvora visos kraštinės su tvora ir taip jos) ir tik kraštinės su
// tvora: paspaudus kraštinė atitenka šiai tvorai. Kur tvoros nereikia – žingsnyje „Sklypas“.
const sideButtons = computed(() =>
  plus.value.sides.map((side, index) => ({ side, index })).filter(({ side }) => side.fence !== null),
);
const showSides = computed(() => plus.value.fences.length > 1);

const number = (value: number, digits = 1) =>
  new Intl.NumberFormat(locale.value === "en" ? "en-GB" : "lt-LT", { maximumFractionDigits: digits }).format(value);

const GROUPS: { category: CalculatorCategory; title: string }[] = [
  { category: "Tvora", title: "menu.skardines-tvoros" },
  { category: "Tvoralentė", title: "menu.tvoralentes" },
  { category: "Segmentas", title: "menu.segmentines-tvoros" },
];

const groups = computed(() =>
  GROUPS.map((group) => ({
    ...group,
    models: (config.value?.models ?? []).filter((item) => item.category === group.category),
  })).filter((group) => group.models.length),
);

const category = ref<CalculatorCategory>(plusModel.value?.category ?? "Tvora");
watch(
  () => plus.value.active,
  () => (category.value = plusModel.value?.category ?? category.value),
);
const shown = computed(() => groups.value.find((group) => group.category === category.value) ?? groups.value[0]);

const nameOf = (item: CalculatorModel) => (item.category === "Segmentas" ? t("calc.model.segment") : item.name);

const customHeight = ref(false);
const heightIsChoice = computed(() => heightChoices(plusFence.value).includes(heightOf(plusFence.value) ?? -1));

const POLES: PolesNeed[] = ["need", "existing"];
const PLINTHS: PlinthNeed[] = ["need", "none", "existing"];
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col gap-1">
      <h2 class="text-xl font-bold">{{ t("calcPlus.fence.title") }}</h2>
      <p class="text-sm text-gray-600">{{ t("calcPlus.fence.help") }}</p>
    </div>

    <CalculatorPlusFenceTabs manage />

    <!-- kraštinės -->
    <div class="flex flex-col gap-2">
      <template v-if="showSides">
      <h3 class="text-xs font-bold tracking-widest text-gray-500 uppercase">{{ t("calcPlus.fence.sides") }}</h3>
      <p class="text-sm text-gray-600">{{ t("calcPlus.fence.sidesMove") }}</p>
      <div class="flex flex-wrap gap-2 *:grow *:basis-[calc(50%-0.25rem)]">
        <button
          v-for="{ side, index } in sideButtons"
          :key="side.id"
          type="button"
          :aria-pressed="side.fence === plusFence.id"
          class="flex items-center justify-center gap-2 min-h-11 px-3 py-1.5 border-2 rounded-lg font-bold transition-colors hover:cursor-pointer"
          :class="side.fence === plusFence.id ? 'text-white' : 'bg-white border-gray-300 hover:border-black'"
          :style="
            side.fence === plusFence.id
              ? { backgroundColor: FENCE_MARKS[plus.active], borderColor: FENCE_MARKS[plus.active] }
              : undefined
          "
          @click="assignSide(index)"
        >
          {{ String.fromCharCode(65 + index) }}
          <span class="font-normal text-sm">{{ number(sideLength(index)) }} m</span>
          <span
            v-if="side.fence !== null && side.fence !== plusFence.id"
            class="w-2.5 h-2.5 rounded-full"
            :style="{ backgroundColor: FENCE_MARKS[fenceIndexOf(side.fence)] }"
            :title="t('calc.fences.tab', { n: fenceIndexOf(side.fence) + 1 })"
          ></span>
        </button>
      </div>
      </template>
      <p class="text-sm text-gray-600">
        {{ t("calcPlus.fence.length", { value: number(fenceLength(plusFence), 2) }) }}
      </p>
      <p v-if="plus.fences.length > 1 && !fenceLength(plusFence)" class="text-sm font-semibold text-amber-700">
        {{ t("calcPlus.fence.unused") }}
      </p>
    </div>

    <!-- modelis -->
    <div class="flex flex-col gap-3">
      <h3 class="text-xs font-bold tracking-widest text-gray-500 uppercase">{{ t("calc.steps.model") }}</h3>
      <div v-if="groups.length > 1" class="flex flex-wrap gap-2 *:grow *:basis-[calc(50%-0.25rem)]" role="tablist">
        <button
          v-for="group in groups"
          :key="group.category"
          type="button"
          role="tab"
          :aria-selected="shown?.category === group.category"
          class="min-h-11 px-3 py-1.5 border-2 rounded-lg text-sm font-bold transition-colors hover:cursor-pointer"
          :class="shown?.category === group.category ? 'border-black bg-black text-white' : 'border-gray-300 bg-white hover:border-black'"
          @click="category = group.category"
        >
          {{ t(group.title) }}
        </button>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <button
          v-for="item in shown?.models ?? []"
          :key="item.id"
          type="button"
          :aria-pressed="plusFence.modelId === item.id"
          class="flex flex-col overflow-hidden text-left border-2 rounded-lg bg-white transition-colors hover:cursor-pointer"
          :class="plusFence.modelId === item.id ? 'border-red-main' : 'border-gray-200 hover:border-gray-400'"
          @click="selectPlusModel(plusFence, item.id)"
        >
          <NuxtImg
            v-if="item.images[0]"
            :src="item.images[0].url"
            :alt="(locale === 'en' ? item.images[0].altEN : item.images[0].alt) || nameOf(item)"
            sizes="200px"
            loading="lazy"
            class="w-full aspect-16/9 object-cover"
          />
          <span class="px-2.5 py-2 text-sm font-bold" :class="plusFence.modelId === item.id ? 'text-red-main' : ''">
            {{ nameOf(item) }}
          </span>
        </button>
      </div>
    </div>

    <template v-if="plusModel">
      <!-- pramatomumas -->
      <div v-if="plusModel.seeThrough.length" class="flex flex-col gap-2">
        <h3 class="text-xs font-bold tracking-widest text-gray-500 uppercase">{{ t("calc.seeThrough.title") }}</h3>
        <div class="flex flex-wrap gap-2 *:grow *:basis-[calc(50%-0.25rem)]">
          <CalculatorChip
            v-for="value in plusModel.seeThrough"
            :key="value"
            :selected="plusFence.seeThrough === value"
            @select="selectSeeThrough(plusFence, value)"
          >
            {{ t(`calc.seeThrough.${value}`) }}
          </CalculatorChip>
        </div>
      </div>

      <!-- tvoralentės: vienpusės ar dvipusės -->
      <div v-if="plusModel.twoSided" class="flex flex-col gap-2">
        <h3 class="text-xs font-bold tracking-widest text-gray-500 uppercase">{{ t("calc.boards.title") }}</h3>
        <div class="flex flex-wrap gap-2 *:grow *:basis-[calc(50%-0.25rem)]">
          <CalculatorChip :selected="!plusFence.twoSided" @select="plusFence.twoSided = false">{{ t("calc.boards.oneSided") }}</CalculatorChip>
          <CalculatorChip :selected="plusFence.twoSided" @select="plusFence.twoSided = true">{{ t("calc.boards.twoSided") }}</CalculatorChip>
        </div>
      </div>

      <!-- aukštis -->
      <div class="flex flex-col gap-2">
        <h3 class="text-xs font-bold tracking-widest text-gray-500 uppercase">{{ t("calcPlus.fence.height") }}</h3>
        <div class="flex flex-wrap gap-2 *:grow *:basis-[calc(25%-0.375rem)]">
          <CalculatorChip
            v-for="value in heightChoices(plusFence)"
            :key="value"
            :selected="!customHeight && heightOf(plusFence) === value"
            @select="
              plusFence.heightText = String(value);
              customHeight = false;
            "
          >
            {{ value }}
          </CalculatorChip>
          <CalculatorChip
            v-if="!plusModel.variants.length"
            :selected="customHeight || !heightIsChoice"
            @select="customHeight = true"
          >
            {{ t("calcPlus.fence.other") }}
          </CalculatorChip>
        </div>
        <div v-if="!plusModel.variants.length && (customHeight || !heightIsChoice)" class="flex items-center gap-2">
          <input
            v-model="plusFence.heightText"
            inputmode="numeric"
            class="w-32 h-12 px-3 border-2 rounded-lg text-lg font-semibold focus:outline-none"
            :class="heightValid(plusFence) ? 'border-gray-300 focus:border-red-main' : 'border-red-main'"
            :aria-label="t('calc.size.height')"
          />
          <span class="text-gray-600">cm</span>
        </div>
        <p class="text-sm text-gray-600">
          {{ plusModel.variants.length ? t("calcPlus.fence.heightSegment") : t("calcPlus.fence.heightHelp") }}
          <template v-if="!heightValid(plusFence) && config">
            {{ t("calc.size.heightHint", { min: config.heightRange.min, max: config.heightRange.max }) }}
          </template>
        </p>
      </div>

      <!-- stulpai ir pamatėliai -->
      <div class="flex flex-col gap-2">
        <h3 class="text-xs font-bold tracking-widest text-gray-500 uppercase">{{ t("calcPlus.parts.poles") }}</h3>
        <div class="flex flex-wrap gap-2 *:grow *:basis-[calc(50%-0.25rem)]">
          <CalculatorChip v-for="value in POLES" :key="value" :selected="plusFence.poles === value" @select="plusFence.poles = value">
            {{ t(`calcPlus.parts.poles_${value}`) }}
          </CalculatorChip>
        </div>
      </div>
      <div class="flex flex-col gap-2">
        <h3 class="text-xs font-bold tracking-widest text-gray-500 uppercase">{{ t("calcPlus.parts.plinth") }}</h3>
        <div class="flex flex-wrap gap-2 *:grow *:basis-[calc(33.333%-0.334rem)] *:px-2">
          <CalculatorChip v-for="value in PLINTHS" :key="value" :selected="plusFence.plinth === value" @select="plusFence.plinth = value">
            {{ t(`calcPlus.parts.plinth_${value}`) }}
          </CalculatorChip>
        </div>
        <p class="text-sm text-gray-600">{{ t("calcPlus.parts.help") }}</p>
      </div>
      <!-- apkaustai: stulpų apdaila iš abiejų pusių su kepure (tik horizontalioms lamelėms) -->
      <div v-if="bindingsChoice(plusModel)" class="flex flex-col gap-2">
        <h3 class="text-xs font-bold tracking-widest text-gray-500 uppercase">{{ t("calcPlus.parts.bindings") }}</h3>
        <div class="flex flex-wrap gap-2 *:grow *:basis-[calc(50%-0.25rem)]">
          <CalculatorChip
            v-for="value in [true, false]"
            :key="String(value)"
            :selected="plusFence.bindings === value"
            @select="plusFence.bindings = value"
          >
            {{ t(value ? "calcPlus.parts.bindings_yes" : "calcPlus.parts.bindings_no") }}
          </CalculatorChip>
        </div>
        <p class="text-sm text-gray-600">{{ t("calcPlus.parts.bindingsHelp") }}</p>
      </div>
    </template>
  </div>
</template>

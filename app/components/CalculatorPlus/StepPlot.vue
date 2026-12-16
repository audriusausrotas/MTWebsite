<script setup lang="ts">
import { CORNER_RANGE, MIN_SIDE, PLOT_RANGE, sideLetter, type PlotShape } from "~/composables/usePlusCalculator";

// 1 žingsnis – sklypas: forma (stačiakampis ar laisva), kraštinių ilgiai, kuriose kraštinėse tvoros reikia,
// namas vaizde. Laisvos formos kampai tempiami plane; ilgius galima įvesti ir čia.
const { t, locale } = useI18n();
const {
  plus,
  sideLength,
  toggleSide,
  setPlot,
  totalLength,
  perimeter,
  area,
  plusMissing,
  sceneData,
  setShape,
  splitSide,
  canMerge,
  mergeSide,
  setSideLength,
  corners,
} = usePlusCalculator();
const mode = usePlusViewMode();

const number = (value: number, digits = 1) =>
  new Intl.NumberFormat(locale.value === "en" ? "en-GB" : "lt-LT", { maximumFractionDigits: digits }).format(value);

const length = computed({
  get: () => plus.value.plot.L,
  set: (value: number) => setPlot("L", value),
});
const depth = computed({
  get: () => plus.value.plot.W,
  set: (value: number) => setPlot("W", value),
});

const free = computed(() => plus.value.plot.shape === "free");

const chooseShape = (shape: PlotShape) => {
  setShape(shape);
  // laisvos formos kampai tempiami plane
  if (shape === "free") mode.value = "plan";
};

// kraštinės ilgis laisvoje formoje: įvedamas tekstu, pritaikomas palikus lauką ar paspaudus Enter
const commitLength = (index: number, event: Event) => {
  const input = event.target as HTMLInputElement;
  const parsed = Number(input.value.replace(",", ".").trim());
  if (Number.isFinite(parsed) && parsed >= MIN_SIDE) setSideLength(index, Math.min(PLOT_RANGE.max, parsed));
  input.value = number(sideLength(index), 2);
};

const canSplit = computed(() => corners.value.length < CORNER_RANGE.max);
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col gap-1">
      <h2 class="text-xl font-bold">{{ t("calcPlus.plot.title") }}</h2>
      <p class="text-sm text-gray-600">{{ t("calcPlus.plot.help") }}</p>
    </div>

    <!-- forma -->
    <div class="flex flex-col gap-2">
      <h3 class="text-xs font-bold tracking-widest text-gray-500 uppercase">{{ t("calcPlus.plot.shape") }}</h3>
      <div class="grid grid-cols-2 gap-2">
        <button
          v-for="shape in (['rect', 'free'] as const)"
          :key="shape"
          type="button"
          class="px-3 py-2.5 border-2 rounded-lg text-sm font-semibold hover:cursor-pointer"
          :class="plus.plot.shape === shape ? 'border-red-main text-red-main' : 'border-gray-200 hover:border-gray-400'"
          :aria-pressed="plus.plot.shape === shape"
          @click="chooseShape(shape)"
        >
          {{ t(`calcPlus.plot.shapes.${shape}`) }}
        </button>
      </div>
      <p v-if="free" class="text-sm text-gray-600">{{ t("calcPlus.plot.freeHelp") }}</p>
    </div>

    <div v-if="!free" class="grid grid-cols-2 gap-3">
      <CalculatorPlusStepper v-model="length" :label="t('calcPlus.plot.length')" :min="PLOT_RANGE.min" :max="PLOT_RANGE.max" />
      <CalculatorPlusStepper v-model="depth" :label="t('calcPlus.plot.depth')" :min="PLOT_RANGE.min" :max="PLOT_RANGE.max" />
    </div>

    <div class="flex flex-col gap-2">
      <h3 class="text-xs font-bold tracking-widest text-gray-500 uppercase">{{ t("calcPlus.plot.sides") }}</h3>
      <p class="text-sm text-gray-600">{{ t(free ? "calcPlus.plot.sidesHelpFree" : "calcPlus.plot.sidesHelp") }}</p>
      <ul class="flex flex-col gap-2">
        <li
          v-for="(side, index) in plus.sides"
          :key="side.id"
          class="flex flex-col gap-2 p-2 pl-3 border-2 rounded-lg"
          :class="side.fence === null ? 'border-dashed border-gray-300' : 'border-gray-200'"
        >
          <div class="flex items-center gap-3">
            <span
              class="w-8 h-8 shrink-0 flex items-center justify-center rounded-md text-white font-bold"
              :style="{ backgroundColor: sceneData.sides[index]?.mark ?? '#9ca3af' }"
            >
              {{ sideLetter(index) }}
            </span>
            <span v-if="!free" class="flex-1 min-w-0">
              <span class="font-semibold">{{ number(sideLength(index), 2) }} m</span>
              <span v-if="index === 0" class="text-sm text-gray-500"> · {{ t("calcPlus.plot.street") }}</span>
            </span>
            <span v-else class="flex-1 min-w-0 flex items-center gap-1.5">
              <input
                :key="`${side.id}-${sideLength(index)}`"
                :value="number(sideLength(index), 2)"
                inputmode="decimal"
                class="w-20 min-w-0 px-2 py-1.5 border-2 border-gray-300 rounded-lg font-semibold focus:border-red-main focus:outline-none"
                :aria-label="t('calcPlus.plot.sideLength', { side: sideLetter(index) })"
                @change="commitLength(index, $event)"
                @keydown.enter="($event.target as HTMLInputElement).blur()"
              />
              <span class="text-sm text-gray-500">m<span v-if="index === 0" class="hidden sm:inline"> · {{ t("calcPlus.plot.street") }}</span></span>
            </span>
            <span class="flex shrink-0 rounded-lg border-2 border-gray-200 overflow-hidden text-sm font-semibold">
              <button
                type="button"
                class="px-3 py-2 hover:cursor-pointer"
                :class="side.fence !== null ? 'bg-black text-white' : 'hover:bg-gray-100'"
                :aria-pressed="side.fence !== null"
                @click="side.fence === null && toggleSide(index)"
              >
                {{ t("calcPlus.plot.fence") }}
              </button>
              <button
                type="button"
                class="px-3 py-2 hover:cursor-pointer"
                :class="side.fence === null ? 'bg-black text-white' : 'hover:bg-gray-100'"
                :aria-pressed="side.fence === null"
                @click="side.fence !== null && toggleSide(index)"
              >
                {{ t("calcPlus.plot.noFence") }}
              </button>
            </span>
          </div>
          <div v-if="free" class="flex flex-wrap gap-x-4 gap-y-1 pl-11 text-sm">
            <button
              v-if="canSplit"
              type="button"
              class="font-semibold text-gray-700 underline underline-offset-2 hover:text-red-main hover:cursor-pointer"
              @click="splitSide(index)"
            >
              {{ t("calcPlus.plot.split", { side: sideLetter(index) }) }}
            </button>
            <button
              v-if="canMerge(index)"
              type="button"
              class="font-semibold text-gray-700 underline underline-offset-2 hover:text-red-main hover:cursor-pointer"
              @click="mergeSide(index)"
            >
              {{ t("calcPlus.plot.merge", { side: sideLetter(index), next: sideLetter(index + 1) }) }}
            </button>
          </div>
        </li>
      </ul>
    </div>

    <label class="flex items-center gap-3 hover:cursor-pointer">
      <input v-model="plus.house" type="checkbox" class="w-5 h-5 accent-red-main" />
      <span>{{ t("calcPlus.plot.house") }}</span>
    </label>

    <p class="text-sm font-mono text-gray-600">
      {{ t("calcPlus.plot.summary", { fence: number(totalLength), perimeter: number(perimeter), area: number(area, 0) }) }}
    </p>
    <p v-if="plusMissing?.key === 'noSides' || plusMissing?.key === 'badShape'" class="text-sm font-semibold text-red-main">
      {{ t(`calcPlus.missing.${plusMissing.key}`) }}
    </p>
  </div>
</template>

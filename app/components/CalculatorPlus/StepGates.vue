<script setup lang="ts">
import { FENCE_MARKS, sideLetter, type GateStyle, type OpeningKind, type PlacedOpening, type SlideDirection } from "~/composables/usePlusCalculator";

// 4 žingsnis – vartai, varteliai ir pašto konsolė kraštinėse. Pasirenkama kraštinė, pridedama anga, tada
// jos tipas, plotis ir vieta (slankikliu arba tempiant plane). Vartų užpildas – tos kraštinės tvoros.
const { t, locale } = useI18n();
const {
  config,
  plus,
  sideLength,
  fenceOfSide,
  fenceIndexOf,
  isSegmentFence,
  openingWidth,
  gateWidths,
  kindAvailable,
  automationAvailable,
  placed,
  addOpening,
  removeOpening,
  moveOpening,
  setGateStyle,
  setGateWidth,
  focusOpening,
} = usePlusCalculator();

const number = (value: number, digits = 2) =>
  new Intl.NumberFormat(locale.value === "en" ? "en-GB" : "lt-LT", { maximumFractionDigits: digits }).format(value);

// kraštinės su tvora (tik joms galima pridėti vartų)
const fencedSides = computed(() => plus.value.sides.map((side, index) => ({ side, index })).filter(({ side }) => side.fence !== null));

// pasirinkta kraštinė be tvoros – pirmoji su tvora
watchEffect(() => {
  const list = fencedSides.value;
  if (list.length && !list.some(({ index }) => index === plus.value.gateSide)) plus.value.gateSide = list[0]!.index;
});

const KINDS: OpeningKind[] = ["gate", "wicket", "console"];
const STYLES: GateStyle[] = ["sliding", "swing"];
const DIRECTIONS: SlideDirection[] = ["left", "right"];

const markOf = (side: number) => FENCE_MARKS[fenceIndexOf(plus.value.sides[side]?.fence ?? null)] ?? "#9ca3af";

// angos kraštinių tvarka, kraštinėje – iš kairės į dešinę
const list = computed(() => [...placed.value].sort((a, b) => a.opening.side - b.opening.side || a.start - b.start));

const titleOf = (entry: PlacedOpening) => {
  const { opening } = entry;
  if (opening.kind === "gate") {
    const segment = isSegmentFence(fenceOfSide(opening.side));
    return t(segment ? "calc.gates.types.segment" : `calc.gates.types.${opening.style}`);
  }
  if (opening.kind === "wicket") return t(isSegmentFence(fenceOfSide(opening.side)) ? "calc.gates.types.segmentWicket" : "calc.gates.types.wicket");
  return t("calcPlus.gates.kinds.console");
};

const stylesOf = (entry: PlacedOpening) => STYLES.filter((style) => gateWidths(entry.opening.side, style).length);

const maxStart = (entry: PlacedOpening) => Math.max(0, sideLength(entry.opening.side) - openingWidth(entry.opening));

const onSlide = (entry: PlacedOpening, event: Event) => moveOpening(entry.opening.id, Number((event.target as HTMLInputElement).value));
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col gap-1">
      <h2 class="text-xl font-bold">{{ t("calcPlus.gates.title") }}</h2>
      <p class="text-gray-600">{{ t("calcPlus.gates.help") }}</p>
    </div>

    <p v-if="!fencedSides.length" class="p-4 rounded-lg bg-amber-50 border border-amber-200 text-amber-900">
      {{ t("calcPlus.gates.noSides") }}
    </p>

    <template v-else>
      <!-- kraštinė ir pridėjimas -->
      <div class="flex flex-col gap-2">
        <h3 class="text-xs font-bold tracking-widest text-gray-500 uppercase">{{ t("calcPlus.gates.side") }}</h3>
        <div class="flex flex-wrap gap-2 *:grow *:basis-[calc(50%-0.25rem)]">
          <button
            v-for="{ index } in fencedSides"
            :key="index"
            type="button"
            :aria-pressed="plus.gateSide === index"
            class="flex items-center justify-center gap-2 min-h-11 px-3 py-1.5 border-2 rounded-lg font-bold transition-colors hover:cursor-pointer"
            :class="plus.gateSide === index ? 'text-white' : 'bg-white border-gray-300 hover:border-black'"
            :style="plus.gateSide === index ? { backgroundColor: markOf(index), borderColor: markOf(index) } : undefined"
            @click="plus.gateSide = index"
          >
            {{ sideLetter(index) }}
            <span class="font-normal text-sm">{{ number(sideLength(index), 1) }} m</span>
          </button>
        </div>
        <div class="grid grid-cols-3 gap-2">
          <button
            v-for="kind in KINDS"
            :key="kind"
            type="button"
            :disabled="!kindAvailable(plus.gateSide, kind)"
            class="flex flex-col items-center justify-center gap-0.5 min-h-14 px-2 py-2 border-2 border-dashed rounded-lg font-semibold text-sm transition-colors hover:cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            :class="'border-gray-300 hover:border-red-main hover:text-red-main'"
            @click="addOpening(kind)"
          >
            <span class="text-lg leading-none">+</span>
            {{ t(`calcPlus.gates.kinds.${kind}`) }}
          </button>
        </div>
        <p class="text-xs text-gray-500">{{ t("calcPlus.gates.dragHint") }}</p>
      </div>

      <p v-if="!list.length" class="text-gray-600">{{ t("calcPlus.gates.empty") }}</p>

      <!-- pridėti vartai, varteliai ir konsolės -->
      <ul class="flex flex-col gap-3">
        <li
          v-for="entry in list"
          :key="entry.opening.id"
          class="flex flex-col gap-3 p-3 border-2 rounded-lg"
          :class="entry.active ? 'border-gray-200' : 'border-dashed border-gray-300 opacity-70'"
          @pointerdown="focusOpening(entry.opening.id)"
        >
          <div class="flex items-center gap-2">
            <span
              class="flex items-center justify-center w-7 h-7 shrink-0 rounded-md text-white text-sm font-bold"
              :style="{ backgroundColor: markOf(entry.opening.side) }"
            >
              {{ sideLetter(entry.opening.side) }}
            </span>
            <span class="font-bold flex-1 min-w-0">{{ titleOf(entry) }}</span>
            <button
              type="button"
              class="px-2 py-1 text-sm text-gray-500 rounded hover:text-red-main hover:cursor-pointer"
              :aria-label="t('calcPlus.gates.remove')"
              @click="removeOpening(entry.opening.id)"
            >
              ✕ {{ t("calcPlus.gates.remove") }}
            </button>
          </div>

          <p v-if="!entry.active" class="text-sm text-amber-700">{{ t("calcPlus.gates.noFenceSide") }}</p>

          <template v-else>
            <!-- vartai: tipas, plotis, atitraukimas, automatika -->
            <template v-if="entry.opening.kind === 'gate'">
              <p v-if="isSegmentFence(fenceOfSide(entry.opening.side))" class="text-sm text-gray-600">{{ t("calc.gates.kitText") }}</p>
              <div v-else-if="stylesOf(entry).length > 1" class="flex flex-wrap gap-2 *:grow *:basis-[calc(50%-0.25rem)]">
                <CalculatorChip
                  v-for="style in stylesOf(entry)"
                  :key="style"
                  :selected="entry.opening.style === style"
                  @select="setGateStyle(entry.opening, style)"
                >
                  {{ t(`calcPlus.gates.styles.${style}`) }}
                </CalculatorChip>
              </div>

              <div class="flex flex-col gap-1.5">
                <span class="text-sm font-semibold">{{ t("calc.gates.width") }}</span>
                <div class="flex flex-wrap gap-2 *:grow *:basis-[calc(33.333%-0.334rem)] *:px-2">
                  <CalculatorChip
                    v-for="width in gateWidths(entry.opening.side, isSegmentFence(fenceOfSide(entry.opening.side)) ? 'swing' : entry.opening.style)"
                    :key="width"
                    :selected="entry.opening.width === width"
                    @select="setGateWidth(entry.opening, width)"
                  >
                    {{ number(width / 100, 1) }} m
                  </CalculatorChip>
                </div>
              </div>

              <div v-if="entry.opening.style === 'sliding' && !isSegmentFence(fenceOfSide(entry.opening.side))" class="flex flex-col gap-1.5">
                <span class="text-sm font-semibold">{{ t("calcPlus.gates.direction") }}</span>
                <div class="flex flex-wrap gap-2 *:grow *:basis-[calc(50%-0.25rem)]">
                  <CalculatorChip
                    v-for="direction in DIRECTIONS"
                    :key="direction"
                    :selected="entry.opening.direction === direction"
                    @select="entry.opening.direction = direction"
                  >
                    {{ t(`calcPlus.gates.${direction}`) }}
                  </CalculatorChip>
                </div>
                <span class="text-xs text-gray-500">{{ t("calcPlus.gates.directionHelp") }}</span>
                <span v-if="entry.shortRetraction" class="text-sm font-semibold text-amber-700">
                  {{ t("calcPlus.gates.retraction", { value: number(openingWidth(entry.opening), 1) }) }}
                </span>
              </div>

              <div v-if="automationAvailable(entry.opening)" class="flex flex-wrap gap-2 *:grow *:basis-[calc(50%-0.25rem)]">
                <CalculatorChip :selected="entry.opening.automatics" @select="entry.opening.automatics = true">
                  {{ t("calc.gates.withAutomatics") }}
                </CalculatorChip>
                <CalculatorChip :selected="!entry.opening.automatics" @select="entry.opening.automatics = false">
                  {{ t("calc.gates.withoutAutomatics") }}
                </CalculatorChip>
              </div>
            </template>

            <!-- varteliai: spyna -->
            <div
              v-else-if="entry.opening.kind === 'wicket' && config?.gates.electricLock && !isSegmentFence(fenceOfSide(entry.opening.side))"
              class="flex flex-col gap-1.5"
            >
              <div class="flex flex-wrap gap-2 *:grow *:basis-[calc(50%-0.25rem)]">
                <CalculatorChip :selected="entry.opening.lock === 'simple'" @select="entry.opening.lock = 'simple'">
                  {{ t("calc.gates.lockSimple") }}
                </CalculatorChip>
                <CalculatorChip :selected="entry.opening.lock === 'electric'" @select="entry.opening.lock = 'electric'">
                  {{ t("calc.gates.lockElectric") }}
                </CalculatorChip>
              </div>
              <span v-if="entry.opening.lock === 'electric'" class="text-xs text-gray-500">{{ t("calc.gates.lockElectricText") }}</span>
            </div>

            <!-- pašto konsolė -->
            <template v-else-if="entry.opening.kind === 'console'">
              <p class="text-sm text-gray-600">{{ t("calcPlus.gates.consoleText") }}</p>
              <p v-if="!config?.mailConsole" class="text-sm text-amber-700">{{ t("calcPlus.gates.consoleNoPrice") }}</p>
            </template>

            <!-- vieta kraštinėje -->
            <label class="flex flex-col gap-1.5">
              <span class="flex justify-between gap-2 text-sm">
                <span class="font-semibold">{{ t("calcPlus.gates.position") }}</span>
                <span class="text-gray-600">{{ t("calcPlus.gates.positionValue", { from: number(entry.start), to: number(entry.end) }) }}</span>
              </span>
              <input
                type="range"
                class="w-full accent-red-main"
                min="0"
                :max="maxStart(entry)"
                step="0.05"
                :value="entry.start"
                @input="onSlide(entry, $event)"
              />
              <span class="text-xs text-gray-500">{{ t("calcPlus.gates.positionHelp") }}</span>
            </label>

            <p v-if="entry.overlap" class="text-sm font-semibold text-red-main">{{ t("calcPlus.gates.overlap") }}</p>
          </template>
        </li>
      </ul>
    </template>
  </div>
</template>

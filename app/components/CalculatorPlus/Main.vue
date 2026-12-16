<script setup lang="ts">
import type { EstimateResponse } from "#shared/types/calculator";
import { PLUS_STEPS, type PlusStep } from "~/composables/usePlusCalculator";

// „Skaičiuoklė plus“: kairėje (telefone – viršuje, prilipęs) 3D vaizdas ar planas, dešinėje – žingsniai.
// Kaina perskaičiuojama MTSoft'e po kiekvieno pasirinkimo (/api/estimate), sąmata rodoma žingsnyje „Rezultatas“.
const { t } = useI18n();
const { plus, plusResult, plusLoading, plusRequest } = usePlusCalculator();

// ---------- kaina

let timer: ReturnType<typeof setTimeout> | undefined;
let sequence = 0;

const estimate = (body: typeof plusRequest.value) => {
  clearTimeout(timer);
  const id = ++sequence;
  if (!body) {
    plusResult.value = null;
    plusLoading.value = false;
    return;
  }
  plusLoading.value = true;
  // trumpas laukimas – kol lankytojas spaudžia kelis pasirinkimus iš eilės
  timer = setTimeout(async () => {
    let response: EstimateResponse;
    try {
      response = await $fetch<EstimateResponse>("/api/estimate", { method: "POST", body });
    } catch {
      response = { status: "error" };
    }
    if (id !== sequence) return;
    plusResult.value = response;
    plusLoading.value = false;
  }, 400);
};

onMounted(() => watch(plusRequest, estimate, { immediate: true, deep: true }));
onBeforeUnmount(() => clearTimeout(timer));

// ---------- žingsniai

const panel = ref<HTMLElement | null>(null);
const stepIndex = computed(() => PLUS_STEPS.indexOf(plus.value.step));
const next = computed(() => PLUS_STEPS[stepIndex.value + 1] ?? null);
const previous = computed(() => PLUS_STEPS[stepIndex.value - 1] ?? null);

const go = (step: PlusStep) => {
  plus.value.step = step;
  nextTick(() => {
    panel.value?.scrollTo({ top: 0 });
    // telefone – į žingsnio pradžią (po prilipusiu vaizdu)
    if (window.matchMedia("(max-width: 1023px)").matches) {
      document.getElementById("plus-steps")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
};
</script>

<template>
  <div class="flex flex-col gap-4 min-w-0">
    <div class="flex flex-col lg:flex-row gap-4 min-w-0 lg:h-[calc(100dvh-9rem)] lg:min-h-[620px] lg:max-h-[860px]">
      <!-- vaizdas: telefone prilimpa po meniu juosta -->
      <div class="sticky top-[78px] z-20 h-[40svh] min-h-64 min-w-0 lg:static lg:h-auto lg:flex-1 lg:min-w-0">
        <CalculatorPlusViewer />
      </div>

      <!-- žingsniai -->
      <section
        id="plus-steps"
        class="scroll-mt-[calc(40svh+92px)] lg:scroll-mt-0 flex flex-col min-w-0 lg:w-[460px] lg:shrink-0 bg-white border border-gray-200 rounded-xl lg:overflow-hidden"
      >
        <!-- visi žingsniai vienoje eilutėje (be slinkimo): be numerių, telefone – smulkiau -->
        <nav class="flex gap-0.5 sm:gap-1 p-1.5 sm:p-2 border-b border-gray-200" :aria-label="t('calcPlus.steps.label')">
          <button
            v-for="step in PLUS_STEPS"
            :key="step"
            type="button"
            :aria-current="plus.step === step ? 'step' : undefined"
            class="flex-auto min-w-0 px-1 sm:px-2 py-2 rounded-full text-[13px] sm:text-sm font-semibold whitespace-nowrap transition-colors hover:cursor-pointer"
            :class="plus.step === step ? 'bg-black text-white' : 'text-gray-700 hover:bg-gray-100'"
            @click="go(step)"
          >
            {{ t(`calcPlus.steps.${step}`) }}
          </button>
        </nav>

        <div ref="panel" class="flex-1 p-4 sm:p-5 lg:overflow-y-auto">
          <CalculatorPlusStepPlot v-if="plus.step === 'plot'" />
          <CalculatorPlusStepFence v-else-if="plus.step === 'fence'" />
          <CalculatorPlusStepColor v-else-if="plus.step === 'color'" />
          <CalculatorPlusStepGates v-else-if="plus.step === 'gates'" />
          <CalculatorPlusStepResult v-else />
        </div>

        <div class="flex items-center justify-between gap-3 p-3 border-t border-gray-200">
          <button
            v-if="previous"
            type="button"
            class="px-4 py-2.5 rounded-full font-semibold text-gray-700 hover:bg-gray-100 hover:cursor-pointer"
            @click="go(previous)"
          >
            ← {{ t("calcPlus.steps.back") }}
          </button>
          <span v-else></span>
          <button
            v-if="next"
            type="button"
            class="px-5 py-2.5 rounded-full bg-black text-white font-semibold hover:bg-gray-800 hover:cursor-pointer"
            @click="go(next)"
          >
            {{ t("calcPlus.steps.next", { name: t(`calcPlus.steps.${next}`) }) }} →
          </button>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { FENCE_MARKS } from "~/composables/usePlusCalculator";

// 5 žingsnis – rezultatas: kiekvienos tvoros pasirinkimai, montavimas, MTSoft sąmata kaip kliento pasiūlyme (eilutės
// su kiekiu, vienetu, vieneto kaina ir suma be PVM; apačioje – suma be PVM, PVM ir su PVM);
// „Gauti pasiūlymą“ (užklausa vadybininkui) ir „Dalintis nuoroda“ (atidaro skaičiuoklę su tais pačiais pasirinkimais)
const { t, locale } = useI18n();
const localePath = useLocalePath();
const { plus, plusResult, plusLoading, plusMissing, plusRequest, usedFences, fenceIndexOf, config, consoleCount, shareCode } =
  usePlusCalculator();
const { number, linesOf, fenceTitle, inquiryFields } = usePlusSummary();

const missingText = computed(() => {
  const value = plusMissing.value;
  if (!value) return "";
  const text = t(`calcPlus.missing.${value.key}`, { max: value.max ?? "", side: value.side ?? "" });
  return value.fence ? t("calc.summary.inFence", { n: value.fence, text }) : text;
});

// ---------- nuoroda

const linkFor = (path: string) => (import.meta.client ? `${window.location.origin}${path}?c=${shareCode.value}` : "");
// vadybininkui – visada lietuviška
const managerLink = computed(() => linkFor("/skaiciuokle-plus"));

const shareState = ref<"" | "copied" | "manual">("");
const shareLink = ref("");

const share = async () => {
  const link = linkFor(localePath("/skaiciuokle-plus"));
  shareLink.value = link;
  // telefone – sistemos „Dalintis“ meniu
  if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
    try {
      await navigator.share({ title: t("calcPlus.share.title"), url: link });
      return;
    } catch (cause) {
      if ((cause as Error)?.name === "AbortError") return;
    }
  }
  try {
    await navigator.clipboard.writeText(link);
    shareState.value = "copied";
  } catch {
    shareState.value = "manual";
  }
};

// ---------- užklausa

const requestOpen = ref(false);
const ok = computed(() => (plusResult.value?.status === "ok" ? plusResult.value : null));
const priceNet = computed(() => (ok.value ? (ok.value.totals?.net ?? ok.value.priceNet) : null));
const canRequest = computed(() => !!plusRequest.value);

// ---------- sąmata (MTSoft eilutės be PVM, kaip pasiūlyme)

const money = (value: number) =>
  new Intl.NumberFormat(locale.value === "en" ? "en-GB" : "lt-LT", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
// vienetai – kaip MTSoft pasiūlyme (lietuviškai); angliškai – „pcs“
const unitOf = (unit: string) => (locale.value === "en" && unit === "vnt." ? "pcs" : unit);

const groups = computed(() => {
  const lines = ok.value?.lines;
  if (!lines) return [];
  return [
    { key: "materials", label: t("calc.summary.materials"), lines: lines.materials },
    { key: "gates", label: t("calc.summary.gates"), lines: lines.gates },
    { key: "works", label: t("calc.summary.works"), lines: lines.works },
    { key: "mailConsoles", label: t("calcPlus.result.mailConsoles"), lines: lines.mailConsoles ?? [] },
  ]
    .filter((group) => group.lines.length)
    .map((group) => ({ ...group, total: Math.round(group.lines.reduce((sum, line) => sum + line.total, 0) * 100) / 100 }));
});
</script>

<template>
  <div class="flex flex-col gap-6">
    <h2 class="text-xl font-bold">{{ t("calcPlus.result.title") }}</h2>

    <ul class="flex flex-col gap-3">
      <li v-for="item in usedFences" :key="item.id" class="flex gap-3 p-3 border-2 border-gray-200 rounded-lg">
        <span class="w-1.5 shrink-0 rounded-full" :style="{ backgroundColor: FENCE_MARKS[fenceIndexOf(item.id)] }"></span>
        <div class="flex flex-col gap-0.5 min-w-0">
          <span class="font-bold">{{ fenceTitle(item) }}</span>
          <span v-for="(line, index) in linesOf(item)" :key="index" class="text-sm text-gray-600">{{ line }}</span>
        </div>
      </li>
    </ul>

    <div class="flex flex-col gap-2">
      <h3 class="text-xs font-bold tracking-widest text-gray-500 uppercase">{{ t("calc.steps.install") }}</h3>
      <div class="grid grid-cols-2 gap-2">
        <button
          v-for="value in [true, false]"
          :key="String(value)"
          type="button"
          :aria-pressed="plus.installation === value"
          class="flex flex-col gap-1 p-3 text-left border-2 rounded-lg transition-colors hover:cursor-pointer"
          :class="plus.installation === value ? 'border-red-main' : 'border-gray-200 hover:border-gray-400'"
          @click="plus.installation = value"
        >
          <span class="font-bold" :class="plus.installation === value ? 'text-red-main' : ''">{{ t(value ? "calc.install.yes" : "calc.install.no") }}</span>
          <span class="text-xs text-gray-600">{{ t(value ? "calc.install.yesText" : "calc.install.noText") }}</span>
        </button>
      </div>
    </div>

    <div class="flex flex-col gap-2 p-4 rounded-lg bg-gray-50">
      <p v-if="missingText" class="font-semibold text-red-main">{{ missingText }}</p>
      <template v-else-if="ok && ok.totals && groups.length">
        <div class="flex items-baseline justify-between gap-4">
          <span class="font-semibold">{{ t("calcPlus.result.net") }}</span>
          <span class="text-2xl font-bold tabular-nums" :class="plusLoading ? 'opacity-40' : ''">{{ money(ok.totals.net) }} €</span>
        </div>
        <p class="text-xs text-gray-500">{{ t("calcPlus.result.pricesNet") }}</p>

        <div v-for="group in groups" :key="group.key" class="flex flex-col mt-2" :class="plusLoading ? 'opacity-40' : ''">
          <h3 class="pb-1 text-sm font-bold text-gray-800 border-b-2 border-gray-300">{{ group.label }}</h3>
          <ul class="flex flex-col">
            <li v-for="(line, index) in group.lines" :key="index" class="flex flex-col gap-0.5 py-2 border-b border-gray-200">
              <span class="text-sm font-medium text-gray-900">{{ line.name }}</span>
              <span v-if="line.details || line.color" class="text-xs text-gray-500">
                {{ [line.details, line.color].filter(Boolean).join(" · ") }}
              </span>
              <span class="flex items-baseline justify-between gap-3 text-xs text-gray-600">
                <span class="tabular-nums">
                  {{ number(line.quantity, 2) }} {{ unitOf(line.unit) }} × {{ money(line.unitPrice) }} €
                </span>
                <span class="shrink-0 text-sm font-semibold text-gray-900 tabular-nums">{{ money(line.total) }} €</span>
              </span>
            </li>
          </ul>
          <div class="flex justify-between gap-4 pt-1.5 text-sm text-gray-600">
            <span>{{ t("calcPlus.result.groupTotal") }}</span>
            <span class="font-semibold tabular-nums">{{ money(group.total) }} €</span>
          </div>
        </div>

        <dl class="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 mt-3 pt-3 text-sm border-t-2 border-gray-300" :class="plusLoading ? 'opacity-40' : ''">
          <dt class="text-gray-600">{{ t("calcPlus.result.net") }}</dt>
          <dd class="text-right tabular-nums">{{ money(ok.totals.net) }} €</dd>
          <dt class="text-gray-600">{{ t("calcPlus.result.vat") }}</dt>
          <dd class="text-right tabular-nums">{{ money(ok.totals.vat) }} €</dd>
          <dt class="font-bold">{{ t("calcPlus.result.gross") }}</dt>
          <dd class="text-right font-bold tabular-nums">{{ money(ok.totals.gross) }} €</dd>
        </dl>
        <p v-if="consoleCount && !config?.mailConsole" class="text-sm text-amber-700">{{ t("calcPlus.gates.consoleNoPrice") }}</p>
      </template>
      <!-- MTSoft be detalios sąmatos (senesnė versija) – tik suma -->
      <template v-else-if="ok">
        <div class="flex items-baseline justify-between gap-4">
          <span class="font-semibold">{{ t("calcPlus.result.net") }}</span>
          <span class="text-2xl font-bold tabular-nums" :class="plusLoading ? 'opacity-40' : ''">{{ number(ok.priceNet) }} €</span>
        </div>
        <p class="text-sm text-gray-500">{{ t("calcPlus.result.gross") }}: {{ number(ok.price) }} €</p>
      </template>
      <p v-else-if="plusLoading || !plusResult">{{ t("calc.summary.calculating") }}</p>
      <p v-else-if="plusResult.status === 'manual'">{{ t("calc.summary.manual") }}</p>
      <p v-else>{{ t("calc.summary.error") }}</p>
      <p class="text-xs text-gray-500">{{ t("calc.summary.note") }}</p>
    </div>

    <div class="flex flex-col gap-3">
      <button
        type="button"
        :disabled="!canRequest"
        class="h-12 px-4 rounded-lg bg-red-main text-white font-bold hover:bg-red-700 hover:cursor-pointer disabled:opacity-40 disabled:cursor-default"
        @click="requestOpen = true"
      >
        {{ t("calcPlus.share.request") }}
      </button>
      <button
        type="button"
        class="flex items-center justify-center gap-2 h-12 px-4 border-2 border-gray-300 rounded-lg font-semibold hover:border-black hover:cursor-pointer"
        @click="share"
      >
        <svg class="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        {{ t("calcPlus.share.button") }}
      </button>
      <p v-if="shareState === 'copied'" class="text-sm font-semibold text-green-700" role="status">{{ t("calcPlus.share.copied") }}</p>
      <label v-else-if="shareState === 'manual'" class="flex flex-col gap-1 text-sm">
        {{ t("calcPlus.share.manual") }}
        <input :value="shareLink" readonly class="h-10 px-3 border-2 border-gray-300 rounded-lg" @focus="($event.target as HTMLInputElement).select()" />
      </label>
      <p class="text-xs text-gray-500">{{ t("calcPlus.share.help") }}</p>
    </div>

    <CalculatorPlusRequest
      v-model="requestOpen"
      :fields="inquiryFields"
      :price-net="priceNet"
      :estimate="ok?.estimate ?? ''"
      :calculator="plusRequest"
      :link="managerLink"
    />
  </div>
</template>

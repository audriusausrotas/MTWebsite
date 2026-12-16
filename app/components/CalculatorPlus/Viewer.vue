<script setup lang="ts">
import type { PlusScene, SceneLabel } from "~/lib/plusScene";

// Vaizdas: 3D (Three.js, kraunamas tik naršyklėje) arba planas iš viršaus. Ant kraštinių – raidė ir ilgis;
// paspaudus kraštinė įjungiama ar išjungiama. Jei 3D įrenginyje neveikia – rodomas tik planas.
const { t, locale } = useI18n();
const { sceneData, sideLength, toggleSide, cameraFocus } = usePlusCalculator();

// bendras su sklypo žingsniu: įjungus laisvą formą rodomas planas (kampai tempiami jame)
const mode = usePlusViewMode();
const canvas = ref<HTMLCanvasElement | null>(null);
const box = ref<HTMLDivElement | null>(null);
const labels = ref<SceneLabel[]>([]);
const ready = ref(false);
const failed = ref(false);

// Per visą langą ir pasirinkimų juosta – Main.vue (čia tik mygtukai)
const { expanded, panelOpen } = usePlusLayout();

let scene: PlusScene | null = null;
let observer: ResizeObserver | null = null;

const meters = (value: number) =>
  new Intl.NumberFormat(locale.value === "en" ? "en-GB" : "lt-LT", { maximumFractionDigits: 1 }).format(value);

onMounted(async () => {
  try {
    const { createPlusScene } = await import("~/lib/plusScene");
    if (!canvas.value) return;
    scene = createPlusScene(canvas.value, (list) => (labels.value = list));
    scene.resize();
    scene.update(sceneData.value);
    if (cameraFocus.value.focus) scene.focus(cameraFocus.value.focus);
    ready.value = true;
    observer = new ResizeObserver(() => scene?.resize());
    if (box.value) observer.observe(box.value);
  } catch (error) {
    console.error("3D vaizdo nepavyko paleisti:", error);
    failed.value = true;
    mode.value = "plan";
  }
});

watch(sceneData, (data) => scene?.update(data), { deep: true });

// Kamera pagal žingsnį (sklypas/rezultatas – visas sklypas, tvora – tvora, vartai – vartai): tik pasikeitus taikiniui.
// flush: "post" – kad scena jau būtų atnaujinta (pvz. ką tik pridėti vartai jau nupiešti)
watch(
  () => cameraFocus.value.key,
  () => scene?.focus(cameraFocus.value.focus),
  { flush: "post" },
);

// grįžus į 3D – drobės dydis galėjo pasikeisti
watch(mode, (value) => {
  if (value === "3d") nextTick(() => scene?.resize());
});

// išdidinus, sumažinus ar suskleidus juostą – kitokia vaizdo forma: kamera vėl pritaikoma
// (visas sklypas arba žingsnio taikinys)
watch([expanded, panelOpen], () =>
  nextTick(() => {
    scene?.resize();
    scene?.focus(cameraFocus.value.focus);
  }),
);

onBeforeUnmount(() => {
  observer?.disconnect();
  scene?.dispose();
  scene = null;
});

const sideLabel = (index: number) => `${String.fromCharCode(65 + index)} ${meters(sideLength(index))} m`;
const markOf = (index: number) => sceneData.value.sides[index]?.mark ?? null;
</script>

<template>
  <div ref="box" class="relative w-full h-full overflow-hidden bg-[#eef0f1] select-none" :class="expanded ? '' : 'rounded-xl'">
    <canvas
      v-show="mode === '3d'"
      ref="canvas"
      class="absolute inset-0 w-full h-full touch-none outline-none"
      :aria-label="t('calcPlus.view.canvas')"
    ></canvas>

    <CalculatorPlusPlan v-if="mode === 'plan'" class="absolute inset-0" />

    <!-- kraštinių etiketės 3D vaizde -->
    <template v-if="mode === '3d' && ready">
      <button
        v-for="label in labels"
        v-show="label.visible"
        :key="label.index"
        type="button"
        class="absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg border-2 bg-white/95 text-sm font-bold whitespace-nowrap shadow-sm hover:cursor-pointer"
        :class="markOf(label.index) ? '' : 'border-dashed border-gray-400 text-gray-500'"
        :style="{
          left: `${label.x}px`,
          top: `${label.y}px`,
          borderColor: markOf(label.index) ?? undefined,
        }"
        :title="markOf(label.index) ? t('calcPlus.view.sideOn') : t('calcPlus.view.sideOff')"
        @click="toggleSide(label.index)"
      >
        {{ sideLabel(label.index) }}
      </button>
    </template>

    <div v-if="mode === '3d' && !ready && !failed" class="absolute inset-0 flex items-center justify-center text-gray-500">
      {{ t("calcPlus.view.loading") }}
    </div>

    <!-- 3D / planas -->
    <div class="absolute top-3 left-3 flex p-1 rounded-full bg-white shadow-sm">
      <button
        v-for="item in (['3d', 'plan'] as const)"
        :key="item"
        type="button"
        :disabled="item === '3d' && failed"
        class="px-4 py-1.5 rounded-full text-sm font-semibold transition-colors hover:cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        :class="mode === item ? 'bg-black text-white' : 'text-gray-700 hover:bg-gray-100'"
        @click="mode = item"
      >
        {{ t(`calcPlus.view.${item}`) }}
      </button>
    </div>

    <!-- kameros mygtukai (3D) ir išdidinimas per visą langą -->
    <div class="absolute top-3 right-3 flex flex-col gap-2">
      <button
        v-for="action in mode === '3d' && ready ? [
          { key: 'left', run: () => scene?.rotate(-30), path: 'M3 12a9 9 0 1 0 3-6.7M3 4v5h5' },
          { key: 'right', run: () => scene?.rotate(30), path: 'M21 12a9 9 0 1 1-3-6.7M21 4v5h-5' },
          { key: 'zoomIn', run: () => scene?.zoom(0.75), path: 'M12 5v14M5 12h14' },
          { key: 'zoomOut', run: () => scene?.zoom(1.33), path: 'M5 12h14' },
          { key: 'reset', run: () => scene?.reset(), path: 'M3 11.5 12 4l9 7.5M5.5 9.5V20h13V9.5M10 20v-5.5h4V20' },
        ] : []"
        :key="action.key"
        type="button"
        class="hidden sm:flex w-10 h-10 items-center justify-center rounded-lg bg-white shadow-sm hover:bg-gray-100 hover:cursor-pointer"
        :class="action.key === 'reset' ? '!flex' : ''"
        :aria-label="t(`calcPlus.view.${action.key}`)"
        :title="t(`calcPlus.view.${action.key}`)"
        @click="action.run()"
      >
        <svg class="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">
          <path :d="action.path" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
      <!-- pasirinkimų juosta: kompiuteryje visada, telefone – tik išdidinus (įprastai ji po vaizdu) -->
      <button
        type="button"
        class="w-10 h-10 items-center justify-center rounded-lg shadow-sm hover:cursor-pointer"
        :class="[expanded ? 'flex' : 'hidden lg:flex', panelOpen ? 'bg-white hover:bg-gray-100' : 'bg-black text-white hover:bg-gray-800']"
        :aria-label="t(panelOpen ? 'calcPlus.view.panelHide' : 'calcPlus.view.panelShow')"
        :title="t(panelOpen ? 'calcPlus.view.panelHide' : 'calcPlus.view.panelShow')"
        :aria-pressed="panelOpen"
        @click="panelOpen = !panelOpen"
      >
        <!-- kompiuteryje juosta dešinėje, telefone – apačioje -->
        <svg class="hidden lg:block w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
          <path d="M14.5 4.5v15" />
          <path :d="panelOpen ? 'M7.5 9.5 10 12l-2.5 2.5' : 'M10.5 9.5 8 12l2.5 2.5'" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <svg class="lg:hidden w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
          <path d="M3.5 14.5h17" />
          <path :d="panelOpen ? 'M9.5 7.5 12 10l2.5-2.5' : 'M9.5 10.5 12 8l2.5 2.5'" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
      <button
        type="button"
        class="flex w-10 h-10 items-center justify-center rounded-lg bg-white shadow-sm hover:bg-gray-100 hover:cursor-pointer"
        :aria-label="t(expanded ? 'calcPlus.view.shrink' : 'calcPlus.view.expand')"
        :title="t(expanded ? 'calcPlus.view.shrink' : 'calcPlus.view.expand')"
        :aria-pressed="expanded"
        @click="expanded = !expanded"
      >
        <svg class="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">
          <path
            :d="expanded ? 'M9 4v5H4M15 20v-5h5M9 9 3 3M15 15l6 6' : 'M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6'"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </div>

    <p v-if="failed" class="absolute bottom-3 left-3 right-3 text-sm text-gray-600 bg-white/90 rounded-lg px-3 py-2">
      {{ t("calcPlus.view.failed") }}
    </p>
  </div>
</template>

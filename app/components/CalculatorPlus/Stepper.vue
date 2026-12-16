<script setup lang="ts">
// Skaičius su „−“ ir „+“ (pvz. sklypo kraštinė metrais). Įvedant galima rašyti ir kablelį; reikšmė pritaikoma
// palikus lauką arba paspaudus Enter (kol rašoma – vaizdas nešokinėja).
const props = withDefaults(defineProps<{ label: string; min: number; max: number; step?: number; unit?: string }>(), {
  step: 0.5,
  unit: "m",
});
const value = defineModel<number>({ required: true });

const text = ref(String(value.value).replace(".", ","));
watch(value, (next) => (text.value = String(next).replace(".", ",")));

const clamp = (next: number) => Math.min(props.max, Math.max(props.min, Math.round(next * 10) / 10));

const commit = () => {
  const parsed = Number(text.value.replace(",", ".").trim());
  if (Number.isFinite(parsed) && parsed > 0) value.value = clamp(parsed);
  text.value = String(value.value).replace(".", ",");
};

const id = useId();
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <label :for="id" class="text-sm font-semibold text-gray-700">{{ label }}</label>
    <div class="flex items-stretch gap-1.5">
      <button
        type="button"
        class="w-11 shrink-0 border-2 border-gray-300 rounded-lg text-xl font-bold hover:border-red-main hover:text-red-main hover:cursor-pointer"
        :aria-label="`${label} −`"
        @click="value = clamp(value - step)"
      >
        −
      </button>
      <div class="relative flex-1 min-w-0">
        <input
          :id="id"
          v-model="text"
          inputmode="decimal"
          class="w-full h-12 pl-3 pr-8 border-2 border-gray-300 rounded-lg text-lg font-semibold text-center focus:border-red-main focus:outline-none"
          @blur="commit"
          @keydown.enter="commit"
        />
        <span class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">{{ unit }}</span>
      </div>
      <button
        type="button"
        class="w-11 shrink-0 border-2 border-gray-300 rounded-lg text-xl font-bold hover:border-red-main hover:text-red-main hover:cursor-pointer"
        :aria-label="`${label} +`"
        @click="value = clamp(value + step)"
      >
        +
      </button>
    </div>
  </div>
</template>

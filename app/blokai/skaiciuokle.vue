<script setup lang="ts">
import type { CalculatorConfig } from "#shared/types/calculator";

// Parinktys (tvorų modeliai, spalvos, vartų pločiai) – iš MTSoft; kaina skaičiuojama ten pat
const { config } = useCalculator();
const { data } = await useFetch<CalculatorConfig>("/api/calculator", { key: "calculator-config" });
config.value = data.value ?? null;
</script>

<template>
  <BaseSection>
    <LazyCalculatorMain v-if="config" />
    <CalculatorUnavailable v-else />
  </BaseSection>
</template>

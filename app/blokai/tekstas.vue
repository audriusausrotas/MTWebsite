<script setup lang="ts">
import type { RichNode } from "../svetaine/tipai";

defineProps<{
  title: string;
  text: RichNode[];
  look: "left" | "center";
  background: string;
  button: string;
  link: string;
  secondButton: string;
  secondLink: string;
}>();
</script>

<template>
  <BaseSection v-if="look === 'center'" :background="background">
    <div class="flex flex-col items-center text-center gap-8 max-w-150 w-full m-auto py-10">
      <h2 v-if="title" class="text-4xl font-medium">{{ title }}</h2>
      <RichText v-if="text.length" :nodes="text" />
      <div v-if="(button && link) || (secondButton && secondLink)" class="flex flex-col sm:flex-row gap-8">
        <BaseArrowButton v-if="button && link" :name="button" :to="link" />
        <BaseArrowButton v-if="secondButton && secondLink" :name="secondButton" :to="secondLink" />
      </div>
    </div>
  </BaseSection>
  <BaseSection v-else :background="background">
    <div class="flex flex-col gap-4 max-w-200">
      <h2 v-if="title" class="text-3xl font-medium">{{ title }}</h2>
      <RichText v-if="text.length" :nodes="text" />
      <BaseLink v-if="button && link" :to="link" class="self-start font-semibold text-red-main hover:underline">
        {{ button }}
      </BaseLink>
      <BaseLink v-if="secondButton && secondLink" :to="secondLink" class="self-start font-semibold text-red-main hover:underline">
        {{ secondButton }}
      </BaseLink>
    </div>
  </BaseSection>
</template>

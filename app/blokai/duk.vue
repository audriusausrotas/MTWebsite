<script setup lang="ts">
import type { RichNode } from "../svetaine/tipai";

const props = defineProps<{ title: string; background: string; items: { question: string; answer: RichNode[] }[] }>();

const plain = (nodes: RichNode[]) =>
  nodes
    .flatMap((node) => node.lines.map((line) => line.map((run) => run.text).join("")))
    .join(" ")
    .trim();

// DUK Google rezultatams (FAQPage)
useHead(() => ({
  script: props.items.length
    ? [
        {
          key: "faq-ld",
          type: "application/ld+json",
          innerHTML: jsonLd({
            "@type": "FAQPage",
            mainEntity: props.items.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: plain(item.answer) },
            })),
          }),
        },
      ]
    : [],
}));
</script>

<template>
  <BaseSection v-if="items.length" :title="title" :background="background">
    <div class="flex flex-col divide-y divide-gray-200 border-y border-gray-200">
      <details v-for="(item, i) in items" :key="i" class="group py-4">
        <summary
          class="flex items-center justify-between gap-4 text-xl font-medium hover:cursor-pointer list-none [&::-webkit-details-marker]:hidden"
        >
          {{ item.question }}
          <img src="/icons/arrowDown.svg" alt="" class="w-4 shrink-0 [filter:var(--icon-filter,none)] transition-transform duration-300 group-open:rotate-180" />
        </summary>
        <RichText :nodes="item.answer" class="pt-4" />
      </details>
    </div>
  </BaseSection>
</template>

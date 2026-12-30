<script setup lang="ts">
// Formatuotas tekstas iš Platformos – be svetimo HTML. prose – ilgas tekstas: išvaizdą duoda „prose“ stiliai (main.css)
import type { RichNode } from "../svetaine/tipai";

defineProps<{ nodes: RichNode[]; prose?: boolean }>();
const tags = { p: "p", h: "h2", h3: "h3", ul: "ul", ol: "ol" } as const;
const styles = {
  p: "whitespace-pre-line",
  h: "text-2xl font-medium pt-2",
  h3: "text-xl font-medium pt-1",
  ul: "list-outside list-disc flex flex-col gap-1 pl-6 marker:text-red-main",
  ol: "list-outside list-decimal flex flex-col gap-1 pl-6",
};
</script>

<template>
  <div :class="prose ? 'prose' : 'flex flex-col gap-4'">
    <template v-for="(node, i) in nodes" :key="i">
      <hr v-if="node.kind === 'hr'" :class="prose ? '' : 'my-4 border-gray-200'" />
      <component :is="tags[node.kind]" v-else :class="prose ? node.kind === 'p' && 'whitespace-pre-line' : styles[node.kind]">
        <template v-if="node.kind === 'ul' || node.kind === 'ol'"
          ><li v-for="(line, j) in node.lines" :key="j"><RichRuns :runs="line" /></li
        ></template>
        <RichRuns v-else :runs="node.lines[0] ?? []" />
      </component>
    </template>
  </div>
</template>

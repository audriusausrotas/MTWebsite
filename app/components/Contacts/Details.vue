<script setup lang="ts">
// Įmonės telefonas, biurų adresai ir el. paštas
const { text, telHref } = useContent();
const mapLink = (address: string) => `https://maps.google.com/?q=${encodeURIComponent(address)}`;

const items = computed<{ icon: string; href: string; label: string; external?: boolean }[]>(() => [
  { icon: "phone", href: telHref.value, label: text("company.phone") },
  ...["office1.address", "office2.address"].flatMap((key) =>
    text(key) ? [{ icon: "location", href: mapLink(text(key)), label: text(key), external: true }] : [],
  ),
  { icon: "email", href: `mailto:${text("company.email")}`, label: text("company.email") },
]);
</script>

<template>
  <div class="flex flex-col gap-8 text-xl w-fit md:w-full md:m-0 m-auto">
    <a
      v-for="item in items"
      :key="item.href"
      :href="item.href"
      :target="item.external ? '_blank' : undefined"
      :rel="item.external ? 'noopener noreferrer' : undefined"
      class="flex gap-4 items-center group"
    >
      <img :src="`/icons/${item.icon}.svg`" alt="" />
      <span class="min-w-0 wrap-anywhere group-hover:border-black border-b-2 border-transparent transition-colors">{{ item.label }}</span>
    </a>
  </div>
</template>

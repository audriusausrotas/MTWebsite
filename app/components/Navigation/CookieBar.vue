<script setup lang="ts">
const { text } = useContent();
const { local } = useLang();
const { asking, restore, choose } = useCookieConsent();
onMounted(restore);

const button = "h-11 flex-1 sm:flex-none px-5 border-2 border-stone-900 font-bold hover:cursor-pointer transition-colors";
</script>

<template>
  <!-- Telefone – virš pokalbių mygtuko, kompiuteryje – kitame kampe nei jis -->
  <section
    v-if="asking"
    :aria-label="$t('cookies.title')"
    class="fixed inset-x-4 bottom-24 sm:left-auto sm:right-5 sm:bottom-5 sm:max-w-md z-50 flex flex-col gap-4 p-5 bg-white text-black border border-gray-300 rounded-lg shadow-xl print:hidden"
  >
    <p class="text-sm">
      <span class="whitespace-pre-line">{{ text("cookies.text") }}</span>
      {{ " " }}<NuxtLink :to="local('/privatumo-politika')" class="font-semibold underline hover:text-red-main">{{ $t("cookies.privacy") }}</NuxtLink>
    </p>
    <div class="flex gap-3">
      <button type="button" :class="[button, 'hover:bg-gray-100']" @click="choose('ne')">{{ $t("cookies.decline") }}</button>
      <button type="button" :class="[button, 'bg-stone-900 text-white hover:bg-black']" @click="choose('taip')">{{ $t("cookies.accept") }}</button>
    </div>
  </section>
</template>

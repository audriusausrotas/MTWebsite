<template>
  <!-- Skelbimas (Platformoje – „Bendri tekstai“); viršuje – vieta fiksuotam meniu -->
  <div v-if="$t('notice.text')" class="pt-20 bg-stone-900 print:hidden">
    <p class="bg-red-main px-4 py-2.5 text-center font-bold whitespace-pre-line text-white">{{ $t("notice.text") }}</p>
  </div>
</template>

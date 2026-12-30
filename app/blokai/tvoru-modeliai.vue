<script setup lang="ts">
const props = defineProps<{ title: string; text: string; category: string }>();

const { local } = useLang();
const { groupsOf } = useFences();
await loadSiteData("fences");
const groups = computed(() => groupsOf(props.category));
</script>

<template>
  <div class="flex flex-col gap-20">
    <BaseSection :title="title">
      <p v-if="text" class="max-w-200 whitespace-pre-line">{{ text }}</p>

      <!-- greitos nuorodos į modelius -->
      <nav v-if="groups.length > 1" :aria-label="$t('fences.models')" class="flex flex-wrap gap-2 justify-center sm:justify-start">
        <a
          v-for="group in groups"
          :key="group.anchor"
          :href="`#${group.anchor}`"
          class="border-2 border-gray-200 px-4 py-2 text-sm font-semibold transition-colors hover:border-red-main hover:text-red-main"
        >
          {{ group.name }}
        </a>
      </nav>
    </BaseSection>

    <BaseSection v-if="groups.length" gap="gap-16">
      <FencesSheetFenceCard v-for="(group, i) in groups" :key="group.fence._id" :group="group" :reverse="i % 2 === 1" />
    </BaseSection>

    <!-- kategorijoje (dar) nėra tinklapyje rodomų tvorų -->
    <BaseSection v-else>
      <div class="bg-gray-100 rounded-lg p-8 md:p-12 flex flex-col gap-6 items-center text-center">
        <h2 class="text-3xl font-medium">{{ $t("fences.empty.title") }}</h2>
        <p class="max-w-150">{{ $t("fences.empty.text") }}</p>
        <BaseButton :to="local('/kontaktai')">{{ $t("fences.constact") }}</BaseButton>
      </div>
    </BaseSection>
  </div>
</template>

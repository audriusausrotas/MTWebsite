<script setup lang="ts">
const { image } = useWebsite();
</script>

<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
    <AboutCard
      :title="$t('about.cards.card1.title')"
      :text="$t('about.cards.card1.text')"
      :url="image('about.card1')"
    />
    <AboutCard
      :title="$t('about.cards.card2.title')"
      :text="$t('about.cards.card2.text')"
      :url="image('about.card2')"
    />
    <AboutCard
      :title="$t('about.cards.card3.title')"
      :text="$t('about.cards.card3.text')"
      :url="image('about.card3')"
    />
    <AboutCard
      :title="$t('about.cards.card4.title')"
      :text="$t('about.cards.card4.text')"
      :url="image('about.card4')"
    />
  </div>
</template>

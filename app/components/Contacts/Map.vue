<script setup lang="ts">
// Biurai – žemėlapis perjungiamas mygtukais; maršruto nuorodos atidaro Google Maps ir Waze programėles.
// „Google“ žemėlapis įkeliamas iškart; įjungus slapukų juostą – tik lankytojui sutikus arba paspaudus mygtuką.
const { text } = useContent();

// Marijampolės biuras – tikslus įmonės taškas žemėlapyje (kitas adresas rodomas pagal paiešką)
const MAIN = "Lauko g. 1, Trakiškių k., Marijampolės sav.";
const LAT = 54.562596;
const LNG = 23.350908;

const offices = computed(() =>
  ["office1", "office2"].flatMap((key) => {
    const address = text(`${key}.address`);
    if (!address) return [];
    const exact = address === MAIN;
    const query = encodeURIComponent(address);
    return [
      {
        key,
        city: text(`${key}.city`),
        address,
        embed: exact
          ? "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2313.3492495316086!2d23.35090847672694!3d54.56259618303032!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46e1333c44313cc1%3A0x696d941962a243c!2sModerni%20tvora!5e0!3m2!1sen!2slt!4v1698226287802!5m2!1sen!2slt"
          : `https://www.google.com/maps?q=${query}&z=15&output=embed`,
        google: `https://www.google.com/maps/dir/?api=1&destination=${exact ? `${LAT},${LNG}` : query}`,
        waze: exact ? `https://waze.com/ul?ll=${LAT},${LNG}&navigate=yes` : `https://waze.com/ul?q=${query}&navigate=yes`,
      },
    ];
  }),
);

const { enabled, allowed } = useCookieConsent();
const clicked = ref(false);
const loaded = computed(() => !enabled.value || allowed.value || clicked.value);

const activeKey = ref("office1");
const office = computed(() => offices.value.find((item) => item.key === activeKey.value) ?? offices.value[0]);
</script>

<template>
  <div v-if="office" class="flex flex-col">
    <div v-if="offices.length > 1" class="grid grid-cols-2">
      <button
        v-for="item in offices"
        :key="item.key"
        type="button"
        :aria-pressed="office.key === item.key"
        class="flex flex-col items-start gap-1 px-4 py-3 text-left border-b-4 transition-colors hover:cursor-pointer"
        :class="office.key === item.key ? 'border-red-main bg-gray-100' : 'border-transparent hover:bg-gray-50'"
        @click="activeKey = item.key"
      >
        <span class="font-semibold" :class="office.key === item.key ? 'text-red-main' : ''">
          {{ item.city }}
        </span>
        <span class="text-sm text-gray-600">{{ item.address }}</span>
      </button>
    </div>
    <div class="relative">
      <iframe
        v-if="loaded"
        :key="office.key"
        :title="`Moderni Tvora – ${office.city}`"
        :src="office.embed"
        width="100%"
        height="400"
        style="border: 0"
        :allowfullscreen="true"
        loading="lazy"
        referrerpolicy="strict-origin-when-cross-origin"
      ></iframe>
      <div v-else class="h-[400px] flex flex-col items-center justify-center gap-4 px-4 pb-16 text-center bg-gray-100">
        <p class="font-semibold">{{ office.address }}</p>
        <BaseButton type="button" @click="clicked = true">{{ $t("map.show") }}</BaseButton>
      </div>
      <div class="absolute bottom-6 right-4 flex flex-wrap justify-end gap-2">
        <a
          :href="office.google"
          target="_blank"
          rel="noopener noreferrer"
          class="h-10 px-4 flex items-center rounded-md bg-white text-sm font-semibold shadow-lg hover:text-red-main transition-colors"
        >
          {{ $t("map.google") }}
        </a>
        <a
          :href="office.waze"
          target="_blank"
          rel="noopener noreferrer"
          class="h-10 px-4 flex items-center rounded-md bg-white text-sm font-semibold shadow-lg hover:text-red-main transition-colors"
        >
          {{ $t("map.waze") }}
        </a>
      </div>
    </div>
  </div>
</template>

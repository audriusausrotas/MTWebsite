<script setup lang="ts">
import type { EstimateRequest } from "#shared/types/calculator";

// „Skaičiuoklė plus“: užklausa vadybininkui – kaip paprastos skaičiuoklės (Calculator/Request.vue): lankytojo kontaktai
// ir pageidavimas keliauja į MTSoft „Užklausas“ (meta-gateway /web/calculations) su pasirinkimais; MTSoft prisega tą pačią
// sąmatą. Papildomai – sklypo eilutės ir nuoroda, kuri atidaro šią skaičiuoklę su tais pačiais pasirinkimais (3D, planas).
// Nuoroda – atskira eilutė, jei telpa (iki 200 simbolių), kitaip pridedama komentaro gale.
const props = defineProps<{
  // pasirinkimų eilutės užklausos laukams
  fields: { label: string; values: string[] }[];
  // sąmatos kaina su PVM, kurią matė lankytojas
  price: number | null;
  // MTSoft /api/webEstimate pasirinkimai
  calculator: EstimateRequest | null;
  // nuoroda į skaičiuoklę su pasirinkimais
  link: string;
}>();

const LINK_IN_FIELDS = 200;
const MAX_COMMENT = 3000;

const open = defineModel<boolean>({ required: true });

const { t } = useI18n();
const localePath = useLocalePath();
const { gatewayBase } = useRuntimeConfig().public;

const TYPES = ["measure", "clarify", "accept"] as const;

const form = reactive({
  type: "measure" as (typeof TYPES)[number],
  name: "",
  phone: "",
  email: "",
  city: "",
  comment: "",
  consent: false,
  // paslėptas laukas robotams: žmogus jo nemato ir nepildo
  website: "",
});

const linkFits = computed(() => props.link.length <= LINK_IN_FIELDS);
// kai nuoroda dedama į komentarą – lankytojo komentaras trumpesnis
const commentMax = computed(() => (linkFits.value ? MAX_COMMENT : Math.max(500, MAX_COMMENT - props.link.length - 60)));

const sending = ref(false);
const error = ref("");
const done = ref(false);
const number = ref("");

const close = () => {
  if (sending.value) return;
  open.value = false;
  // kitą kartą atidarius – vėl forma
  if (done.value) {
    done.value = false;
    number.value = "";
  }
};

const submit = async () => {
  error.value = "";
  if (!form.phone.trim() && !form.email.trim()) return (error.value = t("calc.request.errorContact"));
  if (!form.consent) return (error.value = t("calc.request.errorConsent"));
  if (!props.calculator) return (error.value = t("calc.request.error"));

  // robotas užpildė paslėptą lauką – apsimetama, kad išsiųsta
  if (form.website) return (done.value = true);

  sending.value = true;
  try {
    const response = await $fetch<{ data?: { estimate?: string | null } }>(`${gatewayBase}/web/calculations`, {
      method: "POST",
      body: {
        data: {
          calculator: props.calculator,
          summary: linkFits.value ? [...props.fields, { label: t("calcPlus.share.linkLabel"), values: [props.link] }] : props.fields,
          request: form.type,
          price: props.price,
          customer: {
            first_name: form.name.trim(),
            phone: form.phone.trim(),
            email: form.email.trim(),
            city: form.city.trim(),
            comment: linkFits.value
              ? form.comment.trim()
              : [form.comment.trim(), `${t("calcPlus.share.linkLabel")}: ${props.link}`].filter(Boolean).join("\n\n"),
          },
        },
      },
    });
    number.value = response?.data?.estimate || "";
    done.value = true;
  } catch (cause) {
    const failure = cause as { status?: number; data?: { errors?: Record<string, string[]> } };
    const messages = Object.values(failure.data?.errors ?? {}).flat();
    error.value =
      failure.status === 429
        ? t("calc.request.errorTooMany")
        : failure.status === 422 && messages.length
          ? [...new Set(messages)].join(" ")
          : t("calc.request.error");
  } finally {
    sending.value = false;
  }
};

const onKey = (event: KeyboardEvent) => {
  if (event.key === "Escape") close();
};

onMounted(() => window.addEventListener("keydown", onKey));
onBeforeUnmount(() => window.removeEventListener("keydown", onKey));

const inputClass = "h-12 w-full px-4 border-2 border-gray-300 bg-white focus:outline-none focus:border-red-main";
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-[60] flex items-start sm:items-center justify-center overflow-y-auto bg-black/60 p-4"
      @click.self="close"
    >
      <div
        role="dialog"
        aria-modal="true"
        :aria-label="$t('calc.request.title')"
        class="relative w-full max-w-xl my-auto flex flex-col gap-5 p-6 sm:p-8 bg-white rounded-lg shadow-xl"
      >
        <button
          type="button"
          class="absolute top-3 right-3 w-10 h-10 text-2xl leading-none text-gray-500 hover:text-black hover:cursor-pointer"
          :aria-label="$t('calc.request.close')"
          @click="close"
        >
          ×
        </button>

        <template v-if="done">
          <h2 class="text-2xl font-bold">{{ $t("calc.request.doneTitle") }}</h2>
          <p>{{ $t("calc.request.doneText") }}</p>
          <p v-if="number" class="font-bold">{{ $t("calc.request.doneNumber", { number }) }}</p>
          <BaseButton width="w-full" @click="close">{{ $t("calc.request.close") }}</BaseButton>
        </template>

        <form v-else class="flex flex-col gap-5" novalidate @submit.prevent="submit">
          <div class="flex flex-col gap-2 pr-8">
            <h2 class="text-2xl font-bold">{{ $t("calc.request.title") }}</h2>
            <p class="text-gray-600">{{ $t("calc.request.intro") }}</p>
          </div>

          <fieldset class="flex flex-col gap-2">
            <legend class="font-medium mb-2">{{ $t("calc.request.want") }}</legend>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                v-for="type in TYPES"
                :key="type"
                type="button"
                :aria-pressed="form.type === type"
                class="min-h-12 px-2 py-2 border-2 text-sm font-bold leading-tight transition-colors hover:cursor-pointer"
                :class="
                  form.type === type
                    ? 'border-red-main bg-red-main text-white'
                    : 'border-gray-300 bg-white hover:border-red-main hover:text-red-main'
                "
                @click="form.type = type"
              >
                {{ $t(`calc.request.${type}`) }}
              </button>
            </div>
          </fieldset>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label class="flex flex-col gap-1 text-sm font-medium">
              {{ $t("calc.request.name") }}
              <input v-model="form.name" type="text" autocomplete="name" maxlength="100" :class="inputClass" />
            </label>
            <label class="flex flex-col gap-1 text-sm font-medium">
              {{ $t("calc.request.city") }}
              <input v-model="form.city" type="text" autocomplete="street-address" maxlength="100" :class="inputClass" />
            </label>
            <label class="flex flex-col gap-1 text-sm font-medium">
              {{ $t("calc.request.phone") }}
              <input v-model="form.phone" type="tel" autocomplete="tel" maxlength="40" :class="inputClass" />
            </label>
            <label class="flex flex-col gap-1 text-sm font-medium">
              {{ $t("calc.request.email") }}
              <input v-model="form.email" type="email" autocomplete="email" maxlength="120" :class="inputClass" />
            </label>
          </div>
          <p class="text-sm text-gray-600 -mt-3">{{ $t("calc.request.contactHint") }}</p>

          <label class="flex flex-col gap-1 text-sm font-medium">
            {{ $t("calc.request.comment") }}
            <textarea
              v-model="form.comment"
              rows="3"
              :maxlength="commentMax"
              class="w-full px-4 py-3 border-2 border-gray-300 bg-white focus:outline-none focus:border-red-main"
            ></textarea>
          </label>

          <!-- robotams: žmogui nematomas laukas -->
          <input v-model="form.website" type="text" name="website" tabindex="-1" autocomplete="off" class="hidden" aria-hidden="true" />

          <label class="flex items-start gap-3 text-sm">
            <input v-model="form.consent" type="checkbox" class="mt-1 w-4 h-4 accent-red-main" />
            <span>
              {{ $t("calc.request.consent") }}
              <NuxtLink :to="localePath('/privatumo-politika')" target="_blank" class="text-red-main font-semibold hover:underline">
                {{ $t("calc.request.privacy") }}
              </NuxtLink>
            </span>
          </label>

          <p v-if="error" class="font-medium text-red-main" role="alert">{{ error }}</p>

          <BaseButton width="w-full" :disabled="sending">
            {{ sending ? $t("calc.request.sending") : $t("calc.request.send") }}
          </BaseButton>
        </form>
      </div>
    </div>
  </Teleport>
</template>

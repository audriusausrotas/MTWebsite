<script setup lang="ts">
import { bounds as boundsOf, edgeOf, housePlacement, STREET, type PlotPoint } from "~/lib/plusGeometry";
import { CORNER_RANGE, POST_SPACING, sideLetter, type PlacedOpening } from "~/composables/usePlusCalculator";

// Planas iš viršaus (SVG, metrais): gatvė apačioje (A kraštinė), veja, namas, tvoros kraštinės su stulpais.
// Kraštinės spalva – kuriai tvorai ji priklauso; brūkšninė – be tvoros. Paspaudus kraštinę ar jos etiketę –
// tvora joje įjungiama ar išjungiama. Vartai, varteliai ir pašto konsolė rodomi plano ženklais; juos galima
// tempti išilgai kraštinės (pele ar pirštu). Laisvos formos sklype tempiami ir kampai, o „+“ kraštinės viduryje
// ją padalina (atsiranda naujas kampas).
const { t, locale } = useI18n();
const { corners, sceneData, toggleSide, plus, placedOn, moveOpening, fenceOfSide, isSegmentFence, moveCorner, splitSide, shapeValid } =
  usePlusCalculator();

const meters = (value: number) =>
  new Intl.NumberFormat(locale.value === "en" ? "en-GB" : "lt-LT", { maximumFractionDigits: 1 }).format(value);

const bounds = computed(() => boundsOf(corners.value));
const free = computed(() => plus.value.plot.shape === "free");

// vienetas – maždaug 1/40 didžiausio matmens (etiketėms, linijoms)
const unit = computed(() => Math.max(bounds.value.maxX - bounds.value.minX, bounds.value.maxZ - bounds.value.minZ) / 40);

// Rodoma sritis: sklypas ir dalis gatvės. Tempiant kampą sritis nekinta (kitaip vaizdas „bėgtų“ iš po piršto).
const frozen = ref<string | null>(null);
const viewBox = computed(() => {
  if (frozen.value) return frozen.value;
  const { a, b, normal } = edgeOf(corners.value, 0);
  const reach = STREET.roadTo * 0.6;
  const all: PlotPoint[] = [...corners.value, [a[0] + normal[0] * reach, a[1] + normal[1] * reach], [b[0] + normal[0] * reach, b[1] + normal[1] * reach]];
  const { minX, maxX, minZ, maxZ } = boundsOf(all);
  const margin = unit.value * 7.5;
  return `${minX - margin} ${minZ - margin} ${maxX - minX + margin * 2} ${maxZ - minZ + margin * 2}`;
});

const polygon = computed(() => corners.value.map(([x, z]) => `${x},${z}`).join(" "));

type Point = [number, number];

// kraštinės kryptis ir išorinė normalė
const frameOf = (index: number) => {
  const edge = edgeOf(corners.value, index);
  const { a, dir, normal } = edge;
  // taškas kraštinėje: t metrų nuo pradžios, offset – į išorę
  const at = (t: number, offset = 0): Point => [a[0] + dir[0] * t + normal[0] * offset, a[1] + dir[1] * t + normal[1] * offset];
  return { ...edge, at };
};

const sides = computed(() =>
  corners.value.map((_, index) => {
    const { a, b, length, normal, mid, at } = frameOf(index);
    const openings = placedOn(index).filter((entry) => entry.active);

    // tvoros atkarpos tarp angų ir stulpai jose (kas ≤ 2,5 m)
    const runs: [number, number][] = [];
    let cursor = 0;
    openings.forEach((entry) => {
      if (entry.start - cursor > 0.05) runs.push([cursor, entry.start]);
      cursor = Math.max(cursor, entry.end);
    });
    if (length - cursor > 0.05) runs.push([cursor, length]);
    const posts = runs.flatMap(([from, to]) => {
      const spans = Math.max(1, Math.ceil((to - from) / POST_SPACING - 1e-6));
      return Array.from({ length: spans + 1 }, (_, k) => at(from + ((to - from) * k) / spans));
    });

    const out = unit.value * (index === 0 ? 2.2 : 2.6);
    // „+“ – kraštinės padalinimas (kiemo pusėje, kad neuždengtų etiketės)
    // vieta – ilgiausios laisvos (be vartų) atkarpos vidurys, kad neuždengtų vartų ženklų
    const longest = runs.reduce<[number, number] | null>((best, run) => (!best || run[1] - run[0] > best[1] - best[0] ? run : best), null);
    const splitAt = longest && longest[1] - longest[0] >= 1 ? (longest[0] + longest[1]) / 2 : length / 2;
    const split = free.value && length >= 1.5 ? at(splitAt, -Math.max(unit.value * 2.2, handle.value.plus * 1.6)) : null;
    return {
      index,
      a,
      b,
      mark: sceneData.value.sides[index]?.mark ?? null,
      runs: runs.map(([from, to]) => [at(from), at(to)] as [Point, Point]),
      posts,
      label: { x: mid[0] + normal[0] * out, y: mid[1] + normal[1] * out },
      text: `${sideLetter(index)} ${meters(length)} m`,
      split,
      splitAt,
    };
  }),
);

// ---------- angų ženklai

const kindOf = (entry: PlacedOpening) => {
  const { opening } = entry;
  if (opening.kind !== "gate") return opening.kind;
  return isSegmentFence(fenceOfSide(opening.side)) ? "swing" : opening.style;
};

// Varčia (atidaryta 60° į kiemą) ir jos lankas: vyris taške `hinge`, uždaryta varčia eina link `toward`
const leafPath = (hinge: Point, toward: Point, inward: Point) => {
  const length = Math.hypot(toward[0] - hinge[0], toward[1] - hinge[1]);
  const along: Point = [(toward[0] - hinge[0]) / length, (toward[1] - hinge[1]) / length];
  const angle = Math.PI / 3;
  const open: Point = [
    hinge[0] + (along[0] * Math.cos(angle) + inward[0] * Math.sin(angle)) * length,
    hinge[1] + (along[1] * Math.cos(angle) + inward[1] * Math.sin(angle)) * length,
  ];
  // lanko kryptis: nuo atidarytos padėties iki uždarytos
  const cross = (open[0] - hinge[0]) * (toward[1] - hinge[1]) - (open[1] - hinge[1]) * (toward[0] - hinge[0]);
  return {
    leaf: `M ${hinge[0]} ${hinge[1]} L ${open[0]} ${open[1]}`,
    arc: `M ${open[0]} ${open[1]} A ${length} ${length} 0 0 ${cross > 0 ? 1 : 0} ${toward[0]} ${toward[1]}`,
  };
};

const openings = computed(() =>
  sides.value.flatMap((side) => {
    if (!side.mark) return [];
    const { at, normal, dir } = frameOf(side.index);
    const inward: Point = [-normal[0], -normal[1]];
    return placedOn(side.index)
      .filter((entry) => entry.active)
      .map((entry) => {
        const kind = kindOf(entry);
        const width = entry.end - entry.start;
        const p0 = at(entry.start);
        const p1 = at(entry.end);
        const middle = at((entry.start + entry.end) / 2);
        const leaves =
          kind === "swing"
            ? [leafPath(p0, middle, inward), leafPath(p1, middle, inward)]
            : kind === "wicket"
              ? [leafPath(p0, p1, inward)]
              : [];
        // stumdomi: atitraukimo vieta kiemo pusėje ir rodyklė
        let slide: { zone: string; arrow: string } | null = null;
        if (kind === "sliding") {
          const right = entry.opening.direction === "right";
          const inset = -unit.value * 0.9;
          const zoneFrom = at(right ? entry.end : entry.start - width, inset);
          const zoneTo = at(right ? entry.end + width : entry.start, inset);
          const tip = at(right ? entry.end + width * 0.6 : entry.start - width * 0.6, inset * 2.2);
          const tail = at(right ? entry.start + width * 0.4 : entry.end - width * 0.4, inset * 2.2);
          const head = unit.value * 0.9;
          const sign = right ? 1 : -1;
          const back: Point = [tip[0] - dir[0] * head * sign, tip[1] - dir[1] * head * sign];
          const wing = (side: number): Point => [back[0] + normal[0] * head * 0.6 * side, back[1] + normal[1] * head * 0.6 * side];
          const [w1, w2] = [wing(1), wing(-1)];
          slide = {
            zone: `M ${zoneFrom[0]} ${zoneFrom[1]} L ${zoneTo[0]} ${zoneTo[1]}`,
            arrow: `M ${tail[0]} ${tail[1]} L ${tip[0]} ${tip[1]} M ${w1[0]} ${w1[1]} L ${tip[0]} ${tip[1]} L ${w2[0]} ${w2[1]}`,
          };
        }
        // konsolė: stačiakampis tvoros linijoje
        const box =
          kind === "console"
            ? [at(entry.start, 0.1), at(entry.end, 0.1), at(entry.end, -0.1), at(entry.start, -0.1)].map((p) => p.join(",")).join(" ")
            : "";
        return {
          entry,
          kind,
          line: `M ${p0[0]} ${p0[1]} L ${p1[0]} ${p1[1]}`,
          posts: kind === "console" ? [] : [p0, p1],
          leaves,
          slide,
          box,
          short: entry.shortRetraction || entry.overlap,
        };
      });
  }),
);

// ---------- tempimas išilgai kraštinės

const svg = ref<SVGSVGElement | null>(null);
let drag: { id: number; side: number; grab: number } | null = null;

const pointOf = (event: PointerEvent): Point | null => {
  const matrix = svg.value?.getScreenCTM();
  if (!matrix) return null;
  const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
  return [point.x, point.y];
};

const along = (side: number, event: PointerEvent) => {
  const point = pointOf(event);
  if (!point) return 0;
  const { a, dir } = frameOf(side);
  return (point[0] - a[0]) * dir[0] + (point[1] - a[1]) * dir[1];
};

const startDrag = (event: PointerEvent, entry: PlacedOpening) => {
  event.stopPropagation();
  (event.currentTarget as Element).setPointerCapture?.(event.pointerId);
  drag = { id: entry.opening.id, side: entry.opening.side, grab: along(entry.opening.side, event) - entry.start };
};

const moveDrag = (event: PointerEvent) => {
  if (!drag) return;
  moveOpening(drag.id, along(drag.side, event) - drag.grab);
};

const endDrag = () => {
  drag = null;
};

// ---------- kampų tempimas (laisva forma)

let cornerDrag: { index: number; grab: Point } | null = null;

const startCorner = (event: PointerEvent, index: number) => {
  event.stopPropagation();
  const point = pointOf(event);
  const corner = corners.value[index];
  if (!point || !corner) return;
  (event.currentTarget as Element).setPointerCapture?.(event.pointerId);
  frozen.value = viewBox.value;
  cornerDrag = { index, grab: [point[0] - corner[0], point[1] - corner[1]] };
};

const moveCornerDrag = (event: PointerEvent) => {
  if (!cornerDrag) return;
  const point = pointOf(event);
  if (point) moveCorner(cornerDrag.index, point[0] - cornerDrag.grab[0], point[1] - cornerDrag.grab[1]);
};

const endCorner = () => {
  cornerDrag = null;
  frozen.value = null;
};

const canSplit = computed(() => corners.value.length < CORNER_RANGE.max);

// Metrai viename ekrano taške – kad kampų ir „+“ ženklai telefone būtų pakankamai dideli pirštui
const pixels = ref(0);
let observer: ResizeObserver | null = null;
onMounted(() => {
  if (!svg.value) return;
  observer = new ResizeObserver(() => {
    const rect = svg.value?.getBoundingClientRect();
    pixels.value = rect ? Math.min(rect.width, rect.height * 1.6) : 0;
  });
  observer.observe(svg.value);
});
onBeforeUnmount(() => observer?.disconnect());
const perPixel = computed(() => {
  const width = Number(viewBox.value.split(" ")[2]);
  return pixels.value > 0 ? width / pixels.value : 0;
});
const handle = computed(() => ({
  hit: Math.max(unit.value * 2, perPixel.value * 22),
  dot: Math.max(unit.value * 0.9, perPixel.value * 8),
  plus: Math.max(unit.value * 1.05, perPixel.value * 12),
}));

// ---------- gatvė išilgai A kraštinės

const street = computed(() => {
  const { a, dir, normal, length } = edgeOf(corners.value, 0);
  // vietinė sistema: x – išilgai A, y – į gatvę
  const flip = normal[0] * -dir[1] + normal[1] * dir[0] > 0 ? 1 : -1;
  const angle = (Math.atan2(dir[1], dir[0]) * 180) / Math.PI;
  const middle = (STREET.curbTo + STREET.roadTo * 0.75) / 2;
  const label: Point = [a[0] + dir[0] * (length / 2) + normal[0] * middle, a[1] + dir[1] * (length / 2) + normal[1] * middle];
  // užrašas visada skaitomas (ne aukštyn kojom)
  let textAngle = angle;
  if (textAngle > 90) textAngle -= 180;
  if (textAngle <= -90) textAngle += 180;
  return { transform: `translate(${a[0]} ${a[1]}) rotate(${angle}) scale(1 ${flip})`, length, label, textAngle };
});

const house = computed(() => (plus.value.house ? housePlacement(corners.value) : null));
</script>

<template>
  <svg ref="svg" :viewBox="viewBox" class="w-full h-full bg-[#eef0f1]" role="img" :aria-label="t('calcPlus.view.plan')">
    <!-- gatvė -->
    <g :transform="street.transform">
      <rect :x="-200" :y="STREET.sidewalkFrom" :width="street.length + 400" :height="STREET.sidewalkTo - STREET.sidewalkFrom" fill="#d9d9d6" />
      <rect :x="-200" :y="STREET.curbTo" :width="street.length + 400" :height="STREET.roadTo - STREET.curbTo" fill="#b3b6ba" />
    </g>
    <text
      :transform="`translate(${street.label[0]} ${street.label[1]}) rotate(${street.textAngle})`"
      :font-size="unit * 1.3"
      text-anchor="middle"
      dominant-baseline="middle"
      fill="#ffffff"
      font-weight="700"
      letter-spacing="0.1em"
    >
      {{ t("calcPlus.view.street").toUpperCase() }}
    </text>

    <!-- veja (netinkama forma – rausva) -->
    <polygon :points="polygon" :fill="shapeValid ? '#d3ddc6' : '#f3d2d2'" />

    <!-- namas -->
    <g v-if="house">
      <rect
        :x="house.cx - house.width / 2"
        :y="house.cz - house.depth / 2"
        :width="house.width"
        :height="house.depth"
        fill="#ffffff"
        stroke="#9ca3af"
        :stroke-width="unit * 0.12"
      />
      <line
        :x1="house.cx - house.width / 2"
        :y1="house.cz"
        :x2="house.cx + house.width / 2"
        :y2="house.cz"
        stroke="#9ca3af"
        :stroke-width="unit * 0.12"
      />
    </g>

    <!-- kraštinės -->
    <g v-for="side in sides" :key="side.index" class="cursor-pointer" @click="toggleSide(side.index)">
      <!-- platus nematomas plotas paspaudimui -->
      <line :x1="side.a[0]" :y1="side.a[1]" :x2="side.b[0]" :y2="side.b[1]" stroke="transparent" :stroke-width="unit * 2.5" />
      <template v-if="side.mark">
        <line
          v-for="(run, k) in side.runs"
          :key="`run${k}`"
          :x1="run[0][0]"
          :y1="run[0][1]"
          :x2="run[1][0]"
          :y2="run[1][1]"
          :stroke="side.mark"
          :stroke-width="unit * 0.45"
          stroke-linecap="round"
        />
        <rect
          v-for="(post, k) in side.posts"
          :key="k"
          :x="post[0] - unit * 0.3"
          :y="post[1] - unit * 0.3"
          :width="unit * 0.6"
          :height="unit * 0.6"
          fill="#1f2937"
        />
      </template>
      <line
        v-else
        :x1="side.a[0]"
        :y1="side.a[1]"
        :x2="side.b[0]"
        :y2="side.b[1]"
        stroke="#9ca3af"
        :stroke-width="unit * 0.2"
        :stroke-dasharray="`${unit * 0.8} ${unit * 0.6}`"
        stroke-linecap="round"
      />
      <g :transform="`translate(${side.label.x} ${side.label.y})`">
        <rect
          :x="-unit * 3.4"
          :y="-unit * 1.1"
          :width="unit * 6.8"
          :height="unit * 2.2"
          :rx="unit * 0.5"
          fill="#ffffff"
          :stroke="side.mark ?? '#9ca3af'"
          :stroke-width="unit * 0.18"
          :stroke-dasharray="side.mark ? undefined : `${unit * 0.5} ${unit * 0.35}`"
        />
        <text :font-size="unit * 1.15" text-anchor="middle" dominant-baseline="central" font-weight="700" :fill="side.mark ? '#111827' : '#6b7280'">
          {{ side.text }}
        </text>
      </g>
    </g>

    <!-- laisva forma: kraštinių dalinimas ir tempiami kampai -->
    <template v-if="free">
      <template v-if="canSplit">
        <g
          v-for="side in sides.filter((item) => item.split)"
          :key="`split${side.index}`"
          class="cursor-pointer"
          role="button"
          :aria-label="t('calcPlus.plot.splitAria', { side: sideLetter(side.index) })"
          @click.stop="splitSide(side.index, side.splitAt)"
        >
          <circle :cx="side.split![0]" :cy="side.split![1]" :r="handle.plus" fill="#ffffff" stroke="#6b7280" :stroke-width="handle.plus * 0.12" />
          <path
            :d="`M ${side.split![0] - handle.plus * 0.52} ${side.split![1]} h ${handle.plus * 1.04} M ${side.split![0]} ${side.split![1] - handle.plus * 0.52} v ${handle.plus * 1.04}`"
            stroke="#111827"
            :stroke-width="handle.plus * 0.19"
            stroke-linecap="round"
          />
        </g>
      </template>
      <g
        v-for="(corner, index) in corners"
        :key="`corner${index}`"
        class="cursor-move"
        style="touch-action: none"
        @pointerdown="startCorner($event, index)"
        @pointermove="moveCornerDrag"
        @pointerup="endCorner"
        @pointercancel="endCorner"
        @click.stop
      >
        <circle :cx="corner[0]" :cy="corner[1]" :r="handle.hit" fill="transparent" />
        <circle :cx="corner[0]" :cy="corner[1]" :r="handle.dot" fill="#df0914" stroke="#ffffff" :stroke-width="handle.dot * 0.28" />
      </g>
    </template>

    <!-- vartai, varteliai, pašto konsolė: tempiami išilgai kraštinės -->
    <g
      v-for="item in openings"
      :key="item.entry.opening.id"
      class="cursor-grab active:cursor-grabbing"
      style="touch-action: none"
      @pointerdown="startDrag($event, item.entry)"
      @pointermove="moveDrag"
      @pointerup="endDrag"
      @pointercancel="endDrag"
      @click.stop
    >
      <!-- platus nematomas plotas paėmimui -->
      <path :d="item.line" stroke="transparent" :stroke-width="unit * 3" />
      <template v-if="item.slide">
        <path :d="item.slide.zone" :stroke="item.short ? '#df0914' : '#6b7280'" :stroke-width="unit * 0.25" :stroke-dasharray="`${unit * 0.5} ${unit * 0.4}`" fill="none" />
        <path :d="item.slide.arrow" stroke="#111827" :stroke-width="unit * 0.22" fill="none" stroke-linecap="round" stroke-linejoin="round" />
      </template>
      <path v-if="item.kind !== 'console'" :d="item.line" :stroke="item.kind === 'sliding' ? '#111827' : '#ffffff'" :stroke-width="unit * (item.kind === 'sliding' ? 0.55 : 0.3)" />
      <template v-for="(leaf, k) in item.leaves" :key="k">
        <path :d="leaf.arc" stroke="#6b7280" :stroke-width="unit * 0.15" :stroke-dasharray="`${unit * 0.4} ${unit * 0.3}`" fill="none" />
        <path :d="leaf.leaf" stroke="#111827" :stroke-width="unit * 0.35" stroke-linecap="round" fill="none" />
      </template>
      <polygon v-if="item.box" :points="item.box" fill="#1f2937" :stroke="item.short ? '#df0914' : '#ffffff'" :stroke-width="unit * 0.12" />
      <rect
        v-for="(post, k) in item.posts"
        :key="`p${k}`"
        :x="post[0] - unit * 0.42"
        :y="post[1] - unit * 0.42"
        :width="unit * 0.84"
        :height="unit * 0.84"
        :fill="item.short ? '#df0914' : '#111827'"
      />
    </g>
  </svg>
</template>

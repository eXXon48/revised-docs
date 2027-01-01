<template>
  <div ref="box" class="cmap" :class="{ grab, alone }">
    <svg :width="w" :height="h" role="img" :aria-label="`World map of live traffic.${same}`"
      @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up" @pointerleave="tip = null" @wheel="wheel" @click="click">
      <g :transform="`translate(${ox} ${oy}) scale(${k})`">
        <path v-for="s in shapes" :key="s.key" :d="s.d" :data-key="s.key" :class="[s.level, { off: s.off }]" />
        <path v-for="s in shapes.filter(s => lit(s.key))" :key="'on' + s.key" :d="s.d" class="sel" />
      </g>
      <g v-for="p in points" :key="p.key" :data-key="p.key" :transform="`translate(${ox + p.x * k} ${oy + p.y * k})`" class="pt">
        <circle :r="dot + 7" fill="transparent" />
        <circle :r="dot" :class="[p.level, { sel: lit(p.key) }]" />
      </g>
    </svg>
    <div v-if="tip" class="ctip" :style="{ left: `${tip.x}px`, top: `${tip.y}px` }"><b>{{ tip.title }}</b><br>{{ tip.text }}</div>
    <p v-if="failed" class="cfail">The map could not be loaded.{{ same }}</p>
    <div class="tzoom">
      <button type="button" aria-label="Zoom in" @click="zoom(1.6)">+</button>
      <button type="button" aria-label="Zoom out" @click="zoom(1 / 1.6)">−</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue';
import { COVERAGE, NOT_OFFERED, countryOfShape, levelOf, project, shapeLevel, type Level } from './coverage';

type Shape = { key: string; d: string; level: Level; off: boolean };
const props = defineProps<{ selected: string; /** in a frame of another page, with nothing else around it */ alone?: boolean }>();
const same = props.alone ? '' : ' The tables below have the same content.';
const emit = defineEmits<{ select: [key: string]; loaded: [keys: string[]] }>();

const TEXT: Record<Level, string> = { jams: 'Jams on the map', signs: 'Reports and roadworks', radio: 'Traffic by radio', none: 'Maps only' };
const box = ref<HTMLElement>(), shapes = shallowRef<Shape[]>([]), failed = ref(false), grab = ref(false);
const tip = ref<{ x: number; y: number; title: string; text: string } | null>(null);
// grid of the shapes to pixels: x = ox + gx * k
const w = ref(0), h = ref(0), k = ref(0.1), ox = ref(0), oy = ref(0);
const dot = computed(() => Math.min(6, Math.max(2.5, k.value * 11)));
const points = COVERAGE.flatMap(c => c.places.flatMap((p) => {
  if (!Array.isArray(p.at)) return [];
  const [x, y] = project(...p.at);
  return [{ key: `${c.name}/${p.name}`, x, y, level: levelOf(p) }];
}));
const title = (key: string) => key.split('/').reverse().join(', ');
// a country lights up with all its parts
const lit = (key: string) => key === props.selected || (!props.selected.includes('/') && countryOfShape(key) === props.selected);

type Area = [x0: number, y0: number, x1: number, y1: number];
function show([x0, y0, x1, y1]: Area) {
  k.value = Math.min(6, Math.min(w.value / (x1 - x0), h.value / (y1 - y0)));
  ox.value = w.value / 2 - ((x0 + x1) / 2) * k.value;
  oy.value = h.value / 2 - ((y0 + y1) / 2) * k.value;
}
const area = (south: number, west: number, north: number, east: number): Area => {
  const [x0, y0] = project(north, west), [x1, y1] = project(south, east);
  return [x0, y0, x1, y1];
};
const REGIONS = { World: area(-50, -165, 73, 179), Europe: area(35, -11, 66, 33), Americas: area(-40, -135, 60, -34), 'Asia and Pacific': area(-47, 95, 46, 179) };
function region(name: keyof typeof REGIONS) { show(REGIONS[name]); }
/** The largest piece of each shape of a country, or the surroundings of a place. */
function find(key: string) {
  const p = points.find(p => p.key === key);
  if (p) return show([p.x - 120, p.y - 80, p.x + 120, p.y + 80]);
  const own = shapes.value.filter(s => s.key === key || s.key.startsWith(`${key}/`));
  if (!own.length) return;
  let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];
  for (const s of own) {
    // the first piece is the largest: "Mx yldx dy dx dy ...z"
    const n = s.d.slice(1, s.d.indexOf('z')).replace('l', ' ').replace(/-/g, ' -').trim().split(/ +/).map(Number);
    for (let i = 0, x = 0, y = 0; i < n.length; i += 2) {
      x += n[i]; y += n[i + 1];
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
  }
  const pad = 0.4 * Math.max(x1 - x0, y1 - y0) + 15;
  show([x0 - pad, y0 - pad, x1 + pad, y1 + pad]);
}
defineExpose({ region, find });

function zoom(by: number, cx = w.value / 2, cy = h.value / 2) {
  const to = Math.min(6, Math.max(w.value / 11000, k.value * by));
  ox.value = cx - ((cx - ox.value) * to) / k.value;
  oy.value = cy - ((cy - oy.value) * to) / k.value;
  k.value = to;
}
function wheel(e: WheelEvent) {
  // in a frame the plain wheel scrolls the page around it
  if (props.alone && !e.ctrlKey && !e.metaKey) return;
  // some browsers count in lines; at the ends of the zoom the page scrolls on
  const was = k.value, by = e.deltaY * (e.deltaMode ? 33 : 1);
  zoom(Math.exp(-Math.max(-200, Math.min(200, by)) / 300), ...at(e));
  if (k.value !== was) e.preventDefault();
}
const fingers = new Map<number, [number, number]>();
let moved = 0;
const at = (e: MouseEvent): [number, number] => { const r = box.value!.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
function down(e: PointerEvent) {
  if (!fingers.size) moved = 0;
  fingers.set(e.pointerId, at(e));
}
function move(e: PointerEvent) {
  const now = at(e), was = fingers.get(e.pointerId);
  if (!was) {
    const key = e.pointerType === 'mouse' && keyOf(e);
    tell(key || '', now);
    return;
  }
  tip.value = null;
  const others = [...fingers].filter(([id]) => id !== e.pointerId).map(([, p]) => p);
  if (others.length) {
    const [x, y] = others[0], by = Math.hypot(now[0] - x, now[1] - y) / Math.max(1, Math.hypot(was[0] - x, was[1] - y));
    zoom(by, x, y);
    moved = 99;
  } else {
    ox.value += now[0] - was[0];
    oy.value += now[1] - was[1];
    moved += Math.hypot(now[0] - was[0], now[1] - was[1]);
  }
  fingers.set(e.pointerId, now);
  // only now: a captured pointer would send its click to the svg instead of the country
  if (moved > 5 && !grab.value) { grab.value = true; (e.currentTarget as Element).setPointerCapture(e.pointerId); }
}
function up(e: PointerEvent) {
  fingers.delete(e.pointerId);
  if (!fingers.size) grab.value = false;
}
function tell(key: string, [x, y]: [number, number]) {
  tip.value = key ? { x: Math.max(4, Math.min(x + 12, w.value - 190)), y: y > h.value - 80 ? y - 64 : y + 14, title: title(key), text: textOf(key) } : null;
}
const keyOf = (e: Event) => (e.target as Element).closest<HTMLElement>('[data-key]')?.getAttribute('data-key') ?? '';
function textOf(key: string) {
  if (NOT_OFFERED.includes(countryOfShape(key))) return 'Not offered';
  return TEXT[points.find(p => p.key === key)?.level ?? shapeLevel(key)];
}
function click(e: MouseEvent) {
  const key = keyOf(e);
  if (moved > 5) return;
  // a finger does not hover, and alone there is no text below to open
  if (props.alone) tell(key, at(e));
  else if (key) emit('select', key);
}

let watcher: ResizeObserver | undefined;
onMounted(async () => {
  const size = () => {
    const first = !w.value, cx = (w.value / 2 - ox.value) / k.value, cy = (h.value / 2 - oy.value) / k.value;
    w.value = box.value!.clientWidth; h.value = box.value!.clientHeight;
    // the middle stays the middle; a phone starts with Europe, the world would be too small to tap
    if (first) region(w.value < 560 ? 'Europe' : 'World');
    else { ox.value = w.value / 2 - cx * k.value; oy.value = h.value / 2 - cy * k.value; }
  };
  size();
  watcher = new ResizeObserver(size);
  watcher.observe(box.value!);
  try {
    const r = await fetch('/coverage-shapes.json');
    if (!r.ok) throw new Error(String(r.status));
    const all = (await r.json()).shapes as Record<string, string>;
    shapes.value = Object.entries(all).map(([key, d]) => ({ key, d, level: shapeLevel(key), off: NOT_OFFERED.includes(key) }));
    emit('loaded', Object.keys(all));
  } catch { failed.value = true; }
});
onBeforeUnmount(() => watcher?.disconnect());
</script>

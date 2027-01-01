<template>
  <div class="cov" :class="{ alone }">
    <div v-if="!alone" class="bar">
      <form role="search" @submit.prevent="search">
        <input v-model="q" type="search" list="coverage-places" placeholder="Country, state or city" aria-label="Find a country, state or city" autocomplete="off" @change="search">
        <datalist id="coverage-places"><option v-for="n in names.keys()" :key="n" :value="n" /></datalist>
      </form>
      <button v-for="r in REGIONS" :key="r" type="button" @click="map?.region(r)">{{ r }}</button>
    </div>
    <p v-if="missed" class="soft" role="status">Nothing found for “{{ missed }}”.</p>

    <CoverageMap ref="map" :alone="alone" :selected="selected" @select="selected = $event" @loaded="shapes = $event" />
    <ul class="legend">
      <li><i class="jams" />Jams on the map</li>
      <li><i class="signs" />Reports and roadworks</li>
      <li><i class="radio" />Traffic by radio</li>
      <li><i class="none" />Maps only</li>
      <li><i class="off" />Not offered</li>
    </ul>

    <section v-if="!alone" class="panel" aria-live="polite">
      <p v-if="!now" class="soft">Pick a country, a state or a dot on the map, or search for a name. Zoom with the wheel, two fingers or the buttons.</p>
      <template v-else>
        <div class="title">{{ now.title }} <button v-if="now.part" type="button" class="link" @click="selected = now.country">Show all: {{ now.country }}</button></div>
        <p v-if="!now.offered">Maps and traffic are not offered here because of sanctions.</p>
        <template v-else>
          <div class="cols">
            <div>
              <div class="head">Offline, from the map card</div>
              <p>Map, address search and routes. No internet needed.</p>
            </div>
            <div v-if="now.radio">
              <div class="head">Traffic by radio (TMC)</div>
              <p v-if="now.radio.table">Works without the internet. Heard on {{ now.radio.stations }}.</p>
              <p v-else>Planned. {{ now.radio.stations }} send it, but Navigation does not have the country's location table yet.</p>
            </div>
          </div>

          <div class="head">Traffic online</div>
          <p v-if="!now.places.length" class="soft">No source yet.</p>
          <div v-else class="cols">
            <dl v-for="p in now.places" :key="p.name">
              <dt>{{ p.name }}</dt>
              <dd v-if="p.note">{{ p.note }}</dd>
              <template v-else>
                <dd :class="{ soft: !p.jams }">Jams: {{ JAMS[p.jams] }}</dd>
                <dd :class="{ soft: !p.works }">Works and closures: {{ WORKS[p.works] }}</dd>
              </template>
            </dl>
          </div>

          <template v-if="now.sources.length || now.radio?.table">
            <div class="head">Data provided by</div>
            <ul class="by">
              <li v-for="s in now.sources" :key="s.by + s.licence">
                <a v-if="s.url" :href="s.url" rel="noopener" target="_blank">{{ s.by }}</a><template v-else>{{ s.by }}</template>
                <template v-if="s.licence"> · <a :href="LICENCES[s.licence]" rel="noopener license" target="_blank">{{ s.licence }}</a></template>
              </li>
              <li v-if="now.radio?.table">
                Radio: <a v-if="now.radio.url" :href="now.radio.url" rel="noopener" target="_blank">{{ now.radio.table }}</a><template v-else>{{ now.radio.table }}</template>
                <template v-if="now.radio.licence"> · <a :href="LICENCES[now.radio.licence]" rel="noopener license" target="_blank">{{ now.radio.licence }}</a></template>
              </li>
            </ul>
            <p class="soft">Revised Relay adapts the data for the car. Where no licence is named, the publisher's own terms apply.</p>
          </template>
        </template>
      </template>
    </section>
    <p class="soft credit">Borders, coastlines and some positions © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, ODbL.</p>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import CoverageMap from './CoverageMap.vue';
import { COVERAGE, LICENCES, info } from './coverage';

/** Only the map and its legend, for a frame on another site: `?theme=light` or `?theme=dark` is the theme of that site. */
const props = defineProps<{ alone?: boolean }>();
onMounted(() => {
  const theme = props.alone && new URLSearchParams(location.search).get('theme');
  if (theme) document.documentElement.classList.toggle('dark', theme === 'dark');
});

const REGIONS = ['World', 'Europe', 'Americas', 'Asia and Pacific'] as const;
const JAMS = ['no data', 'single reports, as signs', 'slow roads coloured on the map'], WORKS = ['no data', 'closed roads only', 'signs on the map'];
const selected = ref(''), shapes = ref<string[]>([]), q = ref(''), missed = ref(''), map = ref<InstanceType<typeof CoverageMap>>();
const now = computed(() => (selected.value ? info(selected.value) : null));

/** What can be typed, and the key of it: "Lyon, France" is "France/Lyon". */
const names = computed(() => {
  const keys = new Set([...COVERAGE.flatMap(c => [c.name, ...c.places.filter(p => Array.isArray(p.at)).map(p => `${c.name}/${p.name}`)]), ...shapes.value, ...shapes.value.map(k => k.split('/')[0])]);
  return new Map([...keys].map((k): [string, string] => [k.split('/').reverse().join(', '), k]).sort(([a], [b]) => a.localeCompare(b, 'en')));
});
function search() {
  const t = q.value.trim().toLowerCase();
  if (!t) return;
  // the whole name, then "Virginia" for "Virginia, United States", then a beginning
  const all = [...names.value], has = (fits: (n: string) => boolean) => all.find(([n]) => fits(n.toLowerCase()));
  const hit = has(n => n === t) ?? has(n => n.split(', ')[0] === t) ?? has(n => n.startsWith(t));
  missed.value = hit ? '' : q.value.trim();
  if (hit) pick(hit[1]);
}
function pick(key: string) { selected.value = key; map.value?.find(key); }
</script>

<style>
.cov { --cov-sea: #f0f1f3; --cov-none: #d3d7de; --cov-radio: #f0918e; --cov-signs: #d10f16; --cov-jams: #6b0a0e; --cov-off: #e6e8ec; margin: 16px 0 24px; }
.dark .cov { --cov-sea: #121316; --cov-none: #34373f; --cov-radio: #98191e; --cov-signs: #e8262c; --cov-jams: #ffa19c; --cov-off: #202227; }
.cov .bar { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
.cov .bar form { flex: 1 1 200px; }
.cov .bar input { width: 100%; }
.cov .bar input, .cov .bar button { border: 1px solid var(--vp-c-divider); border-radius: 8px; padding: 5px 12px; font-size: 14px; background: var(--vp-c-bg); }
.cov .bar input:focus-visible, .cov button:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 1px; }
.cov .bar button:hover { border-color: var(--vp-c-text-3); }
.cov p { margin: 4px 0 10px; font-size: 14px; line-height: 1.55; }
.cov .soft { color: var(--vp-c-text-2); }
.cmap { position: relative; height: min(60vh, 460px); min-height: 320px; border: 1px solid var(--vp-c-divider); border-radius: 12px; overflow: hidden; background: var(--cov-sea); }
.cmap svg { display: block; max-width: none; touch-action: none; cursor: grab; user-select: none; }
.cmap.grab svg { cursor: grabbing; }
.cmap path { fill-rule: evenodd; stroke: var(--cov-sea); stroke-width: .7px; vector-effect: non-scaling-stroke; cursor: pointer; }
.cmap .none { fill: var(--cov-none); } .cmap .radio { fill: var(--cov-radio); } .cmap .signs { fill: var(--cov-signs); } .cmap .jams { fill: var(--cov-jams); }
.cmap path.off { fill: var(--cov-off); }
.cmap path[data-key]:hover { opacity: .82; }
.cmap path.sel { fill: none; stroke: var(--vp-c-text-1); stroke-width: 2px; pointer-events: none; }
.cmap .pt { cursor: pointer; }
.cmap .pt circle + circle { stroke: var(--vp-c-bg); stroke-width: 1.5px; }
.cmap .pt circle.sel { stroke: var(--vp-c-text-1); stroke-width: 2.5px; }
.cmap .ctip { position: absolute; pointer-events: none; background: var(--vp-c-bg-elv); border: 1px solid var(--vp-c-divider); border-radius: 8px; padding: 6px 10px; font-size: 13px; line-height: 1.4; max-width: 180px; box-shadow: var(--vp-shadow-2); }
.cmap .cfail { position: absolute; inset: 40% 16px auto; text-align: center; color: var(--vp-c-text-2); }
.cmap .tzoom { position: absolute; left: 10px; top: 10px; display: flex; flex-direction: column; gap: 4px; }
.cmap .tzoom button { width: 32px; height: 32px; border: 1px solid var(--vp-c-divider); border-radius: 8px; background: var(--vp-c-bg); font-size: 18px; line-height: 1; }
.cov .legend { list-style: none; display: flex; flex-wrap: wrap; gap: 4px 16px; margin: 10px 0; padding: 0; font-size: 13px; }
.cov .legend li { margin: 0; }
.cov .legend i { display: inline-block; width: 12px; height: 12px; border-radius: 3px; margin-right: 6px; vertical-align: -1px; background: var(--cov-none); }
.cov .legend .jams { background: var(--cov-jams); } .cov .legend .signs { background: var(--cov-signs); } .cov .legend .radio { background: var(--cov-radio); }
.cov .legend .off { background: var(--cov-off); box-shadow: inset 0 0 0 1px var(--vp-c-divider); }
.cov .panel { border: 1px solid var(--vp-c-divider); border-radius: 12px; background: var(--vp-c-bg-soft); padding: 14px 18px 8px; font-size: 14px; line-height: 1.55; overflow-wrap: anywhere; }
.cov .title { font-size: 18px; font-weight: 600; margin-bottom: 8px; }
.cov .head { font-weight: 600; margin-top: 10px; }
.cov .link { font-size: 14px; font-weight: 500; color: var(--vp-c-brand-1); text-decoration: underline; margin-left: 8px; }
.cov .cols { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 0 24px; }
.cov dl { margin: 4px 0 8px; } .cov dt { font-weight: 500; } .cov dd { margin: 0; }
.cov .by { margin: 4px 0 8px; padding-left: 18px; } .cov .by li { margin: 2px 0; }
.cov .credit { font-size: 13px; }
.cov.alone { display: grid; grid-template: 1fr auto auto / 1fr; height: 100vh; margin: 0; background: var(--cov-sea); }
.cov.alone .cmap { height: auto; min-height: 0; border: 0; border-radius: 0; }
.cmap.alone svg { position: absolute; touch-action: pan-y; }
.cov.alone .legend, .cov.alone .credit { margin: 0; padding: 10px 14px; }
.cov.alone .credit { padding-top: 0; font-size: 12px; }
.cov.alone .credit a { text-decoration: underline; }
</style>

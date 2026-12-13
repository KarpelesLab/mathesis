<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { text, type BoardProps } from '../../../courseTypes'
import { clamp, position, reveal } from './motion'
import course from './graphs'
type Point = [number, number]
type Road = [number, number, number]
const p = defineProps<BoardProps>()
const chapter = computed(() => course.lessons.find((l) => l.id === p.lesson)!)
const islands = computed(() => p.lesson === 'networks')
const trails = computed(() => p.lesson === 'trails')
const times = computed(() => p.lesson === 'shortest-path')
const edit = computed(() => times.value && p.step === 4)
const phase = computed(() => position(p))
const openMap = computed(() => (islands.value ? 1 - reveal(phase.value, 0) : 0))
const extra = computed(() => trails.value && p.step === 3)
const prompt = text('Select a bridge', 'Choisir un pont', '橋を選ぶ')
const close = text('Close', 'Fermer', '通行止め')
const reopen = text('Reopen', 'Rouvrir', '開通')
const names = 'ABCD'
const harbour: Point[] = [
  [106, 159],
  [324, 93],
  [241, 338],
  [479, 257],
]
const diamond: Point[] = [
  [87, 225],
  [300, 77],
  [300, 373],
  [513, 225],
]
const badges: Point[] = [
  [-56, 0],
  [63, -10],
  [63, 10],
  [56, 0],
]
const roads: Road[] = [
  [0, 1, 4],
  [0, 2, 1],
  [1, 2, 2],
  [1, 3, 2],
  [2, 3, 8],
]
const degrees = computed(() => (extra.value ? [2, 4, 4, 2] : [2, 3, 3, 2]))
const blocked = ref(-1)
function toggle(i: number) {
  if (edit.value) blocked.value = blocked.value === i ? -1 : i
}
watch(edit, () => {
  blocked.value = -1
})
function blend(a: Point, b: Point, t: number): Point {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
}
const nodes = computed(() => diamond.map((v, i) => blend(v, harbour[i], openMap.value)))
// Stop the actual algorithm after the prescribed number of relaxations.
// The open-ended last scene lets the learner remove any one bridge.
const search = computed(() => {
  const cost = [0, Infinity, Infinity, Infinity]
  const seen = new Set<number>()
  const before = [-1, -1, -1, -1]
  for (let step = 0; step < Math.min(4, p.step + 1); step++) {
    let u = -1
    for (let i = 0; i < 4; i++) if (!seen.has(i) && (u === -1 || cost[i] < cost[u])) u = i
    if (!Number.isFinite(cost[u])) break
    seen.add(u)
    if (step === p.step) break
    roads.forEach(([a, b, w], i) => {
      if (i === blocked.value || (a !== u && b !== u)) return
      const v = a === u ? b : a
      if (cost[u] + w < cost[v]) {
        cost[v] = cost[u] + w
        before[v] = u
      }
    })
  }
  const route = []
  for (let v = 3; v !== -1; v = before[v]) route.unshift(v)
  return { seen, before, cost, route }
})
const walk = computed(() => {
  if (trails.value)
    return p.step === 0
      ? [1, 0, 2]
      : p.step === 1
        ? []
        : extra.value
          ? [1, 0, 2, 3, 1, 2, 1]
          : [1, 0, 2, 3, 1, 2]
  return times.value && p.step >= 3 ? search.value.route : []
})
const travel = computed(() => {
  const length = walk.value.length - 1
  const timed = (trails.value && p.step >= 2) || (times.value && p.step === 3)
  return timed && !p.reduced ? Math.min(length, p.time * 0.93) : length
})
const edges = computed(() => {
  const list = roads.slice()
  if (extra.value) list.push([2, 1, 0])
  return list.map(([a, b, w], i) => {
    const u = nodes.value[a],
      v = nodes.value[b],
      c = blend(u, v, 0.5)
    if (extra.value && (i === 2 || i === 5)) c[0] += (i === 2 ? -84 : 84) * reveal(phase.value, 2)
    function at(t: number) {
      return blend(blend(u, c, t), blend(c, v, t), t)
    }
    const k =
      i === 5
        ? 5
        : walk.value.findIndex(
            (id, j) => (id === a && walk.value[j + 1] === b) || (id === b && walk.value[j + 1] === a),
          )
    const reverse = k >= 0 && walk.value[k] === b
    const amount = k < 0 ? 0 : clamp(travel.value - k)
    const start = reverse ? v : u,
      end = at(reverse ? 1 - amount : amount)
    const path = 'M' + u + 'Q' + c + ' ' + v
    const track = 'M' + start + 'Q' + blend(start, c, amount) + ' ' + end
    const option = times.value && p.step < 3 && (search.value.before[b] === a || search.value.before[a] === b)
    return { i, name: names[a] + names[b], w, path, track, amount, option, mid: at(0.5), end }
  })
})
const spark = computed(() => edges.value.find((e) => e.amount > 0 && e.amount < 1)?.end)
const caption = computed(() => {
  if (islands.value) return ['A · B · C · D', 'AB    AC    BC    BD    CD', '2 + 3 + 3 + 2 = 10'][p.step]
  if (trails.value && p.step === 1) return 'B · 3          C · 3'
  if (times.value && p.step < 3) return ['A → D  ?', 'A → C   1 min', 'A → C → B   3 min'][p.step]
  const route = walk.value.map((i) => names[i]).join(' → ')
  return route + (times.value ? '     ' + search.value.cost[3] + ' min' : '')
})
const showCount = computed(
  () => trails.value || (islands.value && p.step === 2) || (times.value && p.step > 0),
)
function shade(i: number) {
  if (times.value) return search.value.seen.has(i) ? '#6ce5d4' : '#bba5ff'
  if (trails.value && p.step >= 1 && degrees.value[i] % 2 !== 0) return '#ff898c'
  return '#6ce5d4'
}
</script>
<template>
  <svg
    viewBox="0 0 600 500"
    class="graphs"
    :data-stage="p.lesson + '-' + step"
    :aria-label="chapter.steps[step].heading[lang]"
    :role="edit ? 'group' : 'img'"
  >
    <defs>
      <radialGradient id="graph-halo">
        <stop stop-color="#ffc671" stop-opacity=".75" />
        <stop offset="1" stop-color="#ffc671" stop-opacity="0" />
      </radialGradient>
      <pattern id="graph-water" patternUnits="userSpaceOnUse" width="112" height="68">
        <path d="M10 25q8 6 16 0t16 0M65 54q7 4 14 0t14 0" stroke="#6894b4" stroke-width="1.7" />
      </pattern>
      <linearGradient id="graph-land" x2=".2" y2="1">
        <stop stop-color="#4d988c" />
        <stop offset="1" stop-color="#163e4b" />
      </linearGradient>
    </defs>
    <g v-if="openMap > 0" :opacity="openMap">
      <rect x="18" y="14" width="564" height="410" rx="30" fill="url(#graph-water)" opacity=".36" />
      <g
        v-for="(node, i) in nodes"
        :key="i"
        :transform="'translate(' + node + ') scale(' + (0.22 + 0.78 * openMap) + ')'"
      >
        <g :transform="'rotate(' + (i * 51 - 20) + ')'">
          <path
            d="M-56 -33Q-46 -68 -6 -61T42 -44Q79 -34 63 -5T50 30Q29 56 1 49T-41 44Q-97 37 -56 -33Z"
            fill="#65dff321"
            stroke="#67ccd6"
            stroke-width="2"
            transform="scale(1.2)"
          />
          <path
            d="M-56 -33Q-46 -68 -6 -61T42 -44Q79 -34 63 -5T50 30Q29 56 1 49T-41 44Q-97 37 -56 -33Z"
            fill="url(#graph-land)"
            stroke="#e7cb95"
            stroke-width="4"
          />
        </g>
        <g v-for="j in 2" :key="j" :transform="'translate(' + (-54 + 12 * j) + ' ' + (-17 - 9 * j) + ')'">
          <path d="M0 0V15" stroke="#856749" stroke-width="4" />
          <path d="M-10 5L0 -19L10 5Z" fill="#77d4a8" stroke="#194d53" />
        </g>
      </g>
    </g>
    <g v-for="e in edges" :key="e.i">
      <g v-if="openMap > 0" :opacity="openMap">
        <path :d="e.path" stroke="#183041" stroke-width="18" />
        <path :d="e.path" stroke="#d4ad7c" stroke-width="13" />
        <path :d="e.path" stroke="#f9d99f" stroke-width="10" stroke-dasharray="3 5" />
      </g>
      <path
        :d="e.path"
        :stroke="e.i === blocked ? '#ff898c' : e.option ? '#bba5ff' : '#708ca9'"
        :stroke-width="e.option ? 5 : 4"
        :stroke-dasharray="e.i === blocked ? '7 10' : undefined"
        :opacity="1 - openMap"
      />
      <path v-if="e.amount > 0" :d="e.track" stroke="#ffc671" stroke-width="6" />
      <g v-if="times" :transform="'translate(' + e.mid + ')'">
        <rect
          x="-20"
          y="-18"
          width="40"
          height="36"
          rx="9"
          :stroke="e.i === blocked ? '#ff898c' : '#7c9bb9'"
          fill="#102337"
        />
        <text y="8" :class="{ rose: e.i === blocked }">{{ e.i === blocked ? '×' : e.w }}</text>
      </g>
      <g
        v-if="edit"
        tabindex="0"
        role="button"
        :aria-label="(blocked === e.i ? reopen[lang] : close[lang]) + ' ' + e.name"
        :aria-pressed="blocked === e.i"
        class="hit"
        @click="toggle(e.i)"
        @keydown.enter.prevent="toggle(e.i)"
        @keydown.space.prevent="toggle(e.i)"
      >
        <path :d="e.path" stroke="transparent" stroke-width="46" />
      </g>
    </g>
    <g
      v-for="(node, i) in nodes"
      :key="'town' + i"
      :transform="'translate(' + node + ')'"
      pointer-events="none"
    >
      <circle r="33" :fill="shade(i)" opacity=".11" />
      <circle r="25" :stroke="shade(i)" stroke-width="3.3" fill="#0b1724" />
      <text y="9">{{ names[i] }}</text>
      <g v-if="showCount" :transform="'translate(' + badges[i] + ')'">
        <text :style="{ fill: shade(i) }" y="8">
          {{ times ? (Number.isFinite(search.cost[i]) ? search.cost[i] : '∞') : degrees[i] }}
        </text>
      </g>
    </g>
    <g v-if="spark" :transform="'translate(' + spark + ')'">
      <circle r="30" fill="url(#graph-halo)" />
      <circle r="8" fill="#ffc671" stroke="white" stroke-width="2" />
    </g>
    <text v-if="edit" x="300" y="26" class="hint">{{ prompt[lang] }}</text>
    <text x="300" y="466" class="caption">{{ caption }}</text>
  </svg>
</template>
<style scoped>
.graphs {
  display: block;
  width: 100%;
  height: 100%;
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}
text {
  fill: #fbf7ed;
  text-anchor: middle;
  font: 500 24px var(--font-mono, monospace);
  white-space: pre;
}
.rose {
  fill: #ff898c;
}
.hint {
  fill: #bccee2;
  font-size: 18px;
}
.caption {
  fill: #ffc671;
  font-size: 22px;
}
.hit {
  cursor: pointer;
}
.hit:hover path,
.hit:focus-visible path {
  stroke: #6ce5d435;
}
</style>

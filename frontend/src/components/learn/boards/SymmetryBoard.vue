<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { text, type BoardProps } from '../../../courseTypes'
import { reveal, ease } from './motion'
import course from './symmetry'
const p = defineProps<BoardProps>()
const chapter = computed(() => course.lessons.find((l) => l.id === p.lesson)!)
const rotations = computed(() => p.lesson === 'rotations')
const flips = computed(() => p.lesson === 'reflections')
const table = computed(() => p.lesson === 'group' && (p.step === 1 || p.step === 2))
const hints = text('Column first, then row', 'Colonne puis ligne', '列、次に行の順')
const letters = 'ABC',
  names = ['e', 'r', 'r²', 's', 'rs', 'r²s']
const colors = ['#ffc671', '#6ce5d4', '#bba5ff']
const tau = 2 * Math.PI
// Index k + 3f represents the map x ↦ (−1)^f x + k modulo three.
// The left factor acts last, including on the shift of the right factor.
function product(left: number, right: number) {
  const shift = ((left % 3) + (left < 3 ? 1 : -1) * (right % 3) + 3) % 3
  const flip = left < 3 !== right < 3
  return shift + (flip ? 3 : 0)
}
const cells = Array.from({ length: 36 }, (_, i) => {
  const row = Math.floor(i / 6),
    col = i % 6,
    result = product(row, col)
  return { row, col, result, x: 98 + col * 52, y: 126 + row * 52 }
})
const selection = ref(19)
watch(
  () => p.step,
  () => {
    selection.value = p.step === 2 ? 8 : 19
  },
  { immediate: true },
)
const chosen = computed(() => cells[selection.value])
const equation = computed(() => {
  const v = chosen.value
  return names[v.row] + ' · ' + names[v.col] + ' = ' + names[v.result]
})
type Point = [number, number]
const join = (v: Point[]) => v.map((x) => x.join(',')).join(' ')
function polar(i: number, r: number): Point {
  return [-r * Math.sin((i * tau) / 3), -r * Math.cos((i * tau) / 3)]
}
function triangle(x: number, y: number, r: number, pre: number, flip: number, post: number, tag: string) {
  const a = (post * tau) / 3
  // Orthographic at the start and end of a flip. In between, project the
  // rigid tile as it turns about the vertical axis through its centre.
  function project(i: number, radius: number): Point {
    const [u, v] = polar(i + pre, radius)
    const z = u * Math.sin(Math.PI * flip)
    const h = u * Math.cos(Math.PI * flip)
    const scale = (r * 4) / (4 - z)
    return [(h * Math.cos(a) + v * Math.sin(a)) * scale, (v * Math.cos(a) - h * Math.sin(a)) * scale]
  }
  const corners = [0, 1, 2].map((i) => {
    const label = project(i, 0.68)
    return {
      i,
      label,
      mark: polar(i, r + 26),
      face: join([[0, 0], project(i - 0.5, 0.5), project(i, 1), project(i + 0.5, 0.5)]),
      stripe: join([project(i - 0.5, 0.42), project(i, 0.84), project(i + 0.5, 0.42)]),
    }
  })
  return {
    x,
    y,
    r,
    tag,
    corners,
    opacity: ease(Math.abs(Math.cos(Math.PI * flip)) / 0.32),
    frame: join([0, 1, 2].map((i) => polar(i, r))),
    flipped: flip > 0.5,
  }
}
const scene = computed(() => {
  const t = p.reduced ? 20 : p.time
  const single = ease(t / 2.8)
  const turn = (index: number) => reveal(t, index * 2.2, 1.7)
  const two = turn(1),
    one = turn(0)
  const stationary = (i: number, x: number, y: number, r: number, tag = names[i]) =>
    triangle(x, y, r, 0, i < 3 ? 0 : 1, i % 3, tag)
  if (rotations.value) {
    const count = p.step === 0 ? 0 : p.step === 1 ? single : one + two + turn(2)
    return [triangle(300, 237, 176, 0, 0, count, ['e', 'r', 'r³ = e'][p.step])]
  }
  if (flips.value) {
    if (p.step === 0) return [triangle(300, 237, 176, 0, single, 0, 's')]
    if (p.step === 1) return [triangle(300, 237, 176, one, two, 0, 'sr')]
    return [triangle(155, 233, 112, one, two, 0, 'sr'), triangle(445, 233, 112, 0, one, two, 'rs')]
  }
  if (p.step === 0)
    return names.map((_, i) => stationary(i, 106 + 194 * (i % 3), 118 + 220 * Math.floor(i / 3), 83))
  if (table.value) return [stationary(chosen.value.result, 479, 244, 93)]
  return [
    stationary(product(product(3, 1), 1), 155, 242, 111, '(sr)r'),
    stationary(product(3, product(1, 1)), 445, 242, 111, 's(rr)'),
  ]
})
</script>
<template>
  <svg
    viewBox="0 0 600 500"
    class="symmetry"
    :data-stage="p.lesson + '-' + step"
    :role="table ? 'group' : 'img'"
    :aria-label="chapter.steps[step].heading[lang]"
  >
    <defs>
      <radialGradient id="sym-ink">
        <stop stop-color="#274466" />
        <stop offset="1" stop-color="#112438" />
      </radialGradient>
      <linearGradient v-for="(color, i) of colors" :key="i" :id="'sym-' + i" x2=".5" y2="1">
        <stop :stop-color="color" stop-opacity=".68" />
        <stop offset="1" :stop-color="color" stop-opacity=".24" />
      </linearGradient>
    </defs>
    <g v-if="table">
      <text x="300" y="40" class="hint">{{ hints[lang] }}</text>
      <g v-for="(name, i) of names" :key="name">
        <text :x="98 + i * 52" y="87" :class="['head', { active: chosen.col === i }]">{{ name }}</text>
        <text x="40" :y="133 + i * 52" :class="['head', { active: chosen.row === i }]">{{ name }}</text>
      </g>
      <g
        v-for="(cell, i) of cells"
        :key="i"
        :transform="'translate(' + cell.x + ' ' + cell.y + ')'"
        class="composition"
        role="button"
        tabindex="0"
        :aria-pressed="selection === i"
        :aria-label="names[cell.row] + ' · ' + names[cell.col] + ' = ' + names[cell.result]"
        @click="selection = i"
        @keydown.enter.prevent="selection = i"
        @keydown.space.prevent="selection = i"
      >
        <rect
          x="-24"
          y="-24"
          width="48"
          height="48"
          rx="7"
          :fill="cell.result === 0 && step === 2 ? '#296167' : cell.result < 3 ? '#163447' : '#332e53'"
          :stroke="selection === i ? '#ffc671' : cell.result === 0 && step === 2 ? '#6ce5d4' : 'transparent'"
          stroke-width="2.7"
        />
        <text y="7" :class="['head', { active: selection === i }]">{{ names[cell.result] }}</text>
      </g>
      <text x="300" y="461" class="equation">{{ equation }}</text>
    </g>
    <g v-else-if="p.lesson === 'group' && step === 3">
      <text v-for="(x, i) in [155, 445]" :key="x" :x="x" y="66" class="hint">
        {{ i ? 's · r²' : 'r²s · r' }}
      </text>
      <text x="300" y="458" class="equation">(sr)r = rs = s(rr)</text>
    </g>
    <g v-for="(tile, index) in scene" :key="index" :transform="'translate(' + tile.x + ' ' + tile.y + ')'">
      <circle v-if="!table" :r="tile.r" class="ring" />
      <g v-if="rotations || flips">
        <path
          v-for="i in 36"
          :key="i"
          :d="'M0 ' + tile.r + 'v' + (i % 3 === 0 ? 8 : 4)"
          :transform="'rotate(' + i * 10 + ')'"
          stroke="#7894af"
          stroke-width="1.5"
        />
        <polygon
          :points="tile.frame"
          stroke="#b3cde0"
          stroke-width="2"
          stroke-dasharray="7 7"
          fill="#172d42"
        />
        <g v-for="c in tile.corners" :key="c.i">
          <text :x="c.mark[0]" :y="c.mark[1] + 8" class="slot">{{ c.i }}</text>
        </g>
        <path v-if="flips" :d="'M0 ' + (-tile.r - 6) + 'V' + (tile.r - 9)" class="axis" />
      </g>
      <g v-for="c in tile.corners" :key="c.i">
        <polygon :points="c.face" fill="url(#sym-ink)" />
        <polygon :points="c.face" :fill="'url(#sym-' + c.i + ')'" :stroke="colors[c.i]" stroke-width="2.3" />
        <polyline :points="c.stripe" stroke-width="1.3" :stroke="colors[c.i]" opacity=".7" />
      </g>
      <circle :r="tile.r * 0.14" fill="#132737" stroke="#b5cddf" stroke-width="1.5" />
      <circle :r="tile.r * 0.055" :fill="tile.flipped ? '#ff898c' : '#fbf7ed'" />
      <g :opacity="tile.opacity">
        <g v-for="c in tile.corners" :key="c.i" :transform="'translate(' + c.label + ')'">
          <circle :r="tile.r > 114 ? 22 : 14" fill="#0b1724" :stroke="colors[c.i]" stroke-width="1.5" />
          <text
            :y="tile.r > 114 ? 9 : 6"
            :style="{ fill: colors[c.i], fontSize: tile.r > 114 ? '27px' : '18px' }"
          >
            {{ letters[c.i] }}
          </text>
        </g>
      </g>
      <text :y="tile.r + (tile.r > 114 ? 56 : 34)" :class="tile.r > 114 ? 'equation' : 'tag'">
        {{ tile.tag }}
      </text>
    </g>
    <text v-if="flips && step === 2" x="300" y="456" class="equation">sr ≠ rs</text>
  </svg>
</template>
<style scoped>
.symmetry {
  display: block;
  width: 100%;
  height: 100%;
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}
text {
  font: 500 22px var(--font-mono, monospace);
  text-anchor: middle;
  fill: #fbf7ed;
}
.ring {
  stroke: #405d74;
  stroke-width: 1.7;
  stroke-dasharray: 3 6;
}
.slot,
.hint {
  fill: #bdd1df;
}
.axis {
  stroke: #ffc671;
  stroke-width: 2.3;
  stroke-dasharray: 8 6;
}
.equation {
  fill: #ffc671;
  font-size: 28px;
}
.tag {
  fill: #ffc671;
  font-size: 24px;
}
.head {
  font-size: 19px;
}
.active {
  fill: #ffc671;
}
.composition {
  cursor: pointer;
}
.composition:hover rect,
.composition:focus-visible rect {
  stroke: #fbf7ed;
}
</style>

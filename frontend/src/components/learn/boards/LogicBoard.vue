<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { text, type BoardProps } from '../../../courseTypes'
import course from './logic'
import { position, reveal, ease } from './motion'
const p = defineProps<BoardProps>()
const chapter = computed(() => course.lessons.find((l) => l.id === p.lesson)!)
const part = (i: number) => reveal(position(p), i - 1)
const sets = computed(() => p.lesson === 'sets')
const grid = computed(() => p.lesson === 'quantifiers')
const hints = [
  text('Neither', 'Ni l’un ni l’autre', 'どちらでもない'),
  text('A only', 'A seul', 'A のみ'),
  text('B only', 'B seul', 'B のみ'),
  text('Both', 'Les deux', '両方'),
]
const digits = 'ABCD'
const answers = [text('False', 'Faux', '偽'), text('True', 'Vrai', '真')]
const mint = '#6ce5d4',
  gold = '#ffc671',
  rose = '#ff898c',
  lilac = '#bba5ff'
const selected = ref([true, false, false, false])
const likes = ref<boolean[]>([])
watch(
  () => p.lesson + p.step,
  () => {
    selected.value = [true, false, false, false]
    if (grid.value)
      likes.value = [true, true, false, false, true, true, false, true, false, true, p.step === 2, false]
  },
  { immediate: true },
)
function change(i: number) {
  if (sets.value && p.step === 4) selected.value[i] = !selected.value[i]
  if (grid.value && p.step === 2) likes.value[i] = !likes.value[i]
}
const everyRow = computed(() =>
  Array.from(digits, (_, i) => likes.value.slice(i * 3, i * 3 + 3).some(Boolean)),
)
const fullColumn = computed(() =>
  [0, 1, 2].map((i) => everyRow.value.every((_, j) => likes.value[i + 3 * j])),
)
const truth = computed(() => [everyRow.value.every(Boolean), fullColumn.value.some(Boolean)])
// The two radius-150 circles intersect at (300,110) and (300,350).
// Disjoint paths make all four Boolean combinations individually selectable.
const regions = [
  'M24 28H576V408H24Z M300 110A150 150 0 1 0 300 350A150 150 0 1 0 300 110Z',
  'M300 110A150 150 0 1 0 300 350A150 150 0 0 1 300 110Z',
  'M300 110A150 150 0 1 1 300 350A150 150 0 0 0 300 110Z',
  'M300 110A150 150 0 0 1 300 350A150 150 0 0 1 300 110Z',
]
type Point = [number, number]
const venn: Point[] = [
  [69, 60],
  [122, 198],
  [434, 184],
  [194, 162],
  [531, 60],
  [300, 191],
  [69, 376],
  [122, 276],
  [434, 276],
  [194, 300],
  [531, 376],
  [300, 269],
]
const nested: Point[] = [
  [56, 93],
  [384, 128],
  [544, 93],
  [203, 174],
  [56, 230],
  [427, 230],
  [544, 230],
  [276, 230],
  [56, 367],
  [384, 332],
  [544, 367],
  [203, 286],
]
const mix = (a: number, b: number, t: number) => a + t * (b - a)
const tiles = computed(() => {
  const sort = part(1)
  const proof = part(1) * (1 - part(2))
  const pairs = !sets.value && p.step === 1 ? (p.reduced ? 1 : ease((p.time - 0.45) / 2.8)) : 0
  return Array.from({ length: 12 }, (_, i) => {
    const n = i + 1,
      a = n % 2 === 0,
      b = n % 3 === 0
    const region = Number(a) + 2 * Number(b)
    const picked = sets.value
      ? [true, true, a && b, a || b, selected.value[region]][p.step]
      : [n % 4 === 0, true, n === 6, !a][p.step]
    const column = i % 4,
      row = Math.floor(i / 4)
    const x = sets.value
      ? mix(105 + column * 130, venn[i][0], sort)
      : mix(nested[i][0], 113 + column * 111 + (column < 2 ? -20 : 20) * pairs, proof)
    const y = sets.value ? mix(110 + row * 118, venn[i][1], sort) : mix(nested[i][1], 112 + row * 118, proof)
    const color = sets.value
      ? ['#c3d9f0', mint, lilac, gold][region]
      : p.step === 2
        ? rose
        : p.step === 1
          ? column < 2
            ? mint
            : lilac
          : gold
    return { x, y, n, color, picked }
  })
})
const caption = computed(() => {
  if (sets.value) {
    const selectedNumbers = tiles.value.filter((v) => v.picked).map((v) => v.n)
    return [
      'U',
      'A · 6       B · 4',
      'A ∩ B = {6, 12}',
      'A ∪ B   ·   8',
      selectedNumbers.length ? '{' + selectedNumbers.join(', ') + '}' : '∅',
    ][p.step]
  }
  return ['P ⇒ Q', '4 × 3 = 2 × 6', '6  ∈  Q      6  ∉  P', '¬Q ⇒ ¬P'][p.step]
})
</script>
<template>
  <svg
    viewBox="0 0 600 500"
    class="logic"
    :role="(sets && step === 4) || (grid && step === 2) ? 'group' : 'img'"
    :aria-label="chapter.steps[step].heading[lang]"
    :data-stage="p.lesson + '-' + step"
  >
    <g v-if="!grid">
      <g v-if="sets" :opacity="part(1)">
        <path
          v-for="(d, i) in regions"
          :key="i"
          :d="d"
          :fill="[gold, mint, lilac, gold][i]"
          :fill-opacity="
            step === 4
              ? selected[i]
                ? 0.31
                : 0.045
              : step === 1
                ? i
                  ? 0.21
                  : 0
                : step === 2
                  ? i === 3
                    ? 0.34
                    : 0
                  : i
                    ? 0.28
                    : 0
          "
          :class="{ hit: step === 4 }"
          :role="step === 4 ? 'button' : undefined"
          :tabindex="step === 4 ? 0 : undefined"
          :aria-pressed="step === 4 ? selected[i] : undefined"
          :aria-label="hints[i][lang]"
          @click="change(i)"
          @keydown.enter.prevent="change(i)"
          @keydown.space.prevent="change(i)"
        />
        <g pointer-events="none">
          <circle cx="210" cy="230" r="150" :stroke="mint" stroke-width="3" />
          <circle cx="390" cy="230" r="150" :stroke="lilac" stroke-width="3" />
          <text x="183" y="60" :style="{ fill: mint }">A</text>
          <text x="417" y="60" :style="{ fill: lilac }">B</text>
        </g>
      </g>
      <g v-else>
        <g :opacity="1 - part(1) * (1 - part(2))">
          <rect x="19" y="18" width="562" height="412" fill="#ffc671" :opacity="part(3) * 0.21" />
          <circle cx="300" cy="230" r="183" :stroke="lilac" stroke-width="3" fill="#20253e" />
          <circle cx="242" cy="230" r="100" :stroke="mint" stroke-width="3" fill="#6ce5d425" />
          <text x="301" y="83" :style="{ fill: lilac }">Q</text>
          <text x="243" y="115" :style="{ fill: mint }">P</text>
          <circle
            cx="427"
            cy="230"
            r="34"
            :stroke="rose"
            stroke-width="3"
            :opacity="part(2) * (1 - part(3))"
          />
        </g>
        <g :opacity="part(1) * (1 - part(2))">
          <g v-for="i in 3" :key="i" :transform="'translate(0 ' + (112 + (i - 1) * 118) + ')'">
            <rect x="47" y="-46" width="465" height="92" fill="#6ce5d411" stroke="#50748d" rx="17" />
            <path d="M279 -44V44" stroke="#ffc671" stroke-dasharray="5 6" />
            <text x="552" y="8">{{ i }}</text>
          </g>
        </g>
      </g>
      <g pointer-events="none">
        <g
          v-for="v in tiles"
          :key="v.n"
          :transform="'translate(' + v.x + ' ' + v.y + ')'"
          :opacity="v.picked ? 1 : 0.36"
        >
          <circle r="24" :fill="v.picked ? '#0f2335' : '#0b1724'" :stroke="v.color" stroke-width="2.5" />
          <text y="8" :style="{ fill: v.color }">{{ v.n }}</text>
        </g>
        <text x="300" y="468" :class="{ small: sets && step === 4 }">{{ caption }}</text>
      </g>
    </g>
    <g v-else>
      <g v-for="i in [0, 1, 2]" :key="i" :transform="'translate(' + (187 + i * 136) + ' 0)'">
        <g :opacity="part(1)">
          <rect
            x="-55"
            y="66"
            width="110"
            height="300"
            rx="16"
            :stroke="fullColumn[i] ? mint : rose"
            stroke-width="2"
            :fill="fullColumn[i] ? '#6ce5d424' : '#ff898c0c'"
          />
        </g>
        <text y="43">♫ {{ i + 1 }}</text>
      </g>
      <g v-for="(yes, i) in everyRow" :key="'row' + i" :transform="'translate(0 ' + (108 + i * 72) + ')'">
        <rect
          x="114"
          y="-30"
          width="418"
          height="60"
          rx="12"
          :stroke="yes ? mint : rose"
          stroke-width="2"
          :opacity="1 - part(1) + part(2) * 0.5"
        />
        <text x="68" y="8" :style="{ fill: yes ? mint : rose }">{{ digits[i] }}</text>
      </g>
      <g
        v-for="(yes, i) in likes"
        :key="'c' + i"
        :transform="'translate(' + (187 + (i % 3) * 136) + ' ' + (108 + Math.floor(i / 3) * 72) + ')'"
        :class="{ hit: step === 2 }"
        :tabindex="step === 2 ? 0 : undefined"
        :role="step === 2 ? 'button' : undefined"
        :aria-label="digits[Math.floor(i / 3)] + ' · ' + ((i % 3) + 1)"
        :aria-pressed="step === 2 ? yes : undefined"
        @click="change(i)"
        @keydown.enter.prevent="change(i)"
        @keydown.space.prevent="change(i)"
      >
        <rect x="-43" y="-25" width="86" height="50" rx="12" :fill="yes ? '#23514e' : '#152939'" />
        <path v-if="yes" d="M-11 0L-3 9L13 -10" :stroke="mint" stroke-width="5" pointer-events="none" />
        <circle v-else r="5" fill="#7192a8" pointer-events="none" />
      </g>
      <g v-for="(yes, i) of truth" :key="'t' + i" :opacity="i === 0 ? 1 : part(1)">
        <text x="300" :y="411 + 50 * i" :style="{ fill: yes ? mint : rose }">
          {{ i === 0 ? '∀p ∃s' : '∃s ∀p' }} L(p, s) {{ answers[Number(yes)][lang] }}
        </text>
      </g>
    </g>
  </svg>
</template>
<style scoped>
.logic {
  display: block;
  width: 100%;
  height: 100%;
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}
text {
  fill: #fbf7ed;
  font: 500 23px var(--font-mono, monospace);
  text-anchor: middle;
  white-space: pre;
}
.small {
  font-size: 19px;
}
.hit {
  cursor: pointer;
}
.hit:hover,
.hit:focus-visible {
  stroke: #fbf7ed;
  stroke-width: 2.3;
}
</style>

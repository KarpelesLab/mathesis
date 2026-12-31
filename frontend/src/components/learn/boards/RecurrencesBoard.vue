<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => Math.max(0, position(p) + ({ orders: 0, strips: 3, ring: 6 }[p.lesson] ?? 0)))
const f = computed(() => Math.round(s.value))
const colours = ['#71dcca', '#ffcb80', '#ac96ed', '#ff978b']
const labels = [
  '3! = 6',
  '4 × 6 = 24',
  '24 / 2 = 12',
  '6 ÷ 2   ·   5 ÷ 2',
  '5 + 3 = 8',
  '8 + 5 = 13',
  'F₇ = 13',
  '13 + 5 = 18',
  '7 < 8 < 9',
]
const perms = ['012', '021', '102', '120', '201', '210']
const orders = computed(() => {
  if (f.value === 0) return perms
  const all = perms.flatMap((row) => [0, 1, 2, 3].map((i) => row.slice(0, i) + '3' + row.slice(i)))
  return f.value === 1 ? all : [...new Set(all.map((r) => r.replace('3', '0')))]
})
function tiles(n: number): string[] {
  if (n < 0) return []
  if (n === 0) return ['']
  return [...tiles(n - 1).map((t) => t + '1'), ...tiles(n - 2).map((t) => t + '2')]
}
const covers = computed(() => (f.value === 3 ? ['222', '221'] : tiles(f.value === 4 ? 5 : 6)))
const P = (a: number, r: number) => [300 + r * Math.sin((a * Math.PI) / 3), 268 - r * Math.cos((a * Math.PI) / 3)]
function piece(i: number, j: number) {
  const a = i - 0.47,
    b = i + j - 1 + 0.47
  return 'M' + P(a, 155) + 'A155 155 0 0 1 ' + P(b, 155) + 'L' + P(b, 95) + 'A95 95 0 0 0 ' + P(a, 95) + 'Z'
}
</script>
<template>
  <svg viewBox="0 0 600 500">
    <text x="300" y="42" class="large">{{ labels[f] }}</text>
    <g v-if="s < 3" :opacity="1 - reveal(s, 2.29, 0.37)">
      <g
        v-for="(v, i) in orders"
        :key="v"
        :opacity="f === 0 ? 1 : reveal(s, f - 0.55 + (0.27 * i) / orders.length, 0.28)"
        :transform="
          f === 0
            ? 'translate(' + (111 + 230 * Math.floor(i / 3)) + ' ' + (131 + (i % 3) * 107) + ')'
            : f === 1
              ? 'translate(' + (45 + 136 * Math.floor(i / 6)) + ' ' + (110 + (i % 6) * 60) + ') scale(.5)'
              : 'translate(' + (88 + 253 * Math.floor(i / 6)) + ' ' + (110 + (i % 6) * 60) + ') scale(.83)'
        "
      >
        <g v-for="(c, j) in v" :key="j" :transform="'translate(' + 54 * j + ' 0)'">
          <rect y="4" width="48" height="48" rx="9" fill="#345164" />
          <rect width="48" height="48" rx="9" :fill="colours[+c]" />
          <text x="24" y="24" class="dark">{{ 'ABCD'[+c] }}</text>
        </g>
      </g>
    </g>
    <g v-if="s > 2 && s < 6" :opacity="reveal(s, 2.44, 0.44) * (1 - reveal(s, 5.32, 0.31))">
      <g
        v-for="(t, i) in covers"
        :key="i"
        :transform="
          f === 3
            ? 'translate(102 ' + (149 + 137 * i) + ') scale(1.77)'
            : f === 4
              ? 'translate(' + (73 + (i >= 5 ? 260 : 0)) + ' ' + (103 + (i >= 5 ? i - 5 : i) * 65) + ')'
              : 'translate(' + (54 + 260 * Math.floor(i / 7)) + ' ' + (89 + 51 * (i % 7)) + ')'
        "
      >
        <rect v-if="f === 3 && i === 1" x="152" width="34" height="34" rx="5" class="guide" />
        <g
          v-for="(n, j) in t"
          :key="j"
          :opacity="f === 3 && i === 1 && j === 2 ? 0 : 1"
          :transform="
            'translate(' +
            38 *
              t
                .slice(0, j)
                .split('')
                .reduce((a, b) => a + Number(b), 0) +
            ' 0)'
          "
        >
          <rect :width="+n * 38 - 4" height="34" rx="6" :fill="n === '1' ? colours[0] : colours[1]" />
          <path v-if="n === '2'" d="M36 6V28" stroke="#c4814d" stroke-width="2" />
          <circle v-if="f > 3 && j === t.length - 1" :cx="+n * 19 - 2" cy="17" r="5" fill="var(--ink)" />
        </g>
      </g>
      <text x="300" y="463" class="mint">{{ f === 3 ? '2 + 2 + 1' : f === 4 ? 'T₄ + T₃' : 'T₅ + T₄' }}</text>
    </g>
    <g v-if="s > 5 && s < 8" :opacity="reveal(s, 5.45, 0.43) * (1 - reveal(s, 7.3, 0.34))">
      <g v-for="i in [0, 1, 2, 3, 4, 5]" :key="i">
        <path :d="piece(i, 1)" fill="var(--mint)" />
        <text :x="P(i, 185)[0]" :y="P(i, 185)[1]">{{ i + 1 }}</text>
      </g>
      <path :d="piece(1, 2)" fill="var(--sun)" />
      <path :d="piece(5, 2)" fill="var(--sun)" :opacity="reveal(s, 6)" />
      <path
        :d="'M' + P(-0.5, 65) + 'L' + P(-0.5, 188)"
        stroke="var(--rose)"
        stroke-width="4"
        stroke-dasharray="6 6"
      />
      <text x="300" y="268" class="large">{{ f === 6 ? '13' : '+5' }}</text>
    </g>
    <g v-if="s > 7" :opacity="reveal(s, 7.47, 0.48)">
      <g
        v-for="i in 8"
        :key="i"
        :transform="'translate(' + (170 + 99 * ((i - 1) % 3)) + ' ' + (111 + 99 * Math.floor((i - 1) / 3)) + ')'"
      >
        <rect width="79" height="79" rx="12" fill="#27465e" />
        <text x="39" y="25">{{ i }}</text>
        <rect
          v-for="(n, j) in tiles(5)[i - 1]"
          :key="j"
          :x="
            7 +
            13 *
              tiles(5)
                [i - 1].slice(0, j)
                .split('')
                .reduce((v, k) => v + Number(k), 0)
          "
          y="47"
          :width="+n * 13 - 2"
          height="18"
          rx="3"
          :fill="n === '1' ? colours[0] : colours[1]"
        />
      </g>
      <rect x="368" y="309" width="79" height="79" rx="12" class="guide" />
      <text x="408" y="348" class="sun">9</text>
      <text x="300" y="446" class="sun">8 = 2³ • 9 = 3²</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

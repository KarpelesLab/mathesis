<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ choices: 0, bias: 3, replay: 6 }[p.lesson] ?? 0))
const colour = ['var(--mint)', 'var(--iris)', 'var(--sun)']
const pair = computed(() => reveal(s.value, 0) - reveal(s.value, 1))
const fourth = computed(() => reveal(s.value, 1))
const circle = (a: number, r: number) => [r * Math.sin(a), -r * Math.cos(a)]
const sectors = computed(() =>
  Array.from({ length: 4 }, (_, i) => {
    const span = (2 * Math.PI) / (3 + fourth.value)
    const a = i * span,
      b = Math.min(2 * Math.PI, a + span)
    return {
      path: 'M0 0L' + circle(a, 174) + 'A174 174 0 0 1 ' + circle(b, 174) + 'Z',
      loc: circle((a + b) / 2, 114),
    }
  }),
)
const angle = computed(() => {
  if (p.reduced) return 20
  const turn = Math.floor(p.time / 4) % 3
  return 20 + 120 * turn + 480 * reveal(p.time % 4, 0.15, 3)
})
const sort = computed(() => reveal(s.value, 3))
const reject = computed(() => reveal(s.value, 4))
const tickets = computed(() =>
  Array.from({ length: 8 }, (_, n) => {
    const start = 100 + 133 * (n % 4),
      y = 159 + 180 * Math.floor(n / 4)
    const col = n % 3,
      rank = Math.floor(n / 3)
    const target = 127 + 173 * col
    const retry = n >= 6 ? reject.value : 0
    return {
      x: start + (target - start) * sort.value + (106 + 162 * (n - 6) - target) * retry,
      y: y + (313 - 85 * rank - y) * sort.value + 60 * reject.value * (1 - retry) - 73 * retry,
      w: 100 - 22 * sort.value,
      h: 123 - 49 * sort.value,
      retry,
    }
  }),
)
// Exact default SeededInteger runs for the examples, kept fixed for step replay.
const seq42 = '202200212222021011110011'
const seq43 = '001120122202'
const change = computed(() => reveal(s.value, 6))
const extend = computed(() => reveal(s.value, 7))
const comparison = computed(() =>
  change.value < 0.5 ? seq42.slice(0, 12) : extend.value < 0.5 ? seq43 : seq42.slice(12),
)
const bar = computed(() => {
  const data = extend.value < 0.5 ? seq42.slice(0, 12) : seq42
  return colour.map((_, i) => data.split(String(i)).length - 1)
})
const high = computed(() => (p.reduced ? -1 : Math.floor(p.time * 2) % 14))
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="card" x2="0" y2="1">
        <stop stop-color="#264b68" />
        <stop offset="1" stop-color="#14324b" />
      </linearGradient>
    </defs>
    <g v-if="s < 3" :opacity="1 - reveal(s, 2.31, 0.36)">
      <g :transform="'translate(' + (300 - 145 * pair) + ' 222) scale(' + (1 - 0.33 * pair) + ')'">
        <circle r="188" stroke="#42607d" stroke-width="5" />
        <g v-for="(q, i) in sectors" :key="i" :opacity="i === 3 ? fourth : 1">
          <path :d="q.path" :fill="colour[Math.min(i, 2)]" stroke="var(--ink)" stroke-width="6" />
          <text :x="q.loc[0]" :y="q.loc[1]" class="large dark">{{ Math.min(i, 2) }}</text>
        </g>
        <g :transform="'rotate(' + angle + ')'">
          <path d="M-11 25 0 -158 11 25Z" fill="var(--ink)" stroke="white" stroke-width="2" />
          <circle r="16" fill="var(--ink)" stroke="white" stroke-width="3" />
        </g>
      </g>
      <g :opacity="pair">
        <g v-for="i in [0, 1, 2]" :key="i">
          <text :x="351 + 82 * i" y="85" class="small">{{ i }}</text>
          <text x="294" :y="145 + 78 * i" class="small">{{ i }}</text>
          <g
            v-for="j in [0, 1, 2]"
            :key="j"
            :transform="'translate(' + (351 + 82 * j) + ' ' + (145 + 78 * i) + ')'"
          >
            <rect
              x="-35"
              y="-32"
              width="70"
              height="64"
              rx="13"
              fill="url(#card)"
              :stroke="i === j ? colour[i] : 'none'"
              stroke-width="3"
            />
            <circle cx="-15" r="12" :fill="colour[i]" />
            <circle cx="15" r="12" :fill="colour[j]" />
          </g>
        </g>
      </g>
      <text x="300" y="452" class="large">
        {{ s < 0.5 ? '⅓ + ⅓ + ⅓' : s < 1.5 ? '3 / 9 = 1 / 3' : '¼ + ¼ + ½' }}
      </text>
    </g>
    <g v-if="s > 2 && s < 6" :opacity="reveal(s, 2.44, 0.44) * (1 - reveal(s, 5.29, 0.34))">
      <text x="300" y="48" class="large" :opacity="1 - reject">
        {{ s < 3.5 ? '2 × 2 × 2 = 8' : '0, 1, 2, 0, 1, 2, 0, 1' }}
      </text>
      <g :opacity="reject">
        <path d="M337 70h126a33 33 0 1 1 0 66h-94l13 -12m-13 12 13 12" stroke="var(--rose)" stroke-width="4" />
        <text x="441" y="104" class="rose">
          {{ p.lang === 'fr' ? 'Rejouer' : p.lang === 'ja' ? '再抽選' : 'Retry' }}
        </text>
      </g>
      <g v-for="(t, i) in tickets" :key="i" :transform="'translate(' + t.x + ' ' + t.y + ')'">
        <rect
          :x="-t.w / 2"
          :y="-t.h / 2"
          :height="t.h"
          :width="t.w"
          rx="13"
          fill="url(#card)"
          :stroke="t.retry ? 'var(--rose)' : sort > 0.5 ? colour[i % 3] : '#547a95'"
          stroke-width="2"
        />
        <text y="-26" :opacity="1 - sort" class="mint">{{ i.toString(2).padStart(3, '0') }}</text>
        <path d="M-38 -1H38" class="guide" :opacity="1 - sort" />
        <text :y="27 * (1 - sort)" class="large">{{ i }}</text>
      </g>
      <g
        v-for="i in [0, 1, 2]"
        :key="i"
        :opacity="sort"
        :transform="'translate(' + (127 + 173 * i) + ' ' + (398 + 57 * reject) + ')'"
      >
        <rect x="-67" y="-28" width="134" height="56" rx="16" :fill="colour[i]" />
        <text class="dark">{{ i }} → {{ reject > 0.5 ? '2/6' : i === 2 ? '2/8' : '3/8' }}</text>
      </g>
    </g>
    <g v-if="s > 5" :opacity="reveal(s, 5.42, 0.42)">
      <g
        v-for="(run, i) in [seq42.slice(0, 12), comparison]"
        :key="i"
        :transform="'translate(0 ' + (109 + i * 125) + ')'"
      >
        <text x="300" y="-61">
          {{ i === 0 || s < 6.5 ? '42 · 1–12' : s < 7.5 ? '43 · 1–12' : '42 · 13–24' }}
        </text>
        <g v-for="(n, k) in run" :key="k" :transform="'translate(' + (58 + k * 44) + ' 0)'">
          <rect x="-19" width="38" y="-28" height="56" rx="7" :fill="colour[Number(n)]" />
          <text class="dark">{{ n }}</text>
          <path v-if="s < 6.5 && high === k" d="M-18 38H18" stroke="white" stroke-width="4" />
        </g>
      </g>
      <g :opacity="1 - change">
        <path d="M150 340H430a30 30 0 1 1 0 60H150l17 -12m-17 12 17 12" stroke="var(--mint)" stroke-width="4" />
        <text x="300" y="370" class="sun">42 → 42</text>
      </g>
      <g :opacity="change * (1 - extend)">
        <g v-for="(n, i) in [8, 5]" :key="i" :transform="'translate(0 ' + (349 + 72 * i) + ')'">
          <text x="71" class="small">{{ 42 + i }}</text>
          <rect v-for="j in n" :key="j" :x="83 + 39 * j" y="-21" width="31" height="42" rx="7" fill="var(--sun)" />
          <text x="516" class="sun">{{ n }} / 12</text>
        </g>
      </g>
      <g v-for="(n, i) in bar" :key="i" :transform="'translate(0 ' + (322 + 60 * i) + ')'" :opacity="extend">
        <text x="71" class="small">{{ i }}</text>
        <rect v-for="j in n" :key="j" :x="83 + 39 * j" y="-19" width="31" height="38" rx="7" :fill="colour[i]" />
        <text x="516">{{ n }} / 24</text>
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

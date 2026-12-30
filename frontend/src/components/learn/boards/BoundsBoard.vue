<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ measure: 0, products: 3, dependency: 6 }[p.lesson] ?? 0))
const pulse = (period: number, phase = 0) => (p.reduced ? 0 : Math.sin((2 * Math.PI * p.time) / period + phase))
const double = computed(() => reveal(s.value, 1))
const plank = computed(() => 2 + pulse(6) * (1 - reveal(s.value, 0)))
const stop = computed(() => reveal(s.value, 3))
const linked = computed(() => reveal(s.value, 6))
const x = computed(() => 2 + (p.reduced ? 0.5 : pulse(5, 0.35)) * (1 - stop.value + linked.value))
const y = computed(() => 2 + pulse(7, 2) * (1 - stop.value) + (2 - x.value) * linked.value)
const area = computed(() => Math.round(100 * x.value * y.value) / 100)
const range = computed(() => [1 + 2 * reveal(s.value, 7), 9 - 5 * reveal(s.value, 7)])
const X = (v: number) => 136 + 106 * v
const Y = (v: number) => 367 - 106 * v
const tick = (v: number) => 48 + 56 * v
const fmt = (n: number) => n.toFixed(2).replace('.', p.lang === 'fr' ? ',' : '.')
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="wood" x2="0" y2="1">
        <stop stop-color="#ffd893" />
        <stop offset="1" stop-color="#b8744e" />
      </linearGradient>
      <linearGradient id="garden" x2="1" y2="1">
        <stop stop-color="#3caaa2" />
        <stop offset="1" stop-color="#1d5f72" />
      </linearGradient>
      <pattern
        id="seeds"
        width="26.5"
        height="26.5"
        patternUnits="userSpaceOnUse"
        patternTransform="translate(136 367)"
      >
        <path d="M13 19Q1 18 4 7Q14 8 13 19M13 19Q14 5 23 5Q24 17 13 19Z" fill="#a1ecbb" />
      </pattern>
    </defs>
    <g v-if="s < 3" :opacity="1 - reveal(s, 2.33, 0.32)">
      <text x="300" y="67" class="large">
        {{ s < 0.5 ? '1 ≤ x ≤ 3' : s < 1.5 ? '2 ± 1' : '(2 ± 1) + (2 ± 1)' }}
      </text>
      <g :transform="'translate(60 0) scale(' + 1 / (1 + double) + ' 1)'">
        <rect y="151" :width="160 * plank" height="76" rx="4" fill="url(#wood)" />
        <path
          :transform="'scale(' + plank / 2 + ' 1)'"
          d="M6 181 Q60 155 142 178 T316 195 M5 211Q86 206 130 211 T315 214 M184 186Q210 174 234 189 Q195 201 184 186"
          fill="none"
          stroke="#b6794b"
          stroke-width="2"
        />
        <rect :x="320" y="151" :width="320 * double" height="76" rx="4" fill="url(#garden)" />
        <rect
          :x="160 * (1 + double)"
          y="239"
          :width="320 * (1 + double)"
          height="63"
          fill="var(--mint)"
          fill-opacity=".22"
        />
        <path d="M0 273H960" :transform="'scale(' + (1 + double) / 2 + ' 1)'" class="line" />
        <g
          v-for="i in double > 0.76 ? [0, 1, 2, 3, 4, 5, 6] : [0, 1, 2, 3]"
          :key="i"
          :opacity="i <= 3 ? 1 : reveal(double, 0.77, 0.23)"
          :transform="'translate(' + 160 * i + ' 273) scale(' + (1 + double) + ' 1)'"
        >
          <path d="M0 -14v28" stroke="var(--muted)" stroke-width="2" />
          <text y="61">{{ i }}</text>
        </g>
      </g>
      <path v-if="s < 1" :d="'M' + (60 + 160 * plank) + ' 128v169'" stroke="var(--sun)" stroke-width="4" />
      <g :opacity="reveal(s, 0)">
        <path d="M220 273H540 M234 263l-14 10 14 10M526 263l14 10 -14 10" stroke="var(--mint)" stroke-width="4" />
        <circle cx="380" cy="273" r="10" fill="var(--sun)" />
        <text x="380" y="404" class="large mint">[{{ double > 0.5 ? '2, 6' : '1, 3' }}] m</text>
      </g>
    </g>
    <g
      v-if="s > 2 && s < 8"
      :opacity="
        reveal(s, 2.44, 0.39) * (1 - reveal(s, 5.28, 0.37) + reveal(s, 6.35, 0.42)) * (1 - reveal(s, 7.36, 0.32))
      "
    >
      <path d="M136 37V367H469" class="line" />
      <g v-for="i in [1, 2, 3]" :key="i">
        <text :x="X(i)" y="389" class="small">{{ i }}</text>
        <text :y="Y(i)" x="110" class="small">{{ i }}</text>
        <path :d="'M' + X(i) + ' 367V49H136'" class="guide" />
      </g>
      <rect x="136" :y="Y(y)" :width="x * 106" :height="y * 106" fill="url(#garden)" />
      <rect
        x="136"
        :y="Y(y)"
        :width="x * 106"
        :height="y * 106"
        fill="url(#seeds)"
        stroke="url(#wood)"
        stroke-width="7"
      />
      <rect
        :x="X(1)"
        :y="Y(3)"
        width="212"
        height="212"
        stroke="var(--mint)"
        stroke-dasharray="7 6"
        stroke-width="3"
        fill="var(--mint)"
        :fill-opacity="0.12 * (1 - linked)"
      />
      <g
        v-for="([a, b], i) in [
          [1, 1],
          [3, 1],
          [1, 3],
          [3, 3],
        ]"
        :key="i"
        :opacity="reveal(s, 3.1 + i * 0.15, 0.36) * (1 - linked)"
      >
        <circle :cx="X(a)" :cy="Y(b)" r="22" fill="var(--iris)" />
        <text :x="X(a)" :y="Y(b)" class="dark">{{ a * b }}</text>
      </g>
      <path d="M242 49 454 261" :opacity="linked" stroke="var(--sun)" stroke-width="4" />
      <circle :cx="X(x)" :cy="Y(y)" r="10" fill="var(--sun)" stroke="var(--ink)" stroke-width="3" />
      <text v-if="s < 4.3 || s > 6" x="300" y="449" class="sun large">A = {{ fmt(area) }} m²</text>
    </g>
    <g v-if="s > 5 && s < 7" :opacity="reveal(s, 5.42, 0.37) * (1 - reveal(s, 6.27, 0.36))">
      <text x="300" y="61" class="large">x − x = 0</text>
      <g v-for="i in [0, 1, 2]" :key="i" :transform="'translate(0 ' + (137 + i * 72) + ')'">
        <path :d="'M300 0H' + (300 + 68 * (1 + i))" stroke="var(--mint)" stroke-width="17" />
        <path :d="'M' + (300 + 68 * (1 + i)) + ' 20H300l12 -8m-12 8 12 8'" stroke="var(--sun)" stroke-width="4" />
        <text x="157" y="10">{{ i + 1 }} − {{ i + 1 }}</text>
      </g>
      <path d="M164 382H436" stroke="var(--iris)" stroke-width="8" />
      <circle cx="300" cy="382" r="12" fill="var(--sun)" />
      <g v-for="i in [-2, 0, 2]" :key="i">
        <text :x="300 + 68 * i" y="430">{{ i }}</text>
      </g>
      <text x="164" y="344" class="small iris">1 − 3</text>
      <text x="436" y="344" class="small iris">3 − 1</text>
    </g>
    <g v-if="s > 7" :opacity="reveal(s, 7.45, 0.44)">
      <text x="300" y="56" class="large">4 − (x − 2)²</text>
      <rect x="100" y="130" width="400" height="182" fill="var(--mint)" fill-opacity=".09" />
      <path d="M100 312Q300 -52 500 312" stroke="var(--mint)" stroke-width="5" />
      <g v-for="i in [1, 2, 3]" :key="i">
        <path :d="'M' + (200 * i - 100) + ' 316V' + (i === 2 ? 130 : 312)" class="guide" />
        <circle :cx="200 * i - 100" :cy="i === 2 ? 130 : 312" r="9" fill="var(--sun)" />
        <text :x="200 * i - 100" :y="i === 2 ? 97 : 269" class="sun">{{ i === 2 ? '4' : '3' }}</text>
        <text :x="200 * i - 100" y="350" class="small">x = {{ i }}</text>
      </g>
    </g>
    <g v-if="(s > 4 && s < 6) || s > 7" :opacity="reveal(s, 4.3, 0.5) * (1 - reveal(s, 5.3, 0.3) + reveal(s, 7))">
      <path d="M48 426H552" class="line" />
      <line :x1="tick(range[0])" :x2="tick(range[1])" y1="426" y2="426" stroke="var(--mint)" stroke-width="9" />
      <text v-for="i in 9" :key="i" :x="tick(i)" y="457" class="small">{{ i }}</text>
      <circle v-if="s < 6" :cx="tick(5)" cy="426" r="11" fill="var(--sun)" />
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

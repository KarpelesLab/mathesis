<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ bounds: 0, simpson: 3, gauss: 6 }[p.lesson] ?? 0))
const labels = {
  area: t('Area', 'Aire', '面積'),
  width: t('Gap', 'Écart', '上下の差'),
  weights: t('Weights', 'Poids', '重み'),
  center: t('Symmetry', 'Symétrie', '対称性'),
}
const d = computed(() => {
  const v = s.value,
    cut = reveal(v, 0),
    refine = reveal(v, 1),
    pins = reveal(v, 2),
    error = reveal(v, 4),
    move = reveal(v, 5),
    solve = reveal(v, 6),
    test = reveal(v, 7)
  const n = Math.round(1 + 3 * cut + 28 * refine),
    power = 2 + 2 * pins + 2 * test
  const x = (u: number) => 300 + (u - 0.5) * (304 + 132 * pins)
  const y = (u: number) => 373 - 38 * pins - u * 304
  const q = (u: number) => 1.75 * u * u - 0.75 * u
  const path = (f: (u: number) => number, a = 0, b = 1) =>
    Array.from({ length: 121 }, (_, i) => {
      const u = a + ((b - a) * i) / 120
      return x(u) + ',' + y(f(u))
    }).join(' ')
  const slivers = [0, 0.5].map((u) => path((v) => v ** 4, u, u + 0.5) + ' ' + path(q, u + 0.5, u))
  const curve = path((u) => u ** power)
  const lower = ((n - 1) * (2 * n - 1)) / (6 * n * n)
  const a = 1 - (1 - Math.sqrt(0.6)) * move
  const nodes = [(1 - a) / 2, 0.5, (1 + a) / 2]
  return { x, y, q, path, curve, power, n, lower, cut, pins, slivers, error, move, solve, test, nodes }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g :opacity="1 - d.pins">
      <text x="300" y="35" class="mint">{{ s < 0.5 ? '1 m × 1 m' : 'n = ' + d.n }}</text>
      <rect x="148" y="69" width="304" height="304" class="guide" />
      <g v-for="i in d.n" :key="i">
        <rect
          :x="d.x((i - 1) / d.n)"
          :y="d.y((i / d.n) ** 2)"
          :width="304 / d.n"
          :height="(304 * (2 * i - 1)) / d.n ** 2"
          fill="#ffd18348"
          stroke="var(--sun)"
          :stroke-width="d.n < 12 ? 1.7 : 0.8"
        />
        <rect
          :x="d.x((i - 1) / d.n)"
          :y="d.y(((i - 1) / d.n) ** 2)"
          :width="304 / d.n"
          :height="304 * ((i - 1) / d.n) ** 2"
          fill="#7ce5d55a"
          stroke="#7ce5d580"
        />
      </g>
      <text x="117" y="69" class="small">1</text>
      <text x="300" y="446" class="sun" v-if="s < 0.5">0 ≤ {{ labels.area[lang] }} ≤ 1 L</text>
      <text x="300" y="446" v-else-if="s < 1.5" class="sun">
        {{ d.lower.toFixed(5) }} ≤ A ≤ {{ (d.lower + 1 / d.n).toFixed(5) }}
      </text>
      <text x="300" y="446" class="sun" v-else>{{ labels.width[lang] }} = 1 / {{ d.n }} L</text>
    </g>
    <polygon
      :points="d.curve + ' ' + d.x(1) + ',' + d.y(0)"
      fill="var(--mint)"
      :opacity="0.5 - 0.37 * d.cut + 0.07 * d.pins"
    />
    <path :d="'M' + d.x(0) + ' ' + d.y(1) + 'V' + d.y(0) + 'H' + d.x(1)" class="line" />
    <text :x="d.x(0)" :y="d.y(0) + 24" class="small">{{ d.move > 0.5 && d.test < 0.5 ? '−1' : '0' }}</text>
    <text :x="d.x(1)" :y="d.y(0) + 24" class="small">1</text>
    <polyline :points="d.curve" stroke="var(--mint)" stroke-width="4" />
    <g v-if="d.pins" :opacity="d.pins">
      <text x="170" y="66" class="mint large">{{ d.test > 0.5 ? 'x⁶' : 'x⁴' }}</text>
      <g :opacity="1 - d.move">
        <text x="170" y="121" class="sun">q(x)</text>
        <polyline :points="d.path(d.q)" stroke="var(--sun)" stroke-width="3" />
        <g :opacity="d.error">
          <polygon
            v-for="k in [0, 1]"
            :key="k"
            :points="d.slivers[k]"
            :fill="k ? 'var(--rose)' : 'var(--mint)'"
            fill-opacity=".7"
          />
          <path d="M189 344L216 240M428 218L378 156" class="guide" />
          <text x="216" y="220" class="mint large">+</text>
          <text x="375" y="134" class="rose large">−</text>
        </g>
      </g>
      <g :opacity="d.move * (1 - d.test)">
        <path d="M300 96V335" class="guide" />
        <path
          :d="'M' + d.x(d.nodes[0]) + ' 170v-15H' + d.x(d.nodes[2]) + 'v15M300 139v31'"
          stroke="var(--sun)"
          stroke-width="2"
        />
        <text x="214" y="128" class="sun">a</text>
        <text x="385" y="128" class="sun">a</text>
        <text v-for="(u, i) in d.nodes" :key="i" :x="d.x(u)" y="365" class="sun">{{ ['−a', '0', 'a'][i] }}</text>
        <text x="315" y="61" class="small">{{ d.solve > 0.5 ? 'a² = 3 / 5' : labels.center[lang] }}</text>
      </g>
      <g v-for="(u, i) in d.nodes" :key="i">
        <line
          :x1="d.x(u)"
          :x2="d.x(u)"
          :y1="d.y(u ** d.power)"
          :y2="d.y(0)"
          stroke="var(--sun)"
          stroke-dasharray="6 6"
          stroke-width="2"
        />
        <circle :cx="d.x(u)" :cy="d.y(u ** d.power)" r="7" class="sun" />
        <text
          v-if="d.move < 0.5 && d.error < 0.5"
          :x="d.x(u) + (i === 2 ? -34 : 0)"
          :y="d.y(u ** d.power) + (i === 2 ? 0 : -32)"
          class="halo"
        >
          {{ ['0', '1/16', '1'][i] }}
        </text>
      </g>
      <text v-if="s < 3.5" x="300" y="444" class="sun">q(x) = (7x² − 3x) / 4</text>
      <g v-else-if="s < 4.5 || (s > 6.5 && s < 7.5)">
        <g v-for="(w, i) in s < 4.5 ? [1, 4, 1] : [5, 8, 5]" :key="i">
          <circle
            v-for="j in w"
            :key="j"
            :cx="d.x(d.nodes[i]) + (j - (w + 1) / 2) * 17"
            cy="407"
            r="7"
            class="sun"
          />
          <text :x="d.x(d.nodes[i])" y="449" class="sun">{{ w }}/{{ s < 4.5 ? 6 : 18 }}</text>
        </g>
      </g>
      <text v-else-if="s < 5.5" x="300" y="436" class="large">
        5/24
        <tspan class="rose">− 1/120</tspan>
        = 1/5
      </text>
      <text v-else-if="s < 6.5" x="300" y="436" class="sun large">(−a)³ + a³ = 0</text>
      <g v-else>
        <text x="269" y="167" class="sun">{{ labels.weights[lang] }}</text>
        <text x="270" y="206">5 : 8 : 5</text>
        <text x="300" y="436" class="large">
          57/400
          <tspan class="mint">+ 1/2800</tspan>
          = 1/7
        </text>
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

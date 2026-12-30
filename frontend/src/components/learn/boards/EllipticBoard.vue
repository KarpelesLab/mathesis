<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ curve: 0, chord: 3, tangent: 6 }[p.lesson] ?? 0))

const X = (x: number) => 258 + 118 * x
const Y = (y: number) => 244 - 59 * y
const h = (x: number) => Math.sqrt(Math.max(0, x * x * x - 2 * x))
const curves = [
  [-Math.SQRT2, 0],
  [Math.SQRT2, 2.45],
].map(([a, b]) =>
  Array.from({ length: 321 }, (_, i) => {
    const x = a + (b - a) * Math.sin((Math.abs(i - 160) * Math.PI) / 320) ** 2
    return X(x) + ',' + Y(Math.sign(i - 160) * h(x))
  }).join(' '),
)
const mx = computed(() => (p.reduced ? 1.7 : 1.99 - 0.5 * (0.5 + 0.5 * Math.cos(p.time * 1.55))))
const slope = computed(() => (s.value >= 6.5 ? 2.5 : (h(mx.value) - 2) / (mx.value - 2)))
const sample = computed(() => (s.value < 0.5 && !p.reduced ? 2 + 0.19 * Math.sin(p.time * 1.6) : 2))
const caption = computed(
  () =>
    [
      'y² = x³ − 2x',
      'y = ±√(x³ − 2x)',
      '1³ − 2 = −1',
      'P = (0, 0)    Q = (2, 2)',
      'x(x − 2)(x + 1) = 0',
      'P + Q = (−1, 1)',
      'm ≈ ' + slope.value.toFixed(3),
      'y = 5x/2 − 3',
      '2Q = (9/4, −21/8)',
    ][Math.max(0, Math.round(s.value))],
)
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <clipPath id="ecClip"><rect x="28" y="55" width="548" height="385" rx="12" /></clipPath>
    </defs>
    <text x="300" y="32" class="large">{{ caption }}</text>
    <g clip-path="url(#ecClip)">
      <path v-for="i in [-1, 1, 2]" :key="i" :d="'M' + X(i) + ' 55V440'" class="guide" />
      <path v-for="i in [-3, -2, -1, 1, 2, 3]" :key="i" :d="'M32 ' + Y(i) + 'H570'" class="guide" />
      <path d="M32 244H570M258 55V435" class="line" />
      <g v-if="s < 2.65" :opacity="reveal(s, 1)">
        <rect :x="X(0)" y="65" :width="118 * Math.SQRT2" height="370" fill="var(--rose)" opacity=".13" />
        <path :d="'M' + X(1) + ' 82V397'" stroke="var(--rose)" stroke-width="3" />
        <text :x="X(1)" y="108" class="rose halo">x = 1</text>
      </g>
      <polyline
        v-for="path in curves"
        :key="path"
        :points="path"
        stroke="var(--mint)"
        stroke-width="4"
        pathLength="1"
        :stroke-dasharray="reveal(s, 0) + ' 1'"
      />
      <g v-if="s < 2.5">
        <path :d="'M' + X(sample) + ' 55V440'" stroke="var(--sun)" stroke-width="2.5" />
        <g v-for="i in [-1, 1]" :key="i">
          <circle :cx="X(sample)" :cy="Y(i * h(sample))" r="7" class="sun" />
          <text :x="X(sample) - 52" :y="Y(i * h(sample))" class="sun halo">{{ (i * h(sample)).toFixed(2) }}</text>
        </g>
      </g>
      <g v-else-if="s < 5.6">
        <path
          :d="
            'M' +
            X(-1.6 * reveal(s, 3)) +
            ' ' +
            Y(-1.6 * reveal(s, 3)) +
            'L' +
            X(2 * reveal(s, 2.5, 0.5)) +
            ' ' +
            Y(2 * reveal(s, 2.5, 0.5))
          "
          stroke="var(--sun)"
          stroke-width="3"
        />
        <circle cx="258" cy="244" r="7" class="sun" />
        <text x="280" y="271" class="halo">P</text>
        <circle cx="140" cy="303" r="7" class="sun" :opacity="reveal(s, 3)" />
        <g :opacity="reveal(s, 4)">
          <path d="M140 303V185" stroke="var(--rose)" stroke-width="2" stroke-dasharray="5 5" />
          <circle cx="140" :cy="303 - 118 * reveal(s, 4)" r="8" class="rose" />
          <text x="140" y="147" class="rose halo">P + Q</text>
        </g>
      </g>
      <g v-else>
        <path
          :d="'M' + X(-0.4) + ' ' + Y(2 - 2.4 * slope) + 'L' + X(2.6) + ' ' + Y(2 + 0.6 * slope)"
          stroke="var(--sun)"
          stroke-width="3"
        />
        <circle v-if="s < 6.5" :cx="X(mx)" :cy="Y(h(mx))" r="8" class="iris" />
        <path v-if="s >= 6.5" d="M376 273.5H494V126" class="guide" />
        <g :opacity="reveal(s, 7)">
          <path d="M523.5 89V399" stroke="var(--rose)" stroke-width="2" stroke-dasharray="5 5" />
          <circle cx="523.5" cy="89" r="6" class="sun" />
          <circle cx="523.5" :cy="89 + 310 * reveal(s, 7)" r="8" class="rose" />
          <text x="487" y="422" class="rose halo">2Q</text>
        </g>
      </g>
      <g v-if="s > 2.5">
        <circle cx="494" cy="126" r="8" class="sun" />
        <text x="466" y="102" class="halo sun">Q</text>
      </g>
    </g>
    <text v-for="i in [-1, 0, 1, 2]" :key="i" :x="X(i)" y="465" class="small">{{ i }}</text>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

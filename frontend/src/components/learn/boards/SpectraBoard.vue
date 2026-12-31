<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ pairs: 0, edges: 3, surface: 6 }[p.lesson] ?? 0))

const n = computed(() => Math.max(0, Math.round(s.value)))
const phi = computed(() => (n.value === 1 ? 0 : p.reduced ? 0.82 : p.time * 0.96))
const angle = computed(() => [Math.sin(phi.value), Math.cos(phi.value)])
const points = computed(() => {
  const midpoint = n.value === 3 || n.value === 5
  const single = n.value === 0
  const f = (t: number) =>
    single
      ? Math.sin(2 * Math.PI * t)
      : n.value === 3
        ? Math.SQRT2 * Math.cos(2 * Math.PI * t)
        : Math.sin((n.value === 4 ? 2 : 4) * Math.PI * t)
  const x = (t: number) => (single ? 65 + 470 * t : 113 + 374 * t),
    y = (t: number) => 230 - 90 * f(t)
  const lo = n.value === 3 ? -0.17 : 0,
    hi = n.value === 3 ? 1.17 : 1
  const path =
    'M' +
    Array.from({ length: 181 }, (_, i) => {
      const t = lo + ((hi - lo) * i) / 180
      return [x(t), y(t)]
    }).join('L')
  const samples = Array.from({ length: n.value === 4 ? 3 : 4 }, (_, j) => {
    const t = single ? j / 4 : midpoint ? (j + 0.5) / 4 : (j + 1) / 4
    const value = Math.round((single || n.value === 3 ? 2 : 0) + f(t))
    return { x: x(t), y: y(t), value, frac: single ? j : midpoint ? 2 * j + 1 + '/8' : j + 1 + '/4' }
  })
  const cursor = (phi.value / (2 * Math.PI)) % 1
  return { path, samples, x, y, cursor }
})
const contrast = computed(() => (p.reduced ? 1 : (1 + Math.cos(1.23 * p.time)) / 2))
const pixels = [5, 3, 3, 5, 3, 1, 1, 3, 3, 1, 1, 3, 5, 3, 3, 5]
const amplitude = computed(() => (p.reduced ? 1 : Math.cos(p.time * 1.7)))
const surface = computed(() => {
  const mode = n.value === 7 ? 2 : 4
  const lift = (mode === 2 ? 76 : 43) * amplitude.value
  function sine(x: number) {
    return Math.sin(mode * Math.PI * x)
  }
  function height(x: number, y: number) {
    return sine(x) * sine(y)
  }
  function project(x: number, y: number) {
    return [300 + (x - y) * 246, 250 + (x + y - 1) * 135 - lift * height(x, y)]
  }
  const cells = []
  const count = 24
  const grid = Array.from({ length: count + 1 }, (_, i) =>
    Array.from({ length: count + 1 }, (_, j) => project(i / count, j / count)),
  )
  for (let i = 0; i < count; i++)
    for (let j = 0; j < count; j++) {
      const h = height((i + 0.5) / count, (j + 0.5) / count)
      const d = 'M' + grid[i][j] + 'L' + grid[i + 1][j] + 'L' + grid[i + 1][j + 1] + 'L' + grid[i][j + 1] + 'Z'
      cells.push({ d, shade: 'hsl(' + (h >= 0 ? 172 : 22) + ' 69% ' + (32 + 31 * Math.abs(h)) + '%)' })
    }
  const probes = Array.from({ length: mode === 2 ? 9 : 16 }, (_, i) => {
    const x = mode === 2 ? ((i % 3) + 1) / 4 : ((i % 4) + 0.5) / 4,
      y = mode === 2 ? (Math.floor(i / 3) + 1) / 4 : (Math.floor(i / 4) + 0.5) / 4
    return { pos: project(x, y), val: Math.round(height(x, y)) }
  })
  return { mode, cells, probes }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <marker id="spectrum-pair" refX="7" refY="3.5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 0L7 3.5L0 7Z" class="sun" />
      </marker>
    </defs>
    <g v-if="n === 0 || (n >= 3 && n <= 5)">
      <text x="300" y="44" class="sun">
        {{ ['2 + sin(2πt)', '', '', '2 + √2 cos(2πx)', 'sin(2πx)', 'sin(4πx)'][n] }}
      </text>
      <g v-if="n === 0">
        <path v-for="j in [1, 2, 3]" :key="j" :d="'M65 ' + (410 - 90 * j) + 'H535'" class="guide" />
        <text v-for="j in [1, 2, 3]" :key="j" x="43" :y="410 - 90 * j" class="small">{{ j }}</text>
        <path d="M65 230H535" stroke="var(--sun)" stroke-width="2.2" />
      </g>
      <g v-else>
        <path d="M48 230H552" class="guide" />
        <rect
          v-for="k in [0, 1, 2, 3]"
          :key="k"
          :x="113 + 93.5 * k"
          y="89"
          width="93.5"
          height="284"
          fill="var(--sky)"
          :opacity="k % 2 ? 0.09 : 0.025"
        />
        <path d="M113 89V373M487 89V373" stroke="var(--muted)" stroke-width="3" />
        <circle
          v-for="x in [113, 487]"
          :key="x"
          :cx="x"
          :cy="n === 3 ? 230 - 90 * Math.SQRT2 : 230"
          r="7"
          class="iris"
        />
        <path v-if="n === 3" d="M74 102.72H152M448 102.72H526" stroke="var(--iris)" stroke-width="2.3" />
        <text x="102" y="394" class="small">0</text>
        <text x="496" y="394" class="small">1</text>
      </g>
      <path :d="points.path" stroke="var(--mint)" stroke-width="4" />
      <g v-for="(probe, i) in points.samples" :key="i">
        <path :d="'M' + probe.x + ' 368V' + probe.y" class="guide" />
        <circle :cx="probe.x" :cy="probe.y" r="7.5" class="sun" stroke="var(--ink)" stroke-width="2" />
        <text :x="probe.x" :y="probe.y + (probe.y > 240 ? 26 : -27)" class="sun halo">{{ probe.value }}</text>
        <text :x="probe.x" y="395" class="small">{{ probe.frac }}</text>
      </g>
      <circle
        v-if="!p.reduced"
        :cx="points.x(points.cursor)"
        :cy="points.y(points.cursor)"
        r="9"
        stroke="var(--iris)"
        stroke-width="3"
      />
      <text x="300" y="456" class="mint">
        {{ ['(2 + 3 + 2 + 1) ÷ 4 = 2', '', '', 'DCT-II     C₂ = 2√2', 'DST-I     S₁ = 2', 'DST-II     S₃ = 4'][n] }}
      </text>
    </g>
    <g v-else-if="n < 3">
      <text x="300" y="45" class="sun">
        {{ n === 1 ? 'X = [8, −2i, 0, 2i]' : 'θ = ' + (phi % (Math.PI * 2)).toFixed(2) + ' rad' }}
      </text>
      <g v-for="(d, j) in [1, -1]" :key="j" :transform="'translate(' + (156 + 288 * j) + ' 214)'">
        <circle r="87" stroke="var(--sky)" stroke-width="2" opacity=".56" />
        <path d="M-116 0H116M0 -110V110" class="guide" />
        <path :d="'M0 0H' + 87 * angle[0] + 'V' + 87 * d * angle[1]" stroke="var(--iris)" stroke-width="3.5" />
        <path
          :d="'M0 0L' + 87 * angle[0] + ' ' + 87 * d * angle[1]"
          stroke="var(--sun)"
          stroke-width="4.5"
          marker-end="url(#spectrum-pair)"
        />
        <circle r="5" fill="var(--pale)" />
        <text y="-126" class="small">Im</text>
        <text x="122" y="-19" class="small">Re</text>
        <text y="137" class="mint">
          {{ n === 1 ? (j ? 'X₃ = +2i' : 'X₁ = −2i') : 'Re = ' + (2 * angle[0]).toFixed(2) }}
        </text>
        <text v-if="n === 2" y="172" class="iris">{{ 'Im = ' + (-2 * d * angle[1]).toFixed(2) }}</text>
      </g>
      <text x="300" y="445" class="sun">
        {{ n === 1 ? '(2 − 2) + (−3 + 1)i = −2i' : '(8 + 4 sin θ) / 4 = ' + (2 + angle[0]).toFixed(2) }}
      </text>
    </g>
    <g v-else-if="n === 6">
      <text x="300" y="43" class="sun">C₀₀ = 48</text>
      <g
        v-for="(value, i) in pixels"
        :key="i"
        :transform="'translate(' + (140 + (i % 4) * 80) + ' ' + (87 + Math.floor(i / 4) * 80) + ')'"
      >
        <rect width="77" height="77" rx="5" :fill="'hsl(174 58% ' + (51 + 18 * (value - 3) * contrast) + '%)'" />
        <text x="38" y="38" :class="(value - 3) * contrast < -0.8 ? '' : 'dark'">
          {{ +(3 + (value - 3) * contrast).toFixed(1) }}
        </text>
      </g>
      <text x="300" y="456" class="mint">48 ÷ 16 = 3</text>
    </g>
    <g v-else>
      <text x="300" y="44" class="sun">{{ n === 7 ? 'sin(2πx) sin(2πy)' : 'sin(4πx) sin(4πy)' }}</text>
      <path d="M54 250L300 115L546 250L300 385Z" stroke="var(--muted)" stroke-width="4" />
      <path
        v-for="(face, i) in surface.cells"
        :key="i"
        :d="face.d"
        :fill="face.shade"
        stroke="var(--ink)"
        stroke-width=".8"
      />
      <circle
        v-for="(probe, i) in surface.probes"
        :key="i"
        :cx="probe.pos[0]"
        :cy="probe.pos[1]"
        r="5"
        fill="var(--pale)"
        stroke="var(--ink)"
        stroke-width="1.8"
      />
      <text x="300" y="451" class="mint">
        {{ n === 7 ? 'DST-I × DST-I    3 × 3' : 'DST-II × DST-II    4 × 4' }}
      </text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

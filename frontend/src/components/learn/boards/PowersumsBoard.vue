<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ floors: 0, difference: 3, alternate: 6 }[p.lesson] ?? 0))

const n = computed(() => Math.round(Math.max(0, s.value)))
function progress(start = 0, duration = 1.7) {
  return p.reduced ? 1 : reveal(p.time, start, duration)
}
const trays = computed(() => {
  const stack = n.value === 1 ? progress(0.25, 2.35) : 0
  const intro = n.value === 0 ? progress(0.1, 1.6) : 1
  return [4, 3, 2, 1].map((k, i) => {
    const cx = k % 2 ? 155 : 426,
      cy = k > 2 ? 322 : 137
    const size = 25 + 12 * stack
    const pieces = []
    for (let row = 0; row < k; row++)
      for (let col = 0; col < k; col++) pieces.push([row - col, (row + col - k + 1) * 0.5])
    const lift = (intro - 1) * (k % 2 ? 32 : 20)
    return {
      k,
      i,
      cx,
      cy,
      size,
      pieces,
      x: cx * (1 - stack) + 300 * stack,
      y: (cy + lift) * (1 - stack) + (299 - 37 * i) * stack,
      color: n.value === 6 ? (k % 2 ? 'mint' : 'rose') : ['iris', 'sky', 'sun', 'mint'][i],
      stack,
    }
  })
})
const shell = computed(() => {
  const dist = progress(0.4, 1.75) * 0.78
  const cubes = []
  for (let z = 0; z < 3; z++)
    for (let y = 0; y < 3; y++)
      for (let x = 0; x < 3; x++) {
        const outward = [x, y, z].map((v) => (v === 2 ? 1 : 0))
        const u = x + dist * outward[0],
          v = y + dist * outward[1],
          h = z + dist * outward[2]
        const layer = outward[0] + outward[1] + outward[2]
        cubes.push({ x: 300 + 46 * (u - v), y: 251 + 23 * (u + v) - 46 * h, layer })
      }
  return cubes
})
const cancel = computed(() => {
  const alternate = n.value === 7
  const data = alternate ? [0, 2, 6, 12, 20] : [0, 3, 15, 42, 90]
  return [0, 1, 2, 3].map((i) => {
    const sign = alternate && i % 2 ? -1 : 1
    const left = alternate ? sign * data[i] : -data[i],
      right = sign * data[i + 1]
    const strike = progress(i * 0.55 + 0.32, 0.72)
    return { left, right, total: left + right, strike }
  })
})
function signed(x: number) {
  return x > 0 ? '+' + x : x < 0 ? '−' + -x : '0'
}
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <g id="power-pixel" fill="currentColor" stroke="var(--ink)" stroke-width=".048">
        <path d="M-1 -.5L0 -1L1 -.5V.5L0 1L-1 .5Z" />
        <path d="M-1 -.5L0 0V1L-1 .5Z" fill="var(--ink)" fill-opacity=".3" />
        <path d="M1 -.5L0 0V1L1 .5Z" fill="var(--ink)" fill-opacity=".53" />
      </g>
    </defs>
    <g v-if="n === 0 || n === 1 || n === 6">
      <text x="300" y="37" class="sun">
        {{ n === 6 ? '1 + 9      4 + 16' : n === 0 ? '1²    2²    3²    4²' : '16 + 9 + 4 + 1 = 30' }}
      </text>
      <g v-for="tray in trays" :key="tray.k">
        <g
          :transform="'translate(' + tray.x + ' ' + tray.y + ') scale(' + tray.size + ')'"
          :color="'var(--' + tray.color + ')'"
        >
          <use v-for="(a, j) in tray.pieces" :key="j" href="#power-pixel" :x="a[0]" :y="a[1]" />
        </g>
        <text
          :x="tray.cx"
          :y="tray.cy + (tray.k > 2 ? 87 : 71)"
          :opacity="1 - reveal(tray.stack, 0, 0.3)"
          :style="{ fill: 'var(--' + tray.color + ')' }"
        >
          {{ tray.k }}² = {{ tray.k ** 2 }}
        </text>
      </g>
      <text v-if="n === 6" x="300" y="456" class="large">10 − 20 = −10</text>
      <text v-else x="300" y="459" class="mint">{{ n === 0 ? 'k × k = k²' : 'S(4) = 30' }}</text>
    </g>
    <g v-else-if="n === 2">
      <text x="300" y="42" class="sun">S(k) − S(k−1) = k²</text>
      <g v-for="(height, i) in [0, 1, 5, 14, 30]" :key="i" :transform="'translate(' + (65 + 116 * i) + ' 405)'">
        <rect x="-34" :y="-10 * height" width="68" :height="10 * height" rx="4" fill="var(--sky)" opacity=".16" />
        <rect
          v-if="i"
          x="-34"
          :y="-10 * height"
          width="68"
          :height="10 * i * i"
          rx="4"
          fill="var(--mint)"
          opacity=".63"
        />
        <path v-if="i" :d="'M-81 ' + (-10 * height + 10 * i * i) + 'H45'" class="guide" />
        <text :y="-10 * height - 21">{{ height }}</text>
        <text v-if="i" x="-51" :y="-10 * height + 5 * i * i" class="sun small halo">+{{ i * i }}</text>
        <text y="32" class="small">k={{ i }}</text>
      </g>
      <path d="M26 405H570" class="line" />
    </g>
    <g v-else-if="n === 3">
      <text x="300" y="43" class="sun">3³ − 2³ = 19</text>
      <g
        v-for="(piece, k) in shell"
        :key="k"
        :transform="'translate(' + piece.x + ' ' + piece.y + ') scale(46)'"
        :color="'var(--' + ['muted', 'mint', 'sun', 'rose'][piece.layer] + ')'"
      >
        <use href="#power-pixel" />
      </g>
      <text x="125" y="456" class="mint">3 × 4 = 12</text>
      <text x="325" y="456" class="sun">3 × 2 = 6</text>
      <text x="487" y="456" class="rose">+1</text>
    </g>
    <g v-else-if="n === 4">
      <text x="300" y="43" class="sun">x = 2</text>
      <g
        v-for="(eq, i) in ['3x² + 3x + 1', '− 1.5 (2x + 1)', '+ 0.5', '3x²']"
        :key="eq"
        :transform="'translate(0 ' + (126 + i * 82) + ')'"
      >
        <text x="148">{{ eq }}</text>
        <text x="430" :class="['mint', 'rose', 'sun', 'mint'][i]">
          {{ ['12 + 6 + 1', '−7.5', '+0.5', '= 12'][i] }}
        </text>
        <g v-if="i === 0 || i === 3">
          <rect
            v-for="k in i === 0 ? 19 : 12"
            :key="k"
            :x="286 + k * 14"
            y="23"
            width="11"
            height="11"
            :class="k <= 12 ? 'mint' : k < 19 ? 'sun' : 'rose'"
          />
        </g>
      </g>
      <path d="M55 330H547" class="line" />
      <text x="300" y="458" class="mint">B₃(3) − B₃(2) = 12</text>
    </g>
    <g v-else-if="n === 5 || n === 7">
      <text x="300" y="39" class="sun">{{ n === 5 ? 'B₃(k+1) − B₃(k) = 3k²' : 'E₂(k+1) + E₂(k) = 2k²' }}</text>
      <g v-for="(row, i) in cancel" :key="i" :transform="'translate(0 ' + (110 + 76 * i) + ')'">
        <text x="80" class="small">k = {{ i + 1 }}</text>
        <text x="194" :class="i ? 'iris' : 'mint'">{{ signed(row.left) }}</text>
        <text x="333" :class="i < 3 ? 'iris' : 'mint'">{{ signed(row.right) }}</text>
        <text x="488">= {{ signed(row.total) }}</text>
        <path
          v-if="i < 3"
          d="M355 -15L312 14L217 62L171 90"
          pathLength="1"
          :stroke-dasharray="row.strike + ' 1'"
          stroke="var(--rose)"
          stroke-width="3"
        />
      </g>
      <path d="M55 383H545" class="line" />
      <text x="300" y="435" class="mint large">{{ n === 5 ? '(90 − 0) ÷ 3 = 30' : '(0 − 20) ÷ 2 = −10' }}</text>
    </g>
    <g v-else>
      <text x="300" y="40" class="sun">E₂(x) = x² − x</text>
      <path d="M32 282H567M144 84V419" class="line" />
      <path d="M300 85V420M144 382H300" class="guide" />
      <path d="M40 104.222Q300 659.778 560 104.222" stroke="var(--mint)" stroke-width="4" />
      <circle v-for="x in [144, 456]" :key="x" :cx="x" cy="282" r="6" class="mint" />
      <circle cx="300" cy="382" r="9" class="rose" />
      <text x="126" y="310" class="small">0</text>
      <text x="299" y="253" class="sun halo">½</text>
      <text x="469" y="310" class="small">1</text>
      <text x="414" y="391" class="rose">(½, −¼)</text>
      <text x="300" y="458" class="mint">4 × (−¼) = −1</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

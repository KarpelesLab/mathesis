<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ volume: 0, clearance: 3, shims: 6 }[p.lesson] ?? 0))
const dec = (n: number) => String(n).replace('.', p.lang === 'fr' ? ',' : '.')
const expand = computed(() => reveal(s.value, 0))
const shrink = computed(() => reveal(s.value, 1))
// The coefficients in the notebook decide the fit. Floating point is only used for drawing.
const side = Math.cbrt(2)
const gap = (1.26 - side) * 100000
const blocks = [
  [0, 0, 0],
  [1, 0, 0],
  [0, 1, 0],
  [1, 1, 0],
  [0, 0, 1],
  [0, 1, 1],
  [1, 0, 1],
  [1, 1, 1],
]
const precision = computed(() => reveal(s.value, 6))
const bottom = 375
const top = bottom - gap * 27
const shims = computed(() => {
  const k = precision.value
  return [
    { x: 300 - k * 127, h: 10 - 3 * k },
    { x: 300 + k * 127, h: 8 },
  ]
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="waxSurface" x2=".5" y2="1">
        <stop stop-color="#aaf5e4" />
        <stop offset="1" stop-color="#3bb4b9" />
      </linearGradient>
      <linearGradient id="waxSide" x2=".8" y2=".2">
        <stop stop-color="#357ca2" />
        <stop offset="1" stop-color="#155376" />
      </linearGradient>
      <linearGradient id="shim" x2="0" y2="1">
        <stop stop-color="#ffd990" />
        <stop offset="1" stop-color="#b97640" />
      </linearGradient>
      <pattern id="grain" width="44" height="54" patternUnits="userSpaceOnUse">
        <circle cx="9" cy="16" r="3" fill="#ebffef" opacity=".28" />
        <circle cx="35" cy="34" r="6" fill="#ebffef" opacity=".19" />
      </pattern>
      <clipPath id="exactFocus"><circle cy="197" r="72" /></clipPath>
      <g id="wax" stroke="var(--ink)" stroke-width="2">
        <path d="M0 -100 86.6 -50 0 0 -86.6 -50Z" fill="url(#waxSurface)" />
        <path d="M-86.6 -50 0 0V100L-86.6 50Z" fill="#30a6aa" />
        <path d="M86.6 -50 0 0V100L86.6 50Z" fill="url(#waxSide)" />
      </g>
    </defs>
    <g v-if="s < 4" :opacity="1 - reveal(s, 3.31, 0.35)">
      <text x="300" y="34" class="large">
        {{ s < 0.5 ? '1 m³ + 1 m³' : s < 1.5 ? '2 × 2 × 2' : s < 2.5 ? 'x³ = 2' : dec(1.26) + ' m' }}
      </text>
      <g
        v-for="([i, j, k], n) in blocks"
        :key="n"
        :opacity="(n === 5 || n === 6 ? 1 : expand) * (1 - shrink)"
        :transform="
          'translate(' +
          (300 + (i - j) * (135 - 48.4 * expand)) +
          ' ' +
          (249 + (50 * (i + j) - 100 * k + 14) * expand) +
          ')'
        "
      >
        <use href="#wax" />
      </g>
      <g :opacity="1 - expand">
        <text x="165" y="401" class="mint">1 m</text>
        <text x="435" y="401" class="mint">1 m</text>
        <text x="300" y="247" class="sun large">+</text>
      </g>
      <g :opacity="shrink" :transform="'translate(300 249) scale(' + (2 - (2 - side) * shrink) + ')'">
        <use href="#wax" />
        <path d="M-87 67 0 117M-87 57v20M0 107v20" stroke="var(--sun)" stroke-width="2" />
        <text v-if="shrink > 0.2" x="-48" y="113" class="sun">x</text>
        <g :opacity="reveal(s, 2)">
          <path
            d="M0 -100 86.6 -50V50L0 100 -86.6 50V-50Z M-86.6 -50 0 0 86.6 -50 M0 0V100"
            stroke="var(--sun)"
            stroke-width="3"
            stroke-dasharray="6 6"
          />
        </g>
      </g>
      <text x="300" y="447" class="sun" :opacity="shrink">
        {{ s < 2.5 ? 'x = ∛2' : 'x ≈ ' + dec(1.26) + ' m' }}
      </text>
    </g>
    <g v-if="s > 3 && s < 5" :opacity="reveal(s, 3.46, 0.4) * (1 - reveal(s, 4.3, 0.36))">
      <g v-for="i in [0, 1]" :key="i" :transform="'translate(' + (166 + 268 * i) + ' 192)'">
        <use href="#wax" />
        <path v-if="i === 1" d="M0 -100 86.6 -50V50L0 100 -86.6 50V-50Z" stroke="var(--sun)" stroke-width="4" />
        <text y="-140" :class="i ? 'sun' : 'mint'">{{ i ? '63³' : '(50x)³' }}</text>
        <text y="145" class="large">{{ i ? '250 047' : '250 000' }}</text>
      </g>
      <text x="300" y="192" class="sun large">&lt;</text>
      <use
        v-for="i in 47"
        :key="i"
        href="#wax"
        :opacity="reveal(s, 3.56 + i * 0.006, 0.15)"
        :transform="
          'translate(' + (92 + 23 * ((i - 1) % 16)) + ' ' + (395 + 25 * Math.floor((i - 1) / 16)) + ') scale(.119)'
        "
      />
      <text x="501" y="417" class="sun">+ 47</text>
    </g>
    <g v-if="s > 4 && s < 6" :opacity="reveal(s, 4.47, 0.4) * (1 - reveal(s, 5.28, 0.36))">
      <text x="300" y="57" class="large">50x − 63</text>
      <g v-for="(n, i) in [-1, 0, 1]" :key="i" :transform="'translate(' + (122 + 178 * i) + ' 247)'">
        <rect
          x="-76"
          y="-112"
          width="152"
          height="258"
          rx="20"
          :stroke="i === 0 ? 'var(--sun)' : '#335066'"
          :stroke-width="i === 0 ? 4 : 2"
        />
        <path d="M-49 -76H49V32H-49Z" class="guide" />
        <rect x="-41" :y="-56 - 20 * i" width="82" :height="88 + 20 * i" rx="3" fill="url(#waxSurface)" />
        <rect v-if="i === 2" x="-41" y="-96" width="82" height="20" fill="var(--rose)" />
        <path d="M-56 -76H56" stroke="var(--sun)" stroke-width="3" />
        <text y="69">{{ ['50x < 63', '50x = 63', '50x > 63'][i] }}</text>
        <text y="112" class="large" :class="i === 0 ? 'sun' : 'small'">{{ n }}</text>
      </g>
      <text x="300" y="450" class="sun">x &lt; {{ dec(1.26) }} m</text>
    </g>
    <g v-if="s > 5" :opacity="reveal(s, 5.46, 0.38)">
      <text x="300" y="45" class="large">
        {{
          s < 6.5
            ? '0 < ? < ' + dec(0.1) + ' mm'
            : s < 7.5
              ? '1 m = 100 000 × ' + dec(0.01) + ' mm'
              : dec(0.07) + ' mm < ? < ' + dec(0.08) + ' mm'
        }}
      </text>
      <g v-for="({ x, h }, i) in shims" :key="i" :transform="'translate(' + x + ' 0)'" :opacity="i ? precision : 1">
        <rect x="-93" y="88" width="186" :height="top - 88" fill="url(#waxSurface)" />
        <rect x="-93" y="88" width="186" :height="top - 88" fill="url(#grain)" />
        <path d="M-110 375H110" stroke="var(--pale)" stroke-width="7" />
        <rect x="-85" :y="bottom - h * 27" width="170" :height="h * 27" fill="url(#shim)" />
        <rect v-if="h > gap" x="-85" :y="bottom - h * 27" width="170" :height="(h - gap) * 27" fill="var(--rose)" />
        <path
          v-for="j in Math.floor(h) - 1"
          :key="j"
          :d="'M-85 ' + (375 - 27 * j) + 'h170'"
          stroke="#a96842"
          stroke-width="1.5"
        />
        <path :d="'M-108 ' + top + 'H108'" stroke="var(--mint)" stroke-width="1.5" />
        <text :y="250 + 65 * reveal(s, 7)" class="dark large">{{ dec(Math.round(h) / 100) }}</text>
        <text :y="286 + 64 * reveal(s, 7)" class="dark">mm</text>
        <g v-if="s > 7" :opacity="reveal(s, 7)">
          <g clip-path="url(#exactFocus)">
            <rect x="-72" y="125" width="144" height="144" fill="var(--ink)" />
            <rect x="-72" y="125" width="144" :height="top - 125" fill="url(#waxSurface)" />
            <rect x="-72" :y="top + 108 * (gap - h)" width="144" height="144" fill="url(#shim)" />
            <rect
              v-if="h > gap"
              x="-72"
              :y="top + 108 * (gap - h)"
              width="144"
              :height="108 * (h - gap)"
              fill="var(--rose)"
            />
            <path :d="'M-72 ' + top + 'h144'" stroke="var(--mint)" stroke-width="2" />
          </g>
          <circle cy="197" r="72" stroke="var(--pale)" stroke-width="3.5" />
          <path d="M51 248l37 37" stroke="var(--pale)" stroke-width="10" />
          <text y="104" class="dark small">×4</text>
        </g>
        <text y="418" :class="h < gap ? 'mint' : 'rose'">
          {{ s < 6.5 ? 'x > ' + dec(1.2599) : i ? '100000x > 125992' : '100000x < 125993' }}
        </text>
        <path
          v-if="s > 7"
          :opacity="reveal(s, 7)"
          :d="i ? 'M-10 449l20 20M-10 469l20 -20' : 'M-16 458l12 12 22 -26'"
          :stroke="i ? 'var(--rose)' : 'var(--mint)'"
          stroke-width="5"
        />
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

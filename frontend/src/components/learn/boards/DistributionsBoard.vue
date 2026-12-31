<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ density: 0, quantile: 3, tails: 6 }[p.lesson] ?? 0))
const counts = [1, 2, 4, 9, 15, 19, 19, 15, 9, 4, 2, 1]
const dots = counts.flatMap((n, i) =>
  Array.from({ length: n }, (_, j) => ({
    x: 102 + i * 36,
    y: 336 - j * 14.4,
    delay: 0.09 * j + 0.04 * ((i * 7) % 12),
  })),
)
const labels = {
  count: t('100 pins', '100 pièces', '100 本'),
  pdf: t('Density', 'Densité', '密度'),
  enlarge: t('Tail enlarged', 'Queue agrandie', '裾を拡大'),
  rounded: t('16 decimal places', '16 décimales', '小数第 16 位'),
}
const cutoff = 1.64485362695147
const x = (z: number) => 300 + 72 * z
const y = (z: number) => 344 - 288 * Math.exp((-z * z) / 2)
function curve(a: number, b: number) {
  return Array.from({ length: 161 }, (_, i) => {
    const z = a + ((b - a) * i) / 160
    return x(z) + ',' + y(z)
  }).join(' ')
}
const bell = curve(-3.6, 3.6)
const d = computed(() => {
  const t = s.value
  const pdf = reveal(t, 0),
    center = reveal(t, 1),
    left = reveal(t, 2),
    standard = reveal(t, 3),
    inverse = reveal(t, 4),
    sf = reveal(t, 5),
    rare = reveal(t, 6),
    zoom = reveal(t, 7)
  const z = 1 + (cutoff - 1) * inverse
  const a = -1 - 2.6 * left
  // Integrate during the transition so the meter follows the visible cut.
  let area = 0
  for (let i = 0; i < 400; i++) {
    const u = a + ((z - a) * (i + 0.5)) / 400
    area += (Math.exp((-u * u) / 2) * (z - a)) / (400 * Math.sqrt(2 * Math.PI))
  }
  if (left === 1) area += 0.00015910859 // tail below the left edge, z = −3.6
  const green = curve(a, z) + ' ' + x(z) + ',344 ' + x(a) + ',344'
  const gold = curve(z, 3.6) + ' ' + x(3.6) + ',344 ' + x(z) + ',344'
  return { pdf, center, left, standard, inverse, sf, rare, zoom, z, area, green, gold }
})
const tail = Array.from({ length: 121 }, (_, i) => {
  const z = 9 + i / 200
  return 60 + 4 * i + ',' + (354 - 250 * Math.exp((81 - z * z) / 2))
}).join(' ')
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g :opacity="1 - d.rare">
      <g v-if="d.pdf < 1" :opacity="1 - d.pdf">
        <circle
          v-for="(dot, i) in dots"
          :key="i"
          :cx="dot.x"
          :cy="dot.y - (!reduced && step === 0 ? 320 * (1 - reveal(time + 0.85, dot.delay, 0.55)) : 0)"
          :opacity="!reduced && step === 0 ? reveal(time + 0.85, dot.delay, 0.35) : 1"
          :r="6.1 + 3 * d.pdf"
          :fill="Math.abs(dot.x - 300) < 72 ? 'var(--mint)' : 'var(--iris)'"
        />
        <text x="300" y="40" class="mint halo">{{ labels.count[lang] }}</text>
      </g>
      <g :opacity="d.pdf">
        <g :opacity="1 - d.center">
          <rect
            v-for="(n, i) in counts"
            :key="i"
            :x="85 + i * 36"
            :y="344 - n * 14.4"
            width="34"
            :height="n * 14.4"
            fill="#7ce5d52e"
            stroke="#7ce5d5a8"
            rx="3"
          />
          <text x="120" y="78" class="small">{{ labels.pdf[lang] }}</text>
          <path d="M228 219V251M228 235H372M372 219V251" stroke="var(--sun)" stroke-width="3" />
          <text x="264" y="208" class="sun">σ</text>
          <text x="336" y="208" class="sun">σ</text>
          <path d="M300 51V344" class="guide" />
          <text x="300" y="24" class="mint">μ</text>
        </g>
        <polygon :points="d.green" fill="var(--mint)" :opacity="0.56 * d.center - 0.39 * d.sf" />
        <polygon :points="d.gold" fill="var(--sun)" :opacity="0.86 * d.sf" />
        <polyline :points="bell" stroke="var(--mint)" stroke-width="4" />
        <g :opacity="d.center">
          <path d="M228 344V169" stroke="var(--mint)" stroke-width="3" :opacity="1 - d.left" />
          <line :x1="x(d.z)" :x2="x(d.z)" y1="344" :y2="y(d.z) - 40" stroke="var(--sun)" stroke-width="3" />
          <circle :cx="x(d.z)" :cy="y(d.z)" r="6" class="sun" />
          <text :x="x(d.z) + 35" :y="y(d.z) - 61" class="sun">
            {{ d.standard < 0.5 ? '10.1' : '+' + +d.z.toFixed(3) }}
          </text>
          <text x="295" y="283" class="large halo" :opacity="1 - d.sf">{{ (100 * d.area).toFixed(2) }}%</text>
          <g :opacity="d.sf">
            <path d="M453 321l43 -43" stroke="var(--sun)" stroke-width="2" />
            <text x="507" y="256" class="sun large">5%</text>
          </g>
        </g>
      </g>
      <path d="M39 344H561" class="line" />
      <g v-for="k in [-3, -2, -1, 0, 1, 2, 3]" :key="k">
        <path :d="'M' + x(k) + ' 344v9'" class="line" />
        <text :x="x(k)" y="378" :class="k === 0 ? 'mint' : 'small'">
          {{ d.standard < 0.5 ? (10 + k / 10).toFixed(1) : k }}
        </text>
      </g>
      <text v-if="d.pdf < 0.5" x="300" y="439" class="sun">Ø (mm)</text>
      <text v-else-if="s < 1.5" x="300" y="439" class="sun">10 ± 0.1 mm</text>
      <g v-else>
        <rect x="60" y="411" width="480" height="12" rx="6" :fill="s < 5.5 ? '#314b61' : 'var(--sun)'" />
        <rect x="60" y="411" :width="480 * d.area" height="12" rx="6" class="mint" />
        <text x="300" y="458" class="mint">
          {{
            s < 2.5
              ? 'μ − σ … μ + σ'
              : s < 3.5
                ? 'X ≤ 10.1 mm'
                : s < 4.5
                  ? 'Z ≤ 1'
                  : s < 5.5
                    ? '95%  →  10.1645 mm'
                    : '95% + 5% = 100%'
          }}
        </text>
      </g>
    </g>
    <g v-if="d.rare" :opacity="d.rare * (1 - d.zoom)">
      <text x="300" y="52" class="large mint">P(Z ≤ 9)</text>
      <g transform="translate(223 72) scale(.34 .5)">
        <polygon :points="bell" fill="#7ce5d558" />
        <polyline :points="bell" stroke="var(--mint)" stroke-width="6" />
      </g>
      <path d="M48 244H561" class="line" />
      <path d="M325 244v10M546 244v10" class="line" />
      <text x="325" y="272" class="small">0</text>
      <text x="546" y="272" class="sun">9</text>
      <path d="M546 160V244" stroke="var(--sun)" stroke-width="3" />
      <circle cx="546" cy="244" r="6" class="sun" />
      <text x="300" y="313">0.999999999999999999887…</text>
      <text x="300" y="354" class="small">{{ labels.rounded[lang] }} ↓</text>
      <text x="300" y="395" class="rose">1.0000000000000000</text>
      <text x="300" y="457" class="rose large">1 − 1 = 0</text>
    </g>
    <g v-if="d.zoom" :opacity="d.zoom">
      <text x="300" y="54" class="sun">{{ labels.enlarge[lang] }}</text>
      <polygon :points="tail + ' 540,354 60,354'" fill="#ffd18355" />
      <polyline :points="tail" stroke="var(--sun)" stroke-width="4" />
      <path d="M60 104V354H555" class="line" />
      <g v-for="i in [0, 1, 2, 3, 4, 5, 6]" :key="i">
        <path :d="'M' + (60 + i * 80) + ' 354v9'" class="line" />
        <text :x="60 + i * 80" y="384" class="small">{{ (9 + 0.1 * i).toFixed(1) }}</text>
      </g>
      <text x="300" y="448" class="sun large">P(Z &gt; 9) ≈ 1.13 × 10⁻¹⁹</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

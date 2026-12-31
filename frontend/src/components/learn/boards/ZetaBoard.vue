<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ harmonic: 0, pole: 3, mirror: 6 }[p.lesson] ?? 0))
const labels = { area: t('Curve area', 'Aire sous la courbe', '曲線の下の面積'), gap: t('Gap', 'Écart', '差') }
const walks = Array.from({ length: 16 }, (_, i) => ({
  n: i + 1,
  level: Math.ceil(Math.log2(i + 1)),
  distance: 1 / (i + 1),
  before: Array.from({ length: i }, (_, j) => 1 / (j + 1)).reduce((a, b) => a + b, 0),
}))
const lands = [0]
for (let n = 1; n <= 9; n++) lands.push(lands[n - 1] + (-1) ** (n + 1) / n)
const x = (u: number) => 54 + 492 * u
const d = computed(() => {
  const v = s.value,
    group = reveal(v, 0),
    alternate = reveal(v, 1),
    rect = reveal(v, 2),
    area = reveal(v, 3),
    gap = reveal(v, 4),
    mirror = reveal(v, 5),
    reflect = reveal(v, 6),
    slope = reveal(v, 7)
  const power = 2 - 0.75 * area - 0.25 * gap
  const curve = Array.from({ length: 241 }, (_, i) =>
    [x(i / 240), 354 - 251 / (1 + (8 * i) / 240) ** power].join(','),
  ).join(' ')
  return { group, alternate, rect, area, gap, mirror, reflect, slope, power, curve }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g :opacity="1 - d.alternate">
      <text x="300" y="46" class="mint">1 + 1/2 + 1/3 + 1/4 + …</text>
      <g
        v-for="w in walks"
        :key="w.n"
        :transform="
          'translate(' +
          (72 +
            (1 - d.group) * 134 * w.before +
            d.group * 437 * (w.before - walks[w.level ? 2 ** (w.level - 1) : 0].before)) +
          ' ' +
          (233 + (w.level - 2) * 75 * d.group) +
          ')'
        "
      >
        <rect
          :width="w.distance * (134 + 303 * d.group)"
          height="36"
          :fill="w.level % 2 ? 'var(--mint)' : 'var(--iris)'"
          stroke="var(--ink)"
          stroke-width="1.5"
        />
        <text v-if="w.n <= 4" :opacity="1 - d.group" :x="67 * w.distance" y="-26" class="small">
          {{ w.n === 1 ? '1' : '1/' + w.n }}
        </text>
      </g>
      <g :opacity="d.group">
        <path d="M290.5 75V427" stroke="var(--sun)" stroke-dasharray="5 5" stroke-width="3" />
        <text x="291" y="455" class="sun">1/2 m</text>
        <text v-for="i in 5" :key="i" x="557" :y="101 + (i - 1) * 75" class="small">
          {{ [1, 2, 4, 8, 16][i - 1] }}
        </text>
      </g>
      <text x="300" y="359" :opacity="1 - d.group" class="large sun">H₁₆ ≈ 3.381 m</text>
    </g>
    <g :opacity="d.alternate * (1 - d.rect)">
      <path :d="'M' + x(Math.LN2) + ' 41V432'" stroke="var(--sun)" class="guide" />
      <g v-for="n in 9" :key="n">
        <line
          :x1="x(lands[n - 1])"
          :x2="x(lands[n])"
          :y1="52 + (n - 1) * 40"
          :y2="52 + n * 40"
          :stroke="n % 2 ? 'var(--mint)' : 'var(--rose)'"
          stroke-width="3"
        />
        <circle :cx="x(lands[n])" :cy="52 + n * 40" r="5" fill="var(--pale)" />
        <text :x="x(lands[n]) + (n % 2 ? 29 : -29)" :y="52 + n * 40" class="small">
          {{ (n % 2 ? '+' : '−') + '1/' + n }}
        </text>
      </g>
      <text :x="x(Math.LN2)" y="460" class="sun">ln 2 ≈ 0.693</text>
    </g>
    <g v-if="d.rect" :opacity="d.rect * (1 - d.mirror)">
      <text x="300" y="55" class="mint large">s = {{ +d.power.toFixed(2) }}</text>
      <g v-for="n in 8" :key="n">
        <rect
          :x="x((n - 1) / 8)"
          :y="354 - 251 / n ** d.power"
          width="61.5"
          :height="251 / n ** d.power"
          fill="#ffd183aa"
          stroke="var(--sun)"
          stroke-width="1.5"
        />
        <text :x="x((n - 1) / 8)" y="383" class="small">{{ n }}</text>
      </g>
      <polygon :points="d.curve + ' 546,354 54,354'" :opacity="d.area" fill="var(--ink)" />
      <polygon :points="d.curve + ' 546,354 54,354'" :opacity="d.area * (1 - d.gap)" fill="#439b99" />
      <polyline :points="d.curve" stroke="var(--mint)" stroke-width="3.5" :opacity="d.area" />
      <path d="M54 354H558" class="line" />
      <text x="300" y="444" class="sun">
        {{ s < 3.5 ? 'ζ(2) ≈ 1.645' : s < 4.5 ? labels.area[lang] + ' = 4' : labels.gap[lang] + ' → γ ≈ 0.5772' }}
      </text>
    </g>
    <g :opacity="d.mirror">
      <text x="300" y="54" class="mint">{{ s < 6.5 ? 'Γℝ(2) = 1/π' : 'Λ(s) = Λ(1 − s)' }}</text>
      <path d="M55 358H545" class="line" />
      <g :opacity="d.reflect">
        <path d="M300 109V380" class="guide" />
        <text x="300" y="388" class="small">1/2</text>
        <path d="M122 246H478" class="guide" />
      </g>
      <g
        v-for="k in [-1, 1]"
        :key="k"
        :opacity="k === 1 ? 1 : d.reflect"
        :transform="'translate(' + (300 + k * 178) + ' 246)'"
      >
        <path d="M0 0V112" class="guide" />
        <text y="140">{{ k === 1 ? '2' : '−1' }}</text>
        <text y="-102" class="sun">π / 6</text>
        <circle r="8" class="mint" />
        <line
          :x1="-70 * d.slope"
          :x2="70 * d.slope"
          :y1="-65 * d.slope * k"
          :y2="65 * d.slope * k"
          stroke="var(--sun)"
          stroke-width="4"
        />
      </g>
      <text x="300" y="449" class="sun">
        {{ s < 6.5 ? 'Λ(2) = π² / (6π)' : s < 7.5 ? 'Λ(−1) = Λ(2)' : '0.749…　↔　−0.749…' }}
      </text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

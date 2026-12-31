<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ product: 0, inverse: 3, branches: 6 }[p.lesson] ?? 0))
const labels = {
  none: t('No crossing', 'Aucun passage', '交点なし'),
  detector: t('Threshold', 'Seuil', 'しきい値'),
}
const pulse = (u: number) => u * Math.exp(-u)
const samples = Array.from({ length: 201 }, (_, i) => i / 200)
function root(value: number, early: boolean) {
  let lo = early ? 0 : 1,
    hi = early ? 1 : 4
  for (let i = 0; i < 45; i++) {
    const m = (lo + hi) / 2
    if (pulse(m) < value === early) lo = m
    else hi = m
  }
  return (lo + hi) / 2
}
const x = (u: number) => 63 + 118 * u
const X = (u: number) => 427 + 107 * u
const Y = (u: number) => 288 - 205 * u
const inverse = samples
  .map((p) => {
    const w = -3.35 + 4 * p
    return [X(w), Y(w * Math.exp(w))]
  })
  .join(' ')
const d = computed(() => {
  const v = s.value,
    fade = reveal(v, 0),
    peak = reveal(v, 1),
    change = reveal(v, 2),
    back = reveal(v, 3),
    early = reveal(v, 4),
    late = reveal(v, 5),
    meet = reveal(v, 6),
    none = reveal(v, 7)
  const level = 0.25 + meet * (1 / Math.E - 0.25) + none * (0.4 - 1 / Math.E)
  const y = (u: number) => 376 - (65 + 178 * fade + 424 * peak) * u
  const plot = (f: (u: number) => number) => samples.map((p) => x(p * 4) + ',' + y(f(p * 4))).join(' ')
  return {
    fade,
    peak,
    change,
    back,
    early,
    late,
    meet,
    none,
    level,
    y,
    ramp: plot((u) => u),
    multiplier: plot((u) => Math.exp(-u)),
    pulse: plot(pulse),
  }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g :opacity="1 - d.change + d.meet">
      <path d="M63 68V376H543" class="line" />
      <g v-for="i in [0, 1, 2, 3, 4]" :key="i">
        <path :d="'M' + x(i) + ' 376v9'" class="line" />
        <text :x="x(i)" y="407" class="small">{{ i }}</text>
      </g>
      <polyline v-if="d.fade < 1" :points="d.ramp" stroke="var(--sun)" stroke-width="4" :opacity="1 - d.fade" />
      <polyline
        v-if="d.peak < 1"
        :points="d.multiplier"
        stroke="var(--iris)"
        stroke-width="4"
        :opacity="d.fade * (1 - d.peak)"
      />
      <polyline :points="d.pulse" stroke="var(--mint)" stroke-width="4" :opacity="d.fade" />
      <g :opacity="d.peak">
        <line
          x1="63"
          x2="543"
          :y1="d.y(d.level)"
          :y2="d.y(d.level)"
          stroke="var(--sun)"
          stroke-width="3"
          stroke-dasharray="6 7"
        />
        <g v-if="d.none === 0">
          <g v-for="i in [true, false]" :key="+i">
            <circle :cx="x(root(d.level, i))" :cy="d.y(d.level)" r="7" class="sun" />
            <path :d="'M' + x(root(d.level, i)) + ' ' + d.y(d.level) + 'V376'" class="guide" />
          </g>
        </g>
        <text x="459" :y="d.y(d.level) - 29" class="sun">{{ +d.level.toFixed(4) }}</text>
      </g>
      <text x="300" y="48" class="mint">
        {{ s < 0.5 ? 'u(t) = t' : s < 1.5 ? 't × exp(−t)' : labels.detector[lang] + ' = ' + +d.level.toFixed(4) }}
      </text>
      <text x="300" y="462" class="sun">
        {{ d.none > 0.5 ? labels.none[lang] : d.meet > 0.5 ? 't = 1 s' : d.peak > 0.5 ? 't₁　　t₂' : 't (s)' }}
      </text>
    </g>
    <g :opacity="d.change * (1 - d.back)">
      <text x="300" y="83" class="mint large">t exp(−t) = 1/4</text>
      <path d="M300 130v73l-9 -10m9 10l9 -10" stroke="var(--sun)" stroke-width="3" />
      <text x="367" y="165" class="sun">× (−1)</text>
      <text x="300" y="258" class="large">
        <tspan class="rose">−t</tspan>
        exp(
        <tspan class="rose">−t</tspan>
        ) = −1/4
      </text>
      <text x="300" y="380" class="large">
        <tspan class="rose">w</tspan>
        exp(
        <tspan class="rose">w</tspan>
        ) = −1/4
      </text>
    </g>
    <g :opacity="d.back * (1 - d.meet)">
      <path d="M50 288H541M427 54V393" class="line" />
      <polyline :points="inverse" stroke="var(--mint)" stroke-width="4" />
      <text x="187" y="72" class="mint large">z = w exp(w)</text>
      <text x="558" y="290" class="small">w</text>
      <text x="427" y="31" class="small">z</text>
      <g :opacity="1 - d.early">
        <path d="M427 83H488V288" stroke="var(--sun)" stroke-dasharray="5 7" stroke-width="2" />
        <circle cx="488" cy="83" r="7" class="sun" />
        <text x="300" y="443" class="sun">W(1) ≈ 0.567143</text>
      </g>
      <g :opacity="d.early">
        <line x1="47" x2="541" :y1="Y(-0.25)" :y2="Y(-0.25)" stroke="var(--sun)" stroke-width="2.5" />
        <text x="116" y="379" class="sun">−1/4</text>
        <g v-for="(w, i) in [-0.357402956, -2.15329236]" :key="w" :opacity="i ? d.late : 1">
          <path :d="'M' + X(w) + ' ' + Y(-0.25) + 'V237'" class="guide" />
          <circle :cx="X(w)" :cy="Y(-0.25)" r="7" :class="i ? 'iris' : 'sun'" />
          <text :x="X(w)" y="213" :class="i ? 'iris' : 'sun'">{{ i ? 'W₋₁' : 'W₀' }}</text>
        </g>
        <text x="300" y="443" class="sun">{{ d.late > 0.5 ? 't₂ ≈ 2.1533 s' : 't₁ ≈ 0.3574 s' }}</text>
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

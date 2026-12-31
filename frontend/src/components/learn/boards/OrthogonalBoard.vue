<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ balance: 0, projection: 3, minimax: 6 }[p.lesson] ?? 0))
const labels = {
  area: t('Signed area', 'Aire signée', '符号つき面積'),
  sign: t('Sign changes', 'Changements de signe', '符号の変化'),
}
const x = (u: number) => 300 + 231 * u
const d = computed(() => {
  const t = s.value,
    bend = reveal(t, 0),
    check = reveal(t, 1),
    fit = reveal(t, 2),
    best = reveal(t, 3),
    residual = reveal(t, 4),
    max = reveal(t, 5),
    minimax = reveal(t, 6),
    proof = reveal(t, 7)
  const y = (u: number) => 236 - (147 + 187 * residual) * u
  const a = 0.3 + 0.3 * best + 0.15 * minimax
  const shape = (u: number) => u * (1 - bend) + (u * u - 1 / 3) * bend * (1 + 0.5 * check) * (1 - check + check * u)
  const curve = (f: (u: number) => number) =>
    Array.from({ length: 181 }, (_, i) => {
      const u = i / 90 - 1
      return [x(u), y(f(u))].join(',')
    }).join(' ')
  const left = (u: number) => u ** 3 - a * u
  const f = (u: number) => (fit < 0.5 ? shape(u) : left(u))
  const fills = Array.from({ length: 180 }, (_, i) => {
    const u = (i + 0.5) / 90 - 1,
      w = f(u)
    return { x: x(u), y: y(w), w }
  })
  return {
    bend,
    check,
    fit,
    best,
    residual,
    max,
    minimax,
    proof,
    y,
    a,
    fills,
    shape: curve(shape),
    cubic: curve((u) => u ** 3),
    line: curve((u) => a * u),
    left: curve(left),
    bound: 0.4 - 0.15 * minimax,
  }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <path d="M48 236H552M300 79V396" class="line" />
    <g :opacity="d.max">
      <rect
        x="69"
        :y="d.y(d.bound)"
        width="462"
        :height="668 * d.bound"
        fill="#ffd1831e"
        stroke="var(--sun)"
        stroke-width="2"
        stroke-dasharray="5 7"
      />
      <text x="300" y="47" class="sun">± {{ +d.bound.toFixed(2) }}</text>
    </g>
    <g :opacity="1 - d.fit + d.residual - d.max">
      <line
        v-for="(pt, i) in d.fills"
        :key="i"
        :x1="pt.x"
        :x2="pt.x"
        :y1="pt.y"
        y2="236"
        :stroke="pt.w > 0 ? '#407e79' : '#854d5a'"
        stroke-width="2.9"
      />
    </g>
    <g :opacity="1 - d.fit">
      <path d="M69 89H531" stroke="var(--sun)" stroke-width="3" :opacity="1 - d.bend" />
      <polyline :points="d.shape" stroke="var(--mint)" stroke-width="4" />
      <text x="300" y="44" class="sun">{{ s < 0.5 ? '1' : s < 1.5 ? 'x² − 1/3' : 'x × P₂(x)' }}</text>
      <text x="300" y="452" class="mint">{{ labels.area[lang] }} = 0</text>
    </g>
    <g v-if="d.fit && d.residual < 1" :opacity="d.fit * (1 - d.residual)">
      <line
        v-for="i in 33"
        :key="i"
        :x1="x(i / 16 - 1.0625)"
        :x2="x(i / 16 - 1.0625)"
        :y1="d.y((i / 16 - 1.0625) ** 3)"
        :y2="d.y(d.a * (i / 16 - 1.0625))"
        stroke="#6b92a9"
        stroke-width="2"
      />
      <polyline :points="d.cubic" stroke="var(--mint)" stroke-width="4" />
      <polyline :points="d.line" stroke="var(--sun)" stroke-width="4" />
      <text x="300" y="52" class="mint large">x³</text>
      <text x="300" y="449" class="sun">a = {{ +d.a.toFixed(3) }}</text>
    </g>
    <g :opacity="d.residual">
      <polyline :points="d.left" stroke="var(--mint)" stroke-width="4" />
      <text x="300" y="48" class="sun" :opacity="1 - d.max">2 P₃(x) / 5</text>
      <text x="300" y="456" class="mint">
        {{ s < 7.5 ? 'x³ − ' + +d.a.toFixed(2) + 'x' : labels.sign[lang] + ' = 3' }}
      </text>
      <g v-for="(u, i) in [-1, -0.5, 0.5, 1]" :key="u" :opacity="d.minimax">
        <circle :cx="x(u)" :cy="d.y(u ** 3 - 0.75 * u)" r="7" class="sun" />
        <text :x="x(u)" :y="d.y(u ** 3 - 0.75 * u) + (i % 2 ? -32 : 32)" class="sun large">
          {{ i % 2 ? '+' : '−' }}
        </text>
      </g>
      <g :opacity="d.proof">
        <path
          d="M69 289L184.5 183L415.5 289L531 183"
          stroke="var(--rose)"
          stroke-width="3"
          stroke-dasharray="7 8"
        />
        <circle v-for="x0 in [126.75, 300, 473.25]" :key="x0" :cx="x0" cy="236" r="6" class="rose" />
      </g>
    </g>
    <text x="48" y="264" class="small halo">−1</text>
    <text x="556" y="264" class="small halo">1</text>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

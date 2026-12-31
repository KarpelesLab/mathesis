<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ sag: 0, slope: 3, recover: 6 }[p.lesson] ?? 0))

const fall = computed(() => 0.08 + 0.92 * reveal(s.value, 0))
const x = computed(() =>
  s.value < 3
    ? 1.4
    : s.value < 4
      ? p.reduced
        ? 1
        : 0.8 + 0.58 * Math.sin(p.time * 1.4)
      : 1 +
        (Math.asinh(1) - 1) * reveal(s.value, 5) +
        (Math.acosh(2) - Math.asinh(1)) * reveal(s.value, 6) +
        (Math.atanh(0.5) - Math.acosh(2)) * reveal(s.value, 7),
)
const y = (v: number) => 76 + fall.value * 137 * (Math.cosh(1.55) - Math.cosh(v))
const baseline = computed(() => y(0) + 137)
const line = (f: (v: number) => number, from = -1.55, to = 1.55) =>
  Array.from({ length: 121 }, (_, i) => {
    const v = from + ((to - from) * i) / 120
    return 300 + 137 * v + ',' + f(v)
  }).join(' ')
const angle = computed(() => (-Math.atan(Math.sinh(x.value)) * 180) / Math.PI)
</script>
<template>
  <svg viewBox="0 0 600 500">
    <path d="M48 59H552" stroke="var(--muted)" stroke-width="5" />
    <path v-for="i in [-1, 1]" :d="'M' + (300 + 212.35 * i) + ' 60v16'" stroke="var(--sun)" stroke-width="9" />
    <g :opacity="reveal(s, 0) * (1 - reveal(s, 2))">
      <polyline
        v-for="i in [-1, 1]"
        :points="line((v) => y(0) + 137 * (1 - Math.exp(v * i)))"
        :stroke="i > 0 ? 'var(--sky)' : 'var(--iris)'"
        stroke-dasharray="6 6"
        :opacity="reveal(s, 1)"
        stroke-width="3"
      />
      <g
        v-for="v in [0.35, 0.7, 1, 1.3]"
        :transform="'translate(' + (300 + v * 137) + ' ' + y(v) + ')'"
        :opacity="1 - reveal(s, 1)"
      >
        <path :d="'M0 0v' + 82 * v + 'l-6 -8m6 8l6 -8'" stroke-width="3" stroke="var(--rose)" />
      </g>
    </g>
    <polyline :points="line(y)" stroke="#54778b" stroke-width="10" />
    <polyline :points="line(y)" stroke="var(--mint)" stroke-dasharray="4 10" stroke-width="6" />
    <g :opacity="reveal(s, 2)">
      <path :d="'M41 ' + baseline + 'H559 M300 43V420'" class="guide" />
      <polyline :points="line(y, 0, x)" stroke="var(--sun)" stroke-width="7" />
      <path :d="'M' + (300 + x * 137) + ' ' + baseline + 'V' + y(x)" class="guide" />
      <g :transform="'translate(' + (300 + 137 * x) + ' ' + y(x) + ')'">
        <path :transform="'rotate(' + angle + ')'" d="M-130 0H79" stroke="var(--rose)" stroke-width="4" />
        <path v-if="s < 6.5" :d="'M0 0h-65v' + 65 * Math.sinh(x)" stroke="var(--sky)" stroke-width="2.5" />
        <circle r="8" fill="var(--pale)" />
      </g>
      <g :opacity="reveal(s, 6) * (1 - reveal(s, 7))">
        <path :d="'M50 ' + y(x) + 'H550'" stroke="var(--iris)" stroke-width="2" />
        <circle :cx="300 - 137 * x" :cy="y(x)" fill="var(--iris)" r="8" />
        <text :x="300 - 137 * x" y="429" class="small">−{{ x.toFixed(3) }}</text>
      </g>
      <text :x="300 + 137 * x" y="429" class="sun">{{ x.toFixed(3) }}</text>
    </g>
    <text x="300" y="467" class="mint large">
      {{
        s < 1.5
          ? ''
          : s < 2.5
            ? '(eˣ + e⁻ˣ) / 2'
            : s < 4.5
              ? 'sinh x = ' + Math.sinh(x).toFixed(3)
              : s < 5.5 || s >= 7.5
                ? 'tanh x = ' + Math.tanh(x).toFixed(3)
                : s < 6.5
                  ? 'sinh x = 1'
                  : 'cosh x = 2'
      }}
    </text>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

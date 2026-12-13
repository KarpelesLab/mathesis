<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()

const s = computed(() => position(p) + ({ growth: 0, exponential: 3, field: 6 }[p.lesson] ?? 0))
const state = computed(() => {
  const v = s.value
  const sweep = 1 - reveal(v, 1)
  const beat = p.reduced ? 6 : Math.min(6, Math.floor(p.time * 1.4))
  const stack = 1 - sweep,
    rate = 1 - 2 * reveal(v, 7)
  const n = 1 + Math.round(reveal(v, 3) + 38 * reveal(v, 4))
  const tScale = 460,
    yScale = 115
  const at = (a: number, b: number) => [78 + tScale * a, 402 - yScale * b]
  const curve = (c: number) =>
    Array.from({ length: 101 }, (_, i) => at(i / 100, c * Math.exp((rate * i) / 100)).join(',')).join(' ')
  const field = Array.from({ length: 13 * 11 }, (_, i) => {
    const h = 0.15 + 0.27 * (i % 11),
      x = Math.floor(i / 11) / 12
    const dy = rate * h * 0.027
    return 'M' + at(x - 0.027, h - dy) + 'L' + at(x + 0.027, h + dy)
  }).join('')
  const approx = Array.from({ length: n + 1 }, (_, i) => at(i / n, (1 + 1 / n) ** i))
  const dots = Array.from({ length: 64 }, (_, i) => ({
    x: 300 + ((i % 8) - 3.5) * 44,
    y: 233 + (Math.floor(i / 8) - 3.5) * 43,
    opacity: i < (v < 0.5 ? beat + 1 : 2 ** beat) ? 1 : 0.09,
  }))
  return { dots, beat, stack, curve, at, n, approx, rate, field }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <radialGradient id="ray">
        <stop stop-color="#fff" />
        <stop offset=".22" stop-color="#ffea95" />
        <stop offset=".34" stop-color="#ffbc5b" stop-opacity=".78" />
        <stop offset="1" stop-color="#fdac43" stop-opacity="0" />
      </radialGradient>
    </defs>
    <g v-if="s < 2" :opacity="1 - state.stack">
      <g v-for="(d, i) in state.dots" :key="i" :opacity="d.opacity">
        <circle :cx="d.x" :cy="d.y" r="26" fill="url(#ray)" />
      </g>
      <text x="300" y="452">
        {{
          s < 0.5 ? '1 + ' + state.beat + ' = ' + (1 + state.beat) : '2 ^ ' + state.beat + ' = ' + 2 ** state.beat
        }}
      </text>
    </g>
    <g :opacity="state.stack * (1 - reveal(s, 2))">
      <g v-for="i of [0, 1, 2, 3, 4, 5, 6]" :key="i" :transform="'translate(' + (75 + 75 * i) + ' 400)'">
        <rect
          v-for="j in 2 ** i"
          :key="j"
          x="-22"
          :y="-5 * j * state.stack"
          width="44"
          height="4"
          :fill="i === 5 ? 'var(--sun)' : 'var(--mint)'"
        />
        <text y="32" class="small">{{ i }}</text>
        <text :y="-5 * 2 ** i * state.stack - 18" :class="i === 5 ? 'sun' : ''">{{ 2 ** i }}</text>
      </g>
      <path d="M75 240H426" class="guide" />
    </g>
    <g v-if="s > 2" :opacity="reveal(s, 2)">
      <path d="M78 43V402H552" class="line" />
      <g v-for="i in 3" :key="i">
        <path :d="'M78 ' + (402 - 115 * i) + 'h460'" class="guide" />
        <text x="49" :y="402 - 115 * i">{{ i }}</text>
      </g>
      <text x="79" y="433">0</text>
      <text x="538" y="433">1 s</text>
      <g :opacity="1 - reveal(s, 5)">
        <polyline :points="state.approx.map((a) => a.join(',')).join(' ')" stroke="var(--sun)" stroke-width="4" />
        <circle
          v-for="([x, y], i) of state.approx"
          :key="i"
          :cx="x"
          :cy="y"
          :r="state.n < 10 ? 7 : 3"
          fill="var(--sun)"
        />
        <text x="305" y="469" class="sun">
          n = {{ state.n }}　 y ≈ {{ +((1 + 1 / state.n) ** state.n).toFixed(4) }}
        </text>
      </g>
      <path :d="state.field" stroke="#89b5d1" stroke-width="2" :opacity="reveal(s, 5) * 0.73" />
      <polyline
        :points="state.curve(1)"
        stroke="var(--mint)"
        stroke-width="4"
        :opacity="reveal(s, 4) * (1 - reveal(s, 5) + reveal(s, 6))"
      />
      <g :opacity="reveal(s, 6) * (1 - reveal(s, 7))">
        <polyline
          v-for="c of [0.25, 0.5, 0.75]"
          :key="c"
          :points="state.curve(c)"
          :stroke="c === 0.5 ? 'var(--sun)' : 'var(--iris)'"
          stroke-width="3"
        />
      </g>
      <text v-if="s > 5.5" x="300" y="465" class="mint">{{ state.rate > 0 ? 'y′ = y' : 'y′ = −y' }}</text>
      <circle
        v-if="s >= 6.9"
        :cx="state.at(1, Math.exp(state.rate))[0]"
        :cy="state.at(1, Math.exp(state.rate))[1]"
        :r="12 + 10 * Math.exp(state.rate)"
        fill="url(#ray)"
      />
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()

const s = computed(() => position(p) + ({ primes: 0, euclid: 3, modular: 6 }[p.lesson] ?? 0))
function ring(i: number, r = 170) {
  const a = (i * Math.PI) / 12
  return [300 + r * Math.sin(a), 250 - r * Math.cos(a)]
}
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const state = computed(() => {
  const t = s.value
  const split = reveal(t, 0) * (1 - reveal(t, 1)),
    prime = reveal(t, 1) * (1 - reveal(t, 2)),
    floor = reveal(t, 2) * (1 - reveal(t, 5))
  const row = reveal(t, 2),
    wrap = reveal(t, 5),
    clock = t > 5
  const jump = t <= 7 ? 18 : 5
  const count = jump === 18 ? reveal(t, 6) * 4 : 24 * reveal(t, 7)
  const points = Array.from({ length: 24 }, (_, i) => {
    const [u, v] = ring(i)
    const bx = 140 + 64 * (i % 6) + (i % 6 >= 3 ? 1 : -1) * split * 22
    const by = 160 + 60 * Math.floor(i / 6) + (i >= 12 ? 1 : -1) * split * 23
    const x = mix(mix(bx, 104 + (i % 8) * 56, prime), 93 + 18 * i, row)
    const y = mix(mix(by, 158 + 74 * Math.floor(i / 8), prime), 66, row)
    return {
      x: mix(x, u, wrap),
      y: mix(y, v, wrap),
      r: 20 - 14 * row + 2 * wrap,
      opacity: i === 23 ? 1 - prime : 1,
    }
  })
  const trace = Array.from({ length: Math.ceil(count) }, (_, i) => {
    const [x, y] = ring(i * jump),
      [u, v] = ring((i + 1) * jump),
      k = Math.min(1, count - i)
    return [x, y, mix(x, u, k), mix(y, v, k)]
  })
  return { points, wrap, prime, floor, split, jump, trace, clock }
})
const marks = [0, 6, 12, 18]
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <radialGradient id="pearl" cx=".28" cy=".24" r=".8">
        <stop stop-color="#ecfffe" />
        <stop offset=".42" stop-color="#6be7d4" />
        <stop offset="1" stop-color="#137b88" />
      </radialGradient>
      <linearGradient id="floor" x2=".8" y2="1">
        <stop stop-color="#64e5cf" stop-opacity=".66" />
        <stop offset="1" stop-color="#26719c" stop-opacity=".28" />
      </linearGradient>
    </defs>
    <text v-if="s < 2.5" x="300" y="60" class="large">
      {{ s < 0.5 ? '4 × 6' : s < 1.5 ? '2 × 2 × 2 × 3' : '23' }}
    </text>
    <g :opacity="state.split" stroke="var(--sun)" stroke-width="2">
      <rect
        v-for="i in [0, 1, 2, 3]"
        :key="i"
        :x="86 + 236 * (i % 2)"
        :y="105 + 166 * Math.floor(i / 2)"
        width="192"
        height="124"
        rx="18"
      />
    </g>
    <g :opacity="state.prime">
      <circle cx="496" cy="306" r="20" stroke="var(--rose)" stroke-dasharray="5 4" stroke-width="2" />
      <text x="300" y="405" class="rose">2 × 12 = 3 × 8 = 4 × 6 = 24</text>
    </g>
    <g :opacity="state.floor">
      <rect x="84" y="85" width="432" height="324" stroke="var(--mint)" stroke-width="2" fill="url(#floor)" />
      <text x="49" y="247">18</text>
      <text x="300" y="37">24</text>
      <g :opacity="reveal(s, 3)">
        <rect
          x="408"
          y="85"
          width="108"
          height="324"
          fill="var(--sun)"
          fill-opacity=".44"
          stroke="var(--sun)"
          stroke-width="3"
        />
        <text x="246" y="444">18</text>
        <text x="462" y="444" class="sun">6</text>
      </g>
      <g
        v-for="n in 12"
        :key="n"
        :transform="'translate(' + (408 - 108 * Math.floor((n - 1) / 3)) + ' ' + (85 + 108 * ((n - 1) % 3)) + ')'"
        :opacity="reveal(s, 4 + 0.06 * (n - 1), 0.34)"
      >
        <rect width="108" height="108" stroke="#122439" stroke-width="4" />
        <text x="54" y="54">6 × 6</text>
      </g>
    </g>
    <circle v-if="state.clock" cx="300" cy="250" r="170" :opacity="state.wrap" class="line" />
    <g v-for="(b, i) in state.points" :key="i">
      <circle :cx="b.x" :cy="b.y" :r="b.r" :opacity="b.opacity" fill="url(#pearl)" />
      <text
        v-if="state.clock"
        :x="ring(i, 206)[0]"
        :y="ring(i, 206)[1]"
        :opacity="state.wrap"
        :class="marks.includes(i) ? 'sun' : 'small'"
      >
        {{ i }}
      </text>
    </g>
    <g v-for="([x, y, u, v], j) in state.trace" :key="j" :stroke="j < 5 ? 'var(--sun)' : 'var(--iris)'">
      <line :x1="x" :y1="y" :x2="u" :y2="v" :stroke-width="j < 5 ? 4 : 1.6" />
      <circle :cx="u" :cy="v" :r="j < 5 ? 8 : 5" fill="var(--sun)" />
    </g>
    <text v-if="s > 6" x="300" y="250" class="sun large">+{{ state.jump }}</text>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

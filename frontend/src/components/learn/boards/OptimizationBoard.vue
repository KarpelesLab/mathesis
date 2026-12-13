<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()

const s = computed(() => position(p) + ({ constraints: 0, simplex: 3, duality: 6 }[p.lesson] ?? 0))
const state = computed(() => {
  const t = s.value,
    box = reveal(t, 0),
    trim = reveal(t, 1),
    line = reveal(t, 2)
  const score = 6 + 3 * reveal(t, 3) + reveal(t, 4)
  // Intersect y = (score − 3x)/2 with y ≤ 3 and x+y ≤ 4.
  const left = Math.max((score - 6) / 3, score - 8)
  const point = (x: number) => [x * 100, -50 * (score - 3 * x)].join(' ')

  return { box, trim, line, score, left, point, proof: reveal(t, 5), bonus: reveal(t, 6), final: reveal(t, 7) }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="mix" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#5ddfce" />
        <stop offset="1" stop-color="#ffcb74" />
      </linearGradient>
      <clipPath id="workshop"><rect x="-3" y="-342" width="352" height="345" /></clipPath>
    </defs>
    <g :opacity="1 - state.proof">
      <g transform="translate(93 408)">
        <path d="M0 -350V0H368" class="line" />
        <g v-for="n in 3" :key="n">
          <path :d="'M0 ' + -100 * n + 'h350M' + 100 * n + ' 0v-340'" class="guide" />
          <text :x="n * 100" y="26" class="sun">{{ n }}</text>
          <text x="-22" :y="-n * 100" class="mint">{{ n }}</text>
        </g>
        <text x="370" y="26" class="sun">x</text>
        <text x="-22" y="-350" class="mint">y</text>
        <path
          :d="'M0 0V-300H' + (200 - 100 * state.trim) + 'L200 ' + (-300 + state.trim * 100) + 'V0Z'"
          fill="url(#mix)"
          fill-opacity=".3"
          stroke="var(--mint)"
          stroke-width="2"
          :opacity="state.box"
        />
        <path d="M0 0H100V-200" stroke-width="4" stroke="var(--sun)" :opacity="1 - state.box" />
        <path d="M100 0V-200" stroke="var(--mint)" stroke-width="4" :opacity="1 - state.box" />
        <circle cx="100" cy="-200" r="8" class="mint" :opacity="1 - state.box" />
        <text x="99" y="-225" class="halo" :opacity="1 - state.box">(1, 2)</text>
        <g :opacity="state.trim">
          <path d="M100 -300H200V-200Z" fill="#ff8c8836" />
          <path d="M53 -347L344 -56" stroke="var(--rose)" stroke-width="2" />
        </g>
        <g :opacity="state.line">
          <path
            :d="'M' + state.point(0) + 'L' + state.point(3.5)"
            stroke="var(--sun)"
            stroke-width="2"
            clip-path="url(#workshop)"
          />
          <path :d="'M' + state.point(state.left) + 'L' + state.point(2)" stroke="var(--sun)" stroke-width="7" />
          <circle
            v-for="(x, j) in [state.left, 2]"
            :key="j"
            :cx="100 * x"
            :cy="-50 * (state.score - 3 * x)"
            r="8"
            class="sun"
          />
          <text x="243" y="-205" class="halo" :opacity="reveal(s, 4)">(2, 2)</text>
        </g>
      </g>
      <text x="311" y="38" class="sun">
        {{
          s < 0.6
            ? 'x = 1, y = 2'
            : s < 1.5
              ? 'x ≤ 2, y ≤ 3'
              : s < 2.5
                ? 'x + y ≤ 4'
                : '3x + 2y = ' + +state.score.toFixed(1)
        }}
      </text>
      <g v-for="(n, i) in [2, 3]" :key="i" :transform="'translate(506 ' + (147 + i * 185) + ')'">
        <rect x="-26" y="-85" width="52" height="132" rx="6" stroke="#7698b0" stroke-width="3" />
        <rect x="-20" :y="41 - 40 * n" width="40" :height="40 * n" :fill="i ? 'var(--mint)' : 'var(--sun)'" />
        <path v-for="k in n" :key="k" :d="'M-20 ' + (41 - 40 * k) + 'h40'" stroke="var(--ink)" stroke-width="2" />
        <text y="74" :class="i ? 'mint' : 'sun'">{{ n }} L</text>
      </g>
    </g>
    <g :opacity="state.proof">
      <text x="300" y="65" class="large">{{ state.bonus > 0.5 ? '2 × 4 + 2 = 10' : '2 × 4 = 8' }}</text>
      <g v-for="n in 4" :key="n" :transform="'translate(' + (45 + n * 102) + ' 239)'">
        <rect
          x="-47"
          y="-90"
          width="94"
          height="180"
          rx="12"
          :fill="n <= 2 ? '#ffca7055' : '#75eddb55'"
          :stroke="n <= 2 ? 'var(--sun)' : 'var(--mint)'"
          stroke-width="2"
        />
        <circle v-for="k of [-1, 1]" :key="k" :cy="28 * k" r="18" :fill="n <= 2 ? 'var(--sun)' : 'var(--mint)'" />
        <circle v-if="n <= 2" :cy="-123 + (1 - state.bonus) * 20" r="18" class="sun" :opacity="state.bonus" />
        <text y="117">1 L</text>
      </g>
      <path d="M80 391H520" class="line" />
      <text x="300" y="438" class="large mint" :opacity="state.final">10 ≤ max ≤ 10</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()

const s = computed(() => position(p) + ({ sharing: 0, addition: 3, series: 6 }[p.lesson] ?? 0))
const state = computed(() => {
  const f = s.value
  const fold = Math.sin((Math.PI * Math.min(2, Math.max(0, f))) / 2) ** 2
  const angle = Math.PI * fold
  const lift = 40 * fold
  const newRow = reveal(f, 2) * (1 - reveal(f, 5))
  const join = reveal(f, 4) * (1 - reveal(f, 5))
  const top = 222 - 86 * newRow + 54 * join
  const split = reveal(f, 5)
  const count = 1 + 2 * split + 3 * reveal(f, 6) + 6 * reveal(f, 7)
  const parts = Array.from({ length: Math.ceil(count) }, (_, i) => {
    const width = 480 / 2 ** (i + 1)
    return { x: 540 - 2 * width, w: width * Math.min(1, count - i) }
  })
  return {
    top,
    join,
    newRow,
    fold,
    angle,
    lift,
    parts,
    split,
    quarters: reveal(f, 1) * (1 - reveal(f, 2)),
    sixths: reveal(f, 3) * (1 - reveal(f, 5)),
    number: Math.round(count),
  }
})
const colors = ['#ffd082', '#7ce5d5', '#bc9dfb', '#fb9185', '#6fc2ff']
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <pattern id="weave" width="6" height="6" patternUnits="userSpaceOnUse">
        <path d="M0 0L6 6 M6 0L0 6" stroke="#10162633" stroke-width=".65" />
      </pattern>
      <linearGradient id="fold" x1="0" x2="1">
        <stop stop-color="#ec9a54" />
        <stop offset=".22" stop-color="#ffe8a0" />
        <stop offset="1" stop-color="#ffc474" />
      </linearGradient>
    </defs>
    <g :transform="'translate(0 ' + state.top + ')'">
      <path d="M60 -40V100 M540 -40V100" class="guide" />
      <text x="60" y="-62">0</text>
      <text x="540" y="-62">1</text>
      <rect x="60" width="480" height="62" rx="4" fill="#273b4f" />
      <g v-for="(piece, i) in state.parts" :key="i">
        <rect :x="piece.x" :width="piece.w" height="62" :fill="colors[i % 5]" />
        <path v-if="i" :d="'M' + piece.x + ' 0v62'" stroke="var(--ink)" stroke-width="2" />
        <text v-if="s > 5 && i <= 2" :x="piece.x + piece.w / 2" y="31" :opacity="state.split" class="dark">
          1/{{ 2 ** (i + 1) }}
        </text>
      </g>
      <g
        v-if="s < 2"
        :transform="
          'matrix(' + [Math.cos(state.angle), -Math.sin(state.angle) * 0.54, 0, 1, 300, -state.lift].join(' ') + ')'
        "
      >
        <rect width="240" height="62" fill="url(#fold)" />
        <rect width="240" height="62" fill="url(#weave)" />
      </g>
      <path
        v-if="s < 2"
        :d="
          'M300 0Q' +
          (300 + 40 * Math.sin(state.angle)) +
          ' ' +
          -state.lift / 2 +
          ' 300 ' +
          -state.lift +
          'v62Q' +
          (300 + 40 * Math.sin(state.angle)) +
          ' ' +
          (62 - state.lift / 2) +
          ' 300 62Z'
        "
        fill="#edab5e"
      />
      <path v-if="s < 2" d="M60 0H300V62H60Z" fill="url(#weave)" />
      <path v-else d="M60 0H540V62H60Z" fill="url(#weave)" />
      <g :opacity="reveal(s, 0) * (1 - state.split)">
        <path d="M300 -16V78" stroke="#fff9ee" stroke-width="2" stroke-dasharray="3 6" />
        <text x="180" y="31" class="dark">{{ s < 1.5 ? '1/2' : s < 2.6 ? '2/4' : s < 3.6 ? '1/2' : '3/6' }}</text>
      </g>
      <path v-for="i of [180, 420]" :key="i" :opacity="state.quarters" :d="'M' + i + ' 0v62'" class="guide" />
      <g :opacity="state.newRow">
        <rect x="60" :y="160 * (1 - state.join)" width="480" height="62" fill="#273b4f" :opacity="1 - state.join" />
        <g :transform="'translate(' + 240 * state.join + ' ' + 160 * (1 - state.join) + ')'">
          <rect x="60" width="160" height="62" fill="var(--mint)" />
          <rect x="60" width="160" height="62" fill="url(#weave)" />
          <text x="140" y="31" class="dark">{{ s < 3.6 ? '1/3' : '2/6' }}</text>
          <path d="M220 -16V78M380 0V62" stroke="#fff" stroke-width="2" :opacity="1 - state.join" />
        </g>
      </g>
      <g :opacity="state.sixths">
        <path
          v-for="i in 5"
          :key="i"
          :d="'M' + (60 + i * 80) + ' -24v' + (110 + 160 * (1 - state.join))"
          stroke="#9db4c8"
          stroke-dasharray="4 6"
        />
        <text v-for="i in 6" :key="i" :x="20 + i * 80" y="-36" class="small">{{ i }}</text>
      </g>
      <circle v-for="x in [60, 540]" :key="x" :cx="x" cy="31" r="7" fill="#fff" stroke="#1a2435" stroke-width="3" />
    </g>
    <g v-if="s > 5" :opacity="state.split">
      <path
        v-for="i in state.number"
        :key="i"
        :d="'M' + (540 - 480 / 2 ** i) + ' 284L' + (48 + i * 38) + ' 342'"
        class="guide"
      />
      <text v-for="i in state.number" :key="i" :x="48 + i * 38" y="361" class="small">{{ i }}</text>
      <text x="300" y="428" class="mint large">
        {{ state.number===12 ? '1 − (½)ⁿ → 1' : '1 − 1/'+2**state.number }}
      </text>
    </g>
    <text v-else x="300" y="420" class="sun large">
      {{ ['1', '½ + ½', '½ = ²⁄₄', '½ + ⅓', '³⁄₆ + ²⁄₆', '⁵⁄₆'][Math.max(0, Math.round(s))] }}
    </text>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

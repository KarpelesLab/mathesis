<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => Math.max(0, position(p) + ({ exchange: 0, invisible: 3, two: 6 }[p.lesson] ?? 0)))
const chart = computed(() =>
  s.value < 2.5
    ? [
        [4, 0],
        [6, 0],
      ]
    : [
        [2, 0],
        [4, 2],
        [1, 1],
      ],
)
const frame = computed(() => Math.round(s.value))
const title = [
  '2 × 4 + 6 = 14',
  '−4 + 6 = 2',
  '2k',
  '−3 × 4 + 2 × 6 = 0',
  '(−3, 2)',
  '(−1, 1) + k (−3, 2)',
  'A + 2 C = B',
  '(1, 1)   (0, 2)',
  '(4, −2, 7) → (2, 0, 3)',
]
const axis = computed(() => reveal(s.value, 4))
const lines = (k: number) => [300 + (-3 * k - axis.value) * 38, 258 - (2 * k + axis.value) * 38]
const palette = ['var(--sun)', 'var(--sky)']
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="crate" x2="0" y2="1">
        <stop stop-color="#b37a53" />
        <stop offset="1" stop-color="#6c422c" />
      </linearGradient>
      <g id="bottle">
        <path d="M-5 -39H5V-20Q14 -15 14 -5V26Q14 33 8 33H-8Q-14 33 -14 26V-5Q-14 -15 -5 -20Z" />
        <path d="M-7 -36H7 M-8 -7v20" stroke="#f9fdff" opacity=".7" stroke-width="3" />
      </g>
    </defs>
    <text x="300" y="45" class="large">{{ title[frame] }}</text>
    <g v-if="s < 3 || s > 5" :opacity="1 - reveal(s, 2.33, 0.36) + reveal(s, 5.47, 0.38)">
      <g
        v-for="([a, b], i) in chart"
        :key="i"
        :transform="
          'translate(' +
          (s < 3 ? 155 + 285 * i : 115 + 185 * i) +
          ' ' +
          (196 - 44 * reveal(s, 1)) +
          ') scale(' +
          (s < 3 ? 1 : 0.7) +
          ')'
        "
      >
        <g v-for="j in a + b" :key="j" :transform="'translate(' + (j - (a + b + 1) / 2) * 39 + ' 0)'">
          <use href="#bottle" :fill="palette[+(j > a)]" />
        </g>
        <rect x="-125" y="19" width="250" height="59" rx="8" fill="url(#crate)" stroke="#e5b67f" stroke-width="2" />
        <text y="49" class="large">{{ s < 3 ? (i ? '6' : '4') : ['A', 'B', 'C'][i] }}</text>
      </g>
      <g v-if="s < 2.5">
        <text x="155" y="353" :class="s < 0.5 ? 'mint' : 'rose'">{{ s < 0.5 ? '+2' : '−1' }}</text>
        <text x="440" y="353" class="mint">+1</text>
        <g :opacity="reveal(s, 1)">
          <path d="M60 413H540" class="line" />
          <g v-for="i in 13" :key="i" :transform="'translate(' + (20 + i * 40) + ' 413)'">
            <circle :r="i % 2 ? 9 : 3" :fill="i % 2 ? 'var(--mint)' : 'var(--muted)'" />
            <text v-if="i % 2" y="41">{{ i - 7 }}</text>
          </g>
        </g>
      </g>
      <g v-if="s > 5.5">
        <g v-if="frame === 6">
          <text x="300" y="299" class="sun">2 + 2 × 1 = 4</text>
          <text x="300" y="359" class="mint">0 + 2 × 1 = 2</text>
          <text x="300" y="428" class="large">(1, −1, 2)</text>
        </g>
        <g v-else>
          <circle
            v-for="i in 40"
            :key="i"
            :cx="153 + 42 * ((i - 1) % 8)"
            :cy="425 - 42 * Math.floor((i - 1) / 8)"
            :r="(((i - 1) % 8) + Math.floor((i - 1) / 8)) % 2 ? 3 : 10"
            :fill="(((i - 1) % 8) + Math.floor((i - 1) / 8)) % 2 ? '#465b70' : 'var(--mint)'"
          />
          <text v-for="i in 8" :key="i" :x="111 + 42 * i" y="463" class="sun small">{{ i - 1 }}</text>
          <text v-for="i in 5" :key="i" x="110" :y="467 - 42 * i" class="small">{{ i - 1 }}</text>
          <g :opacity="reveal(s, 7)">
            <circle cx="447" cy="299" r="17" stroke="var(--sun)" stroke-width="3" />
            <text x="504" y="266" class="sun">(7,3)</text>
          </g>
        </g>
      </g>
    </g>
    <g v-if="s > 2 && s < 4" :opacity="reveal(s, 2.45, 0.4) * (1 - reveal(s, 3.33, 0.3))">
      <g v-for="(k, i) in [4, 6]" :key="k" :transform="'translate(80 ' + (163 + i * 160) + ')'">
        <use v-for="j in 12" :key="j" href="#bottle" :x="36 * j - 18" fill="var(--sun)" />
        <rect
          v-for="j in 12 / k"
          :key="j"
          :x="(j - 1) * 36 * k"
          y="-56"
          :width="k * 36"
          height="110"
          rx="13"
          :stroke="i ? 'var(--mint)' : 'var(--rose)'"
          stroke-width="3"
        />
        <text x="-40" :class="i ? 'mint' : 'rose'" class="large">{{ i ? '+' : '−' }}</text>
      </g>
    </g>
    <g v-if="s > 3 && s < 6" :opacity="reveal(s, 3.45, 0.4) * (1 - reveal(s, 5.24, 0.38))">
      <path d="M54 258H549M300 75V440" class="line" />
      <path v-for="i in 9" :key="i" :d="'M72 ' + (68 + 38 * i) + 'H528'" class="guide" />
      <line
        :x1="lines(-2)[0]"
        :y1="lines(-2)[1]"
        :x2="lines(2)[0]"
        :y2="lines(2)[1]"
        stroke="var(--sun)"
        stroke-width="4"
      />
      <g v-for="k in [-1, 0, 1]" :key="k" :transform="'translate(' + lines(k).join(' ') + ')'">
        <circle r="10" fill="var(--mint)" />
        <text y="-29" class="halo">({{ -3 * k - Math.round(axis) }},{{ 2 * k + Math.round(axis) }})</text>
      </g>
      <text x="300" y="459" class="mint">4a + 6b = {{ s < 4.5 ? 0 : 2 }}</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

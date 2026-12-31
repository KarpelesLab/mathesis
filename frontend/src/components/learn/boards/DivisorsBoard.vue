<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => Math.max(0, position(p) + ({ pairs: 0, totient: 3, gaps: 6 }[p.lesson] ?? 0)))
const f = computed(() => Math.round(s.value))
const titles = [
  '12',
  'σ₀ = 6   σ₁ = 28',
  '12 = 2 × 2 × 3',
  'φ(12) = 4',
  'φ(n) = 4',
  'k ↔ n − k',
  '2 × 3 × 5 = 30',
  '2, 3, 4, 5, 6',
  '6',
]
function gcd(a: number, b: number): number {
  return b ? gcd(b, a % b) : a
}
function P(n: number) {
  const t = ((n - 1) * Math.PI) / 15
  return [300 + 175 * Math.sin(t), 252 - 175 * Math.cos(t)]
}
const ok = Array.from({ length: 30 }, (_, i) => i + 1).filter((n) => gcd(n, 30) === 1)
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <radialGradient id="sieveGem" cx=".3" cy=".2" r=".9">
        <stop stop-color="#e5ffef" />
        <stop offset=".48" stop-color="#7ce5d5" />
        <stop offset="1" stop-color="#249495" />
      </radialGradient>
    </defs>
    <text x="300" y="36" class="large">{{ titles[f] }}</text>
    <g v-if="s < 2" :opacity="1 - reveal(s, 1.3, 0.35)">
      <g v-for="(d, j) in [1, 2, 3, 4, 6, 12]" :key="d" :transform="'translate(93 ' + (98 + 66 * j) + ')'">
        <text x="-44" class="sun">{{ d }}</text>
        <rect
          v-for="t in 12 / d"
          :key="t"
          :x="(t - 1) * d * 37 - 16"
          y="-23"
          :width="d * 37 - 5"
          height="46"
          rx="14"
          stroke="#5a7d95"
          stroke-width="2"
          :opacity="1 - reveal(s, 0)"
        />
        <circle
          v-for="i in 12"
          :key="i"
          :cx="37 * (i - 1)"
          r="12"
          fill="url(#sieveGem)"
          :opacity="i <= d ? 1 : 1 - 0.91 * reveal(s, 0)"
        />
      </g>
    </g>
    <g v-if="s > 1 && s < 3" :opacity="reveal(s, 1.46, 0.42) * (1 - reveal(s, 2.32, 0.35))">
      <g v-for="(n, i) in [2, 2, 3]" :key="i" :transform="'translate(' + (165 + 135 * i) + ' 172)'">
        <circle r="51" :fill="i === 1 ? '#784454' : '#205163'" />
        <text class="large">{{ n }}</text>
        <path v-if="i === 1" d="M-29 29 29 -29" stroke="var(--rose)" stroke-width="4" />
      </g>
      <text x="300" y="287" class="rose">μ(12) = 0</text>
      <text x="300" y="356" class="mint">2 × 3 = 6</text>
      <text x="300" y="418" class="sun">+1 → −1 → +1</text>
    </g>
    <g v-if="s > 2 && s < 6" :opacity="reveal(s, 2.44, 0.43) * (1 - reveal(s, 5.26, 0.37))">
      <g
        v-for="(n, j) in [5, 8, 10, 12]"
        :key="n"
        :transform="'translate(83 ' + (239 + (j * 90 - 119) * (reveal(s, 3) - reveal(s, 4))) + ')'"
        :opacity="j === 3 ? 1 : reveal(s, 3) * (1 - reveal(s, 4))"
      >
        <text x="-49">{{ n }}</text>
        <g v-for="i in n" :key="i" :transform="'translate(' + 40 * (i - 1) + ' 0)'">
          <circle r="18" :fill="gcd(i, n) === 1 ? 'url(#sieveGem)' : '#233d54'" />
          <text :class="gcd(i, n) === 1 ? 'dark' : 'small'">{{ i }}</text>
        </g>
      </g>
      <g :opacity="reveal(s, 4)">
        <path d="M83 207Q283 26 483 207M243 272Q283 335 323 272" stroke="var(--sun)" stroke-width="4" />
        <text x="283" y="389" class="mint">1 + 11 = 5 + 7 = 12</text>
      </g>
    </g>
    <g v-if="s > 5" :opacity="reveal(s, 5.46, 0.4)">
      <circle cx="300" cy="252" r="175" class="line" />
      <g v-for="n in 30" :key="n" :transform="'translate(' + P(n).join(' ') + ')'">
        <circle
          r="17"
          :fill="ok.includes(n) ? 'url(#sieveGem)' : n > 1 && n < 7 && s > 6.5 ? 'var(--rose)' : '#203950'"
        />
        <text :class="ok.includes(n) || (n > 1 && n < 7 && s > 6.5) ? 'dark' : 'small'">{{ n }}</text>
      </g>
      <g v-if="s > 7" :opacity="reveal(s, 7)">
        <polygon
          :points="ok.map((n) => P(n).join(',')).join(' ')"
          transform="translate(300 252) scale(.83) translate(-300 -252)"
          stroke="var(--sun)"
          stroke-width="3"
        />
        <text x="300" y="252" class="mint large">6</text>
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

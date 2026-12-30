<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ addresses: 0, distance: 3, limits: 6 }[p.lesson] ?? 0))
const hues = ['var(--mint)', 'var(--iris)', 'var(--sun)']
const drawer = (i: number) => 111 + 189 * i
const numbers = computed(() =>
  Array.from({ length: 27 }, (_, i) => {
    const sorted = reveal(s.value, 0)
    const grouped = reveal(s.value, 1)
    const fanned = reveal(s.value, 2)
    const tri = reveal(s.value, 3)
    const r = i % 3,
      k = Math.floor(i / 3) % 3,
      j = Math.floor(i / 9)
    let x = 68 + 58 * (i % 9),
      y = 145 + 93 * j
    x += (drawer(r) + (k - 1) * 50 - x) * sorted + 50 * (j - k) * grouped
    y += (174 + j * 76 - y) * sorted + 76 * (k - j) * grouped
    const selected = i === 2 || i === 11 || i === 5
    if (selected) {
      const tx = i === 2 ? 245 : i === 11 ? 355 : 300
      const ty = i === 5 ? 90 : 90 + 110 * Math.sqrt(8)
      const fx = i === 2 ? 133 : 467,
        fy = 235
      x += fanned * (fx + (tx - fx) * tri - x)
      y += fanned * (fy + (ty - fy) * tri - y)
    }
    const opacity = i === 5 ? 1 - fanned + tri : selected ? 1 : 1 - fanned
    return { x, y, r, j, k, opacity, size: 21 + (selected ? 12 * fanned : 0) }
  }),
)
const candidates = computed(() => {
  const second = reveal(s.value, 6),
    final = reveal(s.value, 7)
  return Array.from({ length: final > 0.65 ? 6 : 3 }, (_, i) => {
    const v = i === 0 ? 0 : i === 1 ? 1 : 2
    const num = second > 0.45 ? (3 ** (i + 1) + 1) / 2 : v
    return {
      num,
      matches: i === 2 || second > 0.45,
      opacity: i < 3 ? 1 : reveal(final, (i - 3) * 0.26, 0.45),
      y: 139 + 107 * i - final * (36 + i * 42),
    }
  })
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="drawer" x2="0" y2="1">
        <stop stop-color="#244964" />
        <stop offset="1" stop-color="#143247" />
      </linearGradient>
    </defs>
    <g v-if="s < 6" :opacity="1 - reveal(s, 5.3, 0.33)">
      <g :opacity="1 - reveal(s, 0, 0.48)">
        <path d="M68 145H532a46.5 46.5 0 0 1 0 93H68a46.5 46.5 0 0 0 0 93H532" class="guide" />
        <text x="300" y="65" class="large">0, 1, 2, …, 26</text>
        <text x="300" y="424" class="sun">11 − 2 = 9</text>
      </g>
      <g
        v-for="i in [0, 1, 2]"
        :key="i"
        :opacity="reveal(s, 0.37, 0.63) * (1 - reveal(s, 2))"
        :transform="'translate(' + drawer(i) + ' 0)'"
      >
        <rect
          x="-86"
          y="110"
          width="172"
          height="280"
          rx="21"
          fill="url(#drawer)"
          :stroke="hues[i]"
          stroke-width="1.5"
        />
        <text y="68" class="large">{{ '…' + i }}</text>
        <rect
          v-for="k in [0, 1, 2]"
          :key="k"
          x="-78"
          :y="143 + k * 76"
          width="156"
          height="62"
          rx="16"
          :stroke="i === 2 && k === 0 ? hues[i] : '#517698'"
          :stroke-width="i === 2 && k === 0 ? 3 : 1.5"
          :opacity="reveal(s, 1)"
          fill="var(--ink)"
        />
      </g>
      <text x="300" y="447" class="sun" :opacity="reveal(s, 0.5, 0.5) * (1 - reveal(s, 2))">
        {{ s < 1.5 ? '2, 5, 8, …, 26' : '002₃   102₃   202₃' }}
      </text>
      <g :opacity="reveal(s, 2) * (1 - reveal(s, 3))">
        <rect
          x="55"
          y="124"
          width="490"
          height="213"
          rx="102"
          stroke="var(--sun)"
          stroke-width="2"
          fill="var(--sun)"
          fill-opacity=".08"
        />
        <path d="M167 235H433" stroke="var(--sun)" stroke-width="3" />
        <text x="300" y="73" class="large">11 − 2 = 3 × 3</text>
        <text x="300" y="210" class="sun">1/9</text>
        <g v-for="i in [0, 1]" :key="i" :transform="'translate(' + (133 + i * 334) + ' 393)'">
          <text class="large">
            {{ i }}
            <tspan class="sun">02</tspan>
          </text>
          <path d="M6 28H38" stroke="var(--sun)" stroke-width="3" />
        </g>
      </g>
      <g :opacity="reveal(s, 3)">
        <path d="M245 401.13 300 90 355 401.13Z" fill="url(#drawer)" stroke="var(--mint)" stroke-width="4" />
        <path d="M245 401.13H355" stroke="var(--sun)" stroke-width="5" />
        <text x="189" y="246" class="mint large">1/3</text>
        <text x="411" y="246" class="mint large">1/3</text>
        <text x="300" y="464" class="sun large">1/9</text>
        <g :opacity="reveal(s, 4)">
          <path
            d="M245 401.13 300 90 355 401.13"
            pathLength="1"
            stroke-dasharray="1"
            :stroke-dashoffset="1 - reveal(s, 4)"
            stroke="var(--mint)"
            stroke-width="14"
          />
          <text x="107" y="92">a = 002₃</text>
          <text x="495" y="92">c = 102₃</text>
          <text x="300" y="22" class="small">b = 012₃</text>
          <text x="104" y="391" class="mint large">1/9 ≤ 1/3</text>
        </g>
      </g>
      <g v-for="(n, i) in numbers" :key="i" :transform="'translate(' + n.x + ' ' + n.y + ')'" :opacity="n.opacity">
        <circle
          :r="n.size"
          :fill="s < 0.6 ? '#1e4259' : hues[n.r]"
          :stroke="i === 2 || i === 11 ? 'var(--sun)' : 'transparent'"
          stroke-width="2"
        />
        <text :class="s < 0.6 ? '' : n.size < 25 ? 'dark' : 'large dark'">{{ i }}</text>
      </g>
    </g>
    <g v-if="s > 5" :opacity="reveal(s, 5.46, 0.4)">
      <text x="300" y="44" class="large">
        {{ s < 6.5 ? '2 × ? ≡ 1 (mod 3)' : s < 7.5 ? '2 × x = 3ⁿ + 1' : 'd₃(x, ½) = 1/3ⁿ' }}
      </text>
      <g v-for="(c, i) in candidates" :key="i" :transform="'translate(0 ' + c.y + ')'" :opacity="c.opacity">
        <g v-if="s < 7.5">
          <text x="72" class="small">{{ c.num }}</text>
          <rect x="122" y="-28" width="123" height="56" rx="14" fill="url(#drawer)" />
          <text x="183" class="large">{{ c.num.toString(3) }}₃</text>
          <path d="M270 0H363l-11 -8m11 8 -11 8" class="line" />
          <text x="315" y="-22" class="small">× 2</text>
          <rect
            x="392"
            y="-28"
            width="165"
            height="56"
            rx="14"
            :stroke="c.matches ? 'var(--mint)' : '#345067'"
            stroke-width="2"
          />
          <text x="475" class="large" :class="c.matches ? 'mint' : ''">{{ (2 * c.num).toString(3) }}₃</text>
        </g>
        <g v-else>
          <text x="65" class="sun">{{ c.num }}</text>
          <text x="182">{{ c.num.toString(3) }}₃</text>
          <rect x="273" y="-9" width="174" height="18" rx="9" fill="#20374b" />
          <rect x="273" y="-9" :width="174 / 3 ** i" height="18" fill="var(--mint)" />
          <text x="518" class="mint">1/{{ 3 ** (i + 1) }}</text>
        </g>
      </g>
      <text x="300" y="458" class="sun">
        {{ s < 6.5 ? '2 × 2 ≡ 1 (mod 3)' : s < 7.5 ? '2 × 14 ≡ 1 (mod 27)' : '…111112₃ = 1/2' }}
      </text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

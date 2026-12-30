<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ places: 0, endings: 3, rounding: 6 }[p.lesson] ?? 0))
const dec = (n: number) => String(Math.round(n * 1000) / 1000).replace('.', p.lang === 'fr' ? ',' : '.')
const cells = Array.from({ length: 100 }, (_, i) => ({ x: 23 * Math.floor(i / 10), y: 23 * (i % 10) }))
const share = computed(() =>
  s.value < 3.5
    ? [
        { n: 10, d: 1, r: 2 },
        { n: 20, d: 2, r: 4 },
        { n: 40, d: 5, r: 0 },
      ]
    : (Array(3).fill({ n: 10, d: 3, r: 1 }) as { n: number; d: number; r: number }[]),
)
const cups = computed(() => (s.value < 3.5 ? 8 : 3))
const ties = computed(() => {
  const first = reveal(s.value, 6)
  const shift = reveal(s.value, 7)
  return [
    { start: 195, end: 300 - 210 * first },
    { start: 405 - 210 * shift, end: 510 - 420 * shift },
  ]
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="paint" x2="0" y2="1">
        <stop stop-color="#a1f6e2" />
        <stop offset="1" stop-color="#4fbed0" />
      </linearGradient>
      <linearGradient id="mix" x2="1" y2="1">
        <stop stop-color="var(--sun)" />
        <stop offset="1" stop-color="#eb936c" />
      </linearGradient>
    </defs>
    <g v-if="s < 3" :opacity="1 - reveal(s, 2.29, 0.38)">
      <text x="300" y="49" class="large">{{ s < 0.6 ? dec(1.2) : s < 1.5 ? dec(1.25) : dec(1.25) + '00' }} L</text>
      <g v-for="j in [0, 1]" :key="j" :transform="'translate(' + (48 + 274 * j) + ' 131)'">
        <rect x="-6" y="-6" width="242" height="242" rx="10" stroke="#467695" stroke-width="2" />
        <rect
          v-for="(cell, i) in cells"
          :key="i"
          :x="cell.x"
          :y="cell.y"
          width="21"
          :height="23 - 2 * reveal(s, 0)"
          :rx="2 * reveal(s, 0)"
          :fill="
            !j
              ? 'url(#paint)'
              : i < 20
                ? 'var(--mint)'
                : i < 20 + Math.floor(5 * reveal(s, 0))
                  ? 'url(#mix)'
                  : '#203953'
          "
        />
        <text x="115" y="267" :class="j ? 'sun' : 'mint'">{{ j ? (s < 0.5 ? '2/10' : '25/100') : '1' }}</text>
      </g>
      <g :opacity="reveal(s, 1)">
        <path d="M367 222 398 143M367 245 398 338" stroke="var(--sun)" stroke-width="2" />
        <rect
          x="398"
          y="143"
          width="177"
          height="195"
          rx="15"
          fill="#17344b"
          stroke="var(--sun)"
          stroke-width="2"
        />
        <rect
          v-for="(c, i) in cells"
          :key="i"
          :x="407 + 0.69 * c.x"
          :y="160 + 0.69 * c.y"
          width="14"
          height="14"
          rx="2"
          fill="url(#mix)"
        />
        <text x="300" y="453" class="large sun">125 × 100 = 12 500</text>
      </g>
    </g>
    <g v-if="s > 2 && s < 5" :opacity="reveal(s, 2.39, 0.55) * (1 - reveal(s, 4.3, 0.34))">
      <text x="300" y="46" class="large">1 ÷ {{ cups }}</text>
      <g v-for="({ n, d, r }, i) in share" :key="i" :transform="'translate(0 ' + (137 + 107 * i) + ')'">
        <text x="49" class="mint">{{ n }}</text>
        <g v-for="cup in cups" :key="cup" :transform="'translate(' + (95 + (cup - 0.5) * (355 / cups)) + ' 0)'">
          <path d="M-19 -34l4 68h30l4 -68" stroke="var(--muted)" stroke-width="2" fill="#123049" />
          <rect v-for="k in d" :key="k" x="-11" :y="29 - 12 * k" width="22" height="10" rx="3" fill="url(#paint)" />
        </g>
        <text x="482" class="small">+</text>
        <circle
          v-for="k in r"
          :key="k"
          :cx="523 + 18 * ((k - 1) % 2)"
          :cy="9 * (1 - Math.ceil(r / 2)) + 18 * Math.floor((k - 1) / 2)"
          r="7"
          fill="var(--sun)"
        />
        <text v-if="!r" x="530" class="mint">0</text>
        <path v-if="i < 2" d="M532 21v33H50v24m-8 -9 8 9 8 -9" stroke="#bf9859" stroke-width="1.5" />
        <text v-if="i < 2" x="300" y="54" class="small sun halo">{{ r }} × 10</text>
      </g>
      <text x="300" y="444" class="large mint">{{ cups === 8 ? dec(0.125) : dec(0.333) + '…' }}</text>
    </g>
    <g v-if="s > 4 && s < 6" :opacity="reveal(s, 4.44, 0.42) * (1 - reveal(s, 5.28, 0.38))">
      <text x="300" y="49" class="large">7 / 40</text>
      <g v-for="i in [0, 1, 2]" :key="i" :transform="'translate(' + (150 + 150 * i) + ' 0)'">
        <circle cy="154" r="32" fill="var(--mint)" />
        <text y="154" class="large dark">2</text>
        <g :opacity="i ? reveal(s, 4.62 + i * 0.08, 0.22) : 1">
          <rect
            x="-48"
            width="96"
            y="105"
            height="191"
            rx="48"
            :stroke="i ? 'var(--sun)' : '#51768b'"
            stroke-width="2"
          />
          <circle cy="247" r="32" fill="var(--sun)" />
          <text y="247" class="large dark">5</text>
          <text y="345">10</text>
        </g>
      </g>
      <text y="345" x="225">×</text>
      <text y="345" x="375">×</text>
      <text x="300" y="429" class="large sun">175 / 1000 = {{ dec(0.175) }}</text>
    </g>
    <g v-if="s > 5" :opacity="reveal(s, 5.47, 0.5)">
      <text x="300" y="42" class="large">{{ s < 6.5 ? 'HalfUp' : 'HalfEven' }}</text>
      <g v-for="({ start, end }, i) in ties" :key="i" :transform="'translate(0 ' + (166 + i * 164) + ')'">
        <path d="M67 0H533" class="line" />
        <path v-for="j in 21" :key="j" :d="'M' + (69 + 21 * j) + ' -6v12'" stroke="#59768d" stroke-width="2" />
        <g v-for="j in [0, 1, 2]" :key="j" :transform="'translate(' + (90 + j * 210) + ' 0)'">
          <path d="M0 -13v26" stroke="var(--pale)" stroke-width="3" />
          <text y="41" :class="end === 90 + j * 210 ? 'mint' : 'small'">{{ dec((12 + j) / 10) }}</text>
        </g>
        <path
          :d="'M' + start + ' -10Q' + (start + end) / 2 + ' -95 ' + end + ' -10'"
          stroke="var(--mint)"
          stroke-width="3"
        />
        <text :x="start" y="-79" class="sun">{{ dec((start - 90) / 2100 + 1.2) }}</text>
        <circle :cx="start" r="7" fill="var(--sun)" />
        <circle :cx="end" r="13" fill="url(#paint)" />
      </g>
      <text x="300" y="448" class="large">
        {{
          s < 6.5
            ? dec(2.6) + ' → ' + dec(2.7)
            : s < 7.5
              ? dec(2.6) + ' → ' + dec(2.6)
              : dec(2.5) + ' → ' + dec(2.4)
        }}
      </text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

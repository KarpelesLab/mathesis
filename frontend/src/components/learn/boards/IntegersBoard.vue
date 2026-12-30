<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ groups: 0, carries: 3, bytes: 6 }[p.lesson] ?? 0))
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const column = (k: number) => 515 - 86 * k
const cubes = computed(() =>
  Array.from({ length: 13 }, (_, i) => {
    // Draw the back cubes first so that the front faces hide them as they stack.
    const row = Math.floor(i / 5)
    const k = i < 8 ? 3 : i < 12 ? 2 : 0
    const pair = i % 2,
      sq = Math.floor((i % 4) / 2)
    const t = reveal(s.value, 0, 0.71),
      u = reveal(s.value, 0.52, 0.48),
      v = reveal(s.value, 1)
    const x = mix(
      300 + 91 * ((i % 5) - (row === 2 ? 1 : 2)),
      (k === 3 ? 109 : k === 2 ? 278 : 501) + (pair - sq) * 32,
      t,
    )
    const y = mix(
      121 + 120 * row,
      (i < 4 ? 281 : i < 8 ? 152 : i < 12 ? 235 : 255) + (pair + sq) * 16 + (i >= 4 && i < 8 ? 97 * u : 0),
      t,
    )
    return {
      x: mix(x, 507 - 138 * k + (pair - sq) * 28, v),
      y: mix(y, 192 + (pair + sq) * 14 - (i >= 4 && i < 8 ? 28 : 0), v),
      scale: 1.14 - 0.14 * t - 0.125 * v,
      glow: (p.reduced ? 0 : Math.pow(Math.max(0, Math.cos((p.time * 0.27 - i / 13) * Math.PI * 2)), 16)) * (1 - t),
    }
  }),
)
const carry = computed(() => 4 * reveal(s.value, 3))
const lamps = computed(() => {
  const k = Math.floor(carry.value)
  const t = carry.value - k
  const bits = []
  for (let i = k + 1; i < 4; i++) bits.push({ x: column(i), y: i === 1 ? 265 : 178 })
  if (k < 4) {
    for (const row of [-1, 1])
      bits.push({ x: column(k + t), y: 221 + row * (1 - t) * 43 - 55 * Math.sin(t * Math.PI) })
  } else bits.push({ x: column(4 + reveal(s.value, 4)), y: 221 })
  return bits
})
const byteX = (i: number) => 300 + 59 * (3 - i) + reveal(s.value, 7) * 30
const clearing = computed(() => 8 * reveal(s.value, 7))
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="blockSide" x2="0" y2="1">
        <stop stop-color="#46c8c1" />
        <stop offset="1" stop-color="#167480" />
      </linearGradient>
      <linearGradient id="lamp" x2=".2" y2="1">
        <stop stop-color="#ffefbc" />
        <stop offset="1" stop-color="#ffb957" />
      </linearGradient>
      <g id="block" stroke="#11283b" stroke-width="1.6">
        <path fill="#acf4eb" d="M-32 0 0-16 32 0 0 16Z" />
        <path fill="url(#blockSide)" d="M-32 0 0 16V48L-32 32Z" />
        <path fill="#20828a" d="M32 0 0 16V48L32 32Z" />
      </g>
    </defs>
    <g v-if="s < 3" :opacity="1 - reveal(s, 2.34, 0.24)">
      <text x="300" y="46" class="large">{{ s < 0.5 ? '13' : '8 + 4 + 1 = 13' }}</text>
      <g
        v-for="k in [0, 1, 2, 3]"
        :key="k"
        :transform="'translate(' + (507 - 138 * k) + ' 0)'"
        :opacity="reveal(s, 1)"
      >
        <path d="M-64 215 0 182 64 215 0 248Z" class="guide" :transform="'translate(0 47)'" />
        <text x="0" y="318">{{ 2 ** k }}</text>
        <rect x="-36" y="370" height="57" width="72" rx="14" :fill="k === 1 ? '#21364a' : 'url(#lamp)'" />
        <text x="0" y="398" class="large" :class="k === 1 ? 'small' : 'dark'">{{ k === 1 ? 0 : 1 }}</text>
      </g>
      <g v-for="(c, i) in cubes" :key="i" :transform="'translate(' + c.x + ' ' + c.y + ') scale(' + c.scale + ')'">
        <use href="#block" />
        <path d="M-32 0 0-16 32 0 0 16Z" fill="var(--sun)" :opacity="c.glow" />
      </g>
      <g :opacity="1 - reveal(s, 0)">
        <path
          v-for="i in 13"
          :key="i"
          :d="'M' + (132 + 24 * i) + ' 447l6 -23'"
          stroke="var(--sun)"
          stroke-width="5"
        />
      </g>
      <g :opacity="reveal(s, 0.3, 0.7) * (1 - reveal(s, 1))">
        <text x="109" y="405" class="sun">8</text>
        <text x="278" y="405" class="sun">4</text>
        <text x="501" y="405" class="sun">1</text>
      </g>
    </g>
    <g v-if="s > 2 && s < 6" :opacity="reveal(s, 2.44, 0.28) * (1 - reveal(s, 5.31, 0.3))">
      <text x="300" y="50" class="large">{{ s < 4.45 ? '13 + 3' : '16 × 2' }}</text>
      <g v-for="k in [0, 1, 2, 3, 4, 5]" :key="k" :transform="'translate(' + column(k) + ' 0)'">
        <text y="110" :class="k < 4 ? '' : 'mint'">{{ 2 ** k }}</text>
        <rect x="-34" y="141" height="162" width="68" rx="25" fill="#163144" stroke="#305169" />
        <g :opacity="1 - reveal(s, 3, 0.15)">
          <text v-if="!(13 & (1 << k))" y="178" class="small">0</text>
          <text v-if="!(3 & (1 << k))" y="265" class="small">0</text>
        </g>
        <g :opacity="reveal(s, 3.91, 0.09)">
          <text y="363" class="large" :class="k === Math.round(4 + reveal(s, 4)) ? 'sun' : 'small'">
            {{ +(k === Math.round(4 + reveal(s, 4))) }}
          </text>
        </g>
      </g>
      <text x="35" y="265" class="large mint" :opacity="1 - reveal(s, 3, 0.12)">+</text>
      <g
        v-for="i in 5"
        :key="i"
        :opacity="i === 5 ? reveal(s, 4) : reveal(carry, i - 1) * (1 - reveal(s, 4))"
        :transform="'translate(' + column(i - 1) + ' 221)'"
      >
        <path
          d="M0 0Q-43 -82 -84 0l-3 -16m3 16 14 -8"
          stroke="var(--mint)"
          stroke-width="2"
          stroke-dasharray="4 4"
        />
      </g>
      <g v-for="(lamp, i) in lamps" :key="i" :transform="'translate(' + lamp.x + ' ' + lamp.y + ')'">
        <circle r="26" fill="url(#lamp)" />
        <text class="large dark">1</text>
      </g>
      <path d="M57 324H545" class="line" />
      <text x="300" y="438" class="sun large">
        {{
          s < 3.1
            ? '1101 + 0011'
            : s < 3.99
              ? '2 × ' + 2 ** Math.floor(carry) + ' → ' + 2 ** (Math.floor(carry) + 1)
              : s < 4.5
                ? '= 16'
                : '= 32'
        }}
      </text>
    </g>
    <g v-if="s > 5" :opacity="reveal(s, 5.47, 0.33)">
      <text x="300" y="45" class="large">{{ s < 6.5 ? '255' : s < 7.02 ? '2⁶⁴ − 1' : '2⁶⁴ − 1 + 1 = 2⁶⁴' }}</text>
      <g v-if="s < 7" :opacity="1 - reveal(s, 6.4, 0.32)">
        <g v-for="i in 8" :key="i" :transform="'translate(' + (300 + 59 * (i - 4.5)) + ' 0)'">
          <rect x="-21" y="209" width="42" height="66" rx="11" fill="url(#lamp)" />
          <text y="242" class="large dark">1</text>
          <text y="315" class="small">{{ 2 ** (8 - i) }}</text>
        </g>
        <path d="M72 182v-17H528v17" class="line" />
        <text x="300" y="120" class="mint">8 × 1 bit</text>
        <text x="300" y="408" class="sun large">2⁸ − 1</text>
      </g>
      <g
        v-for="i in s > 7.87 ? [0, 1, 2, 3, 4, 5, 6, 7, 8] : [0, 1, 2, 3, 4, 5, 6, 7]"
        :key="i"
        :transform="'translate(' + byteX(i) + ' 0)'"
        :opacity="i === 8 ? reveal(s, 7.88, 0.12) : reveal(s, 6.5 + i * 0.03, 0.29)"
      >
        <rect
          x="-25"
          y="90"
          width="50"
          height="273"
          rx="13"
          fill="#10293f"
          :stroke="i === 8 ? 'var(--mint)' : '#305169'"
        />
        <rect
          v-for="j in 8"
          :key="j"
          x="-17"
          :y="106 + (8 - j) * 31"
          width="34"
          height="24"
          rx="6"
          :fill="
            i === 8 ? (j === 1 ? 'var(--mint)' : '#23445b') : clearing <= i + (j - 1) / 8 ? 'url(#lamp)' : '#23445b'
          "
        />
        <text y="392" :class="i === 8 ? 'mint' : 'small'">
          {{ i === 8 ? 1 : 256 - 2 ** Math.ceil(Math.min(1, Math.max(0, clearing - i)) * 8) }}
        </text>
      </g>
      <text x="300" y="452" :opacity="reveal(s, 6.75, 0.25)" :class="s < 7.99 ? 'sun' : 'mint'">
        {{ s < 7.99 ? '18 446 744 073 709 551 615' : '18 446 744 073 709 551 616' }}
      </text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

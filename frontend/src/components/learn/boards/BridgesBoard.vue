<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ capacity: 0, transport: 3, contract: 6 }[p.lesson] ?? 0))

const carry = computed(() =>
  s.value < 0.5 ? 0 : s.value >= 1.5 || p.reduced ? 9 : Math.min(9, Math.floor((p.time % 5) * 2.5)),
)
const shift = computed(() =>
  s.value < 3.5 ? 0 : s.value > 4.5 ? 0 : p.reduced ? 1 : 0.5 - 0.5 * Math.cos(2 * p.time),
)
const heights = [117, 240, 363]
const target = computed(() =>
  s.value < 6.5
    ? ['01  00', '01  00', '01  00']
    : s.value < 7.5
      ? ['Rust  ↔  num-traits', 'C  ↔  ffi', 'bytes  ↔  wire']
      : ['9007199254740993', 'PM  01  02  …', '9007199254740993'],
)
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g v-if="s < 2.5">
      <text x="300" y="63" class="large">{{ s < 0.5 ? '255' : s < 1.5 ? '255 + 1' : 'alloc' }}</text>
      <g
        v-for="n in 9"
        :key="n"
        :transform="'translate(' + (300 + 56 * (5 - n)) + ' 198)'"
        :opacity="n < 9 || carry >= 8 ? 1 : 0.23"
      >
        <rect
          x="-22"
          y="-35"
          width="44"
          height="70"
          rx="9"
          stroke="var(--mint)"
          :fill="(n === 9 ? carry === 9 : n > carry) ? 'var(--mint)' : '#122940'"
        />
        <text :class="(n === 9 ? carry === 9 : n > carry) ? 'dark large' : 'large'">
          {{ n === 9 ? Number(carry === 9) : Number(n > carry) }}
        </text>
        <text y="61" class="small">{{ 2 ** (n - 1) }}</text>
      </g>
      <g v-if="carry < 9 && s > 0.5">
        <circle :cx="524 - 56 * carry" cy="128" r="20" class="sun" />
        <text :x="524 - 56 * carry" y="128" class="dark">1</text>
      </g>
      <text x="300" y="346" class="large sun">
        {{ s < 0.5 ? '2⁸ − 1' : s < 1.5 ? '2⁸ = 256' : '1/3 + 1/6 = 1/2' }}
      </text>
      <text v-if="s >= 1.5" x="300" y="408" class="mint">puremp -e '1/3 + 1/6'</text>
    </g>
    <g v-else-if="s < 5.5">
      <text x="300" y="52" class="large">{{ s < 3.5 ? '2⁵³ + 1' : s < 4.5 ? 'binary64' : 'serde → JSON' }}</text>
      <text x="300" y="116" class="large sun">{{ s < 4.5 ? '9007199254740993' : '"9007199254740993"' }}</text>
      <path d="M65 195 H535 M65 356 H535" class="line" />
      <g v-for="n in [0, 1, 2]" :key="n" :transform="'translate(' + (106 + 194 * n) + ' 195)'">
        <circle r="10" :fill="n === 1 ? 'var(--sun)' : 'var(--mint)'" />
        <text y="-29">{{ ['…992', '…993', '…994'][n] }}</text>
        <path v-if="n !== 1 || s >= 4.5" d="M0 17 V143" class="guide" />
        <circle v-if="n !== 1 || s >= 4.5" cy="161" r="10" :fill="n === 1 ? 'var(--sun)' : 'var(--mint)'" />
        <text y="198" :opacity="n === 1 && s < 4.5 ? 0.18 : 1">{{ ['…992', '…993', '…994'][n] }}</text>
      </g>
      <g v-if="s >= 3.5 && s < 4.5">
        <path d="M300 195 106 356" stroke="var(--sun)" stroke-dasharray="5 6" stroke-width="2" />
        <circle :cx="300 - 194 * shift" :cy="195 + 161 * shift" r="10" class="sun" />
      </g>
      <text x="300" y="450" class="mint">{{ s < 4.5 ? '…992 + 2 = …994' : '…993 − …992 = 1' }}</text>
    </g>
    <g v-else>
      <g v-for="(line, i) in target" :key="i" :transform="'translate(300 ' + heights[i] + ')'">
        <rect
          x="-195"
          y="-38"
          rx="17"
          width="390"
          height="76"
          :stroke="i === 1 ? 'var(--sun)' : 'var(--mint)'"
          fill="#142b43"
          stroke-width="2"
        />
        <text class="large">{{ s < 6.5 ? ['01    00', 'BE   1 × 256 + 0', 'LE   1 + 0 × 256'][i] : line }}</text>
        <path v-if="i < 2 && s >= 7.5" d="M0 39V79 M-7 70 0 79 7 70" stroke="var(--mint)" stroke-width="2" />
      </g>
      <text class="large sun" x="300" y="450">
        {{ s < 6.5 ? '256 ≠ 1' : s < 7.5 ? 'x → E(x) → D(E(x))' : 'D(E(x)) − 2⁵³ = 1' }}
      </text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

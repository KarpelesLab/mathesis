<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => Math.max(0, position(p) + ({ meeting: 0, orbits: 3, squares: 6 }[p.lesson] ?? 0)))
const ticks = computed(() => 2 + 6 * reveal(s.value, 0) + 15 * reveal(s.value, 1))
function P(i: number, n: number, r: number) {
  const a = (2 * Math.PI * i) / n
  return [r * Math.sin(a), -r * Math.cos(a)]
}
const orbit = computed(() => (s.value < 3.5 ? [1, 2, 4, 1] : s.value < 5.5 ? [1, 3, 2, 6, 4, 5, 1] : [3, 2, 4]))
const active = (n: number, i: number) => Array.from({ length: n }, (_, j) => (j * j) % n).includes(i)
const current = computed(() => Math.round(s.value))
const title = [
  't = 2',
  '2 + 6 = 8',
  '8 + 15 = 23',
  '× 2  (mod 7)',
  '× 3  (mod 7)',
  'λ(7) = 6',
  '3² ≡ 4² ≡ 2',
  '2  (mod 15)',
  '3  (mod 8)',
]
</script>
<template>
  <svg viewBox="0 0 600 500">
    <text x="300" y="52" class="large">{{ title[current] }}</text>
    <g v-if="s < 3 || s > 6" :opacity="1 - reveal(s, 2.28, 0.36) + reveal(s, 6.44, 0.48) - reveal(s, 7.3, 0.36)">
      <g v-for="(n, index) in [3, 5]" :key="n" :transform="'translate(' + (151 + 298 * index) + ' 249)'">
        <circle r="110" fill="#19334a" stroke="#51738d" stroke-width="3" />
        <circle r="96" stroke="var(--muted)" stroke-width="7" stroke-dasharray="1 11" />
        <g v-if="s < 3">
          <path
            d="M0 19V-84l-8 18m8 -18 8 18"
            stroke="var(--sun)"
            stroke-width="6"
            :transform="'rotate(' + (360 * ticks) / n + ')'"
          />
          <circle r="9" fill="var(--sun)" />
        </g>
        <g v-for="i in n" :key="i" :transform="'translate(' + P(i - 1, n, 110).join(' ') + ')'">
          <circle
            r="22"
            :fill="
              s < 3
                ? Math.round(ticks) % n === i - 1
                  ? 'var(--sun)'
                  : '#345770'
                : active(n, i - 1)
                  ? 'var(--mint)'
                  : i === 3
                    ? 'var(--rose)'
                    : '#365369'
            "
          />
          <text :class="(s < 3 ? Math.round(ticks) % n === i - 1 : active(n, i - 1) || i === 3) ? 'dark' : ''">
            {{ i - 1 }}
          </text>
        </g>
        <text v-if="s > 6" class="rose large">−1</text>
      </g>
      <text x="300" y="441" class="sun">
        {{ s < 3 ? '(' + (Math.round(ticks) % 3) + ', ' + (Math.round(ticks) % 5) + ')' : '(−1) × (−1) = +1' }}
      </text>
    </g>
    <g
      v-if="(s > 2 && s < 7) || s > 7"
      :opacity="reveal(s, 2.46, 0.44) - reveal(s, 6.36, 0.33) + reveal(s, 7.46, 0.38)"
      transform="translate(300 247)"
    >
      <circle r="139" stroke="#416b87" stroke-width="4" fill="#18334a" />
      <g v-if="s < 7">
        <polyline
          :points="orbit.map((v) => P(v, 7, 139).join(',')).join(' ')"
          stroke="var(--sun)"
          stroke-width="4"
          pathLength="1"
          stroke-dasharray="1"
          :stroke-dashoffset="1 - reveal(s, s < 3.5 ? 2.48 : s < 5.5 ? 3.51 : 5.53, 0.46)"
        />
        <g v-for="i in 7" :key="i" :transform="'translate(' + P(i - 1, 7, 139).join(' ') + ')'">
          <circle r="22" :fill="orbit.includes(i - 1) ? 'var(--mint)' : '#365578'" />
          <text :class="orbit.includes(i - 1) ? 'dark' : ''">{{ i - 1 }}</text>
        </g>
        <text y="194" class="sun">
          {{ s < 4.5 ? orbit.join(' → ') : s < 5.5 ? '1, 2, 3, 4, 5, 6  →  1' : '3² → 2 ← 4²' }}
        </text>
      </g>
      <g v-else>
        <g v-for="i in 8" :key="i" :transform="'translate(' + P(i - 1, 8, 139).join(' ') + ')'">
          <circle r="23" :fill="i % 2 ? '#345673' : i === 2 || i === 8 ? 'var(--mint)' : 'var(--rose)'" />
          <text :class="i % 2 ? '' : 'dark'">{{ i - 1 }}</text>
          <text
            v-if="!(i % 2)"
            :x="P(i - 1, 8, -55)[0]"
            :y="P(i - 1, 8, -55)[1]"
            :class="i === 2 || i === 8 ? 'mint' : 'rose'"
          >
            {{ i === 2 || i === 8 ? '+1' : '−1' }}
          </text>
        </g>
        <text y="197" class="rose">(−1)³ = −1</text>
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

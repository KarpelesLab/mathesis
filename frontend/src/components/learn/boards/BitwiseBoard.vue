<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => Math.max(0, position(p) + ({ switches: 0, combine: 3, mask: 6 }[p.lesson] ?? 0)))
const vals = [12, 14, 7, 8, 14, 6, 3, 12, 13]
const labels = [
  '8 + 4 = 12',
  '12 + 2 = 14',
  '14 − 8 = 6 → 7',
  'AND · 8',
  'OR · 14',
  'XOR · 6',
  '…110011 AND 1111',
  '2 ← 1 ← 0',
  '13 = 3 × 4 + 1',
]
const bit = (n: number, i: number) => (n >> i) & 1
const frame = computed(() => Math.round(s.value))
const split = computed(() => reveal(s.value, 7))
const cue = computed(() => reveal(s.value, 2) * (1 - reveal(s.value, 5)))
const rows = computed(() => (frame.value === 7 ? [11, 12] : frame.value === 6 ? [3, 15] : [12, 10]))
const x = (i: number) => 468 - 112 * i + (i < 2 ? 14 : -14) * split.value
const lit = (i: number) => {
  const j = Math.floor(s.value)
  if (j === 1 && i === 3) return 1 - reveal(s.value, 1, 0.45)
  if (j === 1 && i === 0) return reveal(s.value, 1.56, 0.44)
  const f = bit(vals[j], i),
    t = bit(vals[j + 1] ?? vals[j], i)
  return f + (t - f) * reveal(s.value, j)
}
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="spotlight" x2="0" y2="1">
        <stop stop-color="#ffdc93" stop-opacity=".68" />
        <stop offset="1" stop-color="#ffd16f" stop-opacity=".07" />
      </linearGradient>
      <linearGradient id="lampCase" x2="1" y2="0">
        <stop stop-color="#1e3951" />
        <stop offset=".45" stop-color="#567590" />
        <stop offset="1" stop-color="#203753" />
      </linearGradient>
    </defs>
    <text x="300" y="46" class="large">{{ labels[frame] }}</text>
    <g v-for="i in [3, 2, 1, 0]" :key="i" :transform="'translate(' + x(i) + ' 0)'">
      <g :transform="'translate(0 ' + (116 + 127 * cue) + ')'">
        <path d="M0 -19V0" stroke="var(--muted)" stroke-width="4" />
        <rect x="-29" width="58" height="41" rx="10" fill="url(#lampCase)" stroke="#658098" />
        <path d="M-20 24H20L31 49H-31Z" fill="#162c44" />
        <g :opacity="lit(i)">
          <path :d="'M-27 48H27L53 ' + (214 - 127 * cue) + 'H-53Z'" fill="url(#spotlight)" />
          <ellipse rx="28" ry="6" cy="48" fill="#fff3bf" />
          <ellipse rx="53" ry="12" :cy="214 - 127 * cue" fill="var(--sun)" opacity=".57" />
        </g>
      </g>
      <text y="393" class="large" :class="lit(i) > 0.5 ? 'sun' : 'small'">{{ +(lit(i) > 0.5) }}</text>
      <g :opacity="cue">
        <g v-for="(n, j) in rows" :key="j" :transform="'translate(0 ' + (113 + j * 65) + ')'">
          <rect
            x="-33"
            y="-24"
            width="66"
            height="48"
            rx="12"
            :fill="bit(n, i) ? (j ? 'var(--iris)' : 'var(--mint)') : '#243e56'"
          />
          <text :class="bit(n, i) ? 'dark' : 'small'">{{ bit(n, i) }}</text>
        </g>
      </g>
      <g :opacity="1 - cue">
        <text y="81" class="small">{{ i }}</text>
        <text v-if="s < 2.5" y="267" class="large">{{ 2 ** i }}</text>
      </g>
      <g v-if="s > 5.5 && s < 7.6" :opacity="reveal(s, 5.5, 0.5) * (1 - reveal(s, 7, 0.55))">
        <g v-for="(n, j) in rows" :key="j" :transform="'translate(0 ' + (220 + j * 76) + ')'">
          <rect
            x="-34"
            y="-26"
            width="68"
            height="52"
            rx="14"
            fill="#143046"
            :stroke="s > 6.5 && i === 2 ? 'var(--sun)' : '#476177'"
            stroke-width="3"
          />
          <text :class="s > 6.5 && i === 2 ? 'sun' : 'mint'">{{ bit(n, i) }}</text>
        </g>
      </g>
    </g>
    <g :opacity="cue">
      <text x="56" y="113" class="mint">A</text>
      <text x="56" y="178" class="iris">B</text>
    </g>
    <g v-if="s > 6.5 && s < 7.6">
      <path d="M490 256H245l15 -10m-15 10 15 10" stroke="var(--sun)" stroke-width="3" />
    </g>
    <rect v-if="s < 0.5" x="205" y="66" width="78" height="358" rx="19" stroke="var(--mint)" stroke-width="2" />
    <g :opacity="split">
      <path d="M300 96V460" class="guide" />
      <text x="174" y="452" class="mint">3</text>
      <text x="426" y="452" class="iris">1</text>
    </g>
    <text v-if="frame === 5" x="300" y="456" class="sun">1 + 1 = 2</text>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

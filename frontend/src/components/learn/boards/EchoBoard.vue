<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ slide: 0, phase: 3, correlate: 6 }[p.lesson] ?? 0))

const offset = computed(() => reveal(s.value, 0) + reveal(s.value, 1))
const phase = computed(() => (s.value < 3.5 ? 0 : p.reduced || s.value > 4.5 ? 1 : reveal(p.time % 3, 0.35, 1.5)))
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g v-if="s < 2.5">
      <g v-for="k in [0, 1]" :transform="'translate(0 ' + (178 + k * 151) + ')'">
        <path d="M49 0H548" class="line" />
        <g v-for="i in 7" :transform="'translate(' + (i * 70 + 25) + ' 0)'">
          <path d="M0 -116V10" class="guide" />
          <text y="27" class="small">{{ i - 1 }}</text>
        </g>
        <g :transform="'translate(' + (95 + (k ? 2 : offset) * 70) + ' 0)'">
          <rect
            v-for="j in 2"
            :x="70 * (j - 1) - 19"
            :y="-51 * j"
            width="38"
            :height="51 * j"
            rx="7"
            :fill="k ? 'var(--mint)' : 'var(--sun)'"
          />
        </g>
      </g>
      <text x="300" y="428" class="large sun">
        {{ offset < 0.5 ? '0 + 0 = 0' : offset < 1.5 ? '2 × 1 = 2' : '1 × 1 + 2 × 2 = 5' }}
      </text>
    </g>
    <g v-else-if="s < 5.5">
      <g
        v-for="k in [0, 1, 2, 3]"
        :transform="'translate(' + (172 + 253 * (k % 2)) + ' ' + (130 + 215 * Math.floor(k / 2)) + ')'"
      >
        <circle r="73" stroke="#4d7189" stroke-width="2" />
        <path d="M-86 0H86 M0 -86V86" class="guide" />
        <path
          :transform="'rotate(' + 90 * k * phase + ')'"
          d="M0 0H70L57 -8 M70 0L57 8"
          stroke="var(--sun)"
          stroke-width="5"
        />
        <circle r="5" fill="var(--pale)" />
        <text y="95" class="mint">{{ s > 4.5 ? ['1', '−i', '−1', 'i'][k] : 'k = ' + k }}</text>
      </g>
    </g>
    <g v-else>
      <g v-for="k in [0, 1]" :transform="'translate(78 ' + (63 + 73 * k) + ')'">
        <g
          v-for="(v, j) of k ? [0, 0, 2, 1, 0, 0, 0] : [0, 0, 1, 2, 0, 0, 0]"
          :transform="'translate(' + 74 * j + ' 0)'"
          :opacity="j > 3 ? reveal(s, 6) : 1"
        >
          <rect
            width="56"
            height="56"
            x="-28"
            y="-28"
            rx="9"
            :fill="v ? (k ? 'var(--sun)' : 'var(--mint)') : '#203c54'"
          />
          <text :class="{ dark: v }">{{ v }}</text>
        </g>
      </g>
      <g v-for="(v, j) in [0, 0, 0, 0, 2, 5, 2]" :transform="'translate(' + (78 + 74 * j) + ' 405)'">
        <path d="M-31 0H31" class="line" />
        <text y="32" class="small">{{ j - 3 }}</text>
        <rect
          :height="v * 35"
          :y="-v * 35"
          x="-14"
          width="28"
          rx="5"
          :fill="v === 5 ? 'var(--sun)' : 'var(--mint)'"
          :opacity="reveal(s, 7)"
        />
        <text :y="-v * 35 - 21" :opacity="reveal(s, 7)">{{ v }}</text>
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

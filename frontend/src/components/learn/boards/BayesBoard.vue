<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()

const s = computed(() => position(p) + ({ sample: 0, conditional: 3, prior: 6 }[p.lesson] ?? 0))
const group = computed(() => {
  const v = s.value
  const rare = v >= 5.5
  const filter = reveal(v, 2) * (1 - reveal(v, 5)) + reveal(v, 6)
  const gather = reveal(v, 3) * (1 - reveal(v, 5)) + reveal(v, 6)
  const total = rare ? 17 : 24
  const gold = rare ? 8 : 16
  const zoom = 1 + 0.38 * gather
  const envelopes = Array.from({ length: 100 }, (_, i) => {
    const row = Math.floor(i / 10),
      col = i % 10
    const win = i < (rare ? 10 : 20)
    const marked = win ? col < 8 : col === 0
    const k = win ? row * 8 + col : gold + row - (rare ? 1 : 2)
    const x = 300 + (col - 4.5) * 45,
      y = 245 + (row - 4.5) * 34
    const cols = rare ? 9 : 8
    const cx = 300 + ((k % cols) - (cols - 1) / 2) * 58,
      cy = 205 + (Math.floor(k / cols) - (rare ? 0.5 : 1)) * 65
    const shift = marked ? gather : 0
    return {
      win,
      marked,
      opacity: marked ? 1 : 1 - 0.87 * filter - 0.13 * gather,
      stamp: win ? reveal(v, 0) : reveal(v, 1),
      x: x + (cx - x) * shift,
      y: y + (cy - y) * shift,
      scale: marked ? zoom : 1,
    }
  })
  return { envelopes, gold, total }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <text x="300" y="40" class="large">
      {{
        s < 0.6
          ? '20 / 100'
          : s < 1.6
            ? '16 / 20'
            : s < 2.6
              ? '8 / 80'
              : s < 5.5
                ? '16 + 8 = 24'
                : s < 6.6
                  ? '8 + 9 = 17'
                  : '8 / 17 ≈ 47%'
      }}
    </text>
    <g
      v-for="(e, i) in group.envelopes"
      :key="i"
      :opacity="e.opacity"
      :transform="'translate(' + e.x + ' ' + e.y + ') scale(' + e.scale + ')'"
    >
      <rect
        x="-18"
        y="-12"
        width="36"
        height="24"
        rx="3"
        :fill="e.win ? '#f0bb66' : '#385470'"
        :stroke="e.win ? '#ffdb97' : '#6f8ca5'"
      />
      <path d="M-17 -10L0 3 17 -10" stroke="#132334" stroke-width="1.6" />
      <circle v-if="e.marked" cy="2" r="5.2" class="mint" stroke-width="1.6" stroke="#163448" :opacity="e.stamp" />
    </g>
    <g v-if="s > 3" :opacity="reveal(s, 3) * (1 - reveal(s, 5)) + reveal(s, 6)">
      <rect x="60" y="333" width="480" height="32" rx="6" fill="#385470" />
      <rect x="60" y="333" :width="(480 * group.gold) / group.total" height="32" rx="6" fill="#f0bb66" />
      <text x="155" y="349" class="dark">{{ group.gold }}</text>
      <text x="465" y="349">{{ group.total - group.gold }}</text>
      <text x="300" y="428" class="mint">
        {{
          s < 4.6
            ? '16 / 24 = 2 / 3'
            : s < 5.5
              ? '16 / 20 ≠ 16 / 24'
              : s < 7.5
                ? '8 / (8 + 9)'
                : '(0.8 × 0.1) / 0.17'
        }}
      </text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

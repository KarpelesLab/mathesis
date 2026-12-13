<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { arms, joints } from '../../../drawing'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'

const p = defineProps<BoardProps>()
const phase = ref(0.68)
const drag = ref(false)
watch(
  () => p.time,
  (now, before) => {
    if (!drag.value && now > before) phase.value = (phase.value + (now - before) / 11.5) % 1
  },
)
// Growing each pair together preserves the cancellation of their x components.
const count = computed(() => {
  const s = position(p)
  return 1 + reveal(s, 0) + 2 * reveal(s, 1) + 4 * reveal(s, 2)
})
const chain = computed(() => joints(phase.value, count.value))
const tip = computed(() => chain.value[chain.value.length - 1])
const points = computed(() =>
  Array.from({ length: 400 }, (_, i) => joints(i / 400, count.value)[Math.ceil(count.value)]),
)
const stroke = computed(() => points.value.map(([x, y]) => x + ',' + y).join(' '))
const trail = computed(() =>
  Array.from({ length: 25 }, (_, i) =>
    points.value[(Math.floor(phase.value * 400) + 400 - i) % 400].join(','),
  ).join(' '),
)
function seek(e: PointerEvent) {
  if (!drag.value) return
  const svg = e.currentTarget as SVGSVGElement
  const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM()!.inverse())
  let nearest = Infinity
  points.value.forEach(([x, y], i) => {
    const d = (x - pt.x) ** 2 + (y + pt.y) ** 2
    if (d < nearest) {
      nearest = d
      phase.value = i / 400
    }
  })
}
function start(e: PointerEvent) {
  drag.value = true
  ;(e.currentTarget as Element).setPointerCapture(e.pointerId)
}
</script>
<template>
  <svg class="drawing" viewBox="-24 -19 48 40" fill="none" @pointermove="seek" @lostpointercapture="drag = false">
    <defs>
      <linearGradient id="ink" x2="1" y2="1">
        <stop stop-color="#ffca78" />
        <stop offset=".53" stop-color="#ff898c" />
        <stop offset="1" stop-color="#c693ed" />
      </linearGradient>
    </defs>
    <g transform="scale(1 -1)">
      <polygon :points="stroke" stroke="url(#ink)" stroke-width=".32" fill="#ff898c0b" />
      <polyline :points="trail" stroke="#ffc781" opacity=".38" stroke-width=".8" stroke-linecap="round" />
      <g v-for="([x, y], i) in chain.slice(1)" :key="i">
        <circle
          :cx="chain[i][0]"
          :cy="chain[i][1]"
          :r="Math.abs(arms[i][1]) * Math.min(1, count - i)"
          stroke="#7aabc4"
          stroke-width=".11"
          stroke-dasharray=".3 .29"
        />
        <line
          :x1="chain[i][0]"
          :y1="chain[i][1]"
          :x2="x"
          :y2="y"
          :stroke="arms[i][0] > 0 ? '#ffda89' : '#62e5d2'"
          stroke-width=".2"
        />
        <circle :cx="chain[i][0]" :cy="chain[i][1]" :r="i ? 0.24 : 0.39" fill="#83eddb" />
      </g>
      <circle :cx="tip[0]" :cy="tip[1]" r="1.1" fill="#ffbd7366" />
      <circle :cx="tip[0]" :cy="tip[1]" r=".52" fill="#fff3d7" />
      <circle
        :cx="tip[0]"
        :cy="tip[1]"
        r="2.5"
        fill="transparent"
        style="cursor: grab; touch-action: none"
        @pointerdown="start"
      />
    </g>
  </svg>
</template>

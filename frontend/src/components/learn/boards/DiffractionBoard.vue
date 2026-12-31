<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ slit: 0, bands: 3, edge: 6 }[p.lesson] ?? 0))

const pi = Math.PI
const t = computed(() =>
  s.value < 4
    ? reveal(s.value, 1) - 0.5 * reveal(s.value, 2)
    : s.value < 5
      ? 0.5
      : p.reduced
        ? 1.42
        : 1.13 + 1.12 * Math.sin(0.87 * p.time),
)
function sinc(x: number) {
  return x === 0 ? 1 : Math.sin(pi * x) / (pi * x)
}
function chain(count: number, turns: number, length: number, quadratic = false) {
  let x = 0,
    y = 0
  return Array.from({ length: count }, (_, i) => {
    const u = (i + 0.5) / count
    const angle = quadratic ? (pi * (turns * u) ** 2) / 2 : 2 * pi * turns * (u - 0.5)
    const point = { x, y, angle: (-angle * 180) / pi }
    x += (length * Math.cos(angle)) / count
    y -= (length * Math.sin(angle)) / count
    return { ...point, endX: x, endY: y }
  })
}
const beams = computed(() => chain(s.value < 2.5 ? 12 : 120, t.value, 336))
const fringes = Array.from({ length: 501 }, (_, i) => ({ x: 50 + i, y: 401 - 104 * sinc((i - 250) / 83) ** 2 }))
const spiral = chain(960, 5, 1275, true)
const sweep = computed(() =>
  s.value < 6.5
    ? 1
    : s.value < 7.5
      ? p.reduced
        ? 2.6
        : 2.4 + 2.3 * Math.sin(p.time * 0.7 - 1.36)
      : p.reduced
        ? -0.8
        : 1.85 * Math.sin(p.time * 0.64),
)
const trace = computed(() => chain(320, sweep.value, 255 * sweep.value, true))
const point = computed(() => trace.value[319])
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g v-if="s < 5.6">
      <g :opacity="1 - reveal(s, 2)" :transform="'translate(0 ' + -45 * reveal(s, 0) + ')'">
        <path d="M110 60V159 M110 340V440" stroke="var(--pale)" stroke-width="7" />
        <g v-for="i in 12" :transform="'translate(110 ' + (152.5 + 15 * i) + ')'">
          <path d="M0 0H385" stroke="var(--sky)" stroke-opacity=".28" />
          <circle :cx="p.reduced ? 295 : (p.time * 115 + 375) % 380" r="4" fill="var(--sun)" />
          <circle r="5" fill="var(--mint)" />
        </g>
      </g>
      <g
        :opacity="reveal(s, 0)"
        :transform="'translate(' + (300 - 168 * sinc(t)) + ' ' + (344 - 199 * reveal(s, 2)) + ')'"
      >
        <g
          v-for="(v, i) in beams"
          :transform="'translate(' + v.x + ' ' + v.y + ') rotate(' + v.angle + ')'"
          :stroke="i % 2 && beams.length === 12 ? 'var(--iris)' : 'var(--mint)'"
        >
          <path :d="'M0 0H' + 336 / beams.length" stroke-width="4" />
          <path v-if="beams.length === 12" d="M20 -6L28 0L20 6" stroke-width="3" />
        </g>
        <path :opacity="reveal(s, 2)" :d="'M0 0H' + 336 * sinc(t)" stroke="var(--sun)" stroke-width="4" />
        <circle r="6" fill="var(--sun)" />
        <circle :cx="336 * sinc(t)" r="6" fill="var(--sun)" />
      </g>
      <g :opacity="reveal(s, 3)">
        <path d="M50 401H550" class="guide" />
        <polyline :points="fringes.map((v) => v.x + ',' + v.y).join(' ')" stroke="var(--mint)" stroke-width="3" />
        <path
          v-for="v in fringes"
          :d="'M' + v.x + ' 414v31'"
          :opacity="Math.sqrt((401 - v.y) / 104)"
          stroke="var(--sky)"
          stroke-width="2"
        />
        <circle :cx="300 + 83 * t" :cy="401 - 104 * sinc(t) ** 2" r="7" fill="var(--sun)" />
      </g>
      <text v-if="s > 1.5" x="300" y="472" class="sun">t = {{ t.toFixed(2) }}　 A = {{ sinc(t).toFixed(3) }}</text>
    </g>
    <g v-else transform="translate(300 242)">
      <path d="M-237 0H237 M0 -193V193" class="guide" />
      <polyline
        v-for="d in [-1, 1]"
        :transform="'scale(' + d + ')'"
        :points="spiral.map((v) => v.x + ',' + v.y).join(' ')"
        stroke="#547a94"
        stroke-width="3"
      />
      <polyline :points="trace.map((v) => v.x + ',' + v.y).join(' ')" stroke="var(--mint)" stroke-width="5" />
      <path
        v-if="s < 7.5"
        :transform="'translate(' + point.endX + ' ' + point.endY + ') rotate(' + point.angle + ')'"
        d="M0 0h46l-10 -6m10 6l-10 6"
        stroke="var(--sun)"
        stroke-width="4"
      />
      <path v-else :d="'M127.5 -127.5L' + point.endX + ' ' + point.endY" stroke="var(--sun)" stroke-width="4" />
      <circle cx="127.5" cy="-127.5" r="6" fill="var(--sun)" />
      <circle :cx="point.endX" :cy="point.endY" r="7" fill="var(--rose)" />
      <text y="225" class="mint">
        u = {{ sweep.toFixed(2) }}　 ({{ (point.endX / 255).toFixed(2) }}, {{ (-point.endY / 255).toFixed(2) }})
      </text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

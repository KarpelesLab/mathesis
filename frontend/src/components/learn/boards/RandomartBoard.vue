<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ ink: 0, star: 3, palette: 6 }[p.lesson] ?? 0))

const palette = [
  [102, 179, 92],
  [14, 106, 71],
  [188, 20, 102],
  [121, 210, 214],
]
const alt = [
  [68, 64, 255],
  [49, 21, 58],
  [16, 51, 145],
  [187, 91, 194],
]
const art = computed(() => {
  const t = s.value,
    n = (t >= 3.5 && t < 4.5) || t >= 5.5 ? 11 : 12,
    jump = t >= 4.5 && t < 5.5 ? 5 : 4
  const length = n === 12 && jump === 4 ? 3 : n,
    inks = t >= 6.5 && t < 7.5 ? alt : palette
  const r = t >= 5.5 ? 138 : 161,
    cy = t >= 5.5 ? 207 : 261
  function point(i: number) {
    const angle = (i * 2 * Math.PI) / n
    return [300 + r * Math.sin(angle), cy - r * Math.cos(angle)]
  }
  const points = Array.from({ length: length + 1 }, (_, i) => point((i * jump) % n))
  return { n, jump, length, point, points, inks, pct: p.reduced ? 1 : Math.min(1, (p.time % 6) / 3.8) }
})
const xy = [
  [0.25, 0.6],
  [0.68, 0.2],
  [0.78, 0.78],
]
const ink = (i: number) => 'rgb(' + art.value.inks[i].join(',') + ')'
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g v-if="s < 2.5">
      <text x="300" y="50" class="mint">{{ s < 0.5 ? 'x = 0.25' : s < 1.5 ? '(0.25, 0.60)' : '#66B35C' }}</text>
      <rect x="62" y="90" width="476" height="281" rx="12" fill="#fff2cc" />
      <g v-for="([a, b], j) in xy" :key="j" :opacity="j ? reveal(s, 0) : 1">
        <path
          :d="'M' + (80 + 440 * a) + ' 354V' + (354 - 246 * b) + 'H80'"
          stroke="#6e718f"
          stroke-dasharray="5 6"
          :opacity="j ? 0 : reveal(s, 0)"
        />
        <circle
          :cx="80 + 440 * a"
          :cy="354 - 246 * b * reveal(s, 0)"
          :r="s < 1.5 ? 10 + 3 * Math.sin(p.reduced ? 0 : p.time * 2 - j) : 18"
          :fill="ink(0)"
        />
      </g>
      <g v-if="s < 1.5">
        <text v-for="v in [0, 0.25, 0.5, 0.75, 1]" :key="v" :x="80 + 440 * v" y="414" class="small">{{ v }}</text>
      </g>
      <g v-else>
        <text v-for="(v, i) in palette[0]" :key="v" :x="140 + i * 160" y="435" :class="['rose', 'mint', 'iris'][i]">
          {{ ['R', 'G', 'B'][i] }} {{ v }}
        </text>
      </g>
    </g>
    <g v-else>
      <text x="300" y="34" class="sun">
        {{ s < 5.5 ? 'n = ' + art.n + '   +' + art.jump : s < 6.5 ? '42' : s < 7.5 ? '43' : '42' }}
      </text>
      <g v-if="s < 5.5">
        <circle cx="300" cy="261" r="161" class="guide" />
        <text
          v-for="i in art.n"
          :key="i"
          :x="300 + 1.15 * (art.point(i - 1)[0] - 300)"
          :y="261 + 1.15 * (art.point(i - 1)[1] - 261)"
          class="small"
        >
          {{ i - 1 }}
        </text>
      </g>
      <g v-for="i in art.length" :key="i">
        <line
          :x1="art.points[i - 1][0]"
          :y1="art.points[i - 1][1]"
          :x2="art.points[i][0]"
          :y2="art.points[i][1]"
          :stroke="s < 5.5 ? 'var(--mint)' : ink((i - 1) % 4)"
          :stroke-width="s < 5.5 ? 4 : 9"
        />
        <line
          v-if="s < 5.5"
          :x1="art.points[i - 1][0]"
          :y1="art.points[i - 1][1]"
          :x2="art.points[i][0]"
          :y2="art.points[i][1]"
          stroke="var(--sun)"
          stroke-width="5"
          pathLength="1"
          stroke-dasharray="1"
          :stroke-dashoffset="1 - Math.max(0, Math.min(1, art.pct * art.length - i + 1))"
        />
      </g>
      <circle
        v-for="j in art.n"
        :key="j"
        :cx="art.point(j - 1)[0]"
        :cy="art.point(j - 1)[1]"
        r="6"
        fill="var(--pale)"
      />
      <g v-if="s >= 5.5">
        <g v-for="(rgb, i) in art.inks" :key="i" :transform="'translate(' + (91 + i * 139) + ' 395)'">
          <rect
            x="-56"
            width="112"
            height="32"
            rx="8"
            :fill="ink(i)"
            :stroke="i === Math.floor(art.pct * 4) % 4 ? 'var(--pale)' : 'none'"
            stroke-width="3"
          />
          <text y="58" style="font-size: 16px">{{ rgb.join(' ') }}</text>
        </g>
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

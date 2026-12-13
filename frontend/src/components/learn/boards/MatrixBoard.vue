<script setup lang="ts">
import { computed } from 'vue'
import { text, type BoardProps } from '../../../courseTypes'
import { clamp, position, reveal } from './motion'

const p = defineProps<BoardProps>()
const stage = computed(() => position(p) + ({ shear: 0, eigenvectors: 3, svd: 6 }[p.lesson] ?? 0))
const diagonal = Math.PI / 4
const tau = 2 * Math.PI
const input = Math.atan(2)
const output = Math.atan(0.5)
const spin = text('Turn', 'Rotation', '回転')
const stretch = text('Stretch', 'Étirement', '伸縮')
type Pt = [number, number]
const state = computed(() => {
  const s = stage.value
  const paper = 1 - reveal(s, 0)
  const show = reveal(s, 2, 0.4)
  const B = reveal(s, 2.4, 0.6) * (1 - reveal(s, 5, 0.7))
  const identity = 1 - reveal(s, 5)
  const C = reveal(s, 5.65, 0.35) * (1 - reveal(s, 7, 0.22))
  const rotate = s > 7 ? (p.reduced ? 3 : Math.min(3, p.time * 0.62)) : 0
  const shear = 1 - show + C * 1.5
  const scale = 100 - 39 * show + 23 * (1 - identity)
  function project(a: number, b: number): Pt {
    let x = a + shear * b + B * (a + b),
      y = b + B * (a + b)
    if (s > 7.22) {
      const alpha = -input * reveal(rotate, 0),
        beta = output * reveal(rotate, 2)
      const d = reveal(rotate, 1)
      const u = (a * Math.cos(alpha) - b * Math.sin(alpha)) * (1 + d)
      const v = (a * Math.sin(alpha) + b * Math.cos(alpha)) * (1 - d / 2)
      x = u * Math.cos(beta) - v * Math.sin(beta)
      y = u * Math.sin(beta) + v * Math.cos(beta)
    }
    return [300 + x * scale, 250 - y * scale]
  }
  const dirs =
    s >= 5.5 ? [input, input + Math.PI / 2] : s >= 3.5 ? [diagonal, diagonal - Math.PI / 2] : [0, Math.PI / 2]
  const unit = s >= 3.5 && s < 5.5 ? Math.SQRT2 : 1
  const vectors = dirs.map((a) => [Math.cos(a) * unit, Math.sin(a) * unit] as Pt)
  const ellipse = Array.from({ length: 181 }, (_, i) =>
    project(Math.cos((tau * i) / 180), Math.sin((tau * i) / 180)),
  )
    .map((p) => p.join(','))
    .join(' ')
  const cells = Array.from({ length: 22 }, (_, i) => {
    const h = 1 / 22
    const a = i * h
    const tilt = paper * 0.42
    const dx = (p.reduced ? 1 : 0.62 + 0.35 * Math.sin(p.time * 1.25)) * paper + (1 - paper)
    const corner = (x: number, y: number): Pt => {
      const u = x + a * dx - 0.98,
        v = y - 0.5
      return [300 + 200 * (u - v * tilt), 250 - 200 * (v + tilt * u * 0.4)]
    }
    return [corner(0, a), corner(1, a), corner(1, a + h), corner(0, a + h)].map((p) => p.join(',')).join(' ')
  })
  return { B, show, C, scale, project, ellipse, vectors, cells, rotate, paper }
})
const color = ['#ffc671', '#7ce5db']
</script>
<template>
  <svg viewBox="0 0 600 500" fill="none" class="matrices">
    <defs>
      <linearGradient id="matrixFill" x1="0%" x2="100%" y1="80%" y2="0%">
        <stop stop-color="#f3bd77" stop-opacity=".48" />
        <stop offset="1" stop-color="#6ce5d4" stop-opacity=".35" />
      </linearGradient>
      <marker
        v-for="(c, j) in color"
        :key="j"
        :id="'arr' + j"
        viewBox="0 0 10 10"
        refX="8.6"
        refY="5"
        markerWidth="4.5"
        markerHeight="4.5"
        orient="auto"
      >
        <path d="M0 0L10 5 0 10 2 5Z" :fill="c" />
      </marker>
    </defs>
    <g :opacity="1 - state.paper">
      <g v-for="i of [-4, -3, -2, -1, 0, 1, 2, 3, 4]" :key="i">
        <path
          :d="'M' + (300 + i * state.scale) + ' 0v500 M0 ' + (250 + i * state.scale) + 'h600'"
          stroke="#a7c1db"
          :opacity="i === 0 ? 0.5 : 0.22"
          stroke-dasharray="4 6"
        />
        <path
          v-for="j in [0, 1]"
          :key="j"
          :d="'M' + state.project(j ? i : -10, j ? -10 : i) + 'L' + state.project(j ? i : 10, j ? 10 : i)"
          stroke="#6ce5d4"
          :stroke-width="i === 0 ? 2 : 1"
          :opacity="i === 0 ? 0.8 : 0.37"
        />
      </g>
    </g>
    <g :opacity="state.paper">
      <polygon
        v-for="(strip, j) of state.cells"
        :key="j"
        :points="strip"
        :fill="'hsl(' + (167 + j * 1.7) + ' 66% ' + (36 + j * 1.5) + '%)'"
        stroke="#112439"
        stroke-width="1.6"
      />
    </g>
    <polygon
      :points="
        [
          [0, 0],
          [1, 0],
          [1, 1],
          [0, 1],
        ]
          .map(([a, b]) => state.project(a, b).join(','))
          .join(' ')
      "
      :opacity="(1 - state.paper) * (1 - reveal(stage, 3))"
      fill="url(#matrixFill)"
      stroke="#bfe8ec"
      stroke-width="2"
    />
    <g :opacity="reveal(stage, 5)">
      <circle cx="300" cy="250" :r="state.scale" stroke="#e5f2ee" stroke-width="2" stroke-dasharray="5 6" />
      <polyline :points="state.ellipse" fill="url(#matrixFill)" stroke="#6ce5d4" stroke-width="3" />
      <circle
        v-for="i in 36"
        :key="i"
        :cx="state.project(Math.cos((tau * i) / 36), Math.sin((tau * i) / 36))[0]"
        :cy="state.project(Math.cos((tau * i) / 36), Math.sin((tau * i) / 36))[1]"
        r="3"
        fill="#dff7ff"
      />
    </g>
    <g
      v-for="([a, b], j) of state.vectors"
      :key="j"
      :opacity="(1 - state.paper) * (j === 1 && stage >= 3.5 && stage < 4.6 ? 0.22 : 1)"
    >
      <line
        v-if="stage > 2"
        x1="300"
        y1="250"
        :x2="300 + a * state.scale"
        :y2="250 - b * state.scale"
        :stroke="color[j]"
        stroke-width="3"
        stroke-dasharray="5 4"
      />
      <line
        x1="300"
        y1="250"
        :x2="state.project(a, b)[0]"
        :y2="state.project(a, b)[1]"
        :stroke="color[j]"
        stroke-width="4.3"
        :marker-end="'url(#arr' + j + ')'"
      />
      <text
        v-if="stage > 3.7 && stage < 5.3"
        :x="state.project(a, b)[0] - 28"
        :y="state.project(a, b)[1] - 13"
        :fill="color[j]"
      >
        {{ j === 0 ? '×3' : '×1' }}
      </text>
      <text
        v-if="stage >= 6.7 && (stage <= 7 || state.rotate >= 2)"
        :x="state.project(a, b)[0] + (j === 0 ? 26 : -24)"
        :y="state.project(a, b)[1] - 13"
        :fill="color[j]"
      >
        {{ j === 0 ? '2' : '½' }}
      </text>
    </g>
    <circle v-if="stage > 0" cx="300" cy="250" r="5.5" fill="#fff" />
    <text v-if="stage >= 0 && stage <= 2.15" x="300" y="430" fill="#fff5db">
      {{ stage < 0.65 ? '1 × 1 = 1' : 'det A = 1' }}
    </text>
    <g v-if="stage > 7.22">
      <g v-for="(label, i) of [spin, stretch, spin]" :key="i" :opacity="i <= Math.floor(state.rotate) ? 1 : 0.45">
        <rect :x="55 + 165 * i" y="438" width="155" height="40" rx="10" fill="#163048" :stroke="color[i % 2]" />
        <text :x="132 + 165 * i" y="464" :fill="color[i % 2]">{{ i + 1 }} · {{ label[lang] }}</text>
      </g>
    </g>
  </svg>
</template>
<style scoped>
text {
  font: 500 18px var(--font-mono);
  text-anchor: middle;
  paint-order: stroke;
  stroke: #0b1724;
  stroke-width: 4;
  stroke-linejoin: round;
}
</style>

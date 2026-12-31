<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => Math.max(0, position(p) + ({ weights: 0, spline: 3, nodes: 6 }[p.lesson] ?? 0)))
const blend = computed(() => reveal(s.value, 0))
const light = computed(() => 1.5 + blend.value / 4)
const project = computed(() => reveal(s.value, 6) * (1 - reveal(s.value, 7)))
const xs = Array.from({ length: 9 }, (_, i) => -1 + i / 4)
const lobatto = xs.map((_, i) => -Math.cos((i * Math.PI) / 8))
const peak = (x: number) => 1 / (1 + 25 * x * x)
const fit = (nodes: number[], x: number) =>
  nodes.reduce(
    (sum, u, i) => sum + peak(u) * nodes.reduce((b, v, j) => (i === j ? b : (b * (x - v)) / (u - v)), 1),
    0,
  )
const path = (f: (x: number) => number) =>
  Array.from({ length: 201 }, (_, i) => {
    const x = i / 100 - 1
    return (i ? 'L' : 'M') + (300 + 220 * x).toFixed(2) + ' ' + (265 - 160 * f(x)).toFixed(2)
  }).join(' ')
const curves = [
  { f: (x: number) => fit(xs, x), color: 'sun' },
  { f: peak, color: 'pale' },
  { f: (x: number) => fit(lobatto, x), color: 'mint' },
].map((c) => ({ ...c, path: path(c.f) }))
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <radialGradient id="reading-glow">
        <stop stop-color="var(--sun)" stop-opacity=".7" />
        <stop offset="1" stop-color="var(--sun)" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="under-curve" x1="0" x2="0" y1="0" y2="1">
        <stop stop-color="var(--mint)" stop-opacity=".25" />
        <stop offset="1" stop-color="var(--mint)" stop-opacity="0" />
      </linearGradient>
    </defs>
    <g v-if="s < 3" :opacity="1 - reveal(s, 2.35, 0.55)">
      <path class="line" d="M90 52V365H542" />
      <g v-for="i in 4" :key="i">
        <path class="guide" :d="'M90 ' + (365 - 70 * i) + 'h440'" />
        <text class="small" x="60" :y="365 - 70 * i">{{ i }}</text>
      </g>
      <text
        v-for="(label, i) in ['0', '½', '1', '', '2']"
        :key="i"
        :x="90 + 105 * i"
        y="397"
        :class="i === 1 ? 'sun' : 'small'"
      >
        {{ label }}
      </text>
      <text class="small" x="549" y="397">t</text>
      <path
        :d="'M90 365Q300 ' + (85 + 70 * (1 - blend)) + ' 510 85V365Z'"
        fill="url(#under-curve)"
        :opacity="blend"
      />
      <path
        stroke="var(--sky)"
        stroke-width="3"
        stroke-dasharray="9 7"
        d="M90 365L300 155"
        :opacity="1 - 0.7 * blend"
      />
      <path
        stroke="var(--mint)"
        stroke-width="5"
        d="M90 365Q300 85 510 85"
        :opacity="blend"
        pathLength="1"
        stroke-dasharray="1"
        :stroke-dashoffset="1 - blend"
      />
      <g v-for="(h, i) in [0, 3, 4]" :key="i">
        <path class="guide" :d="'M' + (90 + 210 * i) + ' 365v' + -70 * h" />
        <circle
          :cx="90 + 210 * i"
          :cy="365 - 70 * h"
          r="8"
          stroke="var(--ink)"
          stroke-width="3"
          fill="var(--mint)"
        />
        <g :transform="'translate(' + (90 + 210 * i) + ' 450)'" :opacity="reveal(s, 1)">
          <rect
            x="-47"
            y="-20"
            width="94"
            height="40"
            rx="9"
            :fill="i === 2 ? 'var(--rose)' : 'var(--mint)'"
            opacity=".13"
          />
          <text :class="i === 2 ? 'rose' : 'mint'">{{ ['3/8', '3/4', '−1/8'][i] }}</text>
        </g>
      </g>
      <path :d="'M195 365V' + (365 - 70 * light)" stroke="var(--sun)" stroke-width="2" stroke-dasharray="4 4" />
      <g :transform="'translate(195 ' + (365 - 70 * light) + ')'">
        <circle r="40" fill="url(#reading-glow)" />
        <circle r="8" fill="var(--sun)" />
        <text y="-42" x="-38" class="sun halo large">{{ light.toFixed(2) }}</text>
      </g>
      <text x="299" y="449" class="mint" :opacity="1 - reveal(s, 1)">
        {{ blend > 0.5 ? 'h = t(4 − t)' : 'h = 3t' }}
      </text>
    </g>
    <g v-if="s > 2 && s < 6" :opacity="reveal(s, 2.35, 0.55) * (1 - reveal(s, 5.25, 0.6))">
      <rect x="225" y="75" width="150" height="290" rx="8" fill="var(--sky)" opacity=".08" />
      <path class="line" d="M75 60V365H540" />
      <path class="guide" d="M75 165H540" />
      <text x="48" y="165" class="small">1</text>
      <text class="small" x="547" y="396">t</text>
      <path stroke="var(--sun)" stroke-width="4" :opacity="1 - 0.75 * reveal(s, 3)" d="M75 365Q300 -85 525 365" />
      <g :opacity="1 - reveal(s, 3)">
        <circle cx="300" cy="140" r="7" fill="var(--sun)" />
        <text class="sun large" x="300" y="94">9/8</text>
        <path stroke="var(--sun)" stroke-width="2" stroke-dasharray="4 4" d="M300 148V365" />
        <text x="300" y="396" class="sun">1.5</text>
      </g>
      <g :opacity="reveal(s, 3)">
        <path fill="url(#under-curve)" d="M75 365C125 265 175 165 225 165H375C425 165 475 265 525 365Z" />
        <path
          d="M75 365C125 265 175 165 225 165H375C425 165 475 265 525 365"
          pathLength="1"
          stroke-dasharray="1"
          :stroke-dashoffset="1 - reveal(s, 3)"
          stroke-width="5"
          stroke="var(--mint)"
        />
        <path stroke="var(--mint)" stroke-width="3" d="M278 89V117M322 89V117" :opacity="1 - reveal(s, 4)" />
        <g :opacity="reveal(s, 4)">
          <path stroke="var(--iris)" stroke-width="3" d="M148 165H452" />
          <text x="300" y="93" class="iris halo">h′ = 0</text>
          <path stroke="var(--iris)" stroke-width="2" d="M257 100L225 142M343 100L375 142" />
        </g>
      </g>
      <g v-for="(h, i) in [0, 1, 1, 0]" :key="i">
        <path class="guide" :d="'M' + (75 + i * 150) + ' 165V365'" v-if="h" />
        <circle
          :cx="75 + i * 150"
          :cy="365 - h * 200"
          r="8"
          fill="var(--mint)"
          stroke="var(--ink)"
          stroke-width="3"
        />
        <text class="small" :x="75 + i * 150" y="396">{{ i }}</text>
      </g>
      <text x="300" y="451" :class="s < 3.5 ? 'sun' : s < 4.5 ? 'mint' : 'iris'">
        {{ s < 3.5 ? 'h = t(3 − t)/2' : s < 4.5 ? '1 ≤ t ≤ 2' : 'PCHIP' }}
      </text>
    </g>
    <g v-if="s > 5" :opacity="reveal(s, 5.25, 0.6)">
      <g :opacity="1 - project">
        <path class="line" d="M62 265H538" />
        <path class="guide" d="M300 74V395" />
        <text x="300" y="51" class="halo">{{ s < 7 ? 'f(x) = 1/(1 + 25x²)' : 'x = 0.9' }}</text>
        <path
          v-for="(c, i) in curves"
          :key="i"
          :d="c.path"
          :stroke="'var(--' + c.color + ')'"
          :stroke-width="i === 1 ? 3 : 4"
          :stroke-dasharray="i === 1 ? '4 6' : undefined"
          :opacity="i === 2 ? reveal(s, 7) : 1"
        />
        <g :opacity="reveal(s, 7)">
          <path d="M498 87V390" stroke="var(--rose)" stroke-width="2" stroke-dasharray="3 4" />
          <g v-for="(c, i) in curves" :key="i">
            <circle
              :cy="265 - 160 * c.f(0.9)"
              cx="498"
              r="7"
              :fill="'var(--' + c.color + ')'"
              stroke="var(--ink)"
              stroke-width="2"
            />
            <text :x="120 + 180 * i" y="462" :style="{ fill: 'var(--' + c.color + ')' }">
              {{ c.f(0.9).toFixed(3) }}
            </text>
          </g>
        </g>
      </g>
      <g :opacity="project">
        <path d="M80 305A220 220 0 0 1 520 305Z" fill="url(#under-curve)" stroke="var(--mint)" stroke-width="3" />
        <g v-for="(x, i) in lobatto" :key="i">
          <path
            class="guide"
            :d="'M300 305L' + (300 + 220 * x) + ' ' + (305 - 220 * Math.sin((i * Math.PI) / 8))"
          />
          <circle :cx="300 + 220 * x" :cy="305 - 220 * Math.sin((i * Math.PI) / 8)" r="6" fill="var(--mint)" />
          <path
            :d="'M' + (300 + 220 * x) + ' ' + (305 - 220 * Math.sin((i * Math.PI) / 8)) + 'V305'"
            stroke="var(--mint)"
            stroke-width="2"
            stroke-dasharray="5 6"
          />
        </g>
        <text class="mint" x="300" y="43">π/8</text>
        <text x="300" y="422" class="mint">xₖ = cos(kπ/8)</text>
      </g>
      <g v-for="(x, i) in xs" :key="i">
        <circle
          :cx="300 + 220 * (x + (lobatto[i] - x) * reveal(s, 6))"
          :cy="265 + 40 * project - 160 * peak(x + (lobatto[i] - x) * reveal(s, 6)) * (1 - project)"
          :fill="s < 6.5 ? 'var(--sun)' : 'var(--mint)'"
          stroke="var(--ink)"
          stroke-width="2"
          r="6.5"
        />
      </g>
      <g :opacity="1 - reveal(s, 7)">
        <text v-for="i in [-1, 0, 1]" :key="i" :x="300 + 220 * i" :y="457 - 106 * project" class="small">
          {{ i }}
        </text>
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

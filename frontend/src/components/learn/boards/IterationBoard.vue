<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ heat: 0, route: 3, scales: 6 }[p.lesson] ?? 0))

const n = computed(() => Math.max(0, Math.round(s.value)))
const thermals = computed(() => {
  const k = n.value !== 1 ? 0 : p.reduced ? 10 : Math.min(10, Math.floor(p.time % 13))
  let x = 0,
    y = 0
  for (let i = 0; i < k; i++) [x, y] = [y / 2, (x + 90) / 2]
  return { k, values: n.value === 2 ? [0, 18, 36, 54, 72, 90] : [0, x, y, 90] }
})
const shade = (v: number) => 'hsl(' + (202 - v * 1.99) + ' 84% 72%)'
const travel = computed(() => (p.reduced ? 1 : reveal(p.time, 0, 1.8)))
const contours = [9, 18, 27, Math.sqrt(1350), 52, Math.sqrt(5400)]
function pathFromSteps() {
  let x = 0,
    y = 0
  const steps = [[0, 0]]
  for (let k = 0; k < 8; k++) {
    const a = 2 - x,
      b = 9 * (1 - y)
    const dt = (a * a + b * b) / (a * a + 9 * b * b)
    x += dt * a
    y += dt * b
    steps.push([x, y])
  }
  return steps
}
const descent = pathFromSteps()
const valley = computed(() => {
  const scale = n.value === 7 ? travel.value : n.value === 8 ? 1 - reveal(s.value, 7) : 0
  const w = 68 - 23 * scale,
    h = w * (1 + 2 * scale)
  const at = (x: number, y: number) => [309 + w * (x - 2), 222 - h * (y - 1)]
  return {
    w,
    h,
    at,
    points: descent.map(([x, y]) => at(x, y)).join(' '),
    draw: n.value === 6 && !p.reduced ? reveal(p.time % 5, 0.15, 3) : 1,
  }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="iteration-bar">
        <stop
          v-for="(v, i) in thermals.values"
          :key="i"
          :offset="i / (thermals.values.length - 1)"
          :stop-color="shade(v)"
        />
      </linearGradient>
      <marker id="iteration-next" refX="8" refY="4" markerWidth="8" markerHeight="8" orient="auto">
        <path d="M0 0L8 4L0 8Z" class="sun" />
      </marker>
      <clipPath id="iteration-map"><rect x="30" y="70" width="540" height="364" rx="18" /></clipPath>
    </defs>
    <g v-if="n < 3">
      <text x="300" y="43" class="sun">
        {{ n === 0 ? 'x = ?   y = ?' : n === 1 ? 'k = ' + thermals.k : '2uᵢ − uᵢ₋₁ − uᵢ₊₁ = 0' }}
      </text>
      <g :transform="'translate(60 ' + (n === 2 ? 128 : 155) + ')'">
        <rect y="-12" rx="12" width="480" height="24" :fill="n === 0 ? 'var(--muted)' : 'url(#iteration-bar)'" />
        <g
          v-for="(val, index) in thermals.values"
          :key="index"
          :transform="'translate(' + (480 * index) / (thermals.values.length - 1) + ' 0)'"
        >
          <circle
            r="19"
            :fill="n === 0 && index > 0 && index < 3 ? 'var(--muted)' : shade(val)"
            stroke="var(--ink)"
            stroke-width="4"
          />
          <circle r="6" class="dark" />
          <text y="-41" :style="{ fill: n === 0 && index > 0 && index < 3 ? 'var(--pale)' : shade(val) }">
            {{ n === 0 && index > 0 && index < 3 ? ['', 'x', 'y'][index] : +val.toFixed(2) + '°' }}
          </text>
          <text v-if="n === 2 && index > 0 && index < 5" y="44" class="small">
            {{ ['', 'u₁', 'u₂', 'u₃', 'u₄'][index] }}
          </text>
        </g>
      </g>
      <g v-if="n < 2">
        <path d="M60 236V420H540M60 420L540 240" class="guide" />
        <polyline
          v-if="n === 1"
          :points="thermals.values.map((v, k) => [60 + k * 160, 420 - 2 * v]).join(' ')"
          stroke="var(--mint)"
          stroke-width="3"
        />
        <g v-for="(v, k) in thermals.values" :key="k">
          <path :d="'M' + (60 + k * 160) + ' 180V420'" class="guide" />
          <circle
            v-if="k === 0 || k === 3 || n === 1"
            :cx="60 + k * 160"
            :cy="420 - 2 * v"
            r="7"
            :fill="shade(v)"
          />
          <circle
            v-if="(k === 1 || k === 2) && n === 1"
            :cx="60 + k * 160"
            :cy="420 - 60 * k"
            r="12"
            stroke="var(--sun)"
            stroke-width="2"
          />
          <text :x="60 + k * 160" y="453" class="small">
            {{ n === 0 && k !== 0 && k !== 3 ? '?' : 30 * k + '°' }}
          </text>
        </g>
      </g>
      <g v-else transform="translate(180 213)">
        <g v-for="j in 4" :key="j">
          <g v-for="k in 4" :key="k" :transform="'translate(' + 60 * (j - 1) + ' ' + 60 * (k - 1) + ')'">
            <rect
              width="56"
              height="56"
              rx="8"
              :fill="j === k ? 'var(--mint)' : 'var(--sun)'"
              :opacity="Math.abs(j - k) < 2 ? 0.18 : 0.03"
            />
            <text v-if="Math.abs(j - k) < 2" x="28" y="28" :class="j === k ? 'mint' : 'sun'">
              {{ j === k ? 2 : '−1' }}
            </text>
            <circle v-else cx="28" cy="28" r="2" fill="var(--muted)" />
          </g>
        </g>
        <text x="-55" y="120">A =</text>
        <text x="310" y="120" class="small">10 / 16</text>
      </g>
    </g>
    <g v-else-if="n < 6">
      <text x="300" y="37" class="sun">
        {{ ['x² + (y − x)² + (90 − y)²', 'r₁ = (45, 0)', 'd₁ = (45, 22.5)'][n - 3] }}
      </text>
      <g clip-path="url(#iteration-map)">
        <g v-for="(r, k) in contours" :key="r" transform="translate(268 170) rotate(-45)">
          <ellipse
            :rx="4.1 * r"
            :ry="(4.1 * r) / Math.sqrt(3)"
            stroke="var(--sky)"
            :stroke-width="k === 3 || k === 5 ? 2.4 : 1.3"
            :stroke-opacity="k === 3 || k === 5 ? 0.8 : 0.36"
          />
        </g>
        <path d="M145 71V416H548" class="line" />
        <path d="M145 170H268V416 M145 231.5H329.5" class="guide" />
        <path v-if="n > 3" d="M145 416V231.5" stroke="var(--mint)" stroke-width="4" />
        <path
          v-if="n === 4"
          d="M145 231.5H329.5"
          stroke="var(--sun)"
          stroke-width="3"
          marker-end="url(#iteration-next)"
          :opacity="travel"
        />
        <path
          v-if="n === 5"
          d="M145 231.5L329.5 139.25"
          stroke="var(--sun)"
          stroke-width="3"
          marker-end="url(#iteration-next)"
        />
        <circle cx="268" cy="170" r="11" stroke="var(--mint)" stroke-width="3" />
        <circle cx="268" cy="170" r="4" class="mint" />
        <circle v-if="n > 3" cx="145" cy="231.5" r="6" class="mint" />
        <circle cx="145" cy="416" r="6" class="mint" />
        <circle
          v-if="n > 3"
          :cx="n === 4 ? 145 : 145 + 123 * travel"
          :cy="n === 4 ? 416 - 184.5 * travel : 231.5 - 61.5 * travel"
          r="8"
          class="sun"
        />
      </g>
      <text x="113" y="170" class="small halo">60</text>
      <text x="113" y="231.5" class="small halo">45</text>
      <text x="121" y="417" class="small halo">0</text>
      <text x="269" y="445" class="small">30</text>
      <text x="119" y="93" class="mint halo">y</text>
      <text x="562" y="418" class="mint halo">x</text>
      <text x="424" y="113" class="mint halo">(30,60)</text>
      <text v-if="n === 4" x="369" y="231" class="sun halo">r₁</text>
      <text v-if="n === 5" x="408" y="231" class="sun halo">r₂ = (0,0)</text>
    </g>
    <g v-else>
      <text x="300" y="43" class="sun">
        {{
          ['(x − 2)² + 9(y − 1)²', 'Y = ' + (valley.h / valley.w).toFixed(1) + 'y', 'M⁻¹ (2,9)ᵀ = (2,1)ᵀ'][n - 6]
        }}
      </text>
      <g clip-path="url(#iteration-map)">
        <path :d="'M' + valley.at(0, 3) + 'V' + valley.at(0, 0)[1] + 'H540'" class="line" />
        <ellipse
          v-for="radius in [0.6, 1.4, 2.2, 3, Math.sqrt(13)]"
          :key="radius"
          cx="309"
          cy="222"
          :rx="valley.w * radius"
          :ry="(valley.h * radius) / 3"
          stroke="var(--sky)"
          stroke-width="1.8"
          stroke-opacity=".65"
        />
        <path :d="'M' + valley.at(0, 1) + 'H309V' + valley.at(0, 0)[1]" class="guide" />
        <polyline
          v-if="n === 6"
          :points="valley.points"
          pathLength="1"
          :stroke-dasharray="valley.draw + ' 1'"
          stroke="var(--sun)"
          stroke-width="3.3"
        />
        <polyline
          v-else
          :points="[valley.at(0, 0), valley.at(2, 1)].join(' ')"
          stroke="var(--sun)"
          stroke-width="4"
          marker-end="url(#iteration-next)"
        />
        <circle cx="309" cy="222" r="10" stroke="var(--mint)" stroke-width="3" />
        <circle :cx="valley.at(0, 0)[0]" :cy="valley.at(0, 0)[1]" r="6" class="sun" />
      </g>
      <text :x="valley.at(0, 1)[0] - 22" y="222" class="small halo">
        {{ n === 7 ? +(valley.h / valley.w).toFixed(1) : 1 }}
      </text>
      <text x="309" :y="valley.at(0, 0)[1] + 23" class="small halo">2</text>
      <text :x="valley.at(0, 0)[0] - 18" :y="valley.at(0, 0)[1] + 20" class="small halo">0</text>
      <text :x="valley.at(0, 1)[0] - 25" y="105" class="mint halo">{{ n === 7 ? 'Y' : 'y' }}</text>
      <text x="553" :y="valley.at(0, 0)[1]" class="mint">x</text>
      <text x="300" y="452" class="mint">
        {{ ['r₀ = (2,9)', '(x,Y) = (2,' + (valley.h / valley.w).toFixed(1) + ')', '(x,y) = (2,1)'][n - 6] }}
      </text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

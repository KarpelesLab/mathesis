<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => Math.max(0, position(p) + ({ launch: 0, events: 3, stiff: 6 }[p.lesson] ?? 0)))
const width = computed(() => 414 - 304 * reveal(s.value, 1.05, 0.45))
const x = (t: number) => 80 + width.value * t
const y = (height: number) => 383 - 72 * height
const h = (t: number) => t * (4 - t)
const ribbon = computed(() => 3 + reveal(s.value, 4))
const crosses = computed(() => [2 - Math.sqrt(4 - ribbon.value), 2 + Math.sqrt(4 - ribbon.value)])
const stage = computed(() => Math.round(s.value))
const time = computed(() => {
  const start = stage.value === 4 ? 2 : 0
  const end = stage.value < 2 ? 1 : 4
  if (p.reduced) return stage.value < 2 ? 1 : stage.value === 4 ? 3 : 2
  return start + (end - start) * Math.min(1, (p.time % 5) / 4.3)
})
const height = computed(() => {
  const t = time.value
  return stage.value === 0 ? 4 * t : stage.value === 1 ? 4 * t - Math.max(0, t - 0.5) : h(t)
})
const step = (points: number[][]) => points.map(([t, h], i) => (i ? 'L' : 'M') + x(t) + ' ' + y(h)).join(' ')
const decay = (rate: number) =>
  Array.from(
    { length: 101 },
    (_, i) => (i ? 'L' : 'M') + (80 + 4.4 * i) + ' ' + (368 - 252 * Math.exp(-rate * i * 0.003)),
  ).join(' ')
const fast = decay(20),
  slow = decay(1)
const exact = Array.from(
  { length: 101 },
  (_, i) => (i ? 'L' : 'M') + (92 + 4.16 * i) + ' ' + (291 - 48 * Math.exp((-6 * i) / 100)),
).join(' ')
const clock = computed(() => (p.reduced ? 0.15 : 0.15 * Math.min(1, (p.time % 4) / 2.75)))
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <radialGradient id="ball-tone" cx=".29" cy=".25" r=".8">
        <stop stop-color="white" />
        <stop offset=".45" stop-color="var(--sun)" />
        <stop offset="1" stop-color="#bd5e2e" />
      </radialGradient>
      <linearGradient id="upper-side" x1="0" x2="0" y1="0" y2="1">
        <stop stop-color="var(--mint)" stop-opacity=".23" />
        <stop offset="1" stop-color="var(--mint)" stop-opacity=".01" />
      </linearGradient>
    </defs>
    <g v-if="s < 6" :opacity="1 - reveal(s, 5.25, 0.55)">
      <path d="M80 65V383H545" class="line" />
      <text class="small" x="47" y="53">h</text>
      <text class="small" x="551" y="413">t</text>
      <g v-for="i in [0, 1, 2, 3, 4]" :key="i">
        <path v-if="i" :d="'M80 ' + y(i) + 'H535'" class="guide" />
        <text :x="47" :y="y(i)" :class="s > 2.75 && i === Math.round(ribbon) ? 'iris' : 'small'">{{ i }}</text>
        <text v-if="x(i) < 534" :x="x(i)" y="412" :class="s > 2.75 && crosses.includes(i) ? 'sun' : 'small'">
          {{ i }}
        </text>
      </g>
      <g v-if="s < 2" :opacity="1 - reveal(s, 1, 0.5)">
        <path
          :d="
            step([
              [0, 0],
              [1, 4],
            ])
          "
          stroke="var(--sun)"
          :opacity="1 - 0.6 * reveal(s, 0)"
          stroke-width="4"
          :stroke-dasharray="s < 0.5 ? undefined : '7 6'"
        />
        <path
          class="guide"
          :d="
            step([
              [1, 4],
              [1, 0],
            ])
          "
        />
        <path
          :d="
            step([
              [0, 0],
              [0.5, 2],
              [1, 4 - 0.5 * reveal(s, 0)],
            ])
          "
          stroke="var(--mint)"
          stroke-width="5"
          :opacity="reveal(s, 0)"
        />
        <g :opacity="reveal(s, 0)">
          <circle :cx="x(0.5)" :cy="y(2)" r="7" fill="var(--mint)" />
          <path
            :d="
              step([
                [0.5, 2],
                [0.5, 0],
              ])
            "
            class="guide"
          />
          <text :x="x(0.5)" y="412" class="mint">½</text>
          <text x="178" y="265" class="sun halo">v = 4</text>
          <text x="368" y="141" class="mint halo">v = 3</text>
          <text :x="x(1) + 40" :y="y(3.5)" class="mint halo">3.5</text>
        </g>
        <text x="301" y="46" :class="s < 0.5 ? 'sun' : 'mint'">{{ s < 0.5 ? 'Δt = 1' : 'Δt = ½' }}</text>
        <text x="301" y="460">{{ s < 0.5 ? '0 + 4 × 1 = 4' : '2 + 3 × ½ = 3.5' }}</text>
      </g>
      <g :opacity="reveal(s, 1.4, 0.4)" v-if="s > 1.4">
        <path :d="'M80 383Q' + x(2) + ' ' + y(8) + ' ' + x(4) + ' 383Z'" fill="url(#upper-side)" />
        <rect
          :x="x(2)"
          y="66"
          :width="width * 2"
          height="317"
          rx="12"
          fill="var(--iris)"
          :opacity="0.1 * reveal(s, 3) * (1 - reveal(s, 4))"
        />
        <path :d="'M80 383Q' + x(2) + ' ' + y(8) + ' ' + x(4) + ' 383'" stroke="var(--mint)" stroke-width="5" />
        <g :opacity="1 - reveal(s, 2)">
          <path
            :d="
              step([
                [1, 0],
                [1, 3],
              ])
            "
            class="guide"
          />
          <circle :cx="x(1)" :cy="y(3)" r="7" fill="var(--mint)" />
          <path
            :d="
              step([
                [0.5, 2],
                [1.5, 4],
              ])
            "
            stroke="var(--sun)"
            stroke-width="3"
          />
        </g>
        <g :opacity="reveal(s, 2)">
          <rect x="77" :y="y(ribbon) - 4" width="452" height="8" rx="4" fill="var(--iris)" opacity=".8" />
          <g v-for="(t, i) in crosses" :key="i">
            <path
              :d="
                step([
                  [t, ribbon],
                  [t, 0],
                ])
              "
              class="guide"
            />
            <circle
              :cx="x(t)"
              :cy="y(ribbon)"
              r="10"
              fill="var(--ink)"
              stroke="var(--sun)"
              stroke-width="3"
              :opacity="i === 0 ? 1 - 0.55 * reveal(s, 3) : 1"
            />
          </g>
          <g :opacity="reveal(s, 3) * (1 - reveal(s, 4))">
            <path
              :d="
                step([
                  [2, 0],
                  [2, 4],
                ])
              "
              class="guide"
            />
            <path
              :d="
                step([
                  [2.6, 3.8],
                  [3.4, 2.2],
                ])
              "
              stroke="var(--sun)"
              stroke-width="3"
            />
            <text :x="x(2.43)" :y="y(1.6)" class="iris">+</text>
            <text :x="x(3.37)" :y="y(1.6)" class="iris">−</text>
          </g>
        </g>
        <text x="300" y="44" :class="s < 2.5 ? 'mint' : 'iris'">
          {{ s < 2.5 ? 'h(t) = 4t − t²' : s < 4.5 ? 'h(t) = 3' : 'h(t) = 4' }}
        </text>
        <text x="300" y="460" class="sun">
          {{ s < 2.5 ? 'v(t) = 4 − 2t' : s < 3.5 ? '↗ 1     ↘ 3' : s < 4.5 ? '2 < 3 < 4' : 't = 2   (×2)' }}
        </text>
      </g>
      <ellipse
        :cx="x(time)"
        cy="382"
        :rx="16 - 1.5 * height"
        ry="4"
        fill="var(--sun)"
        :opacity="0.6 - 0.1 * height"
      />
      <circle :cx="x(time)" :cy="y(height)" r="13" fill="url(#ball-tone)" stroke="var(--ink)" stroke-width="2" />
    </g>
    <g v-if="s > 5" :opacity="reveal(s, 5.25, 0.55)">
      <g :opacity="1 - reveal(s, 6, 0.55)" v-if="s < 6.55">
        <path d="M80 72V368H530" class="line" />
        <path d="M80 116H530M300 87V368" class="guide" />
        <text x="50" y="116" class="small">1</text>
        <text x="50" y="368" class="small">0</text>
        <text x="300" y="397" class="small">0.15</text>
        <text x="520" y="397" class="small">0.30</text>
        <path :d="slow" stroke="var(--sun)" stroke-width="5" />
        <path :d="fast" stroke="var(--mint)" stroke-width="5" />
        <g v-for="(rate, i) in [20, 1]" :key="i">
          <text :x="170 + i * 260" y="52" :class="i ? 'sun' : 'mint'">{{ i ? 'q′ = −q' : 'f′ = −20f' }}</text>
          <circle
            :cx="80 + (440 * clock) / 0.3"
            :cy="368 - 252 * Math.exp(-rate * clock)"
            r="10"
            :fill="i ? 'var(--sun)' : 'var(--mint)'"
            stroke="var(--ink)"
            stroke-width="2"
          />
          <text :x="170 + i * 260" y="455" :class="i ? 'sun' : 'mint'">
            {{ i ? 'q' : 'f' }} ≈ {{ Math.exp(-rate * clock).toFixed(3) }}
          </text>
        </g>
      </g>
      <g :opacity="reveal(s, 6.4, 0.6)">
        <path d="M92 72V407M92 291H538" class="line" />
        <g v-for="i in [-2, 1, 4]" :key="i">
          <text x="52" :y="291 - 48 * i" class="small">{{ i }}</text>
          <path :d="'M92 ' + (291 - i * 48) + 'H538'" class="guide" />
        </g>
        <g v-for="(t, i) in [0, 0.15, 0.3]" :key="i">
          <text :x="92 + 208 * i" y="435" class="small">{{ t.toFixed(2) }}</text>
          <path :d="'M' + (92 + 208 * i) + ' 291V' + (291 - 48 * (-2) ** i)" class="guide" />
        </g>
        <path :opacity="1 - 0.68 * reveal(s, 7)" d="M92 243L300 387L508 99" stroke-width="4" stroke="var(--rose)" />
        <g v-for="(v, i) in [1, -2, 4]" :key="i">
          <circle :cx="92 + 208 * i" :cy="291 - 48 * v" r="8" fill="var(--rose)" />
        </g>
        <text x="300" y="44" class="rose">1 → −2 → 4</text>
        <g :opacity="reveal(s, 7)">
          <path d="M92 243L300 279L508 288" stroke="var(--mint)" stroke-width="5" />
          <path :d="exact" stroke="var(--pale)" stroke-dasharray="3 4" stroke-width="2" />
          <circle
            v-for="(v, i) in [1, 0.25, 0.0625]"
            :key="i"
            :cx="92 + i * 208"
            :cy="291 - 48 * v"
            r="8"
            fill="var(--mint)"
          />
          <text x="300" y="157" class="mint large halo">1 → ¼ → 1/16</text>
          <text x="295" y="212" class="halo">e⁻³ ≈ 0.050</text>
        </g>
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

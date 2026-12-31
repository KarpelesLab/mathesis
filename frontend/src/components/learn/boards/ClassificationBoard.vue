<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ trials: 0, odds: 3, logistic: 6 }[p.lesson] ?? 0))

const xf = (x: number) => 146 + 185 * x,
  yf = (y: number) => 386 - 234 * y
const sig = (v: number) => 1 / (1 + 3 ** (1 - 2 * v))
function curve(fn: (t: number) => number) {
  return Array.from({ length: 150 }, (_, i) => {
    const a = i / 149
    return [xf(-0.45 + a * 2.75), yf(fn(-0.45 + a * 2.75))].join(',')
  }).join(' ')
}
const smooth = curve(sig)
const likelihood = (v: number) => v ** 3 * (1 - v)
const peak = Array.from({ length: 121 }, (_, i) => {
  const a = i / 120
  return 64 + 472 * a + ',' + (372 - 2200 * likelihood(a))
}).join(' ')
const a = computed(() => (p.reduced ? 0.75 : 0.5 + 0.37 * Math.sin(p.time * 1.15)))
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g v-if="s < 1.5 || (s >= 2.5 && s < 3.5)">
      <g
        v-for="j in [0, 1]"
        :key="j"
        :transform="'translate(0 ' + (126 + j * 183) + ')'"
        :opacity="j === 0 ? 1 : reveal(s, 0)"
      >
        <text x="64" class="sun">x={{ j }}</text>
        <g v-for="i in 4" :key="i" :transform="'translate(' + (71 + i * 83) + ' 0)'">
          <rect x="-35" y="-43" width="70" height="86" rx="8" :fill="j ? '#fff6cf' : '#b6cee2'" />
          <path
            v-for="k in 11"
            :key="k"
            :d="'M' + (-24 + k * 4) + ' -29v31'"
            :stroke-width="1 + (k % 3)"
            stroke="#102539"
          />
          <text y="24" class="dark">{{ i <= (j ? 3 : 1) ? '✓' : '×' }}</text>
          <line
            v-if="s < 0.5 && !p.reduced"
            x1="-32"
            x2="32"
            :y1="-15 + 16 * Math.sin(p.time * 2)"
            :y2="-15 + 16 * Math.sin(p.time * 2)"
            stroke="#d85647"
            stroke-width="3"
          />
        </g>
        <text x="496" class="mint large">{{ s < 2.5 ? (j ? '75%' : '25%') : j ? '3 : 1' : '1 : 3' }}</text>
      </g>
      <text x="300" y="444" class="sun">{{ s > 2.5 ? 'p / (1 − p)' : 'p' }}</text>
    </g>
    <g v-else-if="s >= 3.5 && s < 4.5">
      <text x="300" y="79" class="mint large">logit(p)</text>
      <path d="M61 251H539" class="line" />
      <g v-for="(v, i) in ['1/3', '1', '3']" :key="v" :transform="'translate(' + (139 + i * 161) + ' 251)'">
        <circle r="13" class="sun" />
        <text y="-59">{{ v }}</text>
        <text y="58">{{ ['−1.10', '0', '+1.10'][i] }}</text>
      </g>
      <text x="300" y="411" class="sun">−log 3　　　 +log 3</text>
    </g>
    <g v-else-if="s >= 5.5 && s < 7.5">
      <text x="300" y="53" class="sun large">L(p) = p³(1 − p)</text>
      <path d="M64 99V372H536" class="line" />
      <polyline :points="peak" stroke="var(--mint)" stroke-width="4" />
      <g v-for="v in [0, 0.25, 0.5, 0.75, 1]" :key="v">
        <text :x="64 + 472 * v" y="408" class="small">{{ v }}</text>
      </g>
      <circle cx="418" :cy="372 - 2200 * likelihood(0.75)" r="7" class="sun" />
      <circle v-if="s > 6.5" :cx="64 + 472 * a" :cy="372 - 2200 * likelihood(a)" r="10" class="rose" />
      <text x="300" y="462" class="mint">p = 0.75</text>
    </g>
    <g v-else>
      <text x="300" y="45" class="sun large">
        {{ s < 2.5 ? '125% ?' : s < 7.5 ? '1 / (1 + e⁻ᶻ)' : '27 / 28 ≈ 96.4%' }}
      </text>
      <rect x="61" y="152" width="509" height="234" fill="#7ce5d521" />
      <path d="M61 152H570M61 386H570" class="line" />
      <text x="37" y="152">1</text>
      <text x="37" y="386">0</text>
      <polyline v-if="s < 2.5" :points="curve((x) => 0.25 + 0.5 * x)" stroke="var(--rose)" stroke-width="4" />
      <polyline v-else :points="smooth" stroke="var(--mint)" stroke-width="4" />
      <g v-for="v in [0, 1, 2]" :key="v">
        <text :x="xf(v)" y="424">{{ v }}</text>
        <line :x1="xf(v)" :x2="xf(v)" :y1="yf(s < 2.5 ? 0.25 + 0.5 * v : sig(v))" y2="386" class="guide" />
        <circle
          :cx="xf(v)"
          :cy="yf(s < 2.5 ? 0.25 + 0.5 * v : sig(v))"
          r="8"
          :fill="v === 2 ? 'var(--rose)' : 'var(--sun)'"
        />
      </g>
      <circle v-if="s > 4 && s < 6" :cx="xf(2 * a)" :cy="yf(sig(2 * a))" r="7" class="mint" />
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

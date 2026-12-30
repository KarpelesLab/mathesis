<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'

const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ sieve: 0, square: 3, euclid: 6 }[p.lesson] ?? 0))
const divisors = [2, 3, 5, 7]
const colors = ['var(--sky)', 'var(--iris)', 'var(--sun)', 'var(--rose)']
const axis = [2, 3, 4, 5, 6, 7, 8]
const cells = Array.from({ length: 49 }, (_, i) => {
  const col = i % 7,
    row = Math.floor(i / 7),
    n = i + 1
  const factor = divisors.findIndex((d) => n > d && n % d === 0)
  return { n, a: row + 2, b: col + 2, x: 145 + col * 57, y: 96 + row * 50, factor }
})
const frame = computed(() => {
  const t = s.value
  const d = t < 0.5 ? 2 : t < 1.5 ? 3 : 7
  // A moving light follows one run of the current stride, stopping at its
  // last visited multiple before the next pass.
  const active = p.reduced ? d * d : d * (2 + Math.floor((p.time * 3) % (Math.floor(49 / d) - 1)))
  const wave = p.reduced ? 0 : Math.sin(p.time * 1.4)
  return {
    active,
    wave,
    table: reveal(t, 2),
    diagonal: reveal(t, 3),
    remainders: reveal(t, 4),
    product: reveal(t, 5),
    extra: reveal(t, 6),
    more: reveal(t, 7),
  }
})
function strike(factor: number) {
  return factor < 0 ? 0 : factor === 0 ? 1 : factor === 1 ? reveal(s.value, 0) : reveal(s.value, 1)
}
function dotX(i: number, d: number) {
  return 69 + 8.6 * i + 3 * Math.floor(i / d)
}
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g :opacity="1 - frame.table">
      <text x="300" y="39" class="sun">
        {{ s < 0.5 ? '2 → 4 → 6 → 8 → …' : s < 1.5 ? '3 → 6 → 9 → 12 → …' : '5² = 25      7² = 49' }}
      </text>
      <g v-for="c in cells" :key="c.n" :transform="'translate(' + (c.x - 16) + ' ' + c.y + ')'">
        <rect
          x="-22"
          y="-20"
          width="44"
          height="40"
          rx="11"
          fill="var(--mint)"
          :fill-opacity="c.n === 1 ? 0 : 0.14 * (1 - strike(c.factor))"
          :stroke="c.n === frame.active ? 'var(--sun)' : c.n === 1 ? 'none' : 'var(--mint)'"
          :stroke-opacity="c.n === frame.active ? 1 : 0.45 * (1 - strike(c.factor))"
          stroke-width="2"
        />
        <text :class="c.n === 1 || strike(c.factor) > 0.5 ? 'small' : 'mint'" :opacity="c.n === 1 ? 0.45 : 1">
          {{ c.n }}
        </text>
        <path
          v-if="c.factor >= 0"
          d="M-17 12L17 -12"
          :stroke="colors[c.factor]"
          stroke-width="3.5"
          pathLength="1"
          stroke-dasharray="1"
          :stroke-dashoffset="1 - strike(c.factor)"
        />
        <path
          v-if="c.n > 3 && c.n % 6 === 0"
          d="M-17 -12L17 12"
          stroke="var(--iris)"
          stroke-width="3"
          :opacity="reveal(s, 0)"
        />
      </g>
      <g
        v-for="(d, i) in divisors"
        :key="d"
        :transform="'translate(' + (134 + 108 * i) + ' 460)'"
        :opacity="strike(i)"
      >
        <path d="M-18 12L16 -12" :stroke="colors[i]" stroke-width="4" />
        <text x="38">{{ '×' + d }}</text>
      </g>
    </g>
    <g :opacity="frame.table * (1 - frame.remainders)">
      <g v-for="(n, i) in axis" :key="n">
        <text :x="145 + 57 * i" y="42" class="sun">{{ n }}</text>
        <text x="81" :y="96 + 50 * i" class="sun">{{ n }}</text>
      </g>
      <text x="81" y="42" class="sun">×</text>
      <path d="M112 18V420 M53 69H525" class="line" />
      <path d="M145 96L487 396" stroke="var(--mint)" stroke-width="33" opacity="0.19" />
      <path d="M145 96L487 396" class="guide" />
      <g v-for="c in cells" :key="c.n" :transform="'translate(' + c.x + ' ' + c.y + ')'">
        <rect
          v-if="c.a * c.b === 35"
          x="-22"
          y="-19"
          width="44"
          height="38"
          rx="9"
          stroke="var(--sun)"
          fill="#ffd18326"
          :opacity="1 - frame.diagonal"
          stroke-width="2"
        />
        <text
          class="halo"
          :class="c.a === c.b ? 'mint' : c.a * c.b === 35 ? 'sun' : ''"
          :opacity="c.a * c.b > 49 ? 1 - 0.45 * frame.diagonal : 1"
        >
          {{ c.a * c.b }}
        </text>
      </g>
      <path d="M430 64V246H112" stroke="var(--sun)" stroke-width="2" :opacity="0.7 * (1 - frame.diagonal)" />
      <path d="M316 64V346H112" stroke="var(--sun)" stroke-width="2" :opacity="0.7 * (1 - frame.diagonal)" />
      <circle
        :cx="373 + 57 * frame.wave"
        :cy="296 - 50 * frame.wave"
        r="6"
        fill="var(--sun)"
        :opacity="p.reduced ? 0 : 1 - frame.diagonal"
      />
      <g :opacity="frame.diagonal">
        <path d="M459 421V371H517V421Z" fill="#ff958d35" stroke="var(--rose)" stroke-width="2" />
        <rect x="406" y="324" width="48" height="44" rx="6" stroke="var(--mint)" stroke-width="3" />
      </g>
      <text x="300" y="460" class="sun">{{ s < 3.5 ? '5 × 7 = 7 × 5' : '7 × 7 = 49 < 8 × 8' }}</text>
    </g>
    <g :opacity="frame.remainders * (1 - frame.product)">
      <text x="300" y="44" class="mint large">6² &lt; 47 &lt; 7²</text>
      <g v-for="(d, j) in [2, 3, 5]" :key="d" :transform="'translate(0 ' + (113 + j * 115) + ')'">
        <rect
          v-for="group in Math.floor(47 / d)"
          :key="group"
          :x="dotX((group - 1) * d, d) - 4.5"
          y="-16"
          :width="8.6 * d + 0.4"
          height="32"
          rx="6"
          :fill="colors[j]"
          fill-opacity=".13"
          :stroke="colors[j]"
        />
        <circle
          v-for="i in 47"
          :key="i"
          :cx="dotX(i - 1, d)"
          :cy="i > 47 - (47 % d) ? -4 : 0"
          :r="i > 47 - (47 % d) ? 4 : 3"
          :fill="i > 47 - (47 % d) ? 'var(--rose)' : colors[j]"
        />
        <text x="280" y="47">
          47 = {{ Math.floor(47 / d) }} × {{ d }}
          <tspan class="rose">+ {{ 47 % d }}</tspan>
        </text>
      </g>
      <text x="300" y="458" class="mint">
        {{ { en: '47 is prime', fr: '47 est premier', ja: '47 は素数' }[p.lang] }}
      </text>
    </g>
    <g :opacity="frame.product * (1 - frame.more)">
      <text x="300" y="43" class="mint">2 × 3 × 5 × 7 = 210</text>
      <g v-for="(d, j) in divisors" :key="d" :transform="'translate(0 ' + (118 + j * 79) + ')'">
        <rect
          :x="160 - 12 * d"
          y="-25"
          :width="24 * d"
          height="50"
          rx="15"
          :stroke="colors[j]"
          :fill="colors[j]"
          fill-opacity=".12"
          stroke-width="2"
        />
        <circle v-for="i in d" :key="i" :cx="160 + (i - (d + 1) / 2) * 24" r="8" :fill="colors[j]" />
        <text x="307">× {{ 210 / d }}</text>
        <g :opacity="frame.extra">
          <text x="376" class="rose">+</text>
          <circle cx="406" :cy="4 * frame.wave" r="9" fill="var(--rose)" />
        </g>
        <text x="493">= {{ s < 6.5 ? 210 : 211 }}</text>
      </g>
      <text x="300" y="445" class="sun">{{ s < 6.5 ? 'P = 210' : 'P + 1 = 211' }}</text>
    </g>
    <g :opacity="frame.more">
      <g v-for="(d, j) in [2, 3, 5, 7, 11, 13]" :key="d" :transform="'translate(' + (113 + j * 75) + ' 67)'">
        <circle r="26" stroke="var(--mint)" fill="#7ce5d51f" stroke-width="2" />
        <text class="mint">{{ d }}</text>
        <text v-if="j < 5" x="37.5" class="small">×</text>
      </g>
      <path d="M113 107V121H488V107 M300 121V159" class="line" />
      <text x="300" y="188" class="large">
        30030
        <tspan class="rose">+ 1</tspan>
      </text>
      <path d="M300 215V247M300 302L184 370M300 302L416 370" class="line" />
      <text x="300" y="274" class="sun large">30031</text>
      <text x="300" y="406" class="small">×</text>
      <g v-for="(n, i) in [59, 509]" :key="n" :transform="'translate(' + (176 + 248 * i) + ' 406)'">
        <circle r="43" stroke="var(--sun)" fill="#ffd18320" stroke-width="2" />
        <text class="sun large">{{ n }}</text>
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

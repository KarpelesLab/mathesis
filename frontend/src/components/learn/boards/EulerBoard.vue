<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ powers: 0, product: 3, inverse: 6 }[p.lesson] ?? 0))
const mu = [1, -1, -1, 0, -1, 1, -1, 0, 0, 1, -1, 0]
const labels = { prime: t('Primes', 'Nombres premiers', '素数'), skip: t('Skip', 'Ignorer', '選ばない') }
const sign = (k: number) => (k === 1 ? 'mint' : k === -1 ? 'rose' : 'small')
const grid = Array.from({ length: 16 }, (_, i) => ({
  x: i % 4,
  y: Math.floor(i / 4),
  n: 2 ** (i % 4) * 3 ** Math.floor(i / 4),
}))
const d = computed(() => {
  const v = s.value,
    weight = reveal(v, 0),
    shift = reveal(v, 1),
    product = reveal(v, 2),
    layers = reveal(v, 3),
    all = reveal(v, 4),
    flip = reveal(v, 5),
    values = reveal(v, 6),
    pair = reveal(v, 7)
  return { weight, shift, product, layers, all, flip, values, pair }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g :opacity="1 - d.product">
      <text x="300" y="58" class="sun large">{{ d.weight < 0.5 ? '× 2' : '× 1/4' }}</text>
      <g v-for="(n, i) in [1, 2, 4, 8]" :key="n" :transform="'translate(' + (99 + i * 134) + ' 0)'">
        <text y="129" class="mint">{{ n }}</text>
        <g :opacity="1 - d.shift">
          <rect
            v-for="j in n"
            :key="j"
            :x="((j - 1) % Math.min(n, 4)) * 29 - Math.min(n, 4) * 14.5"
            :y="205 - 30 * Math.floor((j - 1) / 4)"
            width="26"
            height="26"
            rx="4"
            class="mint"
          />
        </g>
        <text :y="300 - 91 * d.shift" :opacity="d.weight" class="sun">{{ i ? '1/' + n * n : '1' }}</text>
        <g v-if="i" :opacity="d.shift">
          <text y="289" class="rose">{{ '1/' + n * n }}</text>
          <path d="M-35 309L35 190" stroke="var(--muted)" stroke-width="3" />
        </g>
      </g>
      <text x="300" y="408" class="large">
        {{ d.weight < 0.5 ? '2⁰　 2¹　 2²　 2³' : d.shift < 0.5 ? 'S = 1 + 1/4 + 1/16 + …' : 'S − S/4 = 1' }}
      </text>
    </g>
    <g v-if="d.product" :opacity="d.product * (1 - d.all)">
      <text x="300" y="45" class="sun">→ ×2　↓ ×3</text>
      <g
        v-for="k in [0, 1]"
        :key="k"
        :opacity="k ? d.layers : 1"
        :transform="
          'translate(' + (300 + (k ? 143 : -143) * d.layers) + ' 247) scale(' + (1 - 0.29 * d.layers) + ')'
        "
      >
        <text :opacity="d.layers" y="-193" class="mint">{{ k ? '× 5' : '× 1' }}</text>
        <g
          v-for="cell in grid"
          :key="cell.n"
          :transform="'translate(' + (cell.x - 1.5) * 91 + ' ' + (cell.y - 1.5) * 84 + ')'"
        >
          <rect
            x="-40"
            y="-36"
            width="80"
            height="72"
            rx="8"
            :fill="cell.n === 12 ? 'var(--sun)' : k ? '#3e3662' : '#184353'"
          />
          <text :class="cell.n === 12 ? 'dark' : ''">{{ cell.n * (k ? 5 : 1) }}</text>
        </g>
      </g>
      <text x="300" y="455" class="sun">{{ d.layers > 0.5 ? '12 × 5 = 60' : '2² × 3 = 12' }}</text>
    </g>
    <g :opacity="d.all * (1 - d.flip)">
      <text x="300" y="60" class="small">{{ labels.prime[lang] }}</text>
      <g
        v-for="(n, i) in [2, 3, 5, 7, 11, 13, 17, 19]"
        :key="n"
        :transform="'translate(' + (69 + i * 66) + ' 120)'"
      >
        <circle r="26" class="mint" />
        <text class="dark">{{ n }}</text>
        <path
          :d="'M0 35Q0 104 ' + (300 - 69 - i * 66) + ' 152'"
          stroke="var(--mint)"
          stroke-width="2"
          :opacity="0.4 + 0.6 * d.all"
        />
      </g>
      <text x="300" y="326" class="large sun">ζ(2) = 1.644934…</text>
      <text x="300" y="403">4/3 × 9/8 × 25/24 × …</text>
    </g>
    <g :opacity="d.flip * (1 - d.values)">
      <text x="300" y="55" class="sun">(1 − 2⁻ˢ)(1 − 3⁻ˢ)</text>
      <g
        v-for="(n, i) in [1, 2, 3, 6]"
        :key="n"
        :transform="'translate(' + (258 + (i % 2) * 168) + ' ' + (231 + Math.floor(i / 2) * 132) + ')'"
      >
        <rect x="-76" y="-57" width="152" height="114" rx="10" :class="sign(mu[n - 1])" />
        <text class="dark large">{{ n === 1 ? '1' : (n === 6 ? '+' : '−') + n + '⁻ˢ' }}</text>
      </g>
      <g v-for="i in [0, 1]" :key="i">
        <text :x="258 + i * 168" y="135" class="small">{{ i ? '2' : labels.skip[lang] }}</text>
        <text x="110" :y="231 + i * 132" class="small">{{ i ? '3' : labels.skip[lang] }}</text>
      </g>
    </g>
    <g :opacity="d.values * (1 - d.pair)">
      <text x="300" y="57" class="sun large">μ(n)</text>
      <g
        v-for="(a, i) in mu"
        :key="i"
        :transform="'translate(' + (87 + (i % 6) * 85) + ' ' + (178 + 145 * Math.floor(i / 6)) + ')'"
      >
        <text y="-56" class="small">{{ i + 1 }}</text>
        <rect x="-34" y="-34" width="68" height="68" rx="9" :fill="a ? 'var(--' + sign(a) + ')' : '#374758'" />
        <text :class="a ? 'dark' : ''">{{ a }}</text>
      </g>
      <text x="300" y="433" class="sun">M(12) = 3 − 5 = −2</text>
    </g>
    <g :opacity="d.pair">
      <text x="300" y="52" class="sun">d ∣ 12</text>
      <g v-for="(n, i) in [1, 3, 4]" :key="i" :transform="'translate(300 ' + (137 + 106 * i) + ')'">
        <text x="-96" :class="sign(mu[n - 1])">μ({{ n }}) = {{ mu[n - 1] }}</text>
        <text x="96" :class="sign(mu[[2, 6, 12][i] - 1])">
          μ({{ [2, 6, 12][i] }}) = {{ mu[[2, 6, 12][i] - 1] }}
        </text>
        <path d="M-152 29H152" stroke="#577089" stroke-width="2" />
      </g>
      <text x="300" y="439" class="large">0 + 0 + 0 = 0</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ moments: 0, reflection: 3, relations: 6 }[p.lesson] ?? 0))
const labels = {
  scale: t('One step doubles y', 'Un pas double y', '一目盛りで y が 2 倍'),
  critical: t('Critical values', 'Valeurs critiques', '臨界値'),
  route: t('Two paths, one integral', 'Deux chemins, une intégrale', '経路は二つ、積分は一つ'),
  odd: t('Odd', 'Impairs', '奇数'),
  even: t('Even', 'Pairs', '偶数'),
  freedom: t('Degrees of freedom', 'Degrés de liberté', '自由度'),
}
const critical = [0.00595896499, 0.00370771046, 0.00254175605, 0.0019310992, 0.00163398603, 0.00154487936]
// At positive t >= 1 the product for Δ(it) converges very quickly.
function height(x: number, s: number) {
  const y = 2 ** ((x - 300) / 119),
    q = Math.exp(-2 * Math.PI * Math.max(y, 1 / y))
  let delta = q
  for (let n = 1; n <= 6; n++) delta *= (1 - q ** n) ** 24
  return delta * y ** (s - (y < 1 ? 12 : 0))
}
const points = Array.from({ length: 261 }, (_, i) => 40 + i * 2)
function profile(exponent: number, scale: number) {
  return 'M' + points.map((x) => x + ',' + (349 - height(x, exponent) * scale).toFixed(2)).join('L')
}
const base = profile(0, 14800)
const view = computed(() => {
  const v = s.value,
    hill = reveal(v, 0),
    middle = reveal(v, 1),
    fold = reveal(v, 2),
    pair = reveal(v, 3),
    bars = reveal(v, 4),
    path = reveal(v, 5),
    parity = reveal(v, 6),
    exact = reveal(v, 7)
  const exponent = 1 + 5 * middle - 4 * fold,
    scale = 14800 + (132000 - 14800) * middle - 81900 * fold
  return {
    hill,
    middle,
    fold,
    pair,
    bars,
    path,
    parity,
    exact,
    weighted: profile(exponent, scale),
    exponent,
    scale,
  }
})
const markers = computed(() => {
  const d = view.value,
    x = 300 - (p.reduced ? 71 : 68 + 56 * Math.sin(1.6 * p.time)),
    y = 349 - height(x, d.exponent) * d.scale
  return { x, y }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g :opacity="1 - view.bars">
      <text x="300" y="49" class="mint">
        {{
          s < 0.5
            ? labels.scale[lang]
            : s < 1.5
              ? 'Δ(iy)   →   y Δ(iy)'
              : s < 2.5
                ? 'y⁶ Δ(iy)'
                : s < 3.5
                  ? 'y² Δ(iy)'
                  : 'y² Δ(iy)   ↔   y¹⁰ Δ(iy)'
        }}
      </text>
      <g
        v-for="(label, i) in ['¼', '½', '1', '2', '4']"
        :key="i"
        :transform="'translate(' + (62 + i * 119) + ' 349)'"
      >
        <path :d="!i || i === 4 ? 'M0 9v-23' : 'M0 9V-256'" :class="i === 2 ? 'line' : 'guide'" />
        <text y="36" :class="i === 2 ? 'sun' : ''">{{ label }}</text>
        <g :opacity="1 - view.hill" v-if="i < 4">
          <text x="59" y="-162" class="small">×2</text>
          <path d="M14 -130H105l-8 -6m8 6l-8 6" stroke="var(--mint)" stroke-width="2" />
        </g>
      </g>
      <text x="577" y="36" transform="translate(0 349)" class="mint">y</text>
      <path d="M34 349H566" class="line" />
      <g :opacity="view.hill">
        <path
          :d="base + 'V349H40Z'"
          fill="var(--sky)"
          fill-opacity=".23"
          stroke="var(--sky)"
          stroke-width="2.5"
          :opacity="1 - view.middle"
        />
        <path
          :d="view.weighted + 'V349H40Z'"
          fill="var(--mint)"
          fill-opacity=".24"
          stroke="var(--mint)"
          stroke-width="3"
        />
        <path
          :d="view.weighted + 'V349H40Z'"
          transform="translate(600 0) scale(-1 1)"
          fill="var(--iris)"
          fill-opacity=".22"
          stroke="var(--iris)"
          stroke-width="3"
          :opacity="view.pair"
        />
        <g :opacity="1 - view.middle + view.pair">
          <path :d="'M' + markers.x + ' 349V' + markers.y" stroke="var(--mint)" stroke-width="6" />
          <circle :cx="markers.x" :cy="markers.y" r="6" class="mint" />
          <g :opacity="view.pair">
            <path :d="'M' + markers.x + ' ' + markers.y + 'H' + (600 - markers.x)" class="guide" />
            <path :d="'M' + (600 - markers.x) + ' 349V' + markers.y" stroke="var(--iris)" stroke-width="6" />
            <circle :cx="600 - markers.x" :cy="markers.y" r="6" class="iris" />
          </g>
        </g>
        <g :opacity="view.fold * (1 - view.pair)">
          <path d="M181 317Q300 239 419 317l-5 -14m5 14l-14 1" stroke="var(--sun)" stroke-width="3" />
          <circle cx="181" cy="349" r="6" class="sun" />
          <circle cx="419" cy="349" r="6" class="sun" />
        </g>
      </g>
      <text x="300" y="449" class="sun">
        {{
          s < 0.5
            ? 'x = ln y'
            : s < 1.5
              ? 'Λ(1) ≈ 0.005959'
              : s < 2.5
                ? 'Λ(6) ≈ 0.001545'
                : s < 3.5
                  ? '½ ↔ 2     ¼ ↔ 4'
                  : 'Λ(2) = Λ(10)'
        }}
      </text>
    </g>
    <g :opacity="view.bars * (1 - view.path)">
      <text x="300" y="47" class="sun">{{ labels.critical[lang] }}</text>
      <path d="M41 365H559M300 78V365" class="guide" />
      <g v-for="n in 11" :key="n" :transform="'translate(' + (300 + 46 * (n - 6)) + ' 365)'">
        <rect
          x="-16"
          :y="-42000 * critical[5 - Math.abs(n - 6)]"
          width="32"
          :height="42000 * critical[5 - Math.abs(n - 6)]"
          rx="4"
          :class="n === 6 ? 'sun' : n < 6 ? 'mint' : 'iris'"
        />
        <text y="29">{{ n }}</text>
      </g>
      <path d="M116 200Q300 49 484 200" stroke="var(--sun)" stroke-width="2" />
      <circle v-for="x in [116, 484]" :key="x" :cx="x" cy="200" r="5" class="sun" />
      <text x="300" y="456" class="sun">Λ(s) = Λ(12−s)</text>
    </g>
    <g :opacity="view.path * (1 - view.parity)">
      <text x="300" y="44" class="sun">{{ labels.route[lang] }}</text>
      <path d="M52 374H548" class="line" />
      <path d="M175 374V113l-8 14m8 -14l8 14" stroke="var(--mint)" stroke-width="5" />
      <path d="M175 374A125 125 0 0 1 425 374M425 374V113l-8 14m8 -14l8 14" stroke="var(--iris)" stroke-width="5" />
      <path d="M288 240l13 9-13 9" stroke="var(--iris)" stroke-width="4" />
      <circle v-for="x in [175, 425]" :key="x" :cx="x" cy="374" r="6" class="sun" />
      <text x="175" y="405">0</text>
      <text x="425" y="405">1</text>
      <text x="300" y="108">i∞</text>
      <text x="175" y="461" class="sun">z = u/(u+1)</text>
      <text x="425" y="461" class="sun">z = u+1</text>
    </g>
    <g :opacity="view.parity * (1 - view.exact)">
      <text x="300" y="53" class="sun">{{ labels.freedom[lang] }}</text>
      <g
        v-for="(label, i) in [labels.odd, labels.even]"
        :key="i"
        :transform="'translate(0 ' + (132 + 157 * i) + ')'"
      >
        <text x="93" :class="i ? 'iris' : 'mint'">{{ label[lang] }}</text>
        <g v-for="j in 6 - i" :key="j" :transform="'translate(' + (138 + j * 60) + ' 0)'">
          <rect x="-23" y="-23" width="46" height="46" rx="8" :class="i ? 'iris' : 'mint'" />
          <text class="dark">{{ 2 * j + i - 1 }}</text>
        </g>
        <text x="300" y="67" :class="i ? 'iris' : 'mint'">{{ i ? '1   →   1' : '2   →   1' }}</text>
      </g>
      <text x="300" y="446" class="sun">T₂ Δ = −24 Δ</text>
    </g>
    <g :opacity="view.exact">
      <g v-for="(n, i) in [1620, 691]" :key="n" :transform="'translate(77 ' + (117 + 137 * i) + ')'">
        <rect :width="(446 * n) / 1620" height="50" rx="8" :class="i ? 'iris' : 'mint'" />
        <text x="23" y="-28" :class="i ? 'iris' : 'mint'">Λ({{ 2 * i + 1 }})</text>
        <text :x="(446 * n) / 1620 - 48" y="25" class="dark">{{ n }}</text>
      </g>
      <path d="M267 167V254" class="guide" />
      <text x="300" y="381" class="large sun">Λ(3) / Λ(1) = 691 / 1620</text>
      <text x="300" y="445">≈ 0.42654321</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

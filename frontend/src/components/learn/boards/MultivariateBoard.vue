<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ constraints: 0, elimination: 3, basis: 6 }[p.lesson] ?? 0))
const labels = {
  height: t('Height', 'Hauteur', '縦'),
  area: t('Area', 'Aire', '面積'),
  remainder: t('Remainder', 'Reste', '余り'),
}
const x = (u: number) => 130 + 68 * u
const y = (u: number) => 378 - 68 * u
const hyperbola = Array.from({ length: 121 }, (_, i) => {
  const u = 1.2 + (3.8 * i) / 120
  return x(u) + ',' + y(6 / u)
}).join(' ')
const ey = (u: number) => 373 - (u - 4) * 130
const ex = (u: number) => 300 + (u - 2.5) * 144
const arch = Array.from({ length: 121 }, (_, i) => {
  const u = 1 + i / 40
  return ex(u) + ',' + ey((5 - u) * u)
}).join(' ')
const d = computed(() => {
  const v = s.value,
    track = reveal(v, 0),
    area = reveal(v, 1),
    subs = reveal(v, 2),
    plot = reveal(v, 3),
    roots = reveal(v, 4),
    basis = reveal(v, 5),
    pair = reveal(v, 6),
    diagonal = reveal(v, 7)
  const width =
    p.lesson === 'constraints' && p.step <= 1 && !p.reduced
      ? 2.5 + 1.35 * Math.sin(p.time * 1.1)
      : 2.5 + area * 0.5 - 0.5 * subs
  return { track, area, subs, plot, roots, basis, pair, diagonal, width, height: 5 - width }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g v-if="d.plot < 1" :opacity="1 - d.plot">
      <g :opacity="d.track">
        <g v-for="n in [0, 1, 2, 3, 4, 5]" :key="n">
          <path :d="'M' + x(n) + ' 378V38M130 ' + y(n) + 'H470'" class="guide" stroke-opacity=".5" />
          <text :x="x(n)" y="399" class="small">{{ n }}</text>
          <text v-if="n" x="108" :y="y(n)" class="small">{{ n }}</text>
        </g>
        <path d="M130 38V378H470" class="line" />
        <path
          d="M130 38L470 378"
          stroke="var(--mint)"
          stroke-width="4"
          pathLength="1"
          :stroke-dasharray="d.track + ' 1'"
        />
        <polyline
          :points="hyperbola"
          :opacity="d.area"
          stroke="var(--sun)"
          stroke-width="4"
          pathLength="1"
          :stroke-dasharray="d.area + ' 1'"
        />
        <text x="503" y="378" class="mint">x</text>
        <text x="134" y="16" class="mint">y</text>
      </g>
      <g :opacity="1 - d.area + d.subs">
        <rect
          x="130"
          :y="y(d.height)"
          :width="d.width * 68"
          :height="d.height * 68"
          fill="#7ce5d52e"
          stroke="var(--mint)"
          stroke-width="4"
        />
        <g :opacity="1 - d.track">
          <g v-for="f in [0, 1]" :key="f">
            <text :x="x(d.width / 2)" :y="f ? 409 : y(d.height) - 22" class="mint">{{ d.width.toFixed(2) }} m</text>
            <text :x="f ? x(d.width) + 56 : 72" :y="y(d.height / 2)" class="sun">{{ d.height.toFixed(2) }} m</text>
          </g>
          <text x="300" y="50" class="large mint">2x + 2y = 10 m</text>
        </g>
        <g :opacity="d.subs">
          <text x="215" y="353" class="mint">5 − y</text>
          <text x="149" y="279" class="sun">y</text>
          <text x="216" y="287" class="large">A</text>
        </g>
        <circle :cx="x(d.width)" :cy="y(d.height)" r="7" class="sun" />
      </g>
      <g :opacity="d.area * (1 - d.subs)">
        <g v-for="i in [2, 3]" :key="i">
          <circle :cx="x(i)" :cy="y(5 - i)" r="8" class="sun" />
          <text :x="x(i) + (i === 2 ? -50 : 54)" :y="y(5 - i) + (i === 2 ? 38 : -41)" class="halo">
            {{ '(' + i + ', ' + (5 - i) + ')' }}
          </text>
        </g>
      </g>
      <text x="300" y="458" class="mint">
        {{ s < 1.5 ? 'x + y = 5' : s < 2.5 ? 'x + y = 5　·　xy = 6' : 'A = (5 − y)y' }}
      </text>
    </g>
    <g v-if="d.plot && d.basis < 1" :opacity="d.plot * (1 - d.basis)">
      <text x="70" y="42" class="mint small">{{ labels.area[lang] }}</text>
      <path d="M84 49V373H525" class="line" />
      <g v-for="n in [4, 5, 6]" :key="n">
        <text x="56" :y="ey(n)" :class="n === 6 ? 'sun' : 'small'">{{ n }}</text>
        <line
          x1="84"
          x2="516"
          :y1="ey(n)"
          :y2="ey(n)"
          :stroke="n === 6 ? 'var(--sun)' : '#557089'"
          :stroke-width="n === 6 ? 3 : 1"
        />
      </g>
      <polyline :points="arch" stroke="var(--mint)" stroke-width="4" />
      <text x="300" y="48" class="mint">6.25</text>
      <text v-for="n in [1, 2, 3, 4]" :key="n" :x="ex(n)" y="402" class="small">{{ n }}</text>
      <text x="300" y="456" class="sun">
        {{ d.roots > 0.5 ? '(x, y) = (3, 2), (2, 3)' : labels.height[lang] + ' y' }}
      </text>
      <g v-for="n in [2, 3]" :key="n">
        <circle :cx="ex(n)" :cy="ey(6)" r="7" class="sun" />
        <line :x1="ex(n)" :x2="ex(n)" :y1="ey(6)" :y2="ey(6) + 260 * d.roots" class="guide" />
        <g :opacity="d.roots">
          <rect
            :x="ex(n) - 18 * (5 - n)"
            :y="321 - 36 * n"
            :width="36 * (5 - n)"
            :height="36 * n"
            stroke="var(--sun)"
            stroke-width="3"
            fill="#ffd1832e"
          />
          <text :x="ex(n)" :y="321 - 18 * n">{{ 5 - n }}×{{ n }}</text>
        </g>
      </g>
    </g>
    <g v-if="d.basis" :opacity="d.basis * (1 - d.pair)">
      <text x="300" y="63" class="mint">y × (x + y − 5)</text>
      <path d="M300 99v29l-8 -8m8 8l8 -8" stroke="var(--mint)" stroke-width="2" />
      <rect x="123" y="147" width="80" height="122" rx="12" fill="#ff958d22" stroke="var(--rose)" />
      <text x="163" y="177" class="large rose">xy</text>
      <text x="163" y="241" class="large rose">xy</text>
      <text x="260" y="177" class="large">+ y²</text>
      <text x="370" y="177" class="large">− 5y</text>
      <text x="477" y="241" class="large">− 6</text>
      <text x="85" y="241" class="large">−</text>
      <path d="M75 292H526" class="line" />
      <path d="M117 274L206 141" stroke="var(--rose)" stroke-width="3" />
      <text x="260" y="348" class="large sun">y²</text>
      <text x="370" y="348" class="large sun">− 5y</text>
      <text x="477" y="348" class="large sun">+ 6</text>
      <text x="300" y="437" class="sun">y² − 5y + 6 = 0</text>
    </g>
    <g v-if="d.pair" :opacity="d.pair * (1 - d.diagonal)">
      <text x="300" y="47" class="mint">x → 5 − y</text>
      <text x="300" y="92" class="sun">y² → 5y − 6</text>
      <g v-for="i in [0, 1, 2, 3]" :key="i">
        <g v-for="j in [0, 1, 2]" :key="j" :transform="'translate(' + (139 + i * 107) + ' ' + (348 - j * 78) + ')'">
          <rect
            x="-47"
            y="-33"
            width="94"
            height="66"
            rx="12"
            :fill="j ? '#7ce5d529' : i > 1 ? '#ffd18335' : 'var(--pale)'"
          />
          <text :class="j ? 'mint' : i > 1 ? 'sun' : 'dark'">
            {{ ['', 'x', 'x²'][j] + ['', 'y', 'y²', 'y³'][i] || '1' }}
          </text>
        </g>
      </g>
      <text x="300" y="448">{{ labels.remainder[lang] }} = a + by</text>
    </g>
    <g :opacity="d.diagonal">
      <rect x="141" y="56" width="318" height="212" stroke="var(--mint)" stroke-width="4" fill="#7ce5d51a" />
      <path d="M141 268L459 56" stroke="var(--sun)" stroke-width="5" />
      <text x="115" y="163" class="mint">2</text>
      <text x="300" y="301" class="mint">3</text>
      <text x="284" y="137" class="sun large" transform="rotate(-33.69 284 137)">√13</text>
      <text x="300" y="371">{{ labels.remainder[lang] }}</text>
      <text x="300" y="430" class="sun large">x² + y² − 13 → 0</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

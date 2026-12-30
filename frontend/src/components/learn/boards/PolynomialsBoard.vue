<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ blocks: 0, division: 3, gcd: 6 }[p.lesson] ?? 0))
const labels = {
  quotient: t('Quotient', 'Quotient', '商'),
  remainder: t('Remainder', 'Reste', '余り'),
  common: t('Common factor', 'Facteur commun', '共通因数'),
}
// Back-to-front projection of a cuboid made of interlocking unit cubes.
function blocks(nx: number, ny: number, nz: number) {
  const points = []
  for (let k = 0; k < nz; k++)
    for (let i = 0; i < nx; i++)
      for (let j = 0; j < ny; j++) {
        const x = i - j - (nx - ny) / 2
        const y = (i + j) / 2 - k - (nx + ny - 2 * nz) / 4
        points.push('translate(' + x + ' ' + y + ')')
      }
  return points
}
const d = computed(() => {
  const v = s.value,
    vary = reveal(v, 0),
    slots = reveal(v, 1),
    test = reveal(v, 2),
    divide = reveal(v, 3),
    groups = reveal(v, 4),
    second = reveal(v, 5),
    euclid = reveal(v, 6),
    gcd = reveal(v, 7)
  const n =
    p.lesson === 'blocks' && p.step === 1 && !p.reduced
      ? [2, 3, 4, 3][Math.floor(p.time / 1.35) % 4]
      : 2 + Math.round(vary)
  const shapes = [
    ...[0, 1, 2].map((i) => ({
      x: 343 + i * 73,
      y: 313,
      tx: 52 + 42 * i,
      ty: 218,
      parts: blocks(1, 1, 1),
      color: 'var(--sun)',
    })),
    ...[0, 1].map((i) => ({
      x: 417,
      y: 116 + i * 97,
      tx: 231,
      ty: 184 + 66 * i,
      parts: blocks(n, 1, 1),
      color: 'var(--iris)',
    })),
    { x: 171, y: 209, tx: 505, ty: 218, parts: blocks(n, n, n), color: 'var(--mint)' },
  ]
  const placed = shapes.map((shape) => ({
    ...shape,
    transform:
      'translate(' +
      (shape.x + (shape.tx - shape.x) * slots) +
      ' ' +
      (shape.y + (shape.ty - shape.y) * slots) +
      ') scale(' +
      (27 - 10 * slots) +
      ')',
  }))
  return { vary, slots, test, divide, groups, second, euclid, gcd, n, placed }
})
const coefficients = [1, 0, 2, 3]
const result = [1, -1, 3, 0]
const column = (i: number) => 172 + 111 * i
const sprite = 'M0 -1L1 -.5V.5L0 1L-1 .5V-.5Z'
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g v-if="d.test < 1" :opacity="1 - d.test">
      <text x="300" y="47" class="large">{{ d.slots > 0.5 ? '3 + 2x + 0x² + x³' : 'x = ' + d.n }}</text>
      <g v-for="(shape, i) in d.placed" :key="i" :transform="shape.transform">
        <g v-for="(position, j) in shape.parts" :key="j" :transform="position">
          <path :d="sprite" :fill="shape.color" />
          <path d="M0 0L1 -.5V.5L0 1Z" fill="#071f3388" />
          <path d="M0 0L-1 -.5V.5L0 1Z" fill="#071f3344" />
          <path :d="sprite + ' M-1 -.5L0 0L1 -.5M0 0V1'" stroke="var(--ink)" stroke-width=".058" />
        </g>
      </g>
      <text x="300" y="428" class="large" :opacity="1 - d.slots">
        <tspan class="mint">{{ d.n }}³</tspan>
        +
        <tspan class="iris">2 × {{ d.n }}</tspan>
        +
        <tspan class="sun">3</tspan>
        = {{ d.n ** 3 + 2 * d.n + 3 }}
      </text>
      <g :opacity="d.slots">
        <path d="M368 188l54 27l-54 27l-54 -27Z" class="guide" />
        <g
          v-for="(symbol, i) in ['1', 'x', 'x²', 'x³']"
          :key="symbol"
          :transform="'translate(' + (94 + i * 137) + ' 0)'"
        >
          <text y="121" class="small">{{ symbol }}</text>
          <path d="M0 288v30l-7 -8m7 8l7 -8" class="guide" />
          <rect
            x="-37"
            y="339"
            width="74"
            height="64"
            rx="10"
            :fill="['var(--sun)', 'var(--iris)', '#93aec1', 'var(--mint)'][i]"
          />
          <text class="large dark" y="371">{{ [3, 2, 0, 1][i] }}</text>
        </g>
        <text x="300" y="453" class="small">[3, 2, 0, 1]</text>
      </g>
    </g>
    <g v-if="d.test" :opacity="d.test * (1 - d.divide)">
      <text x="300" y="60" class="large">P(x) = x³ + 2x + 3</text>
      <text x="300" y="143" class="large">
        <tspan class="mint">(x + 1)</tspan>
        Q(x) +
        <tspan class="sun">r</tspan>
      </text>
      <path d="M225 182v61l-9 -12m9 12l9 -12" stroke="var(--mint)" stroke-width="3" />
      <text x="308" y="212" class="mint">x = −1</text>
      <text x="300" y="294" class="large">
        <tspan class="mint">0</tspan>
        × Q(−1) +
        <tspan class="sun">r</tspan>
      </text>
      <text x="300" y="398" class="large sun">r = −1 − 2 + 3 = 0</text>
    </g>
    <g v-if="d.divide" :opacity="d.divide * (1 - d.groups)">
      <path d="M117 77V278H557" class="line" />
      <text x="69" y="119" class="rose large">−1</text>
      <g v-for="(c, i) in coefficients" :key="i" :transform="'translate(' + column(i) + ' 0)'">
        <text y="48" class="small">{{ ['x³', 'x²', 'x', '1'][i] }}</text>
        <text y="119" class="large">{{ c }}</text>
        <g :opacity="reveal(s, 3 + i * 0.2, 0.35)">
          <path d="M0 159V210" class="guide" />
          <text v-if="i" y="241" class="rose large">{{ -result[i - 1] }}</text>
          <text v-if="i" x="-38" y="241" class="small">+</text>
          <rect x="-33" y="299" width="66" height="64" rx="9" :fill="i === 3 ? 'var(--sun)' : 'var(--mint)'" />
          <text y="331" class="large dark">{{ result[i] }}</text>
          <g v-if="i < 3" :opacity="reveal(s, 3.1 + i * 0.2, 0.35)">
            <path d="M41 319Q71 298 74 262l-6 5m6 -5l4 9" stroke="var(--rose)" stroke-width="2" />
            <text x="50" y="188" class="rose small">× −1</text>
          </g>
        </g>
      </g>
      <path d="M137 383v15h287v-15" stroke="var(--mint)" stroke-width="2" />
      <text x="282" y="433" class="mint">{{ labels.quotient[lang] }}</text>
      <text x="505" y="433" class="sun small">{{ labels.remainder[lang] }}</text>
    </g>
    <g v-if="d.groups && d.euclid < 1" :opacity="d.groups * (1 - d.euclid)">
      <text x="300" y="47" class="mint">P = (x + 1)(x² − x + 3)</text>
      <text x="300" y="88" class="small">x = 2</text>
      <g
        v-for="row in [0, 1]"
        :key="row"
        :opacity="row ? d.second : 1"
        :transform="'translate(0 ' + (185 + (row ? 145 : -20) * d.second + 58 * (1 - d.second)) + ')'"
      >
        <g v-for="i in 5 - row" :key="i" :transform="'translate(' + (66 + 87 * i) + ' 0)'">
          <rect
            x="-34"
            y="-56"
            width="68"
            height="112"
            rx="10"
            :stroke="row ? 'var(--iris)' : 'var(--mint)'"
            stroke-width="2.5"
          />
          <rect
            v-for="j in 3"
            :key="j"
            x="-18"
            :y="(j - 2) * 32 - 13"
            width="36"
            height="26"
            rx="3"
            :fill="row ? 'var(--iris)' : 'var(--mint)'"
          />
        </g>
        <text x="70" class="large">{{ row ? 12 : 15 }}</text>
      </g>
      <text x="300" y="444" :class="d.second > 0.5 ? 'iris' : 'sun large'">
        {{ d.second > 0.5 ? 'B = x² + 3x + 2' : '15 = 5 × 3' }}
      </text>
    </g>
    <g v-if="d.euclid" :opacity="d.euclid">
      <text x="300" y="57" class="large mint">P = (x − 3) B + R</text>
      <text x="300" y="118" class="large sun">R = 9(x + 1)</text>
      <g :opacity="1 - d.gcd">
        <g
          v-for="(pair, i) in [
            ['P', 'B'],
            ['B', 'R'],
          ]"
          :key="i"
          :transform="'translate(' + (135 + 330 * i) + ' 0)'"
        >
          <g v-for="(term, j) in pair" :key="j" :transform="'translate(0 ' + (236 + j * 99) + ')'">
            <rect
              x="-62"
              y="-33"
              width="124"
              height="66"
              rx="12"
              :fill="term === 'P' ? 'var(--mint)' : term === 'B' ? 'var(--iris)' : 'var(--sun)'"
            />
            <text class="dark large">{{ term }}</text>
          </g>
        </g>
        <path d="M225 243H369l-14 -10m14 10l-14 10M369 330H225l14 -10m-14 10l14 10" class="line" />
        <text x="300" y="286" class="small">R = P − (x − 3)B</text>
        <text x="300" y="438" class="sun">gcd(P, B) = gcd(B, R)</text>
      </g>
      <g :opacity="d.gcd">
        <path d="M300 153v36l-9 -10m9 10l9 -10" stroke="var(--sun)" stroke-width="2" />
        <text x="356" y="170" class="sun">÷ 9</text>
        <text x="300" y="241" class="iris large">B = (x + 2)(x + 1) + 0</text>
        <text x="300" y="330" class="small">{{ labels.common[lang] }}</text>
        <rect x="194" y="363" width="212" height="72" rx="15" class="sun" />
        <text x="300" y="399" class="large dark">x + 1</text>
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

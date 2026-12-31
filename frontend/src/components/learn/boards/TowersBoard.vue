<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ basis: 0, compositum: 3, relative: 6 }[p.lesson] ?? 0))
const d = computed(() => {
  const v = s.value
  return {
    pair: reveal(v, 0),
    cut: reveal(v, 1),
    grid: reveal(v, 2),
    one: reveal(v, 3),
    square: reveal(v, 4),
    signs: reveal(v, 5),
    combine: reveal(v, 6),
    finish: reveal(v, 7),
  }
})
const labels = {
  both: t('Two signs for each root', 'Deux signes par racine', '各平方根に二つの符号'),
  first: t('Keep a fixed', 'Fixer a', 'a を固定する'),
  trace: t('Trace', 'Trace', 'トレース'),
  norm: t('Norm', 'Norme', 'ノルム'),
}
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g :opacity="1 - d.pair">
      <rect x="162" y="82" height="276" width="276" rx="5" fill="#163750" stroke="var(--sky)" stroke-width="2" />
      <path d="M162 82L438 358H162Z" fill="#29524f" />
      <path d="M162 82L438 358" stroke="var(--mint)" stroke-width="5" />
      <path d="M162 327h31v31" stroke="var(--mint)" stroke-width="2" />
      <text x="128" y="220">1</text>
      <text x="300" y="391">1</text>
      <text x="300" y="220" transform="rotate(45 300 220)" class="large halo mint">a = √2</text>
      <text x="300" y="450" class="sun">a² = 1 + 1</text>
    </g>
    <g :opacity="d.pair * (1 - d.grid)">
      <g :transform="'translate(151 ' + (193 - 120 * d.cut) + ')'">
        <rect width="121" :height="60 + 61 * d.cut" rx="4" fill="var(--sky)" />
        <rect x="125" width="171" :height="60 + 61 * d.cut" rx="4" class="mint" />
        <text x="60" :y="30 + 31 * d.cut" class="dark large">1</text>
        <text x="210" :y="30 + 31 * d.cut" class="dark large">a</text>
        <text x="60" y="-30">1</text>
        <text x="210" y="-30">√2</text>
        <g :opacity="d.cut">
          <rect y="125" width="121" height="171" rx="4" class="mint" />
          <rect x="125" y="125" width="171" height="171" rx="4" class="sun" />
          <text x="60" y="210" class="dark large">a</text>
          <text x="210" y="210" class="dark large">a² = 2</text>
          <text x="-38" y="60">1</text>
          <text x="-38" y="210">√2</text>
        </g>
      </g>
      <text x="300" :y="331 + 99 * d.cut" class="sun">
        {{ s < 1.5 ? '1 + a    ↔    (1, 1)' : '3 + 2a    ↔    (3, 2)' }}
      </text>
    </g>
    <g :opacity="d.grid * (1 - d.one)">
      <text x="300" y="45" class="sun">ℚ(a, b)</text>
      <g
        v-for="(label, i) in ['1', 'a = √2', 'b = √3', 'ab = √6']"
        :key="label"
        :transform="'translate(' + (79 + 226 * (i % 2)) + ' ' + (101 + 139 * Math.floor(i / 2)) + ')'"
      >
        <rect
          width="216"
          height="128"
          rx="11"
          :fill="['var(--sky)', 'var(--mint)', 'var(--iris)', 'var(--sun)'][i]"
        />
        <text x="108" y="64" class="dark large">{{ label }}</text>
      </g>
      <text x="300" y="435" class="sun">(u + va) + (r + sa)b</text>
    </g>
    <g :opacity="d.one * (1 - d.square)">
      <text x="300" y="53" class="sun">θ = a + b</text>
      <g v-for="(l, i) in ['θ', '1 / θ']" :key="i" :transform="'translate(0 ' + (137 + 88 * i) + ')'">
        <text x="76">{{ l }}</text>
        <rect x="129" y="-29" width="146" height="58" rx="7" :fill="i ? '#4d3648' : '#23544e'" />
        <rect x="282" y="-29" width="179" height="58" rx="7" fill="#3b3458" />
        <text x="202" :class="i ? 'rose' : 'mint'">{{ i ? '−a' : '+a' }}</text>
        <text x="371" class="iris">+b</text>
      </g>
      <path d="M202 268Q202 307 168 324M371 268Q371 307 429 324" class="guide" />
      <text x="161" y="358" class="mint">θ − 1/θ = 2a</text>
      <text x="438" y="358" class="iris">θ + 1/θ = 2b</text>
      <text x="300" y="440" class="sun">(a + b)(b − a) = 1</text>
    </g>
    <g :opacity="d.square * (1 - d.signs)">
      <text x="300" y="49" class="sun">θ → θ²</text>
      <g
        v-for="(l, i) in ['a+b', '−a−b', 'a−b', '−a+b']"
        :key="l"
        :transform="'translate(' + (87 + 142 * i) + ' 141)'"
      >
        <rect x="-60" y="-29" width="120" height="58" rx="7" fill="#25405d" />
        <text>{{ l }}</text>
        <path
          :d="'M0 29l' + (i % 2 ? -71 : 71) + ' 92'"
          :stroke="i < 2 ? 'var(--mint)' : 'var(--iris)'"
          stroke-width="3"
        />
      </g>
      <g v-for="(l, i) in ['5 + 2√6', '5 − 2√6']" :key="l" :transform="'translate(' + (158 + 284 * i) + ' 298)'">
        <rect x="-96" y="-36" width="192" height="72" rx="9" :class="i ? 'iris' : 'mint'" />
        <text class="dark">{{ l }}</text>
      </g>
      <text x="300" y="419" class="sun">ℚ(θ²) = ℚ(√6)</text>
    </g>
    <g :opacity="d.signs">
      <text x="300" y="42" class="sun">{{ (s < 6.5 ? labels.both : labels.first)[lang] }}</text>
      <g
        v-for="i in [0, 1]"
        :key="i"
        :transform="'translate(' + (162 + i * 276) + ' ' + (163 - 72 * d.combine) + ')'"
      >
        <rect x="-120" y="-28" rx="12" width="240" height="130" :fill="i ? '#3d3654' : '#275049'" />
        <text v-for="j in [0, 1]" :key="j" :y="j * 66 + 4" :class="i ? 'iris' : 'mint'">
          1 {{ i ? '−' : '+' }} a {{ j ? '−' : '+' }} b
        </text>
        <text :opacity="1 - d.combine" y="156" :class="i ? 'iris' : 'mint'">{{ i ? '−a' : '+a' }}</text>
        <g :opacity="d.combine">
          <path d="M0 102V156 M0 191V235" class="guide" />
          <text y="177" :class="i ? 'iris' : 'mint'">{{ i ? '2 − 2a' : '2 + 2a' }}</text>
          <text y="253" :class="i ? 'iris' : 'mint'">{{ i ? '−2a' : '+2a' }}</text>
        </g>
      </g>
      <text x="300" y="415" class="sun" :opacity="1 - d.combine">[L : K] × [K : ℚ] = 2 × 2</text>
      <g :opacity="d.combine">
        <text x="300" y="268" class="small">{{ labels.trace[lang] }}</text>
        <text x="300" y="344" class="small">{{ labels.norm[lang] }}</text>
      </g>
      <g :opacity="d.finish">
        <path d="M54 389H546" class="line" />
        <text x="163" y="437" class="sun">{{ labels.trace[lang] }} = 4</text>
        <text x="437" y="437" class="sun">{{ labels.norm[lang] }} = −8</text>
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

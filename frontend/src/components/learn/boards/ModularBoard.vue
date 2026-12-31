<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ partitions: 0, delta: 3, hecke: 6 }[p.lesson] ?? 0))
const labels = { height: t('Height', 'Hauteur', '高さ'), step: t('Weight 12', 'Poids 12', '重さ 12') }
const partitions = [[4], [3, 1], [2, 2], [2, 1, 1], [1, 1, 1, 1]]
const q = ['1', 'q', 'q²', 'q³', 'q⁴']
const d = computed(() => {
  const t = s.value,
    show = reveal(t, 0),
    all = reveal(t, 1),
    turn = reveal(t, 2),
    signed = reveal(t, 3),
    symmetry = reveal(t, 4),
    operator = reveal(t, 5),
    scaled = reveal(t, 6),
    result = reveal(t, 7)
  return { show, all, turn, signed, symmetry, operator, scaled, result }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g :opacity="1 - d.all">
      <g v-for="(pile, i) in partitions" :key="i" :transform="'translate(65 ' + (77 + 75 * i) + ')'">
        <g v-for="(n, j) in pile" :key="j" :transform="'translate(' + j * 49 + ' 0)'">
          <ellipse
            v-for="k in n"
            :key="k"
            :cy="14 - 13 * (k - 1)"
            rx="19"
            ry="8"
            fill="var(--sun)"
            stroke="#78542c"
            stroke-width="2"
          />
        </g>
        <text x="285" class="mint">{{ d.show > 0.5 ? pile.map((n) => q[n]).join(' · ') : pile.join(' + ') }}</text>
        <text x="461" class="sun">{{ d.show > 0.5 ? 'q⁴' : '4' }}</text>
      </g>
      <text x="300" y="446" class="large mint">{{ d.show > 0.5 ? '5q⁴' : 'p(4) = 5' }}</text>
    </g>
    <g :opacity="d.all * (1 - d.turn)">
      <text x="97" y="47" class="small">{{ labels.height[lang] }}</text>
      <g v-for="n in 4" :key="n" :transform="'translate(0 ' + (49 + n * 72) + ')'">
        <text x="97" class="sun">{{ n }}</text>
        <g v-for="(term, i) in q" :key="i" :transform="'translate(' + (188 + 78 * i) + ' 0)'">
          <rect x="-32" y="-26" width="64" height="52" rx="8" :fill="i % n ? '#172b3b' : '#1b534e'" />
          <text v-if="i % n === 0" class="mint">{{ term }}</text>
        </g>
      </g>
      <text x="300" y="429" class="mint">1 + q + 2q² + 3q³ + 5q⁴ + …</text>
    </g>
    <g :opacity="d.turn * (1 - d.signed)">
      <text x="300" y="62" class="mint large">Δ = q / P²⁴</text>
      <g
        v-for="i in 24"
        :key="i"
        :transform="'translate(' + (90 + 84 * ((i - 1) % 6)) + ' ' + (148 + 65 * Math.floor((i - 1) / 6)) + ')'"
      >
        <rect x="-37" y="-26" width="74" height="52" rx="8" fill="#553443" />
        <text class="rose small">1 − q</text>
      </g>
      <text x="300" y="416" class="sun">q(1 − q)²⁴(1 − q²)²⁴ …</text>
    </g>
    <g :opacity="d.signed * (1 - d.symmetry)">
      <text x="300" y="61" class="sun">q³</text>
      <g v-for="i in 24" :key="i" :transform="'translate(' + (89 + 18 * i) + ' 0)'">
        <rect v-for="j in i - 1" :key="j" x="-6" :y="94 + 10 * j" width="12" height="8" rx="2" class="mint" />
        <rect x="-6" y="347" width="12" height="15" rx="3" class="rose" />
      </g>
      <text x="300" y="433" class="large">
        <tspan class="mint">276</tspan>
        −
        <tspan class="rose">24</tspan>
        = 252
      </text>
    </g>
    <g :opacity="d.symmetry * (1 - d.operator)">
      <text x="300" y="49" class="mint">{{ labels.step[lang] }}</text>
      <path d="M46 373H554M300 372V75" class="line" />
      <path d="M180 373A120 120 0 0 1 420 373" class="guide" />
      <path d="M300 373V133M300 253V313" stroke="var(--sun)" stroke-width="3" />
      <path d="M300 133H420" stroke="var(--mint)" stroke-width="3" />
      <circle
        v-for="([x, y], i) in [
          [300, 133],
          [420, 133],
          [300, 313],
        ]"
        :key="i"
        :cx="x"
        :cy="y"
        r="7"
        class="mint"
      />
      <text x="256" y="133">2i</text>
      <text x="460" y="99">1 + 2i</text>
      <text x="253" y="313">i/2</text>
      <text x="300" y="436" class="sun">−1 / (2i) = i / 2</text>
    </g>
    <g :opacity="d.operator * (1 - d.result)">
      <text x="300" y="57" class="mint">τ(n)</text>
      <g
        v-for="(n, i) in [1, -24, 252, -1472, 4830, -6048]"
        :key="i"
        :transform="'translate(' + (70 + i * 92) + ' 114)'"
      >
        <text class="small">{{ i + 1 }}</text>
        <text y="43" :class="i % 2 ? 'sun' : 'small'">{{ n }}</text>
        <path v-if="i % 2" :d="'M0 73L-46 174'" stroke="var(--sun)" stroke-width="2.5" />
      </g>
      <text x="353" y="244" class="mint small">+2048</text>
      <g v-for="(n, i) in [-24, 576, -6048]" :key="i" :transform="'translate(' + (116 + i * 184) + ' 333)'">
        <rect x="-65" y="-28" width="130" height="56" fill="#ffd18320" rx="10" />
        <text class="sun">{{ n }}</text>
        <text y="68" :opacity="d.scaled" class="mint small">−24 × ({{ [1, -24, 252][i] }})</text>
      </g>
      <text x="300" y="459" class="mint">{{ d.scaled > 0.5 ? 'T₂ Δ = −24 Δ' : 'T₂' }}</text>
    </g>
    <g :opacity="d.result">
      <g v-for="(n, i) in [2, 3]" :key="n" :transform="'translate(' + (172 + i * 256) + ' 112)'">
        <text class="mint">τ({{ n }})</text>
        <text y="52" class="large">{{ i ? 252 : -24 }}</text>
        <path :d="'M0 92L' + (128 - 256 * i) + ' 180'" stroke="var(--sun)" stroke-width="3" />
      </g>
      <text x="300" y="164" class="sun large">×</text>
      <text x="300" y="357" class="sun large">τ(6) = −6048</text>
      <text x="300" y="435" class="mint">L(Δ, 6) ≈ 0.792123</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

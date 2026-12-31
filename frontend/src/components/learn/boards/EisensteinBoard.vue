<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ divisors: 0, series: 3, forms: 6 }[p.lesson] ?? 0))
const title = t('Tiles of length', 'Carreaux de longueur', 'タイルの長さ')
const counts = [1, 9, 28, 73, 126, 252]
const d = computed(() => {
  const v = s.value,
    blocks = reveal(v, 0),
    ledger = reveal(v, 1),
    terms = reveal(v, 2),
    weights = reveal(v, 3),
    powers = reveal(v, 4),
    forms = reveal(v, 5),
    remove = reveal(v, 6),
    divide = reveal(v, 7)
  const factor = Math.round(1 + 239 * weights)
  return { blocks, ledger, terms, weights, powers, forms, remove, divide, factor }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g :opacity="1 - d.blocks">
      <text x="300" y="48" class="mint">{{ title[lang] }}</text>
      <g v-for="(n, i) in [1, 2, 3, 6]" :key="n" :transform="'translate(120 ' + (94 + 87 * i) + ')'">
        <text x="-55" y="25" class="sun">{{ n }}</text>
        <rect
          v-for="j in 6 / n"
          :key="j"
          :x="(j - 1) * 67 * n"
          :width="67 * n - 4"
          height="51"
          :fill="i % 2 ? '#3d937f' : '#5570a1'"
          rx="7"
        />
        <path v-for="j in 6" :key="j" :d="'M' + (67 * j - 4) + ' 56v7'" class="line" />
      </g>
      <text x="300" y="439" class="sun">6 = 1×6 = 2×3 = 3×2 = 6×1</text>
    </g>
    <g :opacity="d.blocks * (1 - d.ledger)">
      <g
        v-for="(n, i) in [1, 2, 3, 6]"
        :key="i"
        :transform="'translate(' + [53, 128, 245, 443][i] + ' ' + (310 - 14 * n) + ') scale(' + 18 * n + ')'"
      >
        <path d="M0 -1L1 -.5L0 0L-1 -.5Z" fill="var(--mint)" />
        <path d="M0 0L1 -.5V.5L0 1Z" fill="#427786" />
        <path d="M0 0L-1 -.5V.5L0 1Z" fill="#509e9a" />
        <g v-for="k in n - 1" :key="k" stroke="#173348" :stroke-width="0.06 / n">
          <path
            :d="
              'M' +
              k / n +
              ' ' +
              (-1 + (0.5 * k) / n) +
              'l-1 .5v1M' +
              -k / n +
              ' ' +
              (-1 + (0.5 * k) / n) +
              'l1 .5v1'
            "
          />
          <path :d="'M-1 ' + (k / n - 0.5) + 'l1 .5l1 -.5'" />
        </g>
      </g>
      <text x="300" y="54" class="mint">d³</text>
      <text x="300" y="419" class="large sun">1 + 8 + 27 + 216 = 252</text>
    </g>
    <g :opacity="d.ledger * (1 - d.powers)">
      <g v-for="(n, i) in counts" :key="i" :transform="'translate(' + (84 + 86 * i) + ' 0)'">
        <text y="51" class="sun">{{ d.terms > 0.5 ? ['q', 'q²', 'q³', 'q⁴', 'q⁵', 'q⁶'][i] : i + 1 }}</text>
        <g v-for="j in 6" :key="j">
          <rect
            x="-34"
            :y="86 + 46 * (j - 1)"
            width="68"
            height="40"
            rx="6"
            :fill="(i + 1) % j ? '#122c42' : '#215448'"
          />
          <text v-if="(i + 1) % j === 0" :y="106 + 46 * (j - 1)" class="mint">{{ j ** 3 }}</text>
        </g>
        <text y="393" class="small">{{ n * d.factor }}</text>
      </g>
      <text x="300" y="452" class="sun">
        {{ s < 2.5 ? 'Σ = 489' : s < 3.5 ? '1 + 8 + 27 + 216 = 252' : 'E₄ = 1 + 240 Σ σ₃(n) qⁿ' }}
      </text>
    </g>
    <g :opacity="d.powers * (1 - d.forms)">
      <text x="300" y="56" class="mint">d = 1, 2, 4, 8</text>
      <g v-for="(n, i) in [1, 9, 73, 585]" :key="n" :transform="'translate(0 ' + (137 + 76 * i) + ')'">
        <text x="55" class="small">{{ 2 ** i }}</text>
        <g v-for="k in i + 1" :key="k">
          <rect :x="104 + (k - 1) * 79" y="-25" width="73" height="50" fill="#235354" rx="7" />
          <text :x="140 + (k - 1) * 79">{{ 8 ** (k - 1) }}</text>
        </g>
        <text x="490" class="sun">= {{ n }}</text>
      </g>
      <text x="300" y="448" class="mint">1 + 9X + 73X² + 585X³ + …</text>
    </g>
    <g :opacity="d.forms * (1 - d.remove)">
      <g v-for="(n, i) in [4, 6]" :key="n" :transform="'translate(72 ' + (143 + 139 * i) + ')'">
        <rect
          v-for="j in 12 / n"
          :key="j"
          :x="(j - 1) * 38 * n"
          :width="38 * n - 4"
          height="76"
          rx="9"
          :class="i ? 'iris' : 'mint'"
        />
        <text v-for="j in 12 / n" :key="'e' + j" :x="(j - 0.5) * 38 * n" y="38" class="dark large">
          {{ i ? 'E₆' : 'E₄' }}
        </text>
        <path v-for="j in 12" :key="'l' + j" :d="'M' + (38 * j - 4) + ' -14v8'" class="line" />
      </g>
      <text x="300" y="58" class="sun">3 × 4 = 2 × 6</text>
    </g>
    <g :opacity="d.remove * (1 - d.divide)">
      <g v-for="(l, i) in ['E₄³', 'E₆²', 'Δ × 1728']" :key="i" :transform="'translate(0 ' + (101 + 118 * i) + ')'">
        <text x="125" :class="['mint', 'iris', 'sun'][i]">{{ l }}</text>
        <text x="275" class="large">{{ i === 2 ? 0 : 1 }}</text>
        <text x="415" class="large">{{ ['+ 720q', '− 1008q', '+ 1728q'][i] }}</text>
      </g>
      <path d="M65 282H532" class="line" />
      <path d="M247 246L303 73" stroke="var(--rose)" stroke-width="3" />
      <text x="300" y="433" class="sun">E₄³ − E₆² = 1728 Δ</text>
    </g>
    <g :opacity="d.divide">
      <text x="300" y="76" class="sun">j = E₄³ / Δ</text>
      <text x="300" y="167" class="mint large">1 + 720q + …</text>
      <path d="M108 211H492" class="line" />
      <text x="300" y="259" class="iris large">q(1 − 24q + …)</text>
      <text x="300" y="364">720 + 24 = 744</text>
      <text x="300" y="428" class="sun">q⁻¹ + 744 + 196884q + …</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

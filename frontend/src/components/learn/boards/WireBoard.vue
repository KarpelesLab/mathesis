<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ bytes: 0, message: 3, rational: 6 }[p.lesson] ?? 0))
const labels = {
  byte: t('1 byte', '1 octet', '1 バイト'),
  count: t('length', 'longueur', '長さ'),
  sign: t('sign', 'signe', '符号'),
  version: t('version', 'version', '版'),
  type: t('type', 'type', '型'),
  integer: t('signed integer', 'entier signé', '符号付き整数'),
  numerator: t('numerator', 'numérateur', '分子'),
  denominator: t('denominator', 'dénominateur', '分母'),
  extra: t('extra byte', 'octet en trop', '余分なバイト'),
  common: t('shared factor', 'facteur commun', '公約数あり'),
  exact: t('reduced', 'irréductible', '既約分数'),
  fraction: t('rational', 'rationnel', '有理数'),
}
const weights = [128, 64, 32, 16, 8, 4, 2, 1]
const colors = ['mint', 'mint', 'mint', 'iris', 'rose', 'sun', 'sun', 'mint', 'mint']
const d = computed(() => {
  const t = s.value
  const carry = reveal(t, 0, 0.6),
    low = carry < 0.5 ? 255 : t < 0.7 ? 0 : t < 1.5 ? 2 : 1
  const signed = reveal(t, 1),
    header = reveal(t, 2),
    type = reveal(t, 3),
    decoded = reveal(t, 4),
    simplify = reveal(t, 5),
    rational = reveal(t, 6),
    final = reveal(t, 7)
  const bytes = t < 6.5 ? [80, 77, 1, 2, 5, 1, 1] : [80, 77, 1, 3, 5, 1, 1, 1, 3]
  const cx = (i: number) => 300 + (i - 3 - rational) * 56 + (i < 3 ? -12 : i > 3 ? 12 : 0)
  return { carry, low, signed, header, type, decoded, simplify, rational, final, bytes, cx }
})
const cursor = computed(() =>
  p.lesson === 'message' && p.step === 2 && !p.reduced ? Math.floor((p.time * 2) % 9) : -1,
)
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g v-if="d.header < 1" :opacity="1 - d.header">
      <text x="300" :y="93 - 44 * d.carry" class="mint">{{ labels.byte[lang] }}</text>
      <g :transform="'translate(0 ' + (108 - 80 * d.carry) + ')'">
        <g v-for="(w, i) in weights" :key="w" :transform="'translate(' + (65 + i * 67) + ' 0)'">
          <text y="81" class="small">{{ w }}</text>
          <g
            v-for="j in [0, 1]"
            :key="j"
            :opacity="j ? d.carry : 1"
            :transform="'translate(0 ' + (134 + j * 67) + ')'"
          >
            <rect
              x="-26"
              y="-26"
              width="52"
              height="52"
              rx="12"
              :fill="(j ? 1 : d.low) & w ? (j ? 'var(--mint)' : 'var(--sun)') : '#203951'"
              stroke="#577089"
            />
            <text :class="(j ? 1 : d.low) & w ? 'dark' : 'small'">{{ (j ? 1 : d.low) & w ? 1 : 0 }}</text>
          </g>
        </g>
      </g>
      <g :opacity="1 - d.carry">
        <path d="M40 303v16H560v-16" stroke="var(--sun)" stroke-width="3" />
        <text x="300" y="380" class="large sun">255</text>
      </g>
      <g :opacity="d.carry">
        <text x="300" y="304" class="large">
          <tspan class="sun">{{ d.low }}</tspan>
          +
          <tspan class="mint">1 × 256</tspan>
          = {{ d.low + 256 }}
        </text>
        <g :opacity="1 - d.signed">
          <path d="M225 390H384l-12 -9m12 9l-12 9" stroke="var(--muted)" stroke-width="2" />
          <rect x="212" y="358" width="64" height="64" rx="11" class="sun" />
          <text x="244" y="390" class="dark large">{{ d.low }}</text>
          <rect x="292" y="358" width="64" height="64" rx="11" class="mint" />
          <text x="324" y="390" class="dark large">1</text>
        </g>
        <g :opacity="d.signed">
          <text x="245" y="355" class="small">{{ labels.count[lang] }}</text>
          <text x="328" y="355" class="small">{{ labels.sign[lang] }}</text>
          <text x="300" y="402" class="large">
            2 ×
            <tspan class="mint">2</tspan>
            +
            <tspan class="rose">1</tspan>
            =
            <tspan class="rose">5</tspan>
          </text>
          <text x="300" y="461" class="sun">−257</text>
        </g>
      </g>
    </g>
    <g v-if="d.header && s < 6" :opacity="d.header * (1 - d.simplify)">
      <text x="300" y="62" class="large sun">−257</text>
      <g v-for="(label, i) in ['P', 'M', 'v1']" :key="i">
        <text :x="d.cx(i)" y="141" class="mint">{{ label }}</text>
        <path :d="'M' + d.cx(i) + ' 165v21'" class="guide" />
      </g>
      <path d="M113 122h110" class="guide" />
      <text :x="d.cx(3)" y="141" class="iris small">{{ labels.type[lang] }}</text>
      <g :opacity="d.type">
        <text :x="d.cx(4)" y="141" class="rose">−</text>
        <path :d="'M' + (d.cx(5) - 17) + ' 137v11h90v-11'" stroke="var(--sun)" stroke-width="2" />
        <text :x="d.cx(5) + 28" y="119" class="sun">2</text>
      </g>
      <g :opacity="1 - d.type">
        <path :d="'M' + d.cx(2) + ' 285v50h78'" stroke="var(--mint)" stroke-width="2" />
        <text x="386" y="335" class="mint">{{ labels.version[lang] }} 1</text>
        <text x="300" y="423" class="small">80 → P　77 → M</text>
      </g>
      <g :opacity="d.type">
        <text x="300" y="338" class="iris">2 → {{ labels.integer[lang] }}</text>
        <text v-if="d.decoded < 0.5" x="300" y="415" class="rose large">5 = 2 × 2 + 1</text>
        <text v-else x="300" y="415" class="large">
          <tspan class="rose">−</tspan>
          (
          <tspan class="sun">1 + 256</tspan>
          ) = −257
        </text>
      </g>
    </g>
    <g v-if="d.simplify" :opacity="d.simplify">
      <g :opacity="1 - d.rational">
        <g v-for="(a, i) in [514, 257]" :key="i" :transform="'translate(' + (145 + 310 * i) + ' 248)'">
          <text y="-45" class="sun large">−{{ a }}</text>
          <path d="M-65 0h130" stroke="var(--pale)" stroke-width="3" />
          <text y="45" class="mint large">{{ i ? 3 : 6 }}</text>
        </g>
        <g v-for="y in [203, 293]" :key="y" :transform="'translate(300 ' + y + ')'">
          <text class="rose" :y="y > 250 ? 28 : -28">÷ 2</text>
          <path d="M-65 0H65l-10 -9m10 9l-10 9" stroke="var(--rose)" stroke-width="2" />
        </g>
        <text x="300" y="397" class="small">−85.666666…</text>
      </g>
      <g :opacity="d.rational">
        <text x="300" y="58" class="iris">3 → {{ labels.fraction[lang] }}</text>
        <g :opacity="1 - d.final">
          <text :x="d.cx(5)" y="134" class="sun">−257</text>
          <text :x="d.cx(7) + 28" y="134" class="mint">3</text>
          <path :d="'M' + (d.cx(4) - 21) + ' 183v-14h154v14'" stroke="var(--sun)" stroke-width="2" />
          <path :d="'M' + (d.cx(7) - 21) + ' 183v-14h98v14'" stroke="var(--mint)" stroke-width="2" />
          <text x="192" y="347" class="small">{{ labels.numerator[lang] }}</text>
          <text x="413" y="347" class="small">{{ labels.denominator[lang] }}</text>
          <text x="192" y="401" class="sun">5 · 1 · 1</text>
          <text x="413" y="401" class="mint">1 · 3</text>
        </g>
        <g :opacity="d.final">
          <text x="300" y="134" class="large sun">−257 / 3</text>
          <g
            v-for="(option, i) in [labels.common, labels.extra, labels.exact]"
            :key="i"
            :transform="'translate(0 ' + (325 + 57 * i) + ')'"
          >
            <text x="160" :class="i === 2 ? 'mint' : 'rose'">{{ ['−514 / 6', '−257 / 3 …', '−257 / 3'][i] }}</text>
            <text x="388" class="small">{{ option[lang] }}</text>
            <path
              :d="i === 2 ? 'M518 0l8 8l15 -20' : 'M521 -8l16 16m0 -16l-16 16'"
              :stroke="i === 2 ? 'var(--mint)' : 'var(--rose)'"
              stroke-width="3"
            />
          </g>
        </g>
      </g>
    </g>
    <g v-if="d.header" :opacity="d.header * (1 - d.simplify + d.rational)">
      <g
        v-for="(b, i) in d.bytes"
        :key="i"
        :transform="'translate(' + d.cx(i) + ' 234)'"
        :opacity="i > 2 ? 0.4 + 0.6 * d.type : 1"
      >
        <rect x="-24" y="-30" width="48" height="60" rx="9" :class="colors[i]" />
        <text class="dark">{{ b }}</text>
        <path v-if="cursor === i" d="M-8 51L0 40L8 51Z" fill="var(--pale)" />
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ pieces: 0, coefficients: 3, remainder: 6 }[p.lesson] ?? 0))
const labels = {
  term: t('Term', 'Terme', '項'),
  error: t('Error bound', 'Borne d’erreur', '誤差の上限'),
}
const gx = (u: number) => 300 + 147 * u
const gy = (u: number) => 221 - 103 * u
const poly = (x: number) => x - x ** 3 / 6
function curve(f: (u: number) => number, a = -1.6, b = 1.6) {
  return Array.from({ length: 181 }, (_, i) => {
    const u = a + ((b - a) * i) / 180
    return gx(u) + ',' + gy(f(u))
  }).join(' ')
}
const sine = curve(Math.sin)
const upper = curve((u) => poly(u) + Math.abs(u) ** 5 / 120, -1.6, 1.6)
const lower = curve((u) => poly(u) - Math.abs(u) ** 5 / 120, 1.6, -1.6)
const d = computed(() => {
  const t = s.value,
    chart = reveal(t, 0),
    cubic = reveal(t, 1),
    coeff = reveal(t, 2),
    deriv = reveal(t, 3),
    table = reveal(t, 4),
    interval = reveal(t, 5),
    error = reveal(t, 6),
    compare = reveal(t, 7)
  const angle = p.lesson === 'pieces' && p.step === 0 && !p.reduced ? 0.8 + 0.57 * Math.sin(1.35 * p.time) : 1
  const px = 269 + 163 * Math.cos(angle),
    py = 246 - 163 * Math.sin(angle)
  const graph = curve((u) => u - (cubic * u ** 3) / 6)
  return { chart, cubic, coeff, deriv, table, interval, error, compare, px, py, angle, graph }
})
const coeffs = ['0', '1', '0', '−1/6', '0', '1/120']
const terms = ['1', 'x', 'x²', 'x³', 'x⁴', 'x⁵']
const mx = (v: number) => 90 + (v - 5 / 6) * 50400
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g v-if="d.chart < 1" :opacity="1 - d.chart">
      <circle cx="269" cy="246" r="163" stroke="#375063" stroke-width="5" />
      <path d="M75 246H511M269 63V428" class="guide" />
      <path :d="'M432 246A163 163 0 0 0 ' + d.px + ' ' + d.py" stroke="var(--sun)" stroke-width="8" />
      <path :d="'M432 246H269L' + d.px + ' ' + d.py" class="line" />
      <path :d="'M' + d.px + ' 246V' + d.py" stroke="var(--mint)" stroke-width="5" />
      <circle cx="269" cy="246" r="5" fill="var(--pale)" />
      <circle :cx="d.px" :cy="d.py" r="8" class="sun" />
      <text x="269" y="272" class="small">0</text>
      <text x="433" y="272" class="small">1</text>
      <text :x="d.px - 49" :y="(246 + d.py) / 2" class="mint halo">sin x</text>
      <text :x="269 + 199 * Math.cos(d.angle / 2)" :y="246 - 199 * Math.sin(d.angle / 2)" class="sun large">x</text>
      <text x="300" y="460">
        <tspan class="sun">x = {{ d.angle.toFixed(2) }}</tspan>
        　
        <tspan class="mint">sin x = {{ Math.sin(d.angle).toFixed(3) }}</tspan>
      </text>
    </g>
    <g v-if="d.chart" :opacity="d.chart * (1 - d.coeff + d.error - d.compare)">
      <path d="M32 221H565M300 40V402" class="line" />
      <g v-for="i in [-1, 1]" :key="i">
        <path :d="'M' + gx(i) + ' 215v12'" class="line" />
        <text :x="gx(i)" y="246" class="small">{{ i }}</text>
        <text x="275" :y="gy(i)" class="small">{{ i }}</text>
      </g>
      <text x="553" y="247" class="small">x</text>
      <text x="148" y="45" class="mint">sin x</text>
      <text x="148" y="82" class="sun">{{ d.cubic > 0.5 ? 'x − x³/6' : 'x' }}</text>
      <g :opacity="1 - d.error">
        <line :x1="gx(1)" :x2="gx(1)" :y1="gy(1)" y2="221" class="guide" />
        <circle :cx="gx(1)" :cy="gy(Math.sin(1))" r="7" class="mint" />
        <circle :cx="gx(1)" :cy="gy(1 - d.cubic / 6)" r="5" class="sun" />
      </g>
      <g :opacity="d.error">
        <polygon :points="upper + ' ' + lower" fill="#ff958d55" stroke="var(--rose)" stroke-width="2" />
        <text x="300" y="448" class="rose">{{ labels.error[lang] }} ≤ |x|⁵ / 120</text>
      </g>
      <polyline :points="sine" stroke="var(--mint)" stroke-width="5" />
      <polyline :points="d.graph" stroke="var(--sun)" stroke-width="3" stroke-dasharray="8 6" />
      <text x="300" y="453" :opacity="1 - d.error">
        <tspan class="sun">{{ d.cubic > 0.5 ? '0.833' : '1.000' }}</tspan>
        　↔　
        <tspan class="mint">0.841</tspan>
      </text>
    </g>
    <g v-if="d.coeff" :opacity="d.coeff * (1 - d.deriv)">
      <text x="300" y="80" class="large">P(x) = a₀ + a₁x + …</text>
      <g v-for="(term, i) in terms" :key="i" :transform="'translate(' + (80 + 88 * i) + ' 219)'">
        <text y="-52" :class="i < 2 ? 'mint' : 'small'">{{ term }}</text>
        <rect x="-38" y="-28" width="76" height="56" rx="9" :fill="i < 2 ? 'var(--mint)' : '#254159'" />
        <text :class="i < 2 ? 'dark' : ''">{{ i < 2 ? coeffs[i] : '?' }}</text>
      </g>
      <text x="300" y="328" class="mint">P(0) = sin 0 = 0</text>
      <text x="300" y="396" class="mint">P′(0) = cos 0 = 1</text>
    </g>
    <g v-if="d.deriv" :opacity="d.deriv * (1 - d.table)">
      <g
        v-for="(term, i) in ['a₃ x³', '3a₃ x²', '6a₃ x', '6a₃']"
        :key="i"
        :transform="'translate(300 ' + (64 + i * 118) + ')'"
      >
        <rect x="-105" y="-32" width="210" height="64" rx="18" fill="#21394f" stroke="#526e86" />
        <text :class="i === 3 ? 'large sun' : 'large'">{{ term }}</text>
        <g v-if="i < 3">
          <path d="M0 36V80l-8 -9m8 9l8 -9" stroke="var(--mint)" stroke-width="2.5" />
          <text x="72" y="60" class="mint">× {{ 3 - i }}</text>
        </g>
      </g>
    </g>
    <g :opacity="d.table * (1 - d.interval)">
      <g v-for="(h, i) in [labels.term[lang], 'f⁽ⁿ⁾(0)', 'n!', 'aₙ']" :key="i">
        <text :x="90 + 140 * i" y="53" class="small">{{ h }}</text>
      </g>
      <g v-for="(a, i) in coeffs" :key="i" :transform="'translate(0 ' + (111 + 61 * i) + ')'">
        <rect x="38" y="-26" width="524" height="52" rx="8" :fill="i === 3 ? '#ffd18326' : '#1c354a'" />
        <text x="90">{{ terms[i] }}</text>
        <text x="230" class="mint">{{ [0, 1, 0, -1, 0, 1][i] }}</text>
        <text x="370">{{ [1, 1, 2, 6, 24, 120][i] }}</text>
        <text x="510" class="sun">{{ a }}</text>
      </g>
    </g>
    <g v-if="d.interval" :opacity="d.interval * (1 - d.error)">
      <text x="300" y="66" class="large mint">sin(1) ≈ 0.841471</text>
      <rect x="90" y="218" width="420" height="28" rx="6" fill="#7ce5d542" />
      <path d="M58 232H542M90 202V262M510 202V262" class="line" />
      <path d="M90 173V153H510V173" stroke="var(--sun)" stroke-width="2" />
      <text x="300" y="125" class="sun">1 / 120</text>
      <text x="90" y="300" class="sun">5/6</text>
      <text x="510" y="300" class="sun">101/120</text>
      <circle :cx="mx(Math.sin(1))" cy="232" r="7" class="mint" />
      <text x="300" y="407" class="mint">0.83333… ≤ sin(1) ≤ 0.84166…</text>
    </g>
    <g :opacity="d.compare">
      <text x="300" y="58" class="large">1 + x + x² + x³ + …</text>
      <text x="159" y="120" class="mint">x = 1/2</text>
      <text x="440" y="120" class="rose">x = 2</text>
      <path d="M298 106V444" class="guide" />
      <g v-for="n in [0, 1, 2, 3, 4, 5]" :key="n" :transform="'translate(0 ' + (175 + 48 * n) + ')'">
        <rect x="97" y="-13" :width="176 / 2 ** n" height="26" rx="4" class="mint" />
        <text x="63" class="small">{{ n ? '1/' + 2 ** n : '1' }}</text>
        <rect x="334" y="-13" :width="176 * 2 ** (n - 5)" height="26" rx="4" class="rose" />
        <text x="549" class="small">{{ 2 ** n }}</text>
        <text x="299" class="small halo">{{ terms[n] }}</text>
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

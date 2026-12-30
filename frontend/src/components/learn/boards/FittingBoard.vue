<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ observations: 0, likelihood: 3, posterior: 6 }[p.lesson] ?? 0))
const labels = {
  observations: t('Ten shots', 'Dix tirs', '10 本の矢'),
  score: t('Hits', 'Succès', '的中'),
  prior: t('Prior', 'Loi a priori', '事前分布'),
  posterior: t('Posterior', 'Loi a posteriori', '事後分布'),
  next: t('Next arrow', 'Prochain tir', '次の 1 本'),
  likelihood: t('Likelihood', 'Vraisemblance', '尤度'),
}
const shots = [
  [-79, 13],
  [-159, -85],
  [48, 67],
  [-24, -61],
  [152, -27],
  [21, 15],
  [86, -65],
  [-52, 80],
  [-145, 113],
  [1, -101],
].map(([x, y]) => ({ x, y, hit: Math.hypot(x, y) < 129 }))
const counts = [1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1]
const likelihood = (u: number, k = 7) => counts[k] * u ** k * (1 - u) ** (10 - k)
const x = (u: number) => 70 + 460 * u
const y = (u: number) => 368 - 960 * u
const compare = [0.5, 0.7, 0.9]
const d = computed(() => {
  const t = s.value,
    batch = reveal(t, 0),
    bars = reveal(t, 1),
    test = reveal(t, 2),
    line = reveal(t, 3),
    peak = reveal(t, 4),
    prior = reveal(t, 5),
    posterior = reveal(t, 6),
    next = reveal(t, 7)
  const height = (u: number) =>
    y(likelihood(u)) * (1 - prior) + (368 - 85 * (1 - posterior + 11 * likelihood(u) * posterior)) * prior
  const curve = (from: number) =>
    Array.from({ length: 151 }, (_, i) => {
      const u = from + ((1 - from) * i) / 150
      return x(u) + ',' + height(u)
    }).join(' ')
  return { batch, bars, test, line, peak, prior, posterior, next, height, points: curve(0), shaded: curve(0.5) }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g v-if="d.bars < 1" :opacity="1 - d.bars">
      <g :opacity="1 - d.batch">
        <text x="300" y="38" class="mint">{{ labels.observations[lang] }}</text>
        <circle
          v-for="r in [129, 101, 74, 46, 19]"
          :key="r"
          cx="300"
          cy="203"
          :r="r"
          :fill="r === 19 ? '#fbcc7b65' : r === 46 ? '#ff958d44' : '#7ce5d51f'"
          :stroke="r === 129 ? 'var(--mint)' : '#7198a6'"
          :stroke-width="r === 129 ? 4 : 1.5"
        />
      </g>
      <g
        v-for="(shot, i) in shots"
        :key="i"
        :transform="
          'translate(' +
          ((300 + shot.x) * (1 - d.batch) + (66 + i * 52) * d.batch) +
          ' ' +
          ((203 + shot.y) * (1 - d.batch) + 195 * d.batch) +
          ')'
        "
        :opacity="!reduced && step === 0 ? reveal(time + 0.3, i * 0.24, 0.2) : 1"
      >
        <g :opacity="1 - d.batch">
          <path
            d="M0 0l22 -22l1 -9l9 -8l-1 9l8 -1l-9 9h-8"
            stroke="var(--pale)"
            fill="var(--muted)"
            stroke-width="2"
          />
        </g>
        <circle
          :r="6 + 14 * d.batch"
          :fill="shot.hit ? 'var(--mint)' : 'var(--rose)'"
          stroke="var(--ink)"
          stroke-width="2"
        />
        <text class="dark" :opacity="d.batch">{{ +shot.hit }}</text>
      </g>
      <g :opacity="1 - d.batch">
        <g v-for="(shot, i) in shots" :key="i" :transform="'translate(' + (66 + i * 52) + ' 419)'">
          <rect x="-19" y="-22" width="38" height="44" rx="8" stroke="#3d586f" fill="#162c40" />
          <text
            :class="shot.hit ? 'mint' : 'rose'"
            :opacity="!reduced && step === 0 ? reveal(time + 0.3, i * 0.24, 0.2) : 1"
          >
            {{ +shot.hit }}
          </text>
        </g>
      </g>
      <g :opacity="d.batch">
        <text x="300" y="94" class="mint large">{{ labels.score[lang] }} = 7</text>
        <rect x="66" y="257" width="468" height="37" class="rose" rx="8" />
        <path d="M74 257H393.6V294H74Q66 294 66 286V265Q66 257 74 257Z" class="mint" />
        <text x="230" y="276" class="dark">70%</text>
        <text x="463" y="276" class="dark">30%</text>
        <text x="300" y="386" class="sun large">p = ?</text>
      </g>
    </g>
    <g v-if="d.bars && d.line < 1" :opacity="d.bars * (1 - d.line)">
      <text x="300" y="48" class="sun">{{ d.test < 0.5 ? 'p = 0.5' : 'K = 7' }}</text>
      <g
        v-for="(prob, j) in compare"
        :key="j"
        :opacity="j ? d.test : 1"
        :transform="'translate(0 ' + (356 - (211 - 124 * j) * d.test) + ')'"
      >
        <g v-for="k in 11" :key="k" :transform="'translate(' + (74 + 45 * (k - 1)) + ' 0)'">
          <rect
            x="-17"
            :y="-likelihood(prob, k - 1) * (1010 - 795 * d.test)"
            width="34"
            :height="likelihood(prob, k - 1) * (1010 - 795 * d.test)"
            rx="3"
            :fill="k === 8 ? 'var(--sun)' : '#518a98'"
          />
          <text v-if="d.test < 0.5 || j === 2" y="26" :class="k === 8 ? 'sun' : 'small'">{{ k - 1 }}</text>
        </g>
        <path d="M49 0h501" class="line" />
        <text x="121" y="-56" class="mint" :opacity="d.test">p = {{ prob }}</text>
        <text x="389" :y="-likelihood(prob) * (1010 - 795 * d.test) - 25" class="sun halo">
          {{ (100 * likelihood(prob)).toFixed(1) }}%
        </text>
      </g>
      <text x="300" y="452" class="sun" v-if="d.test < 0.5">120 / 1,024 ≈ 11.7%</text>
    </g>
    <g v-if="d.line" :opacity="d.line">
      <text x="300" y="43" class="mint">
        {{
          s < 5.5
            ? labels.likelihood[lang]
            : s < 6.5
              ? labels.prior[lang]
              : s < 7.5
                ? labels.posterior[lang]
                : labels.next[lang]
        }}
      </text>
      <path d="M70 87V368H545" class="line" />
      <g v-for="u in [0, 0.25, 0.5, 0.75, 1]" :key="u">
        <path :d="'M' + x(u) + ' 368v9'" class="line" />
        <text :x="x(u)" y="396" class="small">{{ u }}</text>
      </g>
      <text x="564" y="370" class="mint">p</text>
      <polygon :points="d.points + ' 530,368 70,368'" fill="var(--mint)" :opacity="0.15 + 0.16 * d.prior" />
      <polygon
        :points="d.shaded + ' 530,368 300,368'"
        fill="var(--sun)"
        :opacity="0.56 * d.posterior * (1 - d.next)"
      />
      <polyline :points="d.points" stroke="var(--mint)" stroke-width="4" />
      <g :opacity="1 - d.prior">
        <g v-for="u in compare" :key="u" :opacity="u === 0.7 ? 1 : 1 - 0.78 * d.peak">
          <line :x1="x(u)" :x2="x(u)" y1="368" :y2="d.height(u)" stroke="var(--sun)" stroke-width="5" />
          <circle :cx="x(u)" :cy="d.height(u)" r="6" class="sun" />
          <text :x="x(u)" :y="d.height(u) - 24" class="sun halo">{{ u }}</text>
        </g>
        <g :opacity="d.peak">
          <path d="M347 112H437" stroke="var(--sun)" stroke-width="3" />
          <text x="231" y="173" class="mint large">+</text>
          <text x="478" y="173" class="rose large">−</text>
        </g>
        <text x="300" y="454" class="sun">
          {{ s < 4.5 ? 'L(p) = 120 p⁷ (1 − p)³' : '7 − 10p = 0　→　p = 0.7' }}
        </text>
      </g>
      <g :opacity="d.prior">
        <g :opacity="1 - d.posterior">
          <text x="46" y="283" class="small">1</text>
          <g v-for="u in [0.25, 0.5, 0.75]" :key="u">
            <line :x1="x(u)" :x2="x(u)" y1="368" y2="283" class="guide" />
          </g>
          <text v-for="i in 4" :key="i" :x="12.5 + i * 115" y="326">25%</text>
          <text x="300" y="189" class="large mint">Beta(1, 1)</text>
        </g>
        <g :opacity="d.posterior">
          <text x="179" y="157" class="mint">Beta(8, 4)</text>
          <text x="393" y="277" class="large sun halo" :opacity="1 - d.next">88.67%</text>
          <g :opacity="d.next">
            <path :d="'M' + x(2 / 3) + ' 95V368'" stroke="var(--sun)" stroke-width="4" stroke-dasharray="5 9" />
            <path :d="'M' + x(2 / 3) + ' 368l11 16h-22Z'" class="sun" />
            <text x="180" y="222" class="large sun">8 / 12</text>
          </g>
        </g>
        <text x="300" y="454" class="sun">
          {{
            s < 6.5 ? '1 / 4 + 1 / 4 + 1 / 4 + 1 / 4 = 1' : s < 7.5 ? 'P(p > 0.5) ≈ 0.887' : 'P(X₁₁ = 1) = 2 / 3'
          }}
        </text>
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

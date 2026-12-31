<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ rim: 0, rings: 3, modes: 6 }[p.lesson] ?? 0))
const first = 2.4048255577,
  second = 5.5200781103,
  lobe = 3.8317059702
const labels = {
  pinned: t('Fixed ends', 'Extrémités fixes', '固定端'),
  node: t('Nodal circle', 'Cercle nodal', '節円'),
  diameter: t('Fixed diameter', 'Diamètre fixe', '動かない直径'),
}
// Both orders use the same convergent series on this small argument range.
function bessel(x: number, m: 0 | 1 = 0) {
  let term = m ? x / 2 : 1,
    total = term
  for (let i = 1; i <= 20; i++) {
    term *= (-x * x) / (4 * i * (i + m))
    total += term
  }
  return total
}
const range = (n: number) => Array.from({ length: n + 1 }, (_, i) => i / n)
const radial = range(80)
const surface = range(30).map((v) => {
  const y = 2 * v - 1
  return range(32).map((u) => {
    const x = (2 * u - 1) * Math.sqrt(1 - y * y),
      r = Math.hypot(x, y)
    return {
      x: 300 + 224 * x,
      y: 230 + 119 * y,
      h: [bessel(first * r), bessel(second * r), r ? (bessel(lobe * r, 1) * x) / r : 0],
    }
  })
})
function mesh(mode: number, amplitude: number) {
  return surface.map((row) => row.map((pt) => pt.x + ',' + (pt.y - pt.h[mode] * amplitude)).join(' '))
}
const d = computed(() => {
  const v = s.value,
    skin = reveal(v, 0),
    profile = reveal(v, 1),
    extend = reveal(v, 2),
    scale = reveal(v, 3),
    ring = reveal(v, 4),
    halves = reveal(v, 5),
    show = reveal(v, 6),
    both = reveal(v, 7)
  const clock = p.reduced ? 0 : p.time * 2.6
  const swing = Math.cos(clock)
  const mode = halves > 0.5 ? 2 : ring > 0.5 ? 1 : 0
  const amplitude =
    (mode === 2 ? 142 : 95) *
    (mode === 0
      ? 1 + (1 - profile) * (swing - 1)
      : mode === 1
        ? Math.cos((clock * second) / first)
        : show + (1 - show) * Math.cos((clock * lobe) / first))
  const span = first + extend * (6.2 - first) - scale * (6.2 - second)
  const graph = radial.map((u) => [83 + 429 * u, 250 - 165 * bessel(span * u)].join(',')).join(' ')
  const string = radial.map((u) => [76 + 448 * u, 230 - 105 * swing * Math.sin(Math.PI * u)].join(',')).join(' ')
  const comparison = both > 0 ? [mesh(0, 95 * swing), mesh(2, 142 * Math.cos((clock * lobe) / first))] : []
  return {
    skin,
    profile,
    extend,
    scale,
    ring,
    halves,
    show,
    both,
    mode,
    amplitude,
    graph,
    string,
    span,
    comparison,
    rows: mesh(mode, amplitude),
  }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g :opacity="1 - d.skin">
      <path d="M76 230H524" class="guide" />
      <rect v-for="x in [48, 524]" :key="x" :x="x" y="177" width="28" height="106" rx="5" fill="#294861" />
      <polyline :points="d.string" stroke="var(--mint)" stroke-width="5" />
      <circle v-for="x in [76, 524]" :key="x" :cx="x" cy="230" r="7" class="sun" />
      <text x="300" y="407" class="sun">{{ labels.pinned[lang] }}</text>
    </g>
    <g v-if="d.skin" :opacity="d.skin * (1 - d.extend + d.ring)">
      <g
        v-for="(rows, m) in d.comparison.length ? d.comparison : [d.rows]"
        :key="m"
        :transform="
          'translate(' + (m ? 307 : 23) * d.both + ' ' + 105 * d.both + ') scale(' + (1 - 0.55 * d.both) + ')'
        "
      >
        <ellipse cx="300" cy="282" rx="224" ry="119" fill="#122b44" stroke="#557697" stroke-width="3" />
        <path d="M76 230v52M524 230v52" stroke="#557697" stroke-width="3" />
        <ellipse cx="300" cy="230" rx="224" ry="119" fill="#154651" />
        <polyline
          v-for="(pts, i) in rows"
          :key="i"
          :points="pts"
          :stroke="i === 15 ? 'var(--sun)' : '#7ce5d5c9'"
          :stroke-width="i === 15 ? 3.2 : 1.6"
        />
        <polyline
          v-for="j in [5, 9, 13, 17, 21, 25, 29]"
          :key="'v' + j"
          :points="rows.map((row) => row.split(' ')[j - 1]).join(' ')"
          stroke="#76dccc88"
          stroke-width="1.5"
        />
        <ellipse cx="300" cy="230" rx="224" ry="119" stroke="var(--pale)" stroke-width="3" />
        <ellipse
          v-if="d.mode === 1"
          cx="300"
          cy="230"
          :rx="(224 * first) / second"
          :ry="(119 * first) / second"
          stroke="var(--rose)"
          stroke-width="5"
        />
        <path
          v-if="d.mode === 2 && (!d.comparison.length || m === 1)"
          d="M300 111V349"
          stroke="var(--rose)"
          stroke-width="5"
        />
        <g v-if="d.mode === 0" :opacity="d.profile">
          <circle cx="300" cy="135" r="7" class="sun" />
          <circle cx="524" cy="230" r="7" class="sun" />
          <text x="300" y="99" class="sun">1</text>
          <text x="548" y="230" class="sun">0</text>
        </g>
      </g>
      <text x="300" y="52" class="mint">
        {{
          d.mode === 0
            ? 'J₀'
            : d.mode === 1
              ? labels.node[lang]
              : d.both > 0.5
                ? '1　　:　　1.593'
                : labels.diameter[lang]
        }}
      </text>
      <text x="300" y="447" class="sun">
        {{
          d.mode === 0
            ? 'J₀(2.405 r)'
            : d.mode === 1
              ? 'r ≈ 0.436'
              : d.both > 0.5
                ? '2.405　　　3.832'
                : d.show > 0.5
                  ? 'J₁(3.832 r) × cos θ'
                  : 'J₁(0) = 0'
        }}
      </text>
    </g>
    <g :opacity="d.extend * (1 - d.ring)">
      <path d="M83 65V350M83 250H535" class="line" />
      <polyline :points="d.graph" stroke="var(--mint)" stroke-width="4" />
      <g v-for="(z, i) in [first, second]" :key="i" :transform="'translate(' + (83 + (429 * z) / d.span) + ' 250)'">
        <circle r="7" class="sun" />
        <text y="-36" class="sun halo">{{ d.scale > 0.5 ? +(z / second).toFixed(3) : z.toFixed(3) }}</text>
      </g>
      <text x="276" y="82" class="mint">J₀</text>
      <text x="56" y="85" class="small">1</text>
      <text x="56" y="250" class="small">0</text>
      <text x="300" y="433" class="sun">{{ d.scale > 0.5 ? 'J₀(5.520 r)' : 'J₀(x)' }}</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

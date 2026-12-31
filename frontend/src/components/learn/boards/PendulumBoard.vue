<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ swing: 0, period: 3, elliptic: 6 }[p.lesson] ?? 0))
const labels = { period: t('Period', 'Période', '周期'), extra: t('Extra time', 'Temps en plus', '増える時間') }
const small = Math.PI / 18,
  large = Math.PI / 2
// Tabulate half an orbit by velocity Verlet and mirror at the turning points.
function orbit(angle: number, period: number) {
  const samples = [angle],
    h = period / 2048
  let velocity = 0
  for (let i = 0; i < 1024; i++) {
    const current = samples[i]
    const mid = velocity - (h * 9.81 * Math.sin(current)) / 2
    const next = current + h * mid
    samples.push(next)
    velocity = mid - (h * 9.81 * Math.sin(next)) / 2
  }
  return (time: number) => {
    const k = ((time / period) % 1) * 2048
    return samples[Math.round(k > 1024 ? 2048 - k : k)]
  }
}
const short = orbit(small, 2.0098926)
const wide = orbit(large, 2.36784195)
function point(a: number, L: number) {
  return [L * Math.sin(a), L * Math.cos(a)]
}
function arc(a: number, L: number) {
  return Array.from({ length: 91 }, (_, i) => point(a * (i / 45 - 1), L).join(',')).join(' ')
}
const d = computed(() => {
  const t = s.value,
    long = reveal(t, 0),
    formula = reveal(t, 1),
    force = reveal(t, 2),
    projection = reveal(t, 3),
    drift = reveal(t, 4),
    marks = reveal(t, 5),
    area = reveal(t, 6),
    end = reveal(t, 7)
  const time = p.reduced ? 0 : p.time
  const pendulums =
    t < 2.5
      ? [
          { x: t < 0.5 ? 300 : 164, L: t < 0.5 ? 258 : 69, a: short(time), limit: small, label: '1 m' },
          { x: 430, L: 276, a: short(time / 2), limit: small, label: '4 m' },
        ]
      : [
          { x: 151, L: 124, a: short(time), limit: small, label: '10°' },
          { x: 436, L: 124, a: wide(time), limit: large, label: '90°' },
        ]
  const theta = Math.PI / 4,
    x = 166 * Math.sin(theta),
    y = 166 * Math.cos(theta)
  return { long, formula, force, projection, drift, marks, area, end, pendulums, x, y }
})
const path = Array.from({ length: 111 }, (_, i) =>
  [85 + (430 * i) / 110, 360 - 149 / Math.sqrt(1 - 0.5 * Math.sin((large * i) / 110) ** 2)].join(','),
).join(' ')
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g :opacity="1 - d.force + d.drift - d.marks">
      <g
        v-for="(bob, i) in d.pendulums"
        :key="i"
        :opacity="i ? d.long : 1"
        :transform="'translate(' + bob.x + ' ' + (90 + 80 * d.drift) + ')'"
      >
        <path d="M-53 0H53" stroke="var(--muted)" stroke-width="6" />
        <path d="M0 0v285" class="guide" :opacity="1 - d.drift" />
        <polyline :points="arc(bob.limit, bob.L)" class="guide" />
        <g :transform="'rotate(' + (-bob.a * 180) / Math.PI + ')'">
          <path :d="'M0 0V' + bob.L" stroke="var(--pale)" stroke-width="3" />
          <circle :cy="bob.L" r="16" :class="i ? 'sun' : 'mint'" />
        </g>
        <text y="-43" :class="i ? 'sun' : 'mint'">{{ bob.label }}</text>
        <text :y="330 - 103 * d.drift" :opacity="d.long" :class="i ? 'sun' : 'mint'">
          {{ d.drift > 0.5 ? (i ? '2.368 s' : '2.010 s') : i ? '≈ 4 s' : '≈ 2 s' }}
        </text>
      </g>
      <text x="300" y="438" class="mint" :opacity="1 - d.long">{{ labels.period[lang] }} ≈ 2 s</text>
      <text x="300" y="469" :opacity="d.formula * (1 - d.drift)">T₀ ≈ 2.006 √L</text>
    </g>
    <g :opacity="d.force * (1 - d.projection)" transform="translate(197 84)">
      <path d="M0 0V229" class="guide" />
      <polyline :points="arc(Math.PI / 3, 166)" class="guide" />
      <path :d="'M0 0L' + d.x + ' ' + d.y" stroke="var(--pale)" stroke-width="4" />
      <path d="M0 66A66 66 0 0 0 46.67 46.67" stroke="var(--sun)" stroke-width="3" />
      <text x="36" y="83" class="sun">θ</text>
      <g :transform="'translate(' + d.x + ' ' + d.y + ')'">
        <circle r="12" class="sun" />
        <path d="M0 0V170l-8 -11m8 11l8 -11" stroke="var(--rose)" stroke-width="4" />
        <path d="M0 0L-85 85l12 -3m-12 3l3 -12" stroke="var(--mint)" stroke-width="4" />
        <path d="M-85 85L0 170" class="guide" />
        <text x="-124" y="46" class="mint">g sin θ</text>
        <text x="25" y="116" class="rose">g</text>
      </g>
    </g>
    <g :opacity="d.projection * (1 - d.drift)">
      <path d="M146 63V333H416" class="line" />
      <path d="M146 63A270 270 0 0 1 416 333" stroke="var(--mint)" stroke-width="4" />
      <path d="M146 333H416" stroke="var(--sun)" stroke-width="5" />
      <path d="M146 63L193 67" stroke="var(--rose)" stroke-width="5" />
      <text x="301" y="69" class="mint">π / 2</text>
      <text x="285" y="367" class="sun">sin(π/2) = 1</text>
      <text x="300" y="443" class="mint">1 / 1.571 ≈ 0.637</text>
    </g>
    <g :opacity="d.marks * (1 - d.area)" transform="translate(149 92)">
      <path d="M0 0H269M0 0V269" class="line" />
      <path d="M269 0A269 269 0 0 1 0 269" stroke="var(--mint)" stroke-width="3" />
      <g v-for="i in 9" :key="i" :transform="'rotate(' + (-90 * wide((2.36784195 * (i - 1)) / 32)) / large + ')'">
        <path d="M0 0V269" class="guide" />
        <circle cy="269" r="6" class="sun" />
      </g>
      <text x="134" y="340" class="sun">8 × Δt = T / 4</text>
    </g>
    <g :opacity="d.area">
      <text x="300" y="52" class="sun">{{ labels.extra[lang] }}</text>
      <polygon :points="path + ' 515,211 85,211'" fill="#ffd18372" />
      <polyline :points="path" stroke="var(--sun)" stroke-width="4" />
      <rect x="85" y="211" width="430" height="149" fill="#7ce5d540" stroke="var(--mint)" stroke-width="2" />
      <text x="300" y="282" class="mint">K(0) = π / 2</text>
      <text x="300" y="113" class="sun">K(1/2) ≈ 1.854</text>
      <text x="85" y="387" class="small">0</text>
      <text x="515" y="387" class="small">π/2</text>
      <text x="300" y="452" class="sun large">{{ d.end > 0.5 ? '2.368 s　(+18%)' : 'm = sin²(45°) = 1/2' }}</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

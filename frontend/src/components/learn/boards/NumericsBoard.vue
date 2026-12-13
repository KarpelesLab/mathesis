<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()

const s = computed(() => position(p) + ({ bracket: 0, bisection: 3, newton: 6 }[p.lesson] ?? 0))
const cuts = [[1, 2]]
for (let n = 0; n < 10; n++) {
  const [a, b] = cuts[n],
    m = (a + b) / 2
  cuts.push(m * m > 2 ? [a, m] : [m, b])
}
const root = Math.SQRT2
const attempts = [2]
for (let i = 0; i < 4; i++) {
  const a = attempts[i]
  attempts.push((a + 2 / a) / 2)
}
const state = computed(() => {
  const t = s.value,
    plane = reveal(t, 2),
    nested = reveal(t, 3),
    tangent = reveal(t, 5)
  const n = Math.round(2 + 3 * nested + 5 * reveal(t, 4))
  const side = 2 - 0.5 * reveal(t, 0) - 0.25 * reveal(t, 1)
  const next = reveal(t, 6),
    finish = reveal(t, 7)
  const a = 2 - 0.5 * next
  const b = (a + 2 / a) / 2
  const x = (u: number) => 70 + 460 * (u - 1)
  const y0 = 184 + 110 * tangent
  const y = (v: number) => y0 - v * (70 - 16 * nested + 47 * tangent)
  const curve = Array.from({ length: 101 }, (_, i) => {
    const u = 1 + i / 100
    return [x(u), y(u * u - 2)].join(',')
  }).join(' ')
  return { side, n, plane, nested, tangent, x, y, curve, y0, a, b, finish }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g :opacity="1 - state.plane">
      <path d="M152 360V64H448V360Z" class="guide" />
      <rect
        x="152"
        :y="360 - 148 * root"
        :width="148 * root"
        :height="148 * root"
        fill="#7ce5d540"
        stroke="var(--mint)"
        stroke-width="3"
      />
      <rect
        x="152"
        :y="360 - state.side * 148"
        :width="state.side * 148"
        :height="state.side * 148"
        stroke="var(--sun)"
        fill="#ffcb7526"
        stroke-width="3"
      />
      <path d="M152 212H448 M300 64V360" class="guide" />
      <text x="226" y="286" class="mint">1</text>
      <text x="300" y="408" class="sun">{{ +state.side.toFixed(3) }}² = {{ +(state.side ** 2).toFixed(4) }}</text>
      <text x="300" y="454" class="mint">(√2)² = 2</text>
    </g>
    <g :opacity="state.plane * (1 - state.finish)">
      <path :d="'M50 ' + state.y0 + 'h504'" class="line" />
      <polyline :points="state.curve" stroke="var(--mint)" stroke-width="4" />
      <line :x1="state.x(root)" :x2="state.x(root)" y1="74" y2="421" class="guide" />
      <circle :cx="state.x(root)" :cy="state.y0" r="6" class="mint" />
      <text :x="state.x(root) - 25" :y="state.y0 - 31" class="mint">√2</text>
      <g v-for="i in [1, 1.25, 1.5, 2]" :key="i">
        <text :x="state.x(i)" :y="state.y0 + (i < 1.4 ? -19 : 22)" class="small halo">{{ i }}</text>
        <line :x1="state.x(i)" :y1="state.y0" :x2="state.x(i)" :y2="state.y(i * i - 2)" class="guide" />
        <circle :cx="state.x(i)" :cy="state.y(i * i - 2)" r="5" :fill="i * i > 2 ? 'var(--rose)' : 'var(--sun)'" />
      </g>
      <g :opacity="1 - state.tangent">
        <g v-for="([a, b], i) in cuts.slice(0, state.n + 1)" :key="i">
          <rect
            :x="state.x(a)"
            :y="286 + i * 13"
            :width="460 * (b - a)"
            height="9"
            rx="2"
            :fill="i % 2 ? 'var(--mint)' : 'var(--sun)'"
          />
        </g>
        <text v-if="s < 3.5" x="300" y="432" class="sun">1.25 &lt; √2 &lt; 1.5</text>
        <text v-else x="300" y="465" class="sun">{{ cuts[state.n][0] }} … {{ cuts[state.n][1] }}</text>
      </g>
      <g :opacity="state.tangent">
        <line
          :x1="state.x(state.a)"
          :y1="state.y(state.a ** 2 - 2)"
          :x2="state.x(state.b)"
          :y2="state.y0"
          stroke="var(--sun)"
          stroke-width="4"
        />
        <circle :cx="state.x(state.b)" :cy="state.y0" r="7" class="sun" />
        <text x="300" y="449" class="sun">{{ +state.a.toFixed(3) }} → {{ +state.b.toFixed(7) }}</text>
      </g>
    </g>
    <g v-if="state.finish" :opacity="state.finish">
      <text x="300" y="55" class="mint">√2 = 1.414213562373…</text>
      <g v-for="(v, i) in attempts" :key="i" :transform="'translate(300 ' + (126 + i * 76) + ')'">
        <text x="-224" class="small">{{ i }}</text>
        <text>{{ v.toFixed(12) }}</text>
        <rect
          x="-85"
          y="24"
          :width="Math.min(12, Math.max(0, Math.floor(-Math.log10(Math.abs(v - root))))) * 13.2"
          height="5"
          rx="2"
          class="sun"
        />
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

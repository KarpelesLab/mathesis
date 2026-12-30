<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ switches: 0, product: 3, frobenius: 6 }[p.lesson] ?? 0))

const labels = ['0', '1', 'α', '1 + α']
const places = [
  [300, 254],
  [300, 110],
  [137, 352],
  [463, 352],
]
const phase = computed(() => (p.reduced ? 0 : p.time * 0.44))
// Keep the two conjugates readable as they trade places.
const vertex = (i: number) => {
  const [x, y] = places[i]
  if (s.value < 7.5) return [x, y]
  const angle = Math.PI * phase.value
  if (i === 0) return [300, 202]
  if (i === 1) return [300, 101]
  return [300 + (x - 300) * Math.cos(angle), 336 + Math.sign(x - 300) * 55 * Math.sin(angle)]
}
const at = computed(() => (s.value < 6 ? Math.floor(phase.value) % 3 : 0))
const switches = computed(() => (s.value < 0.5 ? [Math.floor(phase.value) % 2] : [0, 1, 2, 3]))
const caption = computed(() => ['1 × α = α', 'α × α = 1 + α', '(1 + α) × α = 1'][at.value])
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <radialGradient id="lit">
        <stop stop-color="white" stop-opacity=".55" />
        <stop offset="1" stop-color="white" stop-opacity="0" />
      </radialGradient>
      <marker id="tip" orient="auto" markerWidth="7" markerHeight="7" refX="5" refY="3">
        <path d="M0 0 6 3 0 6Z" fill="var(--mint)" />
      </marker>
    </defs>
    <g v-if="s < 3" :opacity="1 - reveal(s, 2.5, 0.5)">
      <g
        v-for="i in switches"
        :key="i"
        :transform="
          'translate(' +
          (s < 0.5 ? 300 : 185 + (i % 2) * 230) +
          ' ' +
          (s < 0.5 ? 235 : 145 + Math.floor(i / 2) * 180) +
          ') scale(' +
          (s < 0.5 ? 1.65 : 1) +
          ')'
        "
      >
        <rect x="-92" y="-57" width="184" height="112" rx="24" stroke="var(--muted)" fill="#112c44" />
        <g v-for="k in s < 0.5 ? 1 : 2" :key="k" :transform="'translate(' + (s < 0.5 ? 0 : k * 78 - 117) + ' 0)'">
          <circle
            r="27"
            :stroke="k === 1 ? 'var(--sun)' : 'var(--sky)'"
            :fill="k === 1 ? 'var(--sun)' : 'var(--sky)'"
            :fill-opacity="i & k ? 1 : 0.08"
          />
          <circle v-if="i & k" r="55" fill="url(#lit)" />
          <text :class="i & k ? 'dark' : ''">{{ k === 1 ? '1' : 'α' }}</text>
        </g>
        <text y="81">{{ labels[i] }}</text>
      </g>
      <path
        d="M286 311 H313 M314 339 H287"
        stroke="var(--mint)"
        stroke-width="3"
        marker-end="url(#tip)"
        :opacity="reveal(s, 1)"
      />
      <text x="300" y="47" class="sun large">
        {{ s < 0.5 ? '0 → 1 → 0' : s < 1.5 ? '2 × 2 = 4' : 'α + 1 + 1 = α' }}
      </text>
    </g>
    <g v-else :opacity="reveal(s, 2.55, 0.45)">
      <text x="300" y="31" class="sun large">
        {{
          s < 3.5
            ? 'α × α = ?'
            : s < 4.5
              ? 'α² = 1 + α'
              : s < 5.5
                ? caption
                : s < 6.5
                  ? 'α × (1 + α) = 1'
                  : s < 7.5
                    ? '(1 + α)² = α'
                    : 'x → x² → x⁴'
        }}
      </text>
      <g v-if="s < 6.5">
        <path
          v-for="(d, i) in ['M260 143 L162 292', 'M207 352 H392', 'M435 300 L338 148']"
          :key="d"
          :d="d"
          stroke="var(--mint)"
          stroke-width="4"
          marker-end="url(#tip)"
          :opacity="(s < 5 || at === i || s > 5.5 ? 1 : 0.24) * reveal(s, 2.5 + i, 0.5)"
        />
        <path
          v-if="s >= 5.5"
          d="M260 124 Q60 130 117 307"
          stroke="var(--sun)"
          stroke-width="3"
          stroke-dasharray="6 6"
          marker-end="url(#tip)"
        />
      </g>
      <g v-else>
        <path d="M300 66V434" class="guide" />
        <path
          d="M193 326 Q300 282 400 326 M409 375 Q300 420 195 375"
          stroke="var(--mint)"
          stroke-width="3"
          marker-end="url(#tip)"
        />
      </g>
      <g
        v-for="(label, i) in labels"
        :key="label"
        :transform="'translate(' + vertex(i).join(' ') + ')'"
        :opacity="i === 3 ? reveal(s, 3) : i === 0 ? 0.75 : 1"
      >
        <circle
          :r="i === 0 ? 29 : 49"
          fill="#142f46"
          :stroke="i === 1 ? 'var(--sun)' : 'var(--sky)'"
          stroke-width="2"
        />
        <text :y="i === 0 ? 0 : 9">{{ label }}</text>
        <circle v-if="i & 1" cy="-15" :cx="i === 3 ? -9 : 0" r="6" fill="var(--sun)" />
        <circle v-if="i & 2" cy="-15" :cx="i === 3 ? 9 : 0" r="6" fill="var(--sky)" />
      </g>
      <text x="300" y="461" class="mint">{{ s < 6.5 ? 'α² + α + 1 = 0' : '0² = 0      1² = 1' }}</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

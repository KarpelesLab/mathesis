<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ shadow: 0, basis: 3, qr: 6 }[p.lesson] ?? 0))

const f = computed(() => {
  const t = !p.reduced && (s.value === 4 || s.value === 7) ? s.value - 1 + reveal(p.time, 0, 1.4) : s.value,
    unit = reveal(t, 3),
    grid = reveal(t, 4) - reveal(t, 5),
    flat = reveal(t, 5) - reveal(t, 6),
    end = reveal(t, 7)
  const angle = Math.atan2(4, 3) * (1 - flat)
  const dx = Math.cos(angle),
    dy = Math.sin(angle)
  const scale = 45 + 43 * (unit - reveal(t, 5)) - 26 * end
  function point(u: number, v: number) {
    return [185 + scale * (dx * u - dy * v), 396 - scale * (dy * u + dx * v)]
  }
  function line(u: number, v: number, a: number, b: number) {
    return 'M' + point(u, v) + 'L' + point(a, b)
  }
  return { point, line, unit, grid, flat, end, base: 6 * (1 - unit), len: 2 - unit }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <marker
        v-for="h in ['mint', 'sun', 'rose']"
        :key="h"
        :id="'motion-' + h"
        refX="7"
        refY="3"
        markerWidth="8"
        markerHeight="6"
        orient="auto"
      >
        <path d="M0 0L7 3L0 6Z" :fill="'var(--' + h + ')'" />
      </marker>
      <clipPath id="project-area"><rect x="25" y="83" width="550" height="361" /></clipPath>
    </defs>
    <text x="300" y="46" class="sun">
      {{
        [
          '3² + 4² = 5²',
          'b = (2, 6)',
          '6u = (3.6, 4.8)',
          'b − 6u',
          'u ⟂ v',
          'Qᵀ Q = I',
          '(5, 0)   (6, 2)',
          'A = QR',
          'a + 2b = (7, 16)',
        ][Math.max(0, Math.round(s))]
      }}
    </text>
    <g clip-path="url(#project-area)">
      <path d="M38 396H550M185 81V441" class="line" />
      <g :opacity="f.grid * 0.75">
        <g v-for="n in [-3, -2, -1, 0, 1, 2, 3, 4, 5]" :key="n">
          <path :d="f.line(-4, n, 7, n)" class="guide" />
          <path :d="f.line(n, -4, n, 5)" class="guide" />
        </g>
      </g>
      <path :d="f.line(-2, 0, 20, 0)" class="guide" />
      <path v-if="s < 1" d="M185 396H320V216" class="guide" :opacity="1 - reveal(s, 0)" />
      <g :opacity="1 - f.unit + reveal(s, 5)">
        <path :d="f.line(0, 0, 5, 0)" stroke="var(--mint)" stroke-width="4" marker-end="url(#motion-mint)" />
        <g :opacity="reveal(s, 0)">
          <path :d="f.line(0, 0, 6, 2)" stroke="var(--sun)" stroke-width="4" marker-end="url(#motion-sun)" />
          <path :d="f.line(6, 0, 6, 2)" class="guide" />
          <circle :cx="f.point(6, 0)[0]" :cy="f.point(6, 0)[1]" r="6" class="mint" />
          <path :d="f.line(5.7, 0, 5.7, 0.3) + 'L' + f.point(6, 0.3)" class="line" />
        </g>
      </g>
      <path :d="f.line(0, 0, 1, 0)" stroke="var(--mint)" stroke-width="5" marker-end="url(#motion-mint)" />
      <g :opacity="reveal(s, 2) * (1 - reveal(s, 5))">
        <path
          :d="f.line(f.base, 0, f.base, f.len)"
          stroke="var(--rose)"
          stroke-width="4"
          marker-end="url(#motion-rose)"
        />
        <text :x="f.point(f.base, f.len)[0] - 22" :y="f.point(f.base, f.len)[1] - 10" class="rose">
          {{ s < 3.5 ? '2v' : 'v' }}
        </text>
      </g>
      <g :opacity="f.end">
        <path :d="f.line(5, 0, 11, 2)" stroke="var(--sun)" stroke-width="4" marker-end="url(#motion-sun)" />
        <path :d="f.line(11, 2, 17, 4)" stroke="var(--sun)" stroke-width="4" marker-end="url(#motion-sun)" />
        <circle :cx="f.point(17, 4)[0]" :cy="f.point(17, 4)[1]" r="7" class="rose" />
      </g>
      <circle
        v-if="s < 0.5 && !p.reduced"
        :cx="f.point((5 * (p.time % 4)) / 4, 0)[0]"
        :cy="f.point((5 * (p.time % 4)) / 4, 0)[1]"
        r="6"
        class="sun"
      />
    </g>
    <text x="300" y="463" class="mint">
      {{
        s < 0.5
          ? 'u = (0.6, 0.8)'
          : s < 3.5
            ? s < 2.5
              ? 'u · b = 6'
              : 'b − 6u = 2v'
            : s < 5.5
              ? 'u · v = 0'
              : s < 7.5
                ? '5u     6u + 2v'
                : '(17, 4) → (7, 16)'
      }}
    </text>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

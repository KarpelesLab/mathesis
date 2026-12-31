<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ diagonal: 0, products: 3, norm: 6 }[p.lesson] ?? 0))

const d = Math.SQRT2
const a = computed(() => (1 - reveal(s.value, 0)) * -45)
const rulers = [1, 1, 1, d, d]
const size = 118
const tiles = computed(
  () =>
    [
      [0, 0, 1, 1, '1', 'ac'],
      [1, 0, d, 1, 'd', 'ae·d'],
      [0, 1, 1, d, 'd', 'bc·d'],
      [1, 1, d, d, s.value < 3.5 ? 'd²' : '2', '2be'],
    ] as const,
)
const transform = computed(() => reveal(s.value, 6))
const u = computed(() => [105, -105 * transform.value])
const v = computed(() => [210 * transform.value, -105])
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g v-if="s < 2.98" :opacity="1 - reveal(s, 2, 0.85)">
      <g :transform="'translate(' + (182 - 119 * reveal(s, 1)) + ' 320) scale(' + (1 - 0.66 * reveal(s, 1)) + ')'">
        <rect
          x="0"
          y="-205"
          width="205"
          height="205"
          rx="3"
          stroke="var(--muted)"
          stroke-width="2"
          fill="#162f46"
          :opacity="1 - reveal(s, 1)"
        />
        <path d="M0 0 H205" stroke="var(--mint)" stroke-width="8" />
        <text x="102" y="33" class="mint" :opacity="1 - reveal(s, 1)">1</text>
        <g :transform="'rotate(' + a + ') translate(0 ' + -56 * reveal(s, 0) + ')'">
          <path d="M0 0 H290" stroke="var(--sun)" stroke-width="8" />
          <text x="144" y="-26" class="sun" :opacity="1 - reveal(s, 1)">d = √2</text>
        </g>
        <path d="M205 -205 A290 290 0 0 1 290 0" class="guide" :opacity="reveal(s, 0) * (1 - reveal(s, 1))" />
      </g>
      <g :opacity="reveal(s, 1)">
        <text x="217" y="300" class="sun" :opacity="reveal(s, 1.65, 0.35)">d = √2</text>
        <text x="148" y="327" class="mint" :opacity="reveal(s, 1.65, 0.35)">1</text>
        <g
          v-for="(len, i) in rulers"
          :key="i"
          :transform="
            'translate(' +
            (63 + 81 * rulers.slice(0, i).reduce((a, b) => a + b, 0)) +
            ' ' +
            (177 + 90 * (1 - reveal(s, 1 + i * 0.12, 0.5))) +
            ')'
          "
        >
          <rect :width="81 * len - 4" height="26" rx="4" :fill="i < 3 ? 'var(--mint)' : 'var(--sun)'" />
          <text :x="40 * len" y="-27">{{ i < 3 ? '1' : 'd' }}</text>
        </g>
      </g>
      <text x="300" y="424" class="large">{{ s < 1.5 ? '1² + 1² = d²' : '(3, 2)  ↔  3 + 2√2' }}</text>
    </g>
    <g v-else-if="s < 6" :opacity="1 - reveal(s, 5.4, 0.6)">
      <text x="300" y="46" class="large">{{ s < 4.5 ? '(1 + d)²' : '(a + bd)(c + ed)' }}</text>
      <g
        v-for="([x, y, w, h, label, symbol], i) in tiles"
        :key="i"
        :transform="'translate(' + (150 + x * (size + 14)) + ' ' + (90 + y * (size + 14)) + ')'"
      >
        <rect
          rx="7"
          :width="w * size"
          :height="h * size"
          :fill="i === 0 || i === 3 ? 'var(--mint)' : 'var(--sun)'"
          :fill-opacity="i === 3 ? 0.28 + 0.62 * reveal(s, 3) : 0.82"
        />
        <text
          class="large dark"
          :x="(w * size) / 2"
          :y="(h * size) / 2"
          :style="i === 3 && s < 3.5 ? { fill: 'white' } : {}"
        >
          {{ s < 4.5 ? label : symbol }}
        </text>
      </g>
      <text x="300" y="445" class="sun">
        {{ s < 3.5 ? '1 + d + d + d²' : s < 4.5 ? '3 + 2d' : '(ac + 2be, ae + bc)' }}
      </text>
    </g>
    <g v-else>
      <text x="300" y="54" class="large">
        {{ s < 6.5 ? '(1, 0)   (0, 1)' : s < 7.5 ? '(1, 1)   (2, 1)' : '(1 + √2)(1 − √2)' }}
      </text>
      <g transform="translate(121 363)">
        <path
          v-for="i in 4"
          :key="i"
          :d="'M' + (i - 1) * 105 + ' -250 V47' + (i < 4 ? ' M-42 ' + (i - 1) * -105 + ' H369' : '')"
          class="guide"
        />
        <path d="M0 -243V36M-36 0H375" class="line" />
        <polygon
          :points="'0,0 ' + u.join(',') + ' ' + (u[0] + v[0]) + ',' + (u[1] + v[1]) + ' ' + v.join(',')"
          fill="var(--iris)"
          fill-opacity=".26"
          stroke="var(--iris)"
          stroke-width="2"
        />
        <path :d="'M0 0L' + u.join(' ')" stroke="var(--mint)" stroke-width="6" />
        <circle :cx="u[0]" :cy="u[1]" r="9" class="mint" />
        <path :d="'M0 0L' + v.join(' ')" stroke="var(--sun)" stroke-width="6" />
        <circle :cx="v[0]" :cy="v[1]" r="9" class="sun" />
        <text :x="u[0]" :y="u[1] + 30" class="mint halo">{{ s < 6.5 ? '1' : '1 + d' }}</text>
        <text :x="v[0]" :y="v[1] - 32" class="sun halo">{{ s < 6.5 ? 'd' : '2 + d' }}</text>
      </g>
      <text x="300" y="447" class="large iris">
        det = {{ transform === 0 ? '1' : transform === 1 ? '−1' : (1 - 2 * transform ** 2).toFixed(2) }}
      </text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

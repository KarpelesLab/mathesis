<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ tiles: 0, turns: 3, ruler: 6 }[p.lesson] ?? 0))
const colours = ['var(--mint)', 'var(--sun)', 'var(--iris)', 'var(--rose)']
const tiles = [
  [0, 0, 19, 0],
  [19, 0, 19, 0],
  [38, 0, 5, 1],
  [38, 5, 5, 1],
  [38, 10, 5, 1],
  [38, 15, 4, 2],
  ...[15, 16, 17, 18].map((y) => [42, y, 1, 3]),
]
const focus = computed(() => reveal(s.value, 2) * (1 - reveal(s.value, 3)))
const rewind = computed(() => reveal(s.value, 3))
const line = (x: number) => 60 + (x - 2) * 960
const target = line(43 / 19)
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <pattern id="banner" width="11" height="11" patternUnits="userSpaceOnUse" x="63.5" y="152">
        <rect width="10" height="10" rx="1" fill="#244058" />
      </pattern>
    </defs>
    <g v-if="s < 6" :opacity="1 - reveal(s, 5.24, 0.42)">
      <text x="300" y="50" class="large">
        {{
          s < 0.5
            ? '86 / 38 = 43 / 19'
            : s < 1.5
              ? '43 = 2 × 19 + 5'
              : s < 2.5
                ? '19 = 3 × 5 + 4'
                : s < 3.5
                  ? '5 = 1 × 4 + 1'
                  : s < 4.5
                    ? '5 / 19 ↔ 19 / 5'
                    : '43 / 19'
        }}
      </text>
      <g :transform="'translate(0 ' + -47 * rewind + ')'">
        <rect x="63.5" y="152" height="209" width="473" fill="url(#banner)" stroke="var(--muted)" />
        <text x="300" y="113" :opacity="1 - rewind">43</text>
        <text x="31" y="256">19</text>
        <g
          v-for="([x, y, w, c], i) in tiles"
          :key="i"
          :transform="'translate(' + (63.5 + x * 11) + ' ' + (152 + y * 11) + ')'"
          :opacity="reveal(s, Math.min(3, c + 1) - 0.96 + (i % 2) * 0.22, 0.68)"
        >
          <rect
            :width="w * 11"
            :height="w * 11"
            rx="3"
            :fill="colours[c]"
            fill-opacity=".76"
            stroke="var(--ink)"
            stroke-width="2"
          />
          <text v-if="c < 3" :x="w * 5.5" :y="w * 5.5" class="dark">{{ w }}</text>
        </g>
        <g :opacity="focus">
          <path d="M481 317 324 213M481 361 324 349" class="line" />
          <rect x="128" y="192" width="212" height="173" rx="7" fill="var(--ink)" />
          <rect x="135" y="198" width="160" height="160" rx="7" fill="var(--iris)" />
          <text x="215" y="278" class="large dark">4 × 4</text>
          <rect
            v-for="i in 4"
            :key="i"
            x="298"
            :y="158 + 40 * i"
            width="38"
            height="38"
            rx="5"
            fill="var(--rose)"
          />
        </g>
        <rect
          x="482"
          y="153"
          width="54"
          height="208"
          rx="6"
          stroke="var(--sun)"
          stroke-width="4"
          :opacity="reveal(s, 3) * (1 - reveal(s, 4))"
        />
      </g>
      <g
        v-for="(v, i) in [2, 3, 1, 4]"
        :key="i"
        :transform="'translate(' + (162 + 92 * i) + ' ' + (430 - 58 * rewind) + ')'"
        :opacity="reveal(s, (i < 2 ? i : 2) + 0.36, 0.58)"
      >
        <rect x="-32" y="-25" width="64" height="50" rx="8" :fill="colours[i]" />
        <text class="large dark">{{ v }}</text>
      </g>
      <text x="300" y="450" class="mint" :opacity="rewind">
        {{ s < 4.5 ? '5 / 19 = 1 / (3 + 4/5)' : '4 → 5/4 → 19/5 → 43/19' }}
      </text>
    </g>
    <g v-if="s > 5" :opacity="reveal(s, 5.44, 0.44)">
      <text x="300" y="53" class="large sun">43 / 19</text>
      <path :d="'M' + target + ' 91V394'" stroke="var(--sun)" stroke-width="3" stroke-dasharray="6 7" />
      <g
        v-for="(d, j) in [2, 3, 4]"
        :key="d"
        :transform="'translate(0 ' + (136 + j * 107) + ')'"
        :opacity="d === 4 ? reveal(s, 6) : 1"
      >
        <path d="M60 0H540" class="line" />
        <text x="30" class="small">÷{{ d }}</text>
        <g v-for="i in Math.floor(d / 2) + 1" :key="i" :transform="'translate(' + line(2 + (i - 1) / d) + ' 0)'">
          <path d="M0 -15v30" stroke="var(--mint)" stroke-width="3" />
          <text y="42">{{ 2 * d + i - 1 }}/{{ d }}</text>
        </g>
        <line
          v-if="d !== 2"
          :x1="target"
          :x2="line(2 + 1 / d)"
          stroke-width="12"
          :stroke="d === 4 ? 'var(--mint)' : 'var(--rose)'"
        />
        <circle :cx="target" r="6" fill="var(--sun)" />
      </g>
      <text v-if="s < 7.5" x="300" y="449" class="large">{{ s < 6.5 ? '+ 4/57' : '− 1/76' }}</text>
      <text v-else x="300" y="453" class="mint">2 &lt; 9/4 &lt; 7/3 &lt; 5/2</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ halves: 0, tenths: 3, floats: 6 }[p.lesson] ?? 0))
const fold = computed(() => {
  const phase = p.time % 6
  const angle = (reveal(phase, 0.55, 1.6) - reveal(phase, 3.1, 1.6)) * Math.PI * (1 - reveal(s.value, 0, 0.3))
  return [300 + 240 * Math.cos(angle), -111 * Math.sin(angle)]
})
const top = computed(() => 209 - 134 * reveal(s.value, 0))
const rows = [0.1, 0.2, 0.4, 0.8, 0.6, 0.2]
const y = (i: number) => 68 + i * 61
const mark = (i: number) => 92 + rows[i] * 368
const point = computed(() => (p.lang === 'fr' ? ',' : '.'))
const zoom = computed(() => reveal(s.value, 6))
const wide = computed(() => reveal(s.value, 7))
const gridX = (i: number) => 60 + 60 * i + (i === 4 ? -260 : i === 5 ? 200 : 0) * zoom.value
const digs = '110011001100110011001100'
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="ribbon" x1=".1" y1="0" x2=".2" y2="1">
        <stop stop-color="#9bf4e4" />
        <stop offset="1" stop-color="#35b6b4" />
      </linearGradient>
      <linearGradient id="crease" x2="1" y2="0">
        <stop stop-color="#8ee1dc" />
        <stop offset=".16" stop-color="#399bb2" />
        <stop offset="1" stop-color="#517fb3" />
      </linearGradient>
    </defs>
    <g v-if="s < 4" :opacity="1 - reveal(s, 3.32, 0.26)">
      <g
        v-for="j in s > 0 ? [0, 1, 2] : [0]"
        :key="j"
        :transform="'translate(0 ' + (top + j * 123) + ')'"
        :opacity="j === 0 ? 1 : reveal(s, 0.16 + j * 0.18, 0.48)"
      >
        <rect x="60" y="0" :width="j === 0 ? 240 : 480" height="60" fill="url(#ribbon)" rx="4" />
        <path
          v-if="j === 0"
          :d="'M300 0L' + fold[0] + ' ' + fold[1] + 'v60L300 60Z'"
          :fill="fold[0] < 300 ? 'url(#crease)' : 'url(#ribbon)'"
        />
        <g v-if="j > 0">
          <rect
            x="60"
            width="120"
            height="60"
            rx="4"
            fill="var(--sun)"
            :opacity="reveal(s, 1, 0.5) * (1 - reveal(s, 2, 0.45))"
          />
          <rect
            v-if="j === 2"
            x="180"
            width="60"
            height="60"
            rx="4"
            fill="var(--iris)"
            :opacity="reveal(s, 1.46, 0.54) * (1 - reveal(s, 2, 0.45))"
          />
        </g>
        <g
          v-for="n in 2 ** (j + 1) - 1"
          :key="n"
          :transform="'translate(' + (60 + (480 * n) / 2 ** (j + 1)) + ' 0)'"
        >
          <path d="M0 -10v80" stroke="#102c43" stroke-width="3" />
          <path d="M0 -10v80" stroke="#d5fcf8" stroke-width="1.5" stroke-dasharray="4 5" />
        </g>
        <text :x="60 + 480 / 2 ** (j + 1)" y="90">1/{{ 2 ** (j + 1) }}</text>
        <text
          :x="j === 0 ? 180 : j === 1 ? 120 : 210"
          y="30"
          class="dark large"
          :opacity="reveal(s, 1, 0.6) * (1 - reveal(s, 2, 0.4))"
        >
          {{ j === 0 ? 0 : 1 }}
        </text>
      </g>
      <g :opacity="1 - reveal(s, 0, 0.48)">
        <text x="60" y="298">0</text>
        <text x="540" y="298">1</text>
      </g>
      <text x="300" y="455" :opacity="reveal(s, 1) * (1 - reveal(s, 2, 0.35))" class="large">
        0{{ point }}011₂ = 3/8
      </text>
      <g :opacity="reveal(s, 2.22, 0.74)">
        <path d="M108 62V389" stroke="var(--sun)" stroke-width="5" />
        <circle
          v-for="i in 3"
          :key="i"
          cx="108"
          :cy="105 + (i - 1) * 123"
          r="8"
          stroke="var(--ink)"
          stroke-width="3"
          fill="var(--sun)"
        />
        <text x="108" y="37" class="sun">1/10</text>
        <text x="300" y="455" class="mint">0 &lt; 1/10 &lt; 1/8</text>
      </g>
    </g>
    <g v-if="s > 3 && s < 6" :opacity="1 - reveal(s, 5.33, 0.28)">
      <g v-for="(n, i) in rows" :key="i" :opacity="reveal(s, 3.35 + i * 0.095, 0.16)">
        <path
          v-if="i < 5"
          :d="
            'M' +
            (92 + (n < 0.5 ? 0 : 184)) +
            ' ' +
            (y(i) + 13) +
            'l' +
            (n < 0.5 ? 0 : -184) +
            ' 35h368l' +
            (n < 0.5 ? -184 : 0) +
            ' -35Z'
          "
          fill="#244862"
          stroke="#457798"
        />
        <rect x="92" :y="y(i) - 13" width="368" height="26" rx="5" fill="#22495f" />
        <rect :x="92 + (n < 0.5 ? 0 : 184)" :y="y(i) - 13" width="184" height="26" rx="5" fill="url(#ribbon)" />
        <path :d="'M276 ' + (y(i) - 17) + 'v34'" class="guide" />
        <line
          v-if="i < 5"
          :x1="mark(i)"
          :x2="mark(i + 1)"
          :y1="y(i)"
          :y2="y(i + 1)"
          stroke="var(--sun)"
          stroke-width="3"
        />
        <circle :cx="mark(i)" :cy="y(i)" r="9" stroke="var(--ink)" stroke-width="2.5" fill="var(--sun)" />
        <text x="48" :y="y(i)" :class="i === 1 || i === 5 ? 'sun' : 'small'">0{{ point }}{{ 10 * n }}</text>
        <text x="505" :y="y(i)" :class="i === 5 ? 'small' : 'large'">{{ i === 5 ? '…' : Math.floor(n * 2) }}</text>
      </g>
      <g :opacity="reveal(s, 4)">
        <path d="M530 129q65 125 0 244l1 -16m-1 16 13 -9" stroke="var(--sun)" stroke-width="3" />
        <path d="M479 102h51v238H479Z" stroke="var(--mint)" stroke-width="2" />
        <text x="300" y="448" class="large">
          0{{ point }}0
          <tspan class="mint">0011</tspan>
          <tspan class="sun">0011</tspan>
          …
        </text>
      </g>
    </g>
    <g v-if="s > 5" :opacity="reveal(s, 5.45, 0.36)">
      <text x="300" y="46" class="large">
        {{
          s < 6.5
            ? '0' + point + '000110011…₂'
            : (wide < 0.5 ? '4' : '24') + (p.lang === 'ja' ? ' ビット' : ' bits')
        }}
      </text>
      <g
        v-for="(bit, i) in digs.slice(0, wide > 0.8 ? 24 : 4)"
        :key="i"
        :transform="'translate(' + (212 + 57 * i + (53 + 21.6 * i - 212 - 57 * i) * wide) + ' 119)'"
        :opacity="i < 4 ? 1 : reveal(wide, 0.82 + i * 0.006, 0.024)"
      >
        <rect
          :x="-22 + 12 * wide"
          :width="44 - 24 * wide"
          height="54"
          y="-27"
          rx="5"
          :fill="i < 4 ? 'var(--mint)' : 'var(--iris)'"
        />
        <text class="dark" :style="{ fontSize: 29 - 10 * wide + 'px' }">
          {{ zoom > 0.5 && (wide > 0.8 ? i === 23 : i === 3) ? 1 : bit }}
        </text>
      </g>
      <g :opacity="1 - zoom">
        <text x="241" y="130" class="large">{{ point }}</text>
        <text x="476" y="119">× 2⁻⁴</text>
      </g>
      <path d="M40 300H560" class="line" />
      <g
        v-for="i in [0, 1, 2, 3, 4, 5, 6, 7, 8]"
        :key="i"
        :transform="'translate(' + gridX(i) + ' 300)'"
        :opacity="i === 4 || i === 5 ? 1 : 1 - reveal(zoom, 0, 0.2)"
      >
        <path d="M0 -16v32" stroke="var(--mint)" stroke-width="3" />
        <g v-if="zoom < 0.25">
          <text y="38" class="small">{{ 8 + i }}</text>
          <path d="M-18 52H18" class="line" />
          <text y="66" class="small">128</text>
        </g>
      </g>
      <g :transform="'translate(' + (348 + 108 * zoom) + ' 0)'">
        <path d="M0 249V320" stroke="var(--sun)" stroke-width="4" />
        <circle cy="300" r="8" fill="var(--sun)" />
        <text y="218" class="sun large">1/10</text>
      </g>
      <text x="300" y="424" class="mint" :opacity="1 - zoom">1/16 + k × 1/128</text>
      <g :opacity="reveal(zoom, 0.65, 0.35)">
        <path d="M456 276H560l-10 -8m10 8 -10 8" stroke="var(--rose)" stroke-width="3" />
        <text x="117" y="358">{{ wide < 0.5 ? '12/128' : '13 421 772 / 2²⁷' }}</text>
        <text x="482" y="358" class="mint">{{ wide < 0.5 ? '13/128' : '13 421 773 / 2²⁷' }}</text>
        <text x="300" y="433" class="rose">+ {{ wide < 0.5 ? '1/640' : '1/671 088 640' }}</text>
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

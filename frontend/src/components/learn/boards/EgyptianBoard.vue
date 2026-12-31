<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ loaves: 0, greedy: 3, shortest: 6 }[p.lesson] ?? 0))
const serve = computed(() => reveal(s.value, 0))
const whole = computed(() => reveal(s.value, 1))
const fine = computed(() => reveal(s.value, 4))
const split = computed(() => reveal(s.value, 5))
const ruler = computed(() => {
  const tiny = fine.value - split.value
  const count = 3 + 24 * tiny
  const used = (26 / 27) * tiny + (2 / 3) * split.value
  return { count, used }
})
const candidates = [4, 5, 6]
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="loaf" x2=".15" y2="1">
        <stop stop-color="#b5692c" />
        <stop offset=".26" stop-color="#ffcd69" />
        <stop offset=".75" stop-color="#ee9849" />
        <stop offset="1" stop-color="#9e5027" />
      </linearGradient>
      <g id="bread">
        <rect x="0" y="-58" width="456" height="116" rx="52" fill="#663b29" />
        <rect x="0" y="-65" width="456" height="116" rx="52" fill="url(#loaf)" />
        <path
          v-for="i in 6"
          :key="i"
          :transform="'translate(' + (76 * i - 38) + ' 0)'"
          d="M-14 17Q-14 -38 20 -49Q21 -4 -14 17Z"
          fill="#ffe6a5"
          opacity=".8"
        />
      </g>
    </defs>
    <g v-if="s < 3" :opacity="1 - reveal(s, 2.34, 0.35)">
      <text x="300" y="48" class="large">{{ s < 0.5 ? '1 / 6' : s < 1.5 ? '5 / 6' : '17 / 6' }}</text>
      <use
        v-for="i in [0, 1]"
        :key="i"
        href="#bread"
        :transform="'translate(72 ' + (125 + 112 * i) + ') scale(1 .75)'"
        :opacity="whole"
      />
      <g :transform="'translate(72 ' + (224 + 125 * whole) + ') scale(1 ' + (1 - 0.25 * whole) + ')'">
        <use href="#bread" />
        <path
          v-for="i in 5"
          :key="i"
          :d="'M' + 76 * i + ' -67v135'"
          stroke="var(--ink)"
          stroke-width="5"
          :opacity="i === 3 || i === 5 ? 1 : 1 - 0.68 * serve"
        />
        <rect
          :x="76 + 304 * serve"
          y="-70"
          :width="380 - 304 * serve"
          height="142"
          fill="var(--ink)"
          opacity=".8"
        />
        <path :d="'M0 77v13H' + (76 + 152 * serve) + 'V77'" stroke="var(--mint)" stroke-width="4" />
        <text :x="38 + 76 * serve" y="132" class="mint large">{{ s < 0.5 ? '1/6' : '1/2' }}</text>
        <g :opacity="serve">
          <path d="M236 77v13H380V77" stroke="var(--iris)" stroke-width="4" />
          <text x="308" y="132" class="iris large">1/3</text>
        </g>
      </g>
    </g>
    <g v-if="s > 2 && s < 7" :opacity="reveal(s, 2.46, 0.45) * (1 - reveal(s, 6.31, 0.33))">
      <text x="300" y="48" class="large">4 / 13</text>
      <rect x="66" y="106" width="468" height="66" rx="8" fill="#25445a" />
      <rect x="66" y="106" width="144" height="66" fill="var(--sun)" />
      <rect x="66" y="106" width="117" height="66" fill="var(--mint)" />
      <path
        v-for="i in 51"
        :key="i"
        :d="'M' + (66 + i * 9) + ' 106v' + (i % 4 ? 16 : 66)"
        stroke="#15263c"
        stroke-width="2"
      />
      <text x="126" y="205" class="mint">1/4</text>
      <g :opacity="1 - reveal(s, 3)">
        <path d="M222 93V202" stroke="var(--rose)" stroke-width="4" />
        <text x="222" y="240" class="rose">1/3</text>
        <text x="300" y="361" class="large">13 / 4 → 4</text>
      </g>
      <g :opacity="reveal(s, 3)">
        <path d="M183 172 66 315M210 172 534 315" stroke="#7a97b3" stroke-width="2" />
        <text x="267" y="260" class="sun halo">{{ s < 4.5 || s > 5.5 ? '3 / 52' : '27 / 468' }}</text>
        <rect x="66" y="315" width="468" height="68" rx="6" fill="var(--sun)" />
        <rect x="66" y="315" :width="468 * ruler.used" height="68" rx="5" fill="var(--iris)" />
        <path
          v-for="i in Math.floor(ruler.count) - 1"
          :key="i"
          :d="'M' + (66 + (468 * i) / ruler.count) + ' 315v68'"
          stroke="#15263c"
          stroke-width="2"
        />
        <text x="300" y="438" class="large">
          {{ s < 4.5 ? '52 / 3 → 18' : s < 5.5 ? '1/18 + 1/468' : '1/26 + 1/52' }}
        </text>
      </g>
    </g>
    <g v-if="s > 6" :opacity="reveal(s, 6.44, 0.41)">
      <text x="300" y="48" class="large">2/13 &lt; 1/n &lt; 4/13</text>
      <path d="M294 99V402" class="guide" />
      <text x="294" y="435">2/13</text>
      <path d="M510 99V402" class="guide" />
      <text x="510" y="435">4/13</text>
      <g v-for="(d, i) in candidates" :key="d" :transform="'translate(78 ' + (131 + 102 * i) + ')'">
        <rect width="432" height="57" rx="9" fill="var(--sun)" />
        <rect :width="1404 / d" height="57" rx="9" fill="var(--mint)" />
        <text x="115" y="28" class="dark">1/{{ d }}</text>
        <text :x="216 + 702 / d" y="28" class="dark" :opacity="reveal(s, 7)">
          {{ ['3/52', '7/65', '11/78'][i] }}
        </text>
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

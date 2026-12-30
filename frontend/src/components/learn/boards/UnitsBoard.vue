<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ length: 0, speed: 3, area: 6 }[p.lesson] ?? 0))
const modelWidth = computed(() => 480 * (1 - 4 / 254))
const k = computed(() => reveal(s.value, 3))
const t = computed(() => (p.reduced ? 0.5 : (p.time / 10) % 1))
const parallax = computed(() => (p.reduced ? 0.33 : p.time % 1))
const metric = computed(() => (p.lang === 'fr' ? '25,4 cm' : '25.4 cm'))
const zoom = computed(() => reveal(s.value, 7))
const force = computed(() => reveal(s.value, 6))
const size = computed(() => 32 + 190 * zoom.value)
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="coach" x2="0" y2="1">
        <stop stop-color="#f1f8ff" />
        <stop offset=".25" stop-color="#b7d9e9" />
        <stop offset="1" stop-color="#6394b9" />
      </linearGradient>
      <linearGradient id="glass" x2=".5" y2="1">
        <stop stop-color="#25728a" />
        <stop offset="1" stop-color="#173750" />
      </linearGradient>
      <g id="railcar">
        <rect x="40" y="74" width="400" height="24" rx="8" fill="#293f52" />
        <g v-for="x in [50, 95, 385, 430]" :key="x">
          <circle :cx="x" cy="99" r="15" fill="#304e65" stroke="#809db8" stroke-width="3" />
          <circle :cx="x" cy="99" r="5" fill="#93c2da" />
        </g>
        <rect x="2" width="476" height="87" rx="12" fill="url(#coach)" />
        <path d="M2 58H478" stroke="#00868e" stroke-width="17" />
        <path d="M2 70H478" stroke="#e2edf9" stroke-width="2" />
        <g v-for="x in [30, 398]" :key="x">
          <rect :x="x" y="8" width="52" height="78" rx="4" fill="#427696" />
          <path :d="'M' + (x + 26) + ' 8v78'" stroke="#152c48" />
          <rect v-for="j in [5, 31]" :key="j" :x="x + j" y="15" width="16" height="28" rx="3" fill="url(#glass)" />
        </g>
        <rect v-for="i in 8" :key="i" :x="61 + i * 36" y="13" width="30" height="31" rx="5" fill="url(#glass)" />
      </g>
      <pattern id="floorGrid" width="3.2" height="3.2" patternUnits="userSpaceOnUse">
        <path d="M0 3.2V0H3.2" stroke="#5a8ba7" stroke-width=".8" />
      </pattern>
    </defs>
    <g v-if="s < 3" :opacity="1 - reveal(s, 2.32, 0.34)">
      <g
        :transform="'translate(60 ' + (110 + 39 * reveal(s, 1)) + ') scale(' + (1 - (4 / 254) * reveal(s, 1)) + ')'"
      >
        <use href="#railcar" />
        <path d="M0 -10v-14H480v14" class="line" />
        <text x="240" y="-52" class="large">{{ s < 1.5 ? '25 m' : '25 cm' }}</text>
      </g>
      <g :opacity="1 - reveal(s, 0, 0.55)">
        <path d="M60 286H540" class="guide" />
        <use href="#railcar" transform="translate(240 338) scale(.25)" />
        <ellipse cx="300" cy="352" rx="91" ry="44" stroke="var(--mint)" stroke-width="3" />
        <path d="M375 378l46 37" stroke="var(--mint)" stroke-width="9" />
        <text x="446" y="359" class="mint">×25</text>
        <text x="300" y="443" class="sun">25 cm</text>
      </g>
      <g :opacity="reveal(s, 0.3, 0.68) * (1 - reveal(s, 1, 0.6))">
        <path d="M60 254H540" stroke="var(--sun)" stroke-width="3" />
        <path
          v-for="i in 26"
          :key="i"
          :d="'M' + (60 + (i - 1) * 19.2) + ' 242v24'"
          stroke="var(--sun)"
          stroke-width="2"
        />
        <path d="M60 272v87M79.2 272 540 359" stroke="#567a95" stroke-width="2" />
        <rect x="60" y="359" width="480" height="33" rx="3" fill="var(--mint)" />
        <path
          v-for="i in 101"
          :key="i"
          :d="'M' + (60 + 4.8 * (i - 1)) + ' 359v' + ((i - 1) % 10 ? 12 : 24)"
          stroke="#173047"
          stroke-width="2"
        />
        <text x="300" y="443" class="mint">1 m = 100 cm</text>
      </g>
      <g :opacity="reveal(s, 1.46, 0.54)">
        <rect x="60" y="265" width="480" height="21" rx="3" fill="var(--sun)" />
        <path :d="'M' + (60 + modelWidth) + ' 246v63M540 246v63'" stroke="var(--rose)" stroke-width="3" />
        <path d="M532 311 388 377M540 311 552 377" class="line" />
        <path d="M388 399V385H552V399" stroke="var(--rose)" stroke-width="3" />
        <text x="470" y="427" class="rose">4 mm</text>
        <text x="235" y="353" class="sun">10 in = {{ metric }}</text>
      </g>
    </g>
    <g v-if="s > 2 && s < 5" :opacity="reveal(s, 2.48, 0.44) * (1 - reveal(s, 4.32, 0.32))">
      <text x="300" y="61" class="large">{{ s < 3.5 ? '90 km / 1 h' : '1 500 m / 1 min' }}</text>
      <path d="M43 262 111 144 170 192 267 101 351 222 407 151 503 252 527 211 557 262Z" fill="#224564" />
      <path d="M44 262Q135 140 297 231Q370 152 555 262Z" fill="#367776" />
      <use
        href="#railcar"
        :transform="
          'translate(' +
          (60 + (480 - 60 - 60 * k) * t) +
          ' ' +
          (249 - 15 * k) +
          ') scale(' +
          (0.125 + 0.125 * k) +
          ')'
        "
      />
      <path d="M60 267H540" class="line" />
      <rect x="60" y="322" width="480" height="40" rx="3" fill="#244762" />
      <rect x="60" y="322" :width="480 * t" height="40" fill="var(--mint)" />
      <path
        v-for="j in 61"
        :key="j"
        :d="'M' + (52 + j * 8) + ' 322v' + ((j - 1) % 10 ? 17 : 40)"
        stroke="var(--ink)"
        stroke-width="2"
      />
      <text x="60" y="389" class="small">0</text>
      <text x="540" y="389" class="small">{{ s < 3.5 ? '60 min' : '60 s' }}</text>
      <text x="300" y="433" class="sun large">{{ s < 3.5 ? '1 min → 1 500 m' : '1 s → 25 m' }}</text>
    </g>
    <g v-if="s > 4 && s < 6" :opacity="reveal(s, 4.5, 0.5) * (1 - reveal(s, 5.28, 0.39))">
      <text x="300" y="55" class="large">90 km/h = 25 m/s</text>
      <path d="M0 354H600" class="line" />
      <g :transform="'translate(' + (300 + 400 * parallax) + ' 259) scale(.833333)'">
        <use v-for="i in [-2, -1, 0]" :key="i" href="#railcar" :x="480 * i" />
      </g>
      <path d="M300 160V386" stroke="var(--sun)" stroke-width="7" />
      <circle cx="300" cy="159" r="58" fill="var(--ink)" stroke="var(--sun)" stroke-width="4" />
      <path
        d="M300 159v-47"
        :transform="'rotate(' + 360 * parallax + ' 300 159)'"
        stroke="var(--mint)"
        stroke-width="5"
      />
      <text x="300" y="442">1 s ↔ 25 m</text>
    </g>
    <g v-if="s > 5" :opacity="reveal(s, 5.44, 0.5)">
      <text x="300" y="47" class="large">{{ s < 6.5 ? '1 m²' : s < 7.5 ? '100 cm²' : '1 N / 100 cm²' }}</text>
      <g transform="translate(300,251) rotate(15)">
        <g :opacity="1 - zoom">
          <rect x="-160" y="-160" width="320" height="320" fill="#183853" />
          <rect
            x="-160"
            y="-160"
            width="320"
            height="320"
            fill="url(#floorGrid)"
            stroke="var(--mint)"
            stroke-width="2"
          />
          <path
            v-for="i in 9"
            :key="i"
            :d="'M-160 ' + (-160 + 32 * i) + 'h320M' + (-160 + 32 * i) + ' -160v320'"
            stroke="#99d4da"
            stroke-width="1.25"
          />
        </g>
        <g
          :opacity="force"
          :transform="'translate(' + (-size / 2 - 16 * (1 - zoom)) + ' ' + (-size / 2 - 16 * (1 - zoom)) + ')'"
        >
          <rect :width="size" :height="size" fill="var(--sun)" />
          <path
            v-for="i in 9"
            :key="i"
            :d="'M0 ' + (size * i) / 10 + 'h' + size + 'M' + (size * i) / 10 + ' 0v' + size"
            stroke="#a57146"
            stroke-width="1.4"
          />
        </g>
      </g>
      <g :opacity="zoom">
        <circle cx="300" cy="251" r="64" fill="#16364b" stroke="var(--sun)" stroke-width="4" />
        <path d="M300 209v83l-20 -23m20 23 20 -23" stroke="var(--mint)" stroke-width="6" />
      </g>
      <text x="300" y="466" class="mint">
        {{ s < 6.5 ? '100 × 100 = 10 000' : s < 7.5 ? '10 cm × 10 cm' : '100 Pa' }}
      </text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

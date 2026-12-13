<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()

const stage = computed(() => position(p) + ({ balance: 0, square: 3, quadratic: 6 }[p.lesson] ?? 0))
const scene = computed(() => {
  const s = stage.value,
    remove = reveal(s, 0),
    pair = reveal(s, 1),
    change = reveal(s, 2),
    wrap = reveal(s, 3),
    corner = reveal(s, 4)
  const turn = reveal(s, 5),
    mirror = reveal(s, 6),
    rise = reveal(s, 7)
  const y = 336 - 196 * rise
  return { remove, pair, change, wrap, corner, turn, mirror, rise, y }
})
const parabola = computed(() =>
  Array.from({ length: 171 }, (_, i) => {
    const u = (i - 85) / 10
    return [300 + 29 * u, 336 - 4 * u * u * scene.value.rise].join(',')
  }).join(' '),
)
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="brass" x2=".85" y2=".4">
        <stop stop-color="#ba7340" />
        <stop offset=".45" stop-color="#ffe894" />
        <stop offset="1" stop-color="#d7924a" />
      </linearGradient>
      <pattern id="tiles" width="38" height="38" patternUnits="userSpaceOnUse">
        <path d="M0 38V0H38" stroke="#12253b" stroke-width="2" />
      </pattern>
      <g id="weight">
        <path d="M-14 0L-10 -22Q0 -26 10 -22L14 0Z" fill="url(#brass)" />
        <circle cy="-27" r="5" stroke="#efc972" stroke-width="3" />
      </g>
    </defs>
    <g :opacity="1 - scene.change">
      <path d="M225 395H375M300 158V388M135 177H465" stroke="url(#brass)" stroke-width="12" />
      <path d="M300 166L263 390H337Z" fill="#254559" stroke="#9cb8c6" stroke-width="2" />
      <circle cx="300" cy="177" r="18" fill="url(#brass)" />
      <text x="300" y="176" class="dark">=</text>
      <g v-for="cx in [135, 465]" :key="cx">
        <path :d="'M' + (cx - 108) + ' 328l108 -151 108 151'" class="line" />
        <path :d="'M' + (cx - 108) + ' 328q108 60 216 0Z'" fill="url(#brass)" />
        <g :opacity="1 - scene.remove" :transform="'translate(' + cx + ' ' + -scene.remove * 100 + ')'">
          <use v-for="n in 3" :key="n" href="#weight" :x="(n - 2) * 32" y="240" />
        </g>
        <g v-for="j in [-1, 1]" :key="j" :transform="'translate(' + (cx + j * (36 + 14 * scene.pair)) + ' 325)'">
          <g v-if="cx === 135">
            <rect x="-30" y="-67" width="60" height="67" rx="5" fill="#419796" stroke="#88ffec" stroke-width="2" />
            <path d="M-30 -53H30 M-30 -12H30" stroke="#56b9b2" stroke-width="4" />
            <text y="-34">{{ scene.pair > 0.8 ? '4' : 'x' }}</text>
          </g>
          <g v-else>
            <use
              v-for="k in [0, 1, 2, 3]"
              :key="k"
              href="#weight"
              :x="(k % 2) * 32 - 16"
              :y="-38 * Math.floor(k / 2)"
            />
          </g>
          <rect
            x="-35"
            y="-78"
            width="70"
            height="83"
            rx="9"
            stroke="var(--mint)"
            stroke-width="2"
            stroke-dasharray="5 4"
            :opacity="scene.pair"
          />
        </g>
      </g>
      <text x="300" y="79" class="large">
        {{ scene.remove < 0.5 ? '2x + 3 = 11' : scene.pair < 0.5 ? '2x = 8' : 'x = 4' }}
      </text>
    </g>
    <g :opacity="scene.change * (1 - scene.turn)">
      <g transform="translate(116 236)">
        <rect width="152" height="152" fill="#4ec2b9" />
        <rect width="152" height="152" fill="url(#tiles)" />
        <text x="76" y="76" class="halo large">x²</text>
        <rect x="152" width="114" height="152" fill="#f7be79" />
        <rect x="152" width="114" height="152" fill="url(#tiles)" />
        <text x="209" y="76" class="halo">3x</text>
        <g :transform="'translate(' + 266 * (1 - scene.wrap) + ' 0) rotate(' + -90 * scene.wrap + ')'">
          <rect width="114" height="152" fill="#f7be79" />
          <rect width="114" height="152" fill="url(#tiles)" />
          <text transform="translate(57 76)" class="halo">3x</text>
        </g>
        <g :opacity="scene.wrap">
          <rect x="152" y="-114" width="114" height="114" class="guide" />
          <g :transform="'translate(' + 145 * (1 - scene.corner) + ' 0)'" :opacity="scene.corner">
            <rect x="152" y="-114" width="114" height="114" fill="#be96f3" />
            <rect x="152" y="-114" width="114" height="114" fill="url(#tiles)" />
            <text x="209" y="-57" class="halo">9</text>
          </g>
        </g>
        <text x="76" y="183">x</text>
        <text x="209" y="183" class="sun">3</text>
        <text x="-29" y="76">x</text>
        <text x="-29" y="-57" :opacity="scene.wrap" class="sun">3</text>
      </g>
      <text x="300" y="60" class="large">{{ scene.corner > 0.5 ? '(x + 3)² = 49' : 'x² + 6x = 40' }}</text>
    </g>
    <g :opacity="scene.turn" :transform="'translate(0 ' + (scene.mirror - 1) * 22 + ')'">
      <text x="300" y="53" class="large">{{ scene.rise > 0.5 ? '(x + 3)² = 49' : 'x + 3 = ±7' }}</text>
      <g :transform="'translate(300 336)'">
        <path d="M-256 0H256" class="line" />
        <path v-for="i in 17" :key="i" :d="'M' + (i - 9) * 29 + ' -5v10'" class="line" />
        <text y="35">{{ scene.mirror > 0.5 ? '−3' : '0' }}</text>
        <g v-for="d in [-1, 1]" :key="d" :stroke="d === 1 ? 'var(--mint)' : 'var(--sun)'">
          <path :d="'M0 -15h' + d * 203 + 'l' + -d * 10 + ' -7m0 14l' + d * 10 + ' -7'" stroke-width="3" />
          <text :x="d * 101" y="-42" stroke="none" :class="d === 1 ? 'mint' : 'sun'">
            {{ d === 1 ? '+7' : '−7' }}
          </text>
          <text :x="d * 203" y="35" stroke="none">{{ d * 7 - (scene.mirror > 0.5 ? 3 : 0) }}</text>
        </g>
      </g>
      <g :opacity="scene.rise">
        <path d="M300 75V331" class="guide" />
        <polyline :points="parabola" stroke="var(--mint)" stroke-width="4" />
        <line x1="46" x2="554" :y1="scene.y" :y2="scene.y" stroke="var(--iris)" stroke-width="3" />
        <text x="302" :y="scene.y - 23" class="iris halo">49</text>
      </g>
      <g v-for="d in [-1, 1]" :key="d">
        <line :x1="300 + d * 203" :x2="300 + d * 203" :y1="scene.y" y2="336" class="guide" />
        <circle :cx="300 + d * 203" :cy="scene.y" r="8" :fill="d === 1 ? 'var(--mint)' : 'var(--sun)'" />
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

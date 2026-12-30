<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { ease, position, reveal } from './motion'

const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ belts: 0, label: 3, reroute: 6 }[p.lesson] ?? 0))
const t = computed(() => (p.reduced ? 0 : p.time))
const caption = (en: string, fr: string, ja: string) => ({ en, fr, ja })[p.lang]
const colors = ['var(--mint)', 'var(--sun)']
const route = (address: number) => [0, 1, 2, 3].map((i) => (address >> i) & 1)
const parcel = 13
const switches = route(parcel)
const receipt = switches.map((turn, i) => ({ turn, number: parcel >> i, pairs: parcel >> (i + 1) }))
const comparison = [13, 6, 7, 5].map((address) => {
  const turns = route(address)
  const split = turns.findIndex((d, i) => d !== switches[i])
  return {
    address,
    turns,
    shared: split < 0 ? 4 : split,
    distance: split < 0 ? '0' : split === 0 ? '1' : '1/' + (1 << split),
  }
})

function lane(right: number) {
  const destination = right ? 467 : 133
  return {
    destination,
    path: 'M300 158 C300 278 ' + destination + ' 227 ' + destination + ' 347',
    // Move the parcel along the very same cubic as the conveyor.
    point(u: number) {
      const v = 1 - u
      return {
        x: 300 * v * v * (v + 3 * u) + destination * u * u * (3 * v + u),
        y: 158 * v ** 3 + 3 * 278 * v * v * u + 3 * 227 * v * u * u + 347 * u ** 3,
      }
    },
  }
}
const lanes = [lane(0), lane(1)]
const stage = computed(() => ({
  label: reveal(s.value, 2),
  full: reveal(s.value, 3),
  print: reveal(s.value, 4),
  compare: reveal(s.value, 5),
  distance: reveal(s.value, 6),
  change: reveal(s.value, 7),
}))
const belt = computed(() => {
  const cycle = t.value / 3.9
  const phase = cycle % 1
  const change = s.value > 7.5
  const address = change
    ? 5
    : s.value < 0.5
      ? 5
      : s.value < 1.5
        ? 6
        : p.reduced
          ? 13
          : [13, 7, 5, 6][Math.floor(cycle) % 4]
  const direction = change ? 0 : address % 2
  const travel = p.reduced ? 0.83 : ease((phase - 0.07) / 0.75)
  const point = lanes[direction].point(travel)
  // The change of address in the last scene only affects the fourth gate.
  return { ...point, address, direction, opacity: p.reduced ? 1 : 1 - reveal(phase, 0.9, 0.1) }
})
const scan = computed(() => {
  const n = s.value < 3.5 ? 2 : 4
  return p.reduced ? n - 1 : Math.floor(t.value / 1.15) % n
})
function dots(index: number) {
  return Math.floor(index / 2) * 31 + (index % 2) * 12
}
const bitX = (i: number) => 199 + 67 * i
</script>

<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="sorting-paper" x2="0.22" y2="1">
        <stop stop-color="#ffc581" />
        <stop offset="1" stop-color="#d38a47" />
      </linearGradient>
      <linearGradient id="sorting-tray" x2="0" y2="1">
        <stop stop-color="#344f6d" />
        <stop offset="1" stop-color="#19314b" />
      </linearGradient>
      <g id="sorting-box">
        <ellipse rx="39" ry="10" cy="28" fill="#021222" opacity=".5" />
        <path d="M-34 -17L-20 -33H34L22 -17Z" fill="#ffe5b1" />
        <path d="M22 -17L34 -33V12L22 29Z" fill="#b67338" />
        <rect x="-34" y="-17" width="56" height="46" rx="2" fill="url(#sorting-paper)" />
        <path d="M-12 -17L1 -33H14L1 -17V-9H-12Z" fill="#f4bd65" />
        <rect x="-26" y="-9" width="40" height="28" rx="3" fill="#fff8e6" />
        <path d="M26 1V10M29 -3V7M32 -7V2" stroke="#643e25" stroke-width="1.6" />
      </g>
      <g id="sorting-pair">
        <rect x="-8.5" y="-12" width="29" height="24" rx="9" stroke="#78b8ee" stroke-width="1.6" fill="#74c7f926" />
        <circle r="4.7" fill="var(--sky)" />
        <circle cx="12" r="4.7" fill="var(--sky)" />
      </g>
      <g id="sorting-vans">
        <path
          d="M-89 -31H35Q42 -31 42 -24V26H-89Z"
          fill="url(#sorting-tray)"
          stroke="currentColor"
          stroke-width="2"
        />
        <path d="M42 -17H66L83 4V26H42Z" fill="currentColor" />
        <path d="M49 -11H63L75 3H49Z" fill="#142c47" />
        <path d="M82 13H78" stroke="#ffeaba" stroke-width="5" />
        <circle
          v-for="i in [-56, 56]"
          :key="i"
          :cx="i"
          cy="27"
          r="11"
          fill="#0a1526"
          stroke="#8ca6b6"
          stroke-width="4"
        />
      </g>
    </defs>

    <!-- A moving parcel shares the same physical fork in the first and last scene. -->
    <g v-if="stage.label < 1 || stage.change" :opacity="1 - stage.label + stage.change">
      <g v-if="s < 3" transform="translate(300 63)">
        <rect x="-249" y="-39" width="498" height="78" rx="14" stroke="#45647c" fill="#10253c" />
        <g transform="translate(-188 0) scale(.92)">
          <use href="#sorting-box" />
          <text x="-6" y="5" class="dark">{{ belt.address }}</text>
        </g>
        <path d="M-130 -26V26M118 -26V26" class="guide" />
        <g :transform="'translate(' + (-14 - 15.5 * Math.floor(belt.address / 2)) + ' 0)'">
          <use v-for="k in Math.floor(belt.address / 2)" :key="k" href="#sorting-pair" :x="(k - 1) * 31" />
          <g v-if="belt.direction" :transform="'translate(' + dots(belt.address - 1) + ' 0)'">
            <circle r="11" fill="#fed18338" />
            <circle r="6.5" class="sun" />
          </g>
        </g>
        <text x="184" class="large" :class="belt.direction ? 'sun' : 'mint'">→ {{ belt.direction }}</text>
      </g>
      <g v-else transform="translate(300 63)">
        <rect x="-245" y="-42" width="490" height="84" rx="15" fill="#10253c" stroke="#45647c" />
        <g v-for="(n, j) in [13, 5]" :key="n" :transform="'translate(' + (j ? 121 : -121) + ' 0)'">
          <text x="-71" :class="j ? 'mint' : 'small'">{{ n }}</text>
          <g v-for="(digit, i) in route(n).reverse()" :key="i" :transform="'translate(' + (-25 + i * 35) + ' 0)'">
            <rect x="-15" y="-21" width="30" height="42" rx="6" :fill="i === 0 ? colors[digit] : '#294460'" />
            <text :class="i === 0 ? 'dark' : ''">{{ digit }}</text>
          </g>
        </g>
        <text class="large">→</text>
      </g>

      <g v-for="(track, i) in lanes" :key="i">
        <path :d="track.path" stroke-width="80" stroke="#091a2c" transform="translate(0 7)" />
        <path :d="track.path" stroke-width="74" stroke="#456379" />
        <path :d="track.path" stroke-width="63" stroke="#14293f" />
        <path
          :d="track.path"
          stroke-width="51"
          stroke="#334e68"
          stroke-linecap="butt"
          stroke-dasharray="4 11"
          :stroke-dashoffset="-t * 71"
        />
      </g>
      <path
        :d="lanes[belt.direction].path"
        stroke-width="6"
        :stroke="colors[belt.direction]"
        stroke-dasharray="7 15"
        :stroke-dashoffset="-t * 71"
      />
      <g v-for="(track, i) in lanes" :key="i" :transform="'translate(' + track.destination + ' 0)'">
        <g :opacity="belt.direction === i ? 1 : 0.7">
          <rect
            x="-47"
            y="152"
            width="94"
            height="52"
            rx="14"
            :fill="colors[i]"
            fill-opacity=".13"
            :stroke="colors[i]"
            stroke-width="2"
          />
          <text y="179" :class="i ? 'sun' : 'mint'" class="large">{{ i ? '1 →' : '← 0' }}</text>
        </g>
        <g v-if="s < 3" transform="translate(0 418)">
          <path d="M-104 -36H104L91 39H-91Z" fill="url(#sorting-tray)" :stroke="colors[i]" stroke-width="2" />
          <rect
            x="-110"
            y="-46"
            width="220"
            height="17"
            rx="7"
            fill="#253d56"
            :stroke="colors[i]"
            stroke-width="2"
          />
          <path d="M-69 -37H69" :stroke="colors[i]" stroke-width="3" opacity=".65" />
          <text y="6" :class="i ? 'sun' : 'mint'" :style="{ fontSize: i && s >= 1.5 ? '24px' : '30px' }">
            {{ i ? (s < 1.5 ? '5' : '5 · 7 · 13') : s < 0.5 ? '…' : '6' }}
          </text>
        </g>
        <g v-else transform="translate(0 420)" :style="{ color: colors[i] }">
          <use href="#sorting-vans" />
          <text x="-23" class="large" :class="i ? 'sun' : 'mint'">{{ i ? 13 : 5 }}</text>
        </g>
      </g>
      <g :transform="'translate(' + belt.x + ' ' + belt.y + ')'" :opacity="belt.opacity">
        <use href="#sorting-box" />
        <text x="-6" y="5" class="dark">{{ belt.address }}</text>
      </g>
    </g>

    <!-- The count of pairs from one row becomes the input to the next. -->
    <g v-if="stage.label && stage.compare < 1" :opacity="stage.label * (1 - stage.compare)">
      <g :transform="'translate(0 ' + 82 * (1 - stage.full) + ')'">
        <text x="78" y="46" class="small">{{ caption('Start', 'Départ', 'はじめ') }}</text>
        <text x="238" y="46" class="small">{{ caption('Pairs', 'Paires', '2 個ずつ') }}</text>
        <text x="391" y="46" class="small">{{ caption('Next', 'Suite', '次の数') }}</text>
        <text x="508" y="46" class="small">{{ caption('Turn', 'Choix', '進路') }}</text>
        <g
          v-for="(r, i) in receipt"
          :key="i"
          :transform="'translate(0 ' + (103 + i * 79) + ')'"
          :opacity="i < 2 ? 1 : stage.full"
        >
          <rect
            x="36"
            y="-32"
            width="526"
            height="64"
            rx="10"
            :fill="i === scan ? '#274462' : '#142e47'"
            :stroke="i === scan ? 'var(--sky)' : '#28445d'"
          />
          <text x="78" class="large">{{ r.number }}</text>
          <g :transform="'translate(' + (227 - 15.5 * r.pairs) + ' 0)'">
            <use v-for="k in r.pairs" :key="k" href="#sorting-pair" :x="(k - 1) * 31" />
            <circle v-if="r.turn" :cx="r.pairs * 31" r="6.5" class="sun" />
          </g>
          <text x="391" fill="var(--sky)">{{ r.pairs }}</text>
          <path d="M447 -23V23" class="guide" />
          <rect x="472" y="-22" width="72" height="44" rx="11" :fill="colors[r.turn]" />
          <text x="508" class="dark">{{ r.turn ? '1 →' : '← 0' }}</text>
        </g>
        <path
          v-for="i in 3"
          :key="'carry' + i"
          :transform="'translate(0 ' + (103 + (i - 1) * 79) + ')'"
          d="M391 19V39H78V56M72 49L78 56L84 49"
          stroke="var(--sky)"
          stroke-width="2"
          :opacity="(i === 1 ? 1 : stage.full) * (i - 1 === scan ? 1 : 0.65)"
        />
      </g>
      <g :opacity="1 - stage.print">
        <text v-if="s < 3.5" x="300" y="395" class="large">13 → 6 → 3</text>
        <text v-else x="300" y="433">2 × 2 × 2 × 2 = 16</text>
      </g>
      <g :opacity="stage.print" transform="translate(300 439)">
        <rect x="-172" y="-38" width="344" height="76" rx="12" fill="#fff7df" />
        <path d="M-103 -32V32" stroke="#d3c1a6" stroke-dasharray="3 5" stroke-width="2" />
        <text x="-137" class="dark large">13</text>
        <g v-for="(bit, i) in switches" :key="i" :transform="'translate(' + (124 - 61 * i) + ' 0)'">
          <rect x="-24" y="-26" width="48" height="52" rx="8" :fill="scan === i ? 'var(--ink)' : '#d4c8b2'" />
          <text class="large" :class="scan === i ? (bit ? 'sun' : 'mint') : 'dark'">{{ bit }}</text>
        </g>
      </g>
    </g>

    <!-- Compare shared decisions in travel order, not print order. -->
    <g v-if="stage.compare && stage.change < 1" :opacity="stage.compare * (1 - stage.change)">
      <text x="70" y="51" class="small">{{ caption('Stop', 'Arrêt', '届け先') }}</text>
      <text x="300" y="51" class="small">{{ caption('Travel order', 'Sens du trajet', '進む順') }}</text>
      <text x="513" y="51" class="small">
        {{
          stage.distance > 0.5 ? caption('Distance', 'Distance', '距離') : caption('Shared', 'En commun', '共通')
        }}
      </text>
      <path d="M165 74H431L421 67M431 74L421 81" class="line" />
      <g v-for="(row, i) in comparison" :key="i" :transform="'translate(0 ' + (128 + i * 85) + ')'">
        <g transform="translate(73 0)">
          <use href="#sorting-box" />
          <text x="-6" y="5" class="dark">{{ row.address }}</text>
        </g>
        <path d="M125 0H442" class="guide" />
        <rect
          v-if="row.shared"
          x="164"
          y="-32"
          :width="row.shared * 67 + 3"
          height="64"
          rx="14"
          fill="#68d6dd18"
          stroke="#8ecdbc"
          stroke-width="1.6"
        />
        <g v-for="(bit, j) in row.turns" :key="j" :transform="'translate(' + bitX(j) + ' 0)'">
          <rect
            x="-26"
            y="-23"
            width="52"
            height="46"
            rx="9"
            :fill="j < row.shared ? colors[bit] : '#223d56'"
            :stroke="j === row.shared ? 'var(--rose)' : 'none'"
            stroke-width="2"
          />
          <text :class="j < row.shared ? 'dark' : j === row.shared ? 'rose' : 'small'">{{ bit }}</text>
        </g>
        <text x="513" :class="i === 3 ? 'mint large' : 'large'">
          {{ i === 0 ? '—' : stage.distance > 0.5 ? row.distance : row.shared }}
        </text>
      </g>
      <text x="300" y="463" class="mint">{{ stage.distance > 0.5 ? '1 → 1/2 → 1/4 → 1/8' : '13   ↔   5' }}</text>
    </g>
  </svg>
</template>

<style scoped src="./illustration.css"></style>

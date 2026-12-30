<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ diary: 0, alert: 3, choice: 6 }[p.lesson] ?? 0))

const tiles = Array.from({ length: 100 }, (_, i) => {
  const number = (i * 37 + 7) % 100
  const wet = number < 10,
    alert = number < 8 || (number >= 10 && number < 28)
  return { i, wet, alert, index: alert ? (number < 8 ? number : number - 2) : 0 }
})
const focus = computed(() => reveal(s.value, 2))
const cost = computed(() => (s.value < 7.5 ? 4 : 2))
const gather = (start: number, end: number) => start + (end - start) * focus.value
const names = {
  en: ['rain', 'alerts', 'carry', 'leave'],
  fr: ['pluie', 'alertes', 'avec', 'sans'],
  ja: ['雨', '雨予報', '持つ', '置いていく'],
}
const counter = computed(() =>
  p.reduced || s.value < 6.5 || s.value > 7.5 ? 32 : Math.min(32, Math.floor(p.time * 12) % 56),
)
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <path id="drop" d="M0 -11 Q-15 1 -6 8 Q0 13 6 8 Q15 1 0 -11Z" fill="var(--sky)" />
      <g id="brolly">
        <path d="M0 -42 V43 q0 20 16 12" stroke="var(--pale)" stroke-width="5" />
        <path d="M-58 0C-54 -62 54 -62 58 0Q44 -11 29 0Q14 -11 0 0Q-15 -11 -29 0Q-43 -11 -58 0" fill="var(--sun)" />
        <path d="M-29 0Q-24 -46 0 -46 Q24 -46 29 0 Q14 -11 0 0 Q-15 -11 -29 0" fill="#ed8e53" />
      </g>
      <g id="boot">
        <path d="M-28 -43H10V5Q45 4 45 28V33H-28Z" fill="var(--mint)" />
        <path d="M-28 34H44M-29 -40H10" stroke="#117b76" stroke-width="7" />
      </g>
    </defs>
    <g v-if="s < 6" :opacity="1 - reveal(s, 5.3, 0.7)">
      <text x="300" y="40" class="large">
        {{
          s < 0.5
            ? '100'
            : s < 1.5
              ? '8 / 10'
              : s < 2.5
                ? '8 + 18'
                : s < 3.5
                  ? '26'
                  : s < 4.5
                    ? '8 / 26 ≈ 31%'
                    : '80% ≠ 31%'
        }}
      </text>
      <g
        v-for="tile in tiles"
        :key="tile.i"
        :opacity="tile.alert ? 1 : (1 - focus) * (tile.wet ? 1 : s >= 0.5 && s < 1.5 ? 0.18 : 1)"
        :transform="
          'translate(' +
          gather(133.5 + 37 * (tile.i % 10), 72 + 38 * (tile.index % 13)) +
          ' ' +
          gather(93 + 37 * Math.floor(tile.i / 10), 217 + Math.floor(tile.index / 13) * 45) +
          ')'
        "
      >
        <rect
          x="-15"
          y="-15"
          width="30"
          height="30"
          rx="7"
          :fill="tile.wet ? '#1c465c' : '#182e43'"
          :stroke="tile.alert && s >= (tile.wet ? 0.5 : 1.5) ? 'var(--sun)' : '#31495d'"
          :stroke-width="tile.alert && s > 0.5 ? 2.8 : 1"
        />
        <use
          v-if="tile.wet"
          href="#drop"
          :opacity="s < 0.5 && !p.reduced ? 0.65 + 0.35 * Math.sin(p.time * 2 + tile.index) : 1"
        />
      </g>
      <g :opacity="focus">
        <path d="M57 186v-9H353v9" stroke="var(--sky)" stroke-width="2" />
        <text x="205" y="149" class="mint">8 {{ names[p.lang][0] }}</text>
        <path d="M57 294v9H543v-9" stroke="var(--sun)" stroke-width="2" />
        <text x="300" y="337" class="sun">26 {{ names[p.lang][1] }}</text>
        <text x="300" y="427" class="large">{{ s < 4.5 ? '8 + 18 = 26' : '8 / 10   ≠   8 / 26' }}</text>
      </g>
    </g>
    <g v-else>
      <g v-for="side of [0, 1]" :key="side" :transform="'translate(' + (154 + 292 * side) + ' 116)'">
        <use v-if="!side" href="#brolly" />
        <g v-else-if="cost === 4">
          <use
            v-for="n of 4"
            :key="n"
            href="#drop"
            :transform="'translate(' + (-63 + n * 26) + ' ' + (n % 2 ? -16 : 11) + ') scale(1.45)'"
          />
        </g>
        <use v-else href="#boot" />
        <text y="95" :class="!side ? 'sun' : 'mint'">{{ names[p.lang][side + 2] }} × {{ side ? cost : 1 }}</text>
        <rect
          v-for="n in side ? 8 * cost : 26"
          :key="n"
          :x="-106 + ((n - 1) % 8) * 27"
          :y="137 + Math.floor((n - 1) / 8) * 25"
          width="22"
          height="19"
          rx="4"
          :opacity="n <= counter ? 1 : 0.16"
          :fill="side ? 'var(--mint)' : 'var(--sun)'"
        />
        <text y="289" class="large">{{ side ? '8 × ' + cost + ' = ' + cost * 8 : '26 × 1 = 26' }}</text>
        <path
          v-if="(side === 1) === (cost === 2) && s >= 6.5"
          d="M-72 323H72"
          stroke="var(--mint)"
          stroke-width="5"
        />
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

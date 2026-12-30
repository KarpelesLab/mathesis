<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'

const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ split: 0, lanes: 3, schedule: 6 }[p.lesson] ?? 0))
const phase = computed(() => {
  const t = s.value
  return {
    split: reveal(t, 0),
    merge: reveal(t, 1),
    lanes: reveal(t, 2),
    second: reveal(t, 3),
    add: reveal(t, 4),
    tree: reveal(t, 5),
    chain: reveal(t, 6),
    jobs: reveal(t, 7),
  }
})
const colors = ['var(--mint)', 'var(--sky)', 'var(--iris)', 'var(--sun)']
const layers = [[1, 4, 9, 16, 25, 36, 49, 64], [5, 25, 61, 113], [30, 174], [204]]
const beats = [[1, 4, 9, 16], [25, 36, 49, 64], [5, 25, 61, 113], [30, 174], [204]]
const coordinates = (i: number, level: number) => 44 + (512 * (i + 0.5)) / layers[level].length
const tick = computed(() => Math.floor(p.time * 1.25))
const pulse = computed(() => (p.reduced ? 0 : (p.time * 0.68) % 1))
const tile = (j: number, n: number) => ({
  x: (((j - 1) % n) - n / 2) * 10,
  y: (Math.floor((j - 1) / n) - n / 2) * 10,
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g v-if="phase.merge < 1" :opacity="1 - phase.merge">
      <g v-for="(row, k) in beats.slice(0, 2)" :key="k" :transform="'translate(0 ' + (138 + 210 * k) + ')'">
        <rect
          x="32"
          y="-91"
          width="536"
          height="182"
          rx="20"
          :stroke="colors[k + 1]"
          :fill="colors[k + 1]"
          fill-opacity=".05"
          stroke-width="2"
          :opacity="phase.split"
        />
        <g v-for="(area, j) in row" :key="area" :transform="'translate(' + (102 + 132 * j) + ' -22)'">
          <rect
            v-for="i in area"
            :key="i"
            v-bind="tile(i, 4 * k + j + 1)"
            width="8.5"
            height="8.5"
            rx="1.5"
            :fill="phase.split > 0.5 ? colors[k + 1] : 'var(--mint)'"
            :opacity="
              p.reduced || tick % (phase.split > 0.5 ? 4 : 8) === (phase.split > 0.5 ? j : j + 4 * k) ? 1 : 0.59
            "
          />
          <text y="68">{{ 4 * k + j + 1 }}² = {{ area }}</text>
        </g>
      </g>
      <g :opacity="phase.split">
        <text x="300" y="25" :fill="colors[1]">1 + 4 + 9 + 16 = 30</text>
        <text x="300" y="466" class="iris">25 + 36 + 49 + 64 = 174</text>
      </g>
    </g>

    <g v-if="phase.merge && phase.lanes < 1" :opacity="phase.merge * (1 - phase.lanes)">
      <g v-for="(n, i) in [30, 174]" :key="n" :transform="'translate(' + (174 + i * 252) + ' 155)'">
        <text y="-76" class="small">{{ beats[i].join(' + ') }}</text>
        <circle r="49" :stroke="colors[i + 1]" stroke-width="3" :fill="colors[i + 1]" fill-opacity=".13" />
        <text class="large">{{ n }}</text>
        <path
          :d="'M0 49V110Q0 130 ' + (20 - 40 * i) + ' 130H' + (101 - 202 * i)"
          :stroke="colors[i + 1]"
          stroke-width="3"
        />
      </g>
      <text x="300" y="285" class="large">+</text>
      <path d="M300 308V342" class="line" />
      <rect x="233" y="342" width="134" height="81" rx="15" fill="#ffd1831c" stroke="var(--sun)" stroke-width="3" />
      <text x="300" y="382" class="sun large">204</text>
    </g>

    <g v-if="phase.lanes && phase.tree < 1" :opacity="phase.lanes * (1 - phase.tree)">
      <text x="300" y="45" class="sun">
        {{
          s < 4.5
            ? { en: 'Four products at once', fr: 'Quatre produits en même temps', ja: '四つの掛け算を一斉に' }[
                p.lang
              ]
            : { en: 'Add down each lane', fr: 'Additionner chaque colonne', ja: '各レーンで縦に足す' }[p.lang]
        }}
      </text>
      <g v-for="(n, j) in [1, 2, 3, 4]" :key="j" :transform="'translate(' + (112.5 + 125 * j) + ' 0)'">
        <rect
          x="-51"
          y="82"
          width="102"
          :height="145 + 123 * phase.second"
          rx="12"
          :stroke="colors[j]"
          stroke-width="2"
          :fill="colors[j]"
          fill-opacity=".07"
        />
        <g
          v-for="row in [0, 1]"
          :key="row"
          :opacity="row === 0 ? 1 : phase.second"
          :transform="'translate(0 ' + (119 + 123 * row) + ')'"
        >
          <text>{{ n + 4 * row }} × {{ n + 4 * row }}</text>
          <path d="M0 19V43M-6 38L0 44L6 38" class="line" />
          <text y="72" :class="row ? 'iris' : 'mint'">{{ beats[row][j] }}</text>
          <circle v-if="!p.reduced" :cy="19 + 24 * pulse" r="4" :fill="colors[j]" />
        </g>
        <text y="217" :opacity="phase.add" class="sun">+</text>
        <g :opacity="phase.add">
          <path d="M0 351V366" class="line" />
          <rect x="-32" y="366" width="64" height="38" rx="8" :fill="colors[j]" />
          <text y="385" class="dark">{{ beats[0][j] + beats[1][j] }}</text>
          <path :d="'M0 405V424H' + (187.5 - 125 * j)" class="line" />
        </g>
      </g>
      <text x="300" y="461" class="sun large" :opacity="phase.add">204</text>
      <text x="300" y="412" class="mint" :opacity="1 - phase.add">
        {{ s < 3.5 ? '1²   2²   3²   4²' : '5²   6²   7²   8²' }}
      </text>
    </g>

    <g v-if="phase.tree && phase.jobs < 1" :opacity="phase.tree * (1 - phase.jobs)">
      <g v-for="(level, i) in layers" :key="i" :transform="'translate(0 ' + (81 + 99 * i) + ')'">
        <g v-for="(n, j) in level" :key="j" :transform="'translate(' + coordinates(j, i) + ' 0)'">
          <line
            v-if="i < 3"
            x1="0"
            y1="19"
            :x2="coordinates(Math.floor(j / 2), i + 1) - coordinates(j, i)"
            y2="80"
            :stroke="j === 0 && phase.chain > 0.5 ? 'var(--sun)' : 'var(--muted)'"
            :stroke-width="j === 0 && phase.chain > 0.5 ? 4 : 1.6"
          />
          <text v-if="i === 0" y="-41" class="small">{{ j + 1 }}²</text>
          <text v-else y="-42" class="small halo">+</text>
          <rect
            x="-27"
            y="-19"
            width="54"
            height="38"
            rx="9"
            stroke-width="2"
            :stroke="j === 0 && phase.chain > 0.5 ? 'var(--sun)' : colors[i]"
            :fill="j === 0 && phase.chain > 0.5 ? 'var(--sun)' : colors[i]"
            :fill-opacity="p.reduced || (tick % 4 === i && (!phase.chain || j === 0)) ? 0.37 : 0.09"
          />
          <text>{{ n }}</text>
        </g>
      </g>
      <text x="300" y="450" class="sun">{{ s < 6.5 ? 'W = 8 + 4 + 2 + 1 = 15' : 'D = 1 + 3 = 4' }}</text>
    </g>

    <g v-if="phase.jobs" :opacity="phase.jobs">
      <text x="300" y="46" class="sun">
        {{ { en: '4 workers · 5 beats', fr: '4 personnes · 5 temps', ja: '4 人・5 拍' }[p.lang] }}
      </text>
      <g v-for="worker in 4" :key="worker" :transform="'translate(50 ' + (152 + (worker - 1) * 73) + ')'">
        <circle cy="-9" r="8" :fill="colors[worker - 1]" />
        <path d="M-14 16V10Q0 -3 14 10V16Z" :fill="colors[worker - 1]" />
      </g>
      <g v-for="(beat, t) in beats" :key="t" :transform="'translate(' + (130 + 95 * t) + ' 0)'">
        <rect
          x="-45"
          y="86"
          width="90"
          height="318"
          rx="15"
          fill="var(--sun)"
          :fill-opacity="!p.reduced && tick % 5 === t ? 0.14 : 0"
        />
        <text y="100" class="small">{{ t + 1 }}</text>
        <g v-for="worker in 4" :key="worker" :transform="'translate(0 ' + (152 + (worker - 1) * 73) + ')'">
          <rect
            x="-38"
            y="-28"
            width="76"
            height="56"
            rx="11"
            :stroke="worker <= beat.length ? colors[worker - 1] : '#456680'"
            stroke-width="1.5"
            :fill="colors[worker - 1]"
            :fill-opacity="worker <= beat.length ? 0.16 : 0"
            :stroke-dasharray="worker <= beat.length ? 'none' : '3 6'"
          />
          <text v-if="worker <= beat.length">{{ beat[worker - 1] }}</text>
        </g>
      </g>
      <text x="300" y="453" class="mint">T₄ = 2 + 1 + 1 + 1 = 5</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

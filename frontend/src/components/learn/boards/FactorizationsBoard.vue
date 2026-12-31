<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ receipts: 0, triangles: 3, stability: 6 }[p.lesson] ?? 0))

const n = computed(() => Math.max(0, Math.round(s.value)))
const receipts = [
  [0, 0, 1, 0, 0, 1],
  [0, 0, 1, 1, 1, 1, 1],
]
const f = computed(() => {
  const half = reveal(s.value, 0),
    solved = reveal(s.value, 1),
    replay = !p.reduced && n.value === 1 ? reveal(p.time % 4, 0.65, 1.5) - reveal(p.time % 4, 3, 0.9) : 1
  const swap = n.value === 6 && !p.reduced ? reveal(p.time, 0.5, 1.8) : 1
  const price = n.value === 8 ? 1 + reveal(s.value, 7) * (p.reduced ? 1 : reveal(p.time, 0, 2)) : 1
  return { half, solved, replay, swap, price, dx: 93 + 196 * price, dy: 368 - 126 * price }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <g id="receipt-pen" stroke="var(--mint)" stroke-width="2.8">
        <path d="M-8 18V-26H8V18L0 33Z" fill="var(--mint)" fill-opacity=".19" />
        <path d="M-8 -13H8M-8 18H8M0 28V33M-12 -1V-21H-8" />
      </g>
      <g id="receipt-pad" stroke="var(--sun)" stroke-width="2.5">
        <rect x="-19" y="-25" width="38" height="54" rx="5" fill="var(--sun)" fill-opacity=".15" />
        <path d="M-12 -25V29M-6 -12H12M-6 -4H12M-6 4H8" />
      </g>
    </defs>
    <g v-if="n < 3">
      <text x="300" y="44" class="sun">{{ ['4x + 2y = 8', '½ × 8 = 4', '4y = 8'][n] }}</text>
      <g v-for="(row, i) in receipts" :key="i" :transform="'translate(0 ' + (135 + 158 * i) + ')'">
        <rect
          x="30"
          y="-55"
          rx="12"
          width="540"
          height="110"
          stroke="var(--muted)"
          fill="var(--pale)"
          fill-opacity=".035"
        />
        <path d="M460 -50V50" class="guide" />
        <g
          v-for="(item, j) in row"
          :key="j"
          :transform="'translate(' + (70 + j * 58) + ' 0) rotate(' + (item ? 0 : 12) + ')'"
          :opacity="1 - 0.85 * (i === 1 && j < 3 ? f.half : i === 0 && j >= 3 ? f.half - f.solved : 0)"
        >
          <use :href="item ? '#receipt-pad' : '#receipt-pen'" />
        </g>
        <text x="518" y="0" class="large">{{ i === 0 ? 8 : n === 2 ? 8 : 12 }}</text>
      </g>
      <g :opacity="f.half - f.solved">
        <rect
          x="43"
          y="94"
          rx="12"
          width="169"
          height="82"
          stroke="var(--iris)"
          stroke-width="2"
          stroke-dasharray="6 4"
        />
        <g :transform="'translate(0 ' + 158 * f.replay + ')'">
          <rect
            x="43"
            y="94"
            rx="12"
            width="169"
            height="82"
            stroke="var(--iris)"
            fill="var(--iris)"
            fill-opacity=".16"
            stroke-width="3"
          />
          <use href="#receipt-pen" transform="translate(70 135) rotate(12)" />
          <use href="#receipt-pen" transform="translate(128 135) rotate(12)" />
          <use href="#receipt-pad" transform="translate(186 135)" />
          <path d="M51 169L204 101" stroke="var(--rose)" stroke-width="4" />
          <text x="127" y="198" class="iris halo">−4</text>
        </g>
      </g>
      <g transform="translate(185 430)">
        <use href="#receipt-pen" x="-48" />
        <text x="22" class="mint large">{{ n === 2 ? 'x = 1' : 'x' }}</text>
        <use href="#receipt-pad" x="155" />
        <text x="227" class="sun large">{{ n === 2 ? 'y = 2' : 'y' }}</text>
      </g>
    </g>
    <g v-else-if="n <= 5">
      <text x="300" y="39" class="sun">{{ ['A = L U', 'Lz = b    U(x,y)ᵀ = z', 'A = C Cᵀ'][n - 3] }}</text>
      <g
        v-for="(cells, j) in n === 5
          ? [
              [2, 0, 1, 2],
              [2, 1, 0, 2],
            ]
          : [
              [1, 0, '½', 1],
              [4, 2, 0, 4],
            ]"
        :key="j"
        :transform="'translate(' + (101 + 252 * j) + ' 80)'"
      >
        <g
          v-for="(entry, k) in cells"
          :key="k"
          :transform="'translate(' + (k % 2) * 74 + ' ' + (k > 1 ? 66 : 0) + ')'"
        >
          <rect
            width="71"
            height="63"
            rx="6"
            :fill="j ? 'var(--sun)' : 'var(--mint)'"
            :opacity="entry ? 0.24 : 0.045"
          />
          <text x="35" y="31" :class="j ? 'sun' : 'mint'" :opacity="entry ? 1 : 0.4">{{ entry }}</text>
        </g>
      </g>
      <text x="300" y="144" class="large">×</text>
      <g v-if="n === 3">
        <text x="300" y="253" class="small">= A</text>
        <g
          v-for="(row, i) in [
            ['1 × 4', '1 × 2'],
            ['½ × 4 + 0', '½ × 2 + 4'],
          ]"
          :key="i"
        >
          <g v-for="(v, j) in row" :key="j" :transform="'translate(' + (62 + 244 * j) + ' ' + (292 + 78 * i) + ')'">
            <rect width="230" height="68" rx="10" stroke="var(--muted)" />
            <text x="115" y="34" class="mint">
              {{ v }} =
              {{
                [
                  [4, 2],
                  [2, 5],
                ][i][j]
              }}
            </text>
          </g>
        </g>
      </g>
      <g v-if="n === 4">
        <path d="M94 328H505" class="guide" />
        <circle v-if="!p.reduced" :cx="94 + (411 * (p.time % 4)) / 4" cy="328" r="5" class="sun" />
        <g
          v-for="(nums, i) in [
            [10, 9],
            [10, 4],
            [2, 1],
          ]"
          :key="i"
          :transform="'translate(' + (100 + i * 200) + ' 328)'"
        >
          <rect x="-48" y="-62" width="96" height="124" rx="13" fill="var(--ink)" stroke="var(--muted)" />
          <text y="-26" class="mint large">{{ nums[0] }}</text>
          <text y="26" class="sun large">{{ nums[1] }}</text>
          <text y="107">{{ ['b', 'z', '(x,y)'][i] }}</text>
        </g>
        <text x="200" y="294" class="mint">−5</text>
        <text x="400" y="294" class="small sun">y = 4÷4</text>
      </g>
      <g v-if="n === 5">
        <path d="M74 424V248M74 424H250M150 272V424" class="guide" />
        <path d="M74 424H226M210 416L226 424L210 432" stroke="var(--mint)" stroke-width="5" />
        <path d="M74 424L150 272L151 289M150 272L136 282" stroke="var(--sun)" stroke-width="5" />
        <text x="150" y="451" class="mint">u = (2,0)</text>
        <text x="237" y="264" class="sun">v = (1,2)</text>
        <text v-for="(caption, i) in ['u · u = 4', 'u · v = 2', 'v · v = 5']" :key="i" x="430" :y="285 + 62 * i">
          {{ caption }}
        </text>
      </g>
    </g>
    <g v-else-if="n === 6">
      <text x="300" y="55" class="sun">1 ÷ 0.001 = 1000</text>
      <g
        v-for="(label, index) in ['0.001x + y = 1.001', '1x + y = 2']"
        :key="label"
        :transform="
          'translate(' +
          (300 + (2 * index - 1) * 142 * Math.sin(Math.PI * f.swap)) +
          ' ' +
          (159 + index * 124 + (1 - index * 2) * 124 * f.swap) +
          ') scale(' +
          (1 - 0.4 * Math.sin(Math.PI * f.swap)) +
          ')'
        "
      >
        <rect
          x="-188"
          y="-42"
          width="376"
          height="84"
          rx="10"
          :stroke="index ? 'var(--mint)' : 'var(--rose)'"
          stroke-width="2"
        />
        <text :class="index ? 'mint' : 'rose'">{{ label }}</text>
      </g>
      <path
        v-if="f.swap === 0 || f.swap === 1"
        d="M87 280Q24 220 87 163L70 168M87 163L86 178M513 163Q576 220 513 280L530 275M513 280L514 265"
        stroke="var(--iris)"
        stroke-width="4"
      />
      <text x="300" y="390" class="mint large">0.001 ÷ 1 = 0.001</text>
      <text x="300" y="448" class="small">P A = L U</text>
    </g>
    <g v-else>
      <text x="300" y="41" class="sun">
        {{ (2 + f.price / 1000).toFixed(5) }} − 2 = {{ (f.price / 1000).toFixed(5) }}
      </text>
      <path d="M93 80V368H545" class="line" />
      <text x="48" y="71" class="small">Δb</text>
      <text x="562" y="369" class="small">y</text>
      <path d="M93 368L526 89.64" stroke="var(--mint)" stroke-width="4" />
      <g v-for="k in [1, 2]" :key="k">
        <path :d="'M93 ' + (368 - 126 * k) + 'H' + (93 + 196 * k) + 'V368'" class="guide" />
        <text x="50" :y="368 - 126 * k" class="small">{{ '0.00' + k }}</text>
        <text :x="93 + 196 * k" y="391" class="small">{{ k }}</text>
      </g>
      <path :d="'M93 ' + f.dy + 'H' + f.dx + 'V368'" stroke="var(--sun)" stroke-width="2.4" />
      <circle cx="289" cy="242" r="10" stroke="var(--iris)" stroke-width="3" />
      <circle :cx="f.dx" :cy="f.dy" r="10" class="sun" />
      <text x="300" y="449" class="mint large">
        x = {{ (2 - f.price).toFixed(2) }} y = {{ f.price.toFixed(2) }}
      </text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ series: 0, products: 3, characters: 6 }[p.lesson] ?? 0))
const labels = {
  tail: t('Area left', 'Aire restante', '残りの面積'),
  sums: t('Partial sums', 'Sommes partielles', '部分和'),
}
const d = computed(() => {
  const v = s.value,
    row = reveal(v, 0),
    tail = reveal(v, 1),
    grid = reveal(v, 2),
    six = reveal(v, 3),
    stack = reveal(v, 4),
    signs = reveal(v, 5),
    rule = reveal(v, 6),
    finish = reveal(v, 7)
  const side = 238 - 42 * row
  let left = 97 - 52 * row
  const squares = [1, 2, 3, 4].map((n) => {
    const x = left
    left += side / n + 31
    return { x, size: side / n }
  })
  return { row, tail, grid, six, stack, signs, rule, finish, squares }
})
const xt = (n: number) => 60 + (n - 4) * 60
const yt = (a: number) => 366 - 4540 * a
const under = Array.from({ length: 161 }, (_, i) => {
  const u = 4 + i / 20
  return xt(u) + ',' + yt(1 / (u * u))
}).join(' ')
const counts = Array(7).fill(0)
const cells = Array.from({ length: 36 }, (_, i) => {
  const u = 1 + (i % 6),
    v = 1 + Math.floor(i / 6),
    n = u * v
  const level = n <= 6 ? counts[n]++ : 0
  return { u, v, n, x: u * 54 + 126, y: v * 54 + 32, stackX: n * 78 + 27, stackY: 349 - 62 * level }
})
const chi = (n: number) => (n % 2 === 0 ? 0 : n % 4 === 1 ? 1 : -1)
const color = (n: number) => (chi(n) === 1 ? 'var(--mint)' : chi(n) === -1 ? 'var(--rose)' : '#3c556d')
const sums = [1]
for (let j = 1; j < 7; j++) sums.push(sums[j - 1] + (-1) ** j / (2 * j + 1) ** 2)
const xsum = (a: number) => 76 + (a - 0.88) * 3720
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g :opacity="1 - d.tail" v-if="d.tail < 1">
      <text x="300" y="61" class="mint large">1 / n²</text>
      <g v-for="(sq, i) in d.squares" :key="i" :opacity="i < 2 ? 1 : d.row">
        <rect
          :x="sq.x"
          :y="348 - sq.size"
          :width="sq.size"
          :height="sq.size"
          :fill="i ? '#ffd18330' : '#7ce5d530'"
          :stroke="i ? 'var(--sun)' : 'var(--mint)'"
          stroke-width="3"
        />
        <text :x="sq.x + sq.size / 2" :y="348 - sq.size - 30" :class="i ? 'sun' : 'mint'">
          {{ i ? '1/' + (i + 1) : '1' }}
        </text>
        <text :x="sq.x + sq.size / 2" :y="348 - sq.size / 2" :class="i>1?'small sun':'large'">
          {{ i ? '1/' + (i + 1) ** 2 : '1' }}
        </text>
      </g>
      <path d="M216 110V348M97 229H335" :opacity="1 - d.row" class="guide" />
      <text x="300" y="428" class="sun large">{{s<.5?'1 + 1/4 = 1.25':'1 + 1/4 + 1/9 + 1/16'}}</text>
    </g>
    <g v-if="d.tail && d.grid < 1" :opacity="d.tail * (1 - d.grid)">
      <text x="338" y="84" class="mint large">y = 1 / x²</text>
      <polygon :points="under + ' 540,366 60,366'" fill="#7ce5d524" />
      <polyline :points="under" stroke="var(--mint)" stroke-width="4" />
      <path d="M60 78V366H559" class="line" />
      <g v-for="n in 8" :key="n">
        <rect
          :x="xt(n + 3)"
          :y="yt(1 / (n + 4) ** 2)"
          width="60"
          :height="4540 / (n + 4) ** 2"
          fill="#ffd1834c"
          stroke="var(--sun)"
          stroke-width="2"
        />
        <text :x="xt(n + 4)" y="394" class="small">{{ n + 4 }}</text>
      </g>
      <text x="60" y="394" class="small">4</text>
      <text x="300" y="453" class="sun">{{ labels.tail[lang] }} ≤ 1/4</text>
    </g>
    <g v-if="d.grid && d.signs < 1" :opacity="d.grid * (1 - d.signs)">
      <g :opacity="1 - d.stack">
        <text v-for="i in 6" :key="i" :x="126 + i * 54" y="34" class="mint">{{ i }}</text>
        <text v-for="i in 6" :key="i" x="122" :y="32 + i * 54" class="mint">{{ i }}</text>
        <text x="120" y="34" class="small">×</text>
      </g>
      <g :opacity="d.stack">
        <text v-for="i in 6" :key="i" :x="27 + i * 78" y="397" :class="i === 6 ? 'sun' : 'small'">{{ i }}</text>
        <text x="300" y="56" class="mint large">1, 2, 2, 3, 2, 4</text>
      </g>
      <g
        v-for="({ x, y, n, stackX, stackY, u, v }, i) in cells"
        :key="i"
        :transform="'translate(' + (x + (stackX - x) * d.stack) + ' ' + (y + (stackY - y) * d.stack) + ')'"
        :opacity="n > 6 ? 1 - d.stack : 1"
      >
        <rect
          x="-24"
          y="-24"
          width="48"
          height="48"
          rx="7"
          :fill="
            n === 6 && (d.six > 0.5 || (u === 3 && v === 2))
              ? 'var(--sun)'
              : n <= 6 && d.stack > 0.5
                ? 'var(--mint)'
                : '#243d54'
          "
        />
        <text
          :class="
            (n === 6 && (d.six > 0.5 || (u === 3 && v === 2))) || (n <= 6 && d.stack > 0.5) ? 'dark' : 'small'
          "
        >
          {{ n }}
        </text>
      </g>
      <text x="300" y="448" class="sun">{{s<3.5?'2 × 3 = 6':s<4.5?'1×6　2×3　3×2　6×1':'4 × 1/6²'}}</text>
    </g>
    <g v-if="d.signs && d.finish < 1" :opacity="d.signs * (1 - d.finish)">
      <g v-for="n in 8" :key="n" :transform="'translate(' + (25 + n * 61) + ' ' + (205 - d.rule * 91) + ')'">
        <text y="-64" class="small">{{ n }}</text>
        <rect x="-25" y="-26" width="50" height="52" rx="8" :fill="color(n)" />
        <text :class="chi(n) ? 'dark' : 'small'">{{ chi(n) === -1 ? '−1' : chi(n) }}</text>
      </g>
      <g :opacity="1 - d.rule">
        <path d="M60 255v14h233v-14M305 255v14h233v-14" stroke="var(--sky)" stroke-width="2" />
        <text x="177" y="305" class="small">4</text>
        <text x="421" y="305" class="small">4</text>
        <text x="300" y="396" class="large mint">χ(n + 4) = χ(n)</text>
      </g>
      <g :opacity="d.rule">
        <g v-for="i in 4" :key="i">
          <g v-for="j in 4" :key="j" :transform="'translate(' + (156 + j * 56) + ' ' + (157 + i * 56) + ')'">
            <rect
              x="-24"
              y="-24"
              rx="6"
              width="48"
              height="48"
              :fill="color(i * j)"
              :stroke="i === 3 && j === 3 ? 'var(--sun)' : 'none'"
              stroke-width="4"
            />
            <text :class="chi(i * j) ? 'dark' : 'small'">{{ i * j }}</text>
          </g>
        </g>
        <text x="300" y="446" class="sun">χ(9) = (−1) × (−1) = 1</text>
      </g>
    </g>
    <g v-if="d.finish" :opacity="d.finish">
      <text x="300" y="42" class="mint">{{ labels.sums[lang] }}</text>
      <path :d="'M' + xsum(0.915965594) + ' 71V402'" class="guide" />
      <g v-for="(sum, i) in sums" :key="i" :transform="'translate(0 ' + (95 + i * 48) + ')'">
        <line
          v-if="i"
          :x1="xsum(sums[i - 1])"
          y1="-48"
          :x2="xsum(sum)"
          y2="0"
          :stroke="color(2 * i + 1)"
          stroke-width="3"
        />
        <circle :cx="xsum(sum)" r="6" :fill="color(2 * i + 1)" />
        <text :x="xsum(sum) + (i % 2 ? -44 : 44)" :class="i % 2 ? 'rose small' : 'mint small'">
          {{ i ? (i % 2 ? '−' : '+') + '1/' + (2 * i + 1) + '²' : '1' }}
        </text>
      </g>
      <text x="300" y="448" class="large sun">L(2, χ) ≈ 0.915966</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'

const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ factorial: 0, gamma: 3, bell: 6 }[p.lesson] ?? 0))
const orders = ['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA']
const colors: Record<string, string> = { A: 'var(--mint)', B: 'var(--iris)', C: 'var(--rose)', D: 'var(--sun)' }
const additions = orders.map((row) => Array.from({ length: 4 }, (_, i) => row.slice(0, i) + 'D' + row.slice(i)))
const clock = computed(() => (p.reduced ? 0 : p.time))
const stage = computed(() => {
  const t = s.value
  return {
    slots: reveal(t, 0),
    dots: reveal(t, 1),
    area: reveal(t, 2),
    weight: reveal(t, 3),
    compare: reveal(t, 4),
    bell: reveal(t, 5),
    hill: reveal(t, 6),
    shell: reveal(t, 7),
  }
})
type Point = [number, number]
function path(f: (x: number) => Point, a: number, b: number, n = 120) {
  return (
    'M' +
    Array.from({ length: n + 1 }, (_, i) =>
      f(a + (b - a) * (i / n))
        .map((x) => x.toFixed(2))
        .join(','),
    ).join('L')
  )
}
const dotX = (x: number) => 79 + 147 * x
const dotY = (y: number) => 383 - 49 * y
function interpolate(x: number) {
  return 1 + (x * (x - 1)) / 2 + (x * (x - 1) * (x - 2)) / 3
}
const candidates = [-1, 1].map((sign) =>
  path((x) => [dotX(x), dotY(interpolate(x) + sign * 0.3 * Math.sin(Math.PI * x))], 0, 3),
)

const tx = (t: number) => 68 + 57 * t
const base = 388
const integrand = computed(() => {
  const { weight, compare } = stage.value
  const power = 2 * weight
  const height = 264 - 98 * compare
  const y = (t: number) => base - height * (1 + 2 * compare) * Math.pow(t, power) * Math.exp(-t)
  const other = (t: number) => base - height * t ** 3 * Math.exp(-t)
  const curve = path((t) => [tx(t), y(t)], 0, 8.5, 170)
  const ribbon = (a: number, b: number) =>
    path((t) => [tx(t), y(t)], a, b) + path((t) => [tx(t), other(t)], b, a).replace('M', 'L') + 'Z'
  return { curve, y, other, areas: [ribbon(0, 3), ribbon(3, 8.5)], second: path((t) => [tx(t), other(t)], 0, 8.5) }
})
const scan = computed(() => (p.reduced ? 1.65 : 0.25 + 4 * ((clock.value / 5 + 0.3) % 1)))

// Oblique projection of the Gaussian surface. Parallel sections in v are
// scaled copies of the original bell. Constant-radius sections are circles.
const H = 184
const x3 = (u: number, v: number) => 300 + 88 * u + 28 * v
const y3 = (v: number, z: number) => 298 + 38 * v - H * z
const gauss = (u: number, v: number) => Math.exp(-u * u - v * v)
function section(v: number) {
  return path((u) => [x3(u, v), y3(v, gauss(u, v))], -2.44, 2.44, 80)
}
const slices = Array.from({ length: 37 }, (_, i) => {
  const v = (i - 18) / 8
  return { v, curve: section(v), height: gauss(0, v) }
})
function ring(r: number, z: number, start = 0, end = 2 * Math.PI) {
  return path(
    (angle) => {
      const u = r * Math.cos(angle),
        v = r * Math.sin(angle)
      return [x3(u, v), y3(v, z)]
    },
    start,
    end,
    84,
  )
}
const shells = [0.3, 0.6, 0.9, 1.2, 1.5, 1.8, 2.1].map((r) => ring(r, gauss(r, 0)))
const moving = computed(() => {
  const v = 1.48 * Math.sin(0.9 * clock.value)
  const r = 1.02 + 0.42 * Math.sin(clock.value)
  const h = gauss(r, 0)
  return {
    v,
    section: section(v),
    r,
    h,
    top: ring(r, h),
    bottom: ring(r, 0),
    wall: ring(r, h, 0, Math.PI) + ring(r, 0, Math.PI, 0).replace('M', 'L') + 'Z',
  }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g v-if="stage.dots < 1" :opacity="1 - stage.dots">
      <text x="300" y="52" class="large">{{ s < 0.5 ? '3 × 2 × 1' : '4 × 3!' }}</text>
      <g v-for="(row, i) in orders" :key="row" :transform="'translate(0 ' + (114 + i * 53) + ')'">
        <g
          v-for="(variant, j) in additions[i]"
          :key="variant"
          :opacity="j === 0 ? 1 : stage.slots"
          :transform="'translate(' + (300 + (j - 1.5) * 136 * stage.slots) + ' 0)'"
        >
          <rect
            x="-61"
            y="-22"
            width="122"
            height="44"
            rx="13"
            :fill="Math.floor(clock * 1.1) % 6 === i ? '#7ce5d51a' : '#9ab9ce0e'"
            :stroke="Math.floor(clock * 1.1) % 6 === i ? 'var(--mint)' : '#9ab9ce44'"
          />
          <g
            v-for="(bead, k) in variant"
            :key="bead"
            :transform="'translate(' + ((k - 1.5) * 28 - (j === 0 ? 14 * (1 - stage.slots) : 0)) + ' 0)'"
            :opacity="bead === 'D' ? stage.slots : 1"
          >
            <circle r="12.3" :fill="colors[bead]" />
            <text class="small dark" style="font-size: 16px">{{ bead }}</text>
          </g>
        </g>
      </g>
      <text x="300" y="445" class="sun large">{{ s < 0.5 ? '3! = 6' : '4! = 24' }}</text>
    </g>
    <g v-if="stage.dots && stage.area < 1" :opacity="stage.dots * (1 - stage.area)">
      <text x="300" y="46" class="sun">F(½) = ?</text>
      <path d="M79 65V383H548" class="line" />
      <path
        v-for="(curve, i) in candidates"
        :key="i"
        :d="curve"
        :stroke="i ? 'var(--iris)' : 'var(--mint)'"
        stroke-width="3"
      />
      <g v-for="(y, n) in [1, 1, 2, 6]" :key="n">
        <circle :cx="dotX(n)" :cy="dotY(y)" r="7" class="sun" />
        <text class="halo" :x="dotX(n) - (n === 2 ? 36 : 0)" :y="dotY(y) - 28">{{ n }}! = {{ y }}</text>
        <text :x="dotX(n)" y="415" class="small">{{ n }}</text>
      </g>
      <line :x1="dotX(0.5)" :x2="dotX(0.5)" y1="263" y2="383" class="guide" />
      <text :x="dotX(0.5)" y="415" class="sun">½</text>
      <circle
        v-for="sign in [-1, 1]"
        :key="sign"
        :cx="dotX(0.5)"
        :cy="dotY(1 + sign * 0.3)"
        r="5.5"
        :fill="sign === 1 ? 'var(--iris)' : 'var(--mint)'"
      />
    </g>
    <g v-if="stage.area && stage.bell < 1" :opacity="stage.area * (1 - stage.bell)">
      <text x="300" y="45" class="sun large">{{ s < 3.5 ? 'e⁻ᵗ' : s < 4.5 ? 't² e⁻ᵗ' : '3t² e⁻ᵗ' }}</text>
      <path d="M68 78V388H565" class="line" />
      <path :d="integrand.curve + 'V388H68Z'" fill="#ffd18331" :opacity="1 - stage.compare" />
      <path :d="integrand.curve" stroke="var(--sun)" stroke-width="3.8" />
      <g :opacity="1 - stage.compare">
        <rect
          :x="tx(scan) - 5"
          :y="integrand.y(scan)"
          width="10"
          :height="base - integrand.y(scan)"
          fill="var(--sun)"
        />
        <line :x1="tx(1)" :x2="tx(1)" y1="120" y2="388" class="guide" />
      </g>
      <g :opacity="stage.compare">
        <path :d="integrand.areas[0]" fill="#ffd18366" />
        <path :d="integrand.areas[1]" fill="#7ce5d570" />
        <path :d="integrand.second" stroke="var(--mint)" stroke-width="3.8" />
        <text x="410" y="120" class="mint">t³ e⁻ᵗ</text>
        <line :x1="tx(3)" :x2="tx(3)" :y1="integrand.other(3)" y2="388" class="guide" />
        <circle :cx="tx(3)" :cy="integrand.other(3)" r="6" fill="var(--pale)" />
      </g>
      <text v-for="n in [0, 1, 2, 3, 4, 5, 6, 7, 8]" :key="n" :x="tx(n)" y="411" class="small">{{ n }}</text>
      <text x="557" y="411">t</text>
      <text x="300" y="459" class="mint">
        {{ s < 3.5 ? 'F(0) = 1' : s < 4.5 ? 'F(2) = 2' : 'F(3) = 3 F(2) = 6' }}
      </text>
    </g>
    <g v-if="stage.bell && stage.hill < 1" :opacity="stage.bell * (1 - stage.hill)">
      <text x="300" y="56" class="mint large">e⁻ᵘ²</text>
      <path :d="section(0) + 'V298H85Z'" fill="#7ce5d535" />
      <path :d="section(0)" stroke="var(--mint)" stroke-width="4" />
      <path d="M48 298H554M300 92V298" class="line" />
      <g v-for="sign in [-1, 1]" :key="sign">
        <rect
          :x="300 + sign * 38 * scan - 5"
          :y="y3(0, gauss((38 * scan) / 88, 0))"
          width="10"
          :height="H * gauss((38 * scan) / 88, 0)"
          class="sun"
        />
        <text :x="300 + sign * 46" y="256" class="halo">A/2</text>
      </g>
      <text v-for="n in [-2, -1, 0, 1, 2]" :key="n" :x="300 + n * 88" y="329" class="small">{{ n }}</text>
      <text x="548" y="329">u</text>
      <text x="300" y="412" class="sun">A = Γ(½)</text>
    </g>
    <g v-if="stage.hill" :opacity="stage.hill">
      <text x="300" y="44" class="mint">{{ s < 7.5 ? 'e⁻ᵘ² × e⁻ᵛ² = e⁻ʳ²' : '2πr × e⁻ʳ² × dr' }}</text>
      <path d="M68 298H532M226 198L374 398" class="guide" />
      <text x="542" y="298" class="small">u</text>
      <text x="398" y="396" class="small">v</text>
      <g :opacity="1 - 0.82 * stage.shell">
        <path
          v-for="slice in slices"
          :key="slice.v"
          :d="slice.curve"
          stroke="var(--mint)"
          :stroke-width="slice.v === 0 ? 3 : 1.3"
          :opacity="0.2 + 0.57 * slice.height"
        />
      </g>
      <g :opacity="1 - stage.shell">
        <path :d="moving.section + 'Z'" stroke="var(--sun)" stroke-width="3" fill="#ffd18344" />
        <text x="300" y="454" class="sun">A × A = A²</text>
      </g>
      <g :opacity="stage.shell">
        <path v-for="r in shells" :key="r" :d="r" stroke="var(--mint)" opacity=".5" stroke-width="1.7" />
        <path :d="moving.bottom" stroke="var(--sun)" stroke-width="2" stroke-dasharray="4 5" />
        <path :d="moving.wall" fill="#ffd18350" stroke="var(--sun)" stroke-width="2" />
        <path :d="moving.top" stroke="var(--sun)" stroke-width="3" />
        <path :d="'M300 298h' + 88 * moving.r" stroke="var(--rose)" stroke-width="3" />
        <text :x="300 + 44 * moving.r" y="281" class="rose halo">r</text>
        <text x="300" y="448" class="sun">A² = π → F(½) = √π / 2</text>
      </g>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

<script setup lang="ts">
import { computed } from 'vue'
import { joints } from '../../drawing'
const props = defineProps<{ id: string }>()
const palette: Record<string, string[]> = {
  integers: ['#122b3b', '#7ef2d2', '#ffc875'],
  binary: ['#21203e', '#fcbb82', '#91aaff'],
  decimal: ['#1d2838', '#6eead2', '#ff9879'],
  bounds: ['#122b38', '#7ce7d6', '#ffc971'],
  roots: ['#261c3d', '#fca17d', '#9d8ffa'],
  integral: ['#142a40', '#5ce4d2', '#c398ff'],
  galois: ['#16283a', '#66dfce', '#ffc373'],
  numberfields: ['#232141', '#b897ff', '#83eed2'],
  elliptic: ['#212039', '#f9b462', '#f78eaa'],
  primes: ['#172938', '#6fe3d4', '#ffd076'],
  padic: ['#241e3c', '#fbb385', '#b293fd'],
  lfunctions: ['#152943', '#7debd9', '#a688ff'],
  units: ['#112c3d', '#66e1de', '#ffc77c'],
  sparse: ['#261e38', '#f59e8f', '#a99efc'],
  constants: ['#182942', '#ffda86', '#61e7dd'],
  sampling: ['#152d38', '#6eedd5', '#f7c880'],
  distributions: ['#241b38', '#fe998c', '#feca84'],
  fitting: ['#162844', '#80e4ca', '#b99bff'],
  multivariate: ['#17263b', '#78eed9', '#f97886'],
  series: ['#222341', '#b391ff', '#ffd47e'],
  special: ['#12293a', '#7ce3d4', '#86baff'],
  wire: ['#132940', '#65e4cc', '#ffbd7a'],
  bridges: ['#232040', '#b49cfa', '#76dfed'],
  parallel: ['#142e37', '#65d3d3', '#f5ac75'],
  polynomials: ['#172b35', '#88f1d2', '#f7be71'],
  exact: ['#231d3c', '#ffad88', '#ad8df7'],
  convolution: ['#162843', '#73e4ef', '#fcbe82'],
  headphones: ['#1c2042', '#88edd4', '#b78aff'],
  printing: ['#152942', '#ffd17c', '#80ebdd'],
  umbrella: ['#122c40', '#6cc3e9', '#ffcd84'],
  bakery: ['#2a2138', '#ffc67e', '#ff9785'],
  sorting: ['#162c35', '#6bebce', '#f4c779'],
  pixels: ['#1e1f3f', '#957cff', '#ffcc86'],
  continued: ['#142b3d', '#79ddc9', '#ffb568'],
  egyptian: ['#332338', '#fcd687', '#f99386'],
  bitwise: ['#112d35', '#7ddfc7', '#98adff'],
  summaries: ['#122842', '#77ddcb', '#f5b578'],
  regression: ['#201d3b', '#b7a3ff', '#f9b87c'],
  arrivals: ['#142f39', '#6be4d1', '#ffce83'],
  euler: ['#162c35', '#65dece', '#eec377'],
  zeta: ['#23213b', '#b3a2ff', '#fcb679'],
  quadratic: ['#142d40', '#6beed4', '#ffc47d'],
  normalforms: ['#172a39', '#79ecd3', '#f8b47f'],
  kernel: ['#212142', '#b59bff', '#79e1ed'],
  integralbasis: ['#142c3b', '#6fead5', '#ffc476'],
  confidence: ['#162940', '#80e4dd', '#ffd08b'],
  diagnostics: ['#251f3b', '#bbabff', '#ffa17c'],
  classification: ['#10333a', '#75ecd3', '#fbb580'],
  catenary: ['#19263d', '#72dacc', '#fbb38a'],
  diffraction: ['#161d3c', '#74c5ff', '#e1a1ff'],
  cancellation: ['#25203a', '#97ebde', '#f4b179'],
  randomart: ['#21203f', '#6fd1e9', '#fabe92'],
  projection: ['#122c3c', '#7ed9c9', '#ffc482'],
  modes: ['#262139', '#e6a778', '#92a5fb'],
  bessel: ['#142a3c', '#79e6d0', '#fbc278'],
  orthogonal: ['#262139', '#fca86f', '#bca7ff'],
  pendulum: ['#132c39', '#fcc580', '#6aefd3'],
  ideals: ['#142a3c', '#79e6d0', '#fbc278'],
  fieldunits: ['#262139', '#fca86f', '#bca7ff'],
  lambert: ['#132c39', '#fcc580', '#6aefd3'],
  clocks: ['#13283c', '#88dfc8', '#ffbc7f'],
  divisors: ['#221d39', '#b19afc', '#7be4dc'],
  recurrences: ['#132f38', '#8ae3ca', '#fabc8a'],
  cubes: ['#1a2945', '#77e3da', '#ffc480'],
  factorizations: ['#182c39', '#72e0c9', '#efbd81'],
  matrixfunctions: ['#241d3e', '#ffa999', '#aa9cff'],
  iteration: ['#132939', '#77e3d3', '#fbbf8a'],
  modular: ['#172841', '#7eddcc', '#f5c572'],
  eisenstein: ['#282141', '#baa0ff', '#fbbb8c'],
  periods: ['#142c40', '#75e9d8', '#87b5ff'],
  echo: ['#222144', '#88e7dc', '#ffb67b'],
  heating: ['#172840', '#fe926c', '#75d6ff'],
  interpolation: ['#102c37', '#78dfda', '#f6b471'],
  trajectories: ['#231c3b', '#89b3fc', '#f9a476'],
  gradients: ['#122940', '#6cddcd', '#ffb777'],
  approximants: ['#152941', '#7df3de', '#f9ba78'],
  towers: ['#271d39', '#a6abff', '#ffad8a'],
  certificates: ['#122c38', '#7ce4ce', '#f7c17d'],
  powersums: ['#172740', '#7cf0d5', '#fdbc78'],
  quadrature: ['#18293b', '#6ac5ff', '#ffd48c'],
  spectra: ['#211e38', '#fdad71', '#b29dff'],
  fractions: ['#122a38', '#6fdbd1', '#ffc47d'],
  numbers: ['#1d2143', '#6adacc', '#b393ff'],
  algebra: ['#2a2039', '#f9be82', '#ee8094'],
  geometry: ['#162a35', '#ffcd83', '#75dfdc'],
  trigonometry: ['#251f3a', '#fb909c', '#e7b1ff'],
  probability: ['#142439', '#82e3d7', '#6a9bd7'],
  statistics: ['#231f39', '#ffbe87', '#ff8894'],
  topology: ['#1d203f', '#99f1da', '#b394f6'],
  graphs: ['#162a39', '#80e7ca', '#ffe086'],
  bayes: ['#102f38', '#74efd6', '#ffd184'],
  logic: ['#162642', '#8ef0db', '#f9c481'],
  symmetry: ['#301c3d', '#ff8c91', '#ffda88'],
  dynamics: ['#12313c', '#86f3d8', '#6db9e0'],
  numerics: ['#262545', '#ffc572', '#b792ed'],
  optimization: ['#152940', '#fbe682', '#56ead9'],
  waves: ['#12253f', '#6fe5d6', '#9b7def'],
  complex: ['#162a39', '#ffe19d', '#fc886d'],
  drawing: ['#301f3e', '#ffb589', '#fe7896'],
  calculus: ['#1d2542', '#bdacff', '#70d4ff'],
  matrices: ['#122b3a', '#84e5dd', '#697fff'],
  linear: ['#122934', '#4db5c6', '#f9cd84'],
}
const colors = computed(() => palette[props.id])
const pt = (a: number, r: number) => [Math.cos(a) * r, -Math.sin(a) * r]
const gradient = computed(() => 'url(#art-' + props.id + ')')
const curve = (f: (x: number) => number) =>
  Array.from({ length: 201 }, (_, i) => [2 * i - 200, f(2 * i - 200)].join(',')).join(' ')
const height = (x: number) => -((x - 65) ** 2) / 165 + 52
const heart = computed(() =>
  Array.from({ length: 401 }, (_, n) => {
    const [x, y] = joints(n / 400)[8]
    return [x * 4.7, -y * 4.7 - 9].join(',')
  }).join(' '),
)
function mobius(v: number) {
  return Array.from({ length: 180 }, (_, i) => {
    const a = (2 * Math.PI * i) / 179
    const r = 92 + v * Math.cos(a / 2)
    return [r * Math.cos(a), 0.54 * r * Math.sin(a) + 0.84 * v * Math.sin(a / 2)].join(',')
  }).join(' ')
}
</script>

<template>
  <svg
    :class="'cover ' + id"
    viewBox="-200 -90 400 180"
    :style="{ background: colors[0] }"
    :stroke="gradient"
    fill="none"
    aria-hidden="true"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      <linearGradient :id="'art-' + id" x2="1" y2=".25" x1="0" y1="0">
        <stop :stop-color="colors[1]" />
        <stop offset="1" :stop-color="colors[2]" />
      </linearGradient>
    </defs>
    <g v-if="id === 'complex'" transform="translate(0 1)">
      <circle
        v-for="n in 21"
        :key="n"
        :cx="pt((n * 2 * Math.PI) / 21, 39)[0]"
        :cy="pt((n * 2 * Math.PI) / 21, 39)[1]"
        r="39"
        stroke-width=".8"
      />
      <circle r="78" opacity=".5" />
      <circle r="3" :fill="colors[1]" />
      <circle
        v-for="n in 7"
        :key="n"
        :cx="pt((n * 2 * Math.PI) / 7, 78)[0]"
        :cy="pt((n * 2 * Math.PI) / 7, 78)[1]"
        r="3.3"
        fill="#ffdea5"
      />
    </g>
    <g v-if="id === 'waves'">
      <polyline
        v-for="n of 34"
        :key="n"
        :points="
          curve(
            (x) =>
              Math.sin(x * 0.031 + n * 0.065) * (65 * Math.exp(-0.000042 * x * x)) + Math.sin(x * 0.016) * n * 0.78,
          )
        "
        stroke-width=".95"
        :opacity="0.28 + (0.7 * n) / 34"
      />
    </g>
    <g v-if="id === 'calculus'">
      <path
        v-for="n in 38"
        :key="n"
        :d="'M' + (n * 5 - 66) + ' 61 V' + height(n * 5 - 66)"
        stroke="#aeabff"
        stroke-width="3.2"
        :opacity="0.14 + n * 0.011"
      />
      <path d="M-180 61H180" stroke="#929dce" />
      <polyline :points="curve(height)" stroke-width="2.2" />
      <path d="M-130 -82.22L102 111.82" stroke="#ffda98" stroke-width="2" />
      <circle cx="-4" :cy="height(-4)" r="5.6" fill="#ffda98" stroke-width="0" />
    </g>
    <g v-if="id === 'linear'" transform="translate(0 3)">
      <g v-for="n in 6" :key="n" :transform="'translate(0 ' + (54 - n * 15) + ')'" :opacity="0.23 + n * 0.09">
        <path
          v-for="i in 6"
          :key="i"
          :d="
            'M' +
            ((i - 1) * 17 - 85) +
            ' ' +
            (i - 1) * 8 +
            ' l85 -40 M' +
            ((i - 1) * 17 - 85) +
            ' ' +
            (1 - i) * 8 +
            ' l85 40'
          "
          stroke-width=".9"
        />
        <g v-for="i in 6" :key="'d' + i">
          <circle
            v-for="j in 6"
            :key="j"
            :cx="(i + j - 7) * 17"
            :cy="(i - j) * 8"
            r="2.1"
            :fill="n > 3 ? '#ffda94' : '#53dbda'"
            stroke="none"
          />
        </g>
      </g>
    </g>
    <g v-if="id === 'matrices'" transform="matrix(1 0 -.83 1 0 0)">
      <path
        v-for="n in 31"
        :key="n"
        :d="'M-310 ' + (n - 16) * 21 + ' h620 M' + (n - 16) * 21 + ' -100 v200'"
        stroke="#619ec2"
        opacity=".4"
      />
      <circle v-for="n in 14" :key="n" cy="0" :r="n * 5.4" stroke-width="1.2" :opacity="0.23 + 0.055 * n" />
      <path d="M-77 0H77M0 -77V77" stroke="#ffddaa" stroke-width="2" />
    </g>
    <g v-if="id === 'drawing'">
      <polygon
        v-for="n in 13"
        :key="n"
        :points="heart"
        :transform="'scale(' + (0.37 + n * 0.048) + ')'"
        :opacity="n * 0.073"
      />
      <polygon :points="heart" stroke-width="2.5" />
    </g>

    <g v-if="id === 'fractions'" transform="translate(-76 -76)">
      <g
        v-for="n in 7"
        :key="n"
        :transform="
          'translate(' +
          (152 - 152 * 0.5 ** (n - 1)) +
          ' ' +
          (152 - 152 * 0.5 ** (n - 1)) +
          ') scale(' +
          0.5 ** (n - 1) +
          ')'
        "
        vector-effect="non-scaling-stroke"
      >
        <path d="M0 0H76V152H0Z" fill="#8de1d8" fill-opacity=".26" stroke-width="2" />
        <path d="M76 0H152V76H76Z" fill="#ffbf7a" fill-opacity=".38" stroke-width="2" />
        <path d="M0 152Q0 0 152 0" stroke="#ffedbd" stroke-width="2" />
      </g>
    </g>
    <g v-if="id === 'algebra'">
      <polyline
        v-for="i in 31"
        :key="i"
        :points="curve((x) => 62 - (x - (i - 16) * 6) ** 2 / 65)"
        stroke-width="1.2"
        :opacity="0.36 + i / 54"
      />
      <path d="M-160 2H160" stroke="#ffe19c" stroke-width="2" />
      <circle v-for="d in [-1, 1]" :key="d" :cx="d * 62.45" cy="2" r="5" fill="#ffe19c" />
    </g>
    <g v-if="id === 'numbers'">
      <path
        v-for="i in 79"
        :key="i"
        :d="'M' + pt((2 * Math.PI * i) / 79, 78) + 'L' + pt((2 * Math.PI * i * 11) / 79, 78)"
        stroke-width=".9"
      />
      <circle r="78" />
    </g>
    <g v-if="id === 'geometry'" transform="scale(.96)">
      <path
        v-for="i in 12"
        :key="i"
        :transform="'rotate(' + 90 * i + ') scale(' + 0.87 ** Math.floor((i - 1) / 4) + ')'"
        d="M-80 -80H80L-80 -14Z"
        fill="#69d5d1"
        fill-opacity=".09"
      />
      <path d="M-80 -14L14 -80L80 14L-14 80Z" stroke-width="3" fill="#ffc07f" fill-opacity=".22" />
    </g>
    <g v-if="id === 'trigonometry'">
      <circle cx="-92" r="62" />
      <path d="M-154 0H183 M-92 -62V62 M-61 -53.69H-30" stroke="#cebad5" />
      <path d="M-92 0L-61 -53.69V0Z" stroke="#ffc270" stroke-width="2" fill="#ffc27033" />
      <polyline
        :points="
          Array.from({ length: 200 }, (_, j) =>
            [j - 30, -62 * Math.sin(Math.PI / 3 - (j * Math.PI) / 90)].join(','),
          ).join(' ')
        "
        stroke-width="3"
      />
      <circle cx="-61" cy="-53.69" r="5" fill="#ffddad" />
    </g>

    <g v-if="id === 'probability'">
      <path
        v-for="i in 63"
        :key="i"
        :d="'M' + (i - 32) * 5 + ' 68v' + -134 * Math.exp(-0.006 * (i - 32) ** 2)"
        stroke="#69cace"
        stroke-width="3"
      />
      <polyline :points="curve((x) => 68 - 134 * Math.exp(-0.00024 * x * x))" stroke="#ffe6b3" stroke-width="2" />
    </g>
    <g v-if="id === 'statistics'">
      <g v-for="i in 45" :key="i" :transform="'translate(' + (i - 23) * 6 + ' ' + -(i - 23) * 2 + ')'">
        <path
          :d="'M0 0v' + Math.sin(i * 4) * Math.cos(i * 2) * 46"
          class="residual"
          stroke="#ffc197"
          opacity=".46"
        />
        <circle :cy="Math.sin(i * 4) * Math.cos(i * 2) * 46" r="3.75" :fill="i % 2 ? '#ff9287' : '#ffe2b9'" />
      </g>
      <path d="M-183 61L183 -61" stroke="#e49cbb" stroke-width="2" />
    </g>
    <g v-if="id === 'graphs'">
      <g v-for="i in 10" :key="i" :transform="'translate(' + pt((i * Math.PI) / 5, 78) + ')'">
        <path
          v-for="k in [1, 3, 4]"
          :key="k"
          :d="'M0 0L' + pt(((i + k) * Math.PI) / 5, 78).map((v, n) => v - pt((i * Math.PI) / 5, 78)[n])"
          stroke="#6dd9cf"
          opacity=".8"
        />
        <circle r="5" fill="#ffd888" />
      </g>
    </g>
    <g v-if="id === 'topology'" transform="rotate(-18)">
      <polyline v-for="n in 25" :key="n" :points="mobius((n - 13) * 2.7)" :opacity="0.35 + 0.024 * n" />
    </g>

    <g v-if="id === 'bayes'">
      <g v-for="i in 9" :key="i">
        <rect
          v-for="j in 17"
          :key="j"
          :x="17 * (j - 9) - 6"
          :y="17 * (i - 5) - 5"
          width="12"
          height="10"
          rx="2"
          :fill="j < 6 ? '#efbd75' : '#528098'"
          stroke="none"
        />
        <circle
          v-for="j in i < 8 ? 5 : 2"
          :key="'seal' + j"
          :cx="17 * ((i < 8 ? j : 5 + j * 3) - 9)"
          :cy="17 * (i - 5)"
          r="4.2"
          stroke="#124757"
          fill="#86fff1"
        />
      </g>
    </g>

    <g v-if="id === 'logic'">
      <circle v-for="i in 8" :key="i" :cx="-34" :r="28 + 5 * i" stroke="#74e0dc" opacity=".76" />
      <circle v-for="i in 8" :key="i" :cx="34" :r="28 + 5 * i" stroke="#ffc583" opacity=".76" />
      <path d="M0 -58.89 A68 68 0 0 1 0 58.89 A68 68 0 0 1 0 -58.89" fill="#92f5db4d" />
    </g>
    <g v-if="id === 'symmetry'">
      <g v-for="i in 6" :key="i" :transform="'rotate(' + i * 60 + ')'">
        <path
          v-for="j in 6"
          :key="j"
          :transform="'scale(' + (1 - j * 0.083) + ')'"
          d="M0 0L-29 -49L0 -79L29 -49Z"
          stroke-width="1.2"
        />
      </g>
    </g>
    <g v-if="id === 'dynamics'">
      <polyline
        v-for="i in 19"
        :key="i"
        :points="curve((x) => 77 - (0.22 + i * 0.25) * Math.exp(x / 39))"
        stroke-width="1.5"
      />
    </g>
    <g v-if="id === 'numerics'">
      <path
        v-for="i of 10"
        :key="i"
        :d="'M' + -168 / 1.55 ** (i - 1) + ' ' + (16 * i - 88) + 'h' + 336 / 1.55 ** (i - 1)"
        :stroke="i % 2 ? '#ffcd85' : '#ba9ffa'"
        stroke-width="9"
      />
      <path d="M0 -80V83" stroke="#d3ceff" stroke-dasharray="4 3" />
    </g>
    <g v-if="id === 'optimization'">
      <path d="M-80 60V-60H0L80 0V60Z" fill="#65efcb44" stroke-width="2" />
      <path
        v-for="i in 23"
        :key="i"
        :d="'M' + (16 * i - 252) + ' -90l128 180'"
        stroke="#ffcd79"
        :opacity="0.22 + 0.02 * i"
      />
      <circle cx="80" r="6" fill="#ffcf8e" />
    </g>
    <g v-if="id === 'integers'">
      <g transform="scale(1 .76) rotate(30)">
        <g v-for="i in 7" :key="i">
          <path
            v-for="j in 7"
            :key="j"
            d="M-12 -7 0 -14 12 -7V7L0 14 -12 7Z M-12 -7 0 0 12 -7 M0 0V14"
            :transform="'translate(' + ((i - 4) * 27 + (j - 4) * 13.5) + ' ' + (j - 4) * 24 + ')'"
            :fill="(i + j) % 3 ? colors[1] : colors[2]"
            :fill-opacity="((i + 2 * j) % 4) * 0.2"
            :stroke="(i + j) % 3 ? colors[1] : colors[2]"
          />
        </g>
      </g>
    </g>
    <g v-if="id === 'binary'">
      <g v-for="k in 6" :key="k" :transform="'translate(-144 ' + (23 * k - 81) + ')'">
        <rect
          v-for="j in 2 ** (k - 1)"
          :key="j"
          :x="((j - 1) * 288) / 2 ** (k - 1)"
          :width="288 / 2 ** (k - 1) - 3"
          height="16"
          rx="3"
          :fill="gradient"
          :opacity="j % 2 ? 0.85 : 0.25"
        />
      </g>
    </g>
    <g v-if="id === 'decimal'">
      <g v-for="k in 10" :key="k" :transform="'translate(0 ' + (14 * k - 76) + ') skewX(-22)'">
        <rect
          v-for="j in 10"
          :key="j"
          :x="(j - 5.5) * 18 - 7"
          y="-5"
          width="14"
          height="10"
          rx="2"
          :stroke="k < 7 ? colors[1] : colors[2]"
          :fill="k < 7 ? colors[1] : colors[2]"
          :opacity="k === 7 && j <= 5 ? 0.96 : 0.6"
          :fill-opacity="k > 7 || (k === 7 && j > 5) ? 0.08 : 0.9"
        />
      </g>
    </g>
    <g v-if="id === 'bounds'">
      <g transform="rotate(-14)">
        <g v-for="k in 7" :key="k">
          <rect :x="-148 + k * 14" :y="k * 18 - 77" :width="296 - k * 28" height="9" rx="4" :fill="gradient" />
          <circle :cx="-148 + k * 14" :cy="k * 18 - 72.5" r="5" :fill="colors[1]" />
          <circle :cx="148 - k * 14" :cy="k * 18 - 72.5" r="5" :fill="colors[2]" />
        </g>
        <path d="M0 -75V75" stroke="white" stroke-dasharray="2 4" />
      </g>
    </g>
    <g v-if="id === 'roots'">
      <g v-for="k in 17" :key="k">
        <polyline
          :points="curve((x) => 0.000074 * x * (x - 94) * (x + 94) + (k - 9) * 6)"
          stroke-width="1.2"
          :opacity="k === 9 ? 1 : 0.38"
        />
      </g>
      <path d="M-155 0H155" />
      <circle v-for="i of [-94, 0, 94]" :key="i" :cx="i" r="6.5" fill="#ffd278" />
    </g>
    <g v-if="id === 'integral'">
      <g v-for="i in 30" :key="i">
        <rect
          :x="-155 + i * 10"
          :y="25 - 79 * Math.cos(i * 0.143 - 1.43)"
          width="8"
          :height="37 + 79 * Math.cos(i * 0.143 - 1.43) > 0 ? 37 + 79 * Math.cos(i * 0.143 - 1.43) : 0"
          :fill="gradient"
          :opacity="0.45 + (0.5 * i) / 30"
        />
      </g>
      <polyline :points="curve((x) => 25 - 79 * Math.cos((x + 151) * 0.0143 - 1.43))" stroke-width="3" />
    </g>
    <g v-if="id === 'galois'">
      <g v-for="i of 8" :key="i" :transform="'rotate(' + i * 15 + ')'">
        <polygon points="0,-78 68,39 -68,39" :opacity="0.24 + i * 0.075" />
        <circle cy="-78" r="3.5" :fill="colors[1]" />
      </g>
      <circle r="17" :fill="colors[2]" fill-opacity=".45" />
    </g>
    <g v-if="id === 'numberfields'">
      <g transform="rotate(-12)">
        <path
          v-for="i in 11"
          :key="i"
          :d="'M' + (i * 20 - 120) + ' -54 l70 108 M-100 ' + (i * 11 - 66) + ' l200 -42'"
          opacity=".75"
        />
        <polygon points="-73,20 7,-2 68,35 -12,57" :fill="gradient" fill-opacity=".8" />
        <path d="M-73 20 7 -2M-73 20 -12 57" stroke="white" stroke-width="3" />
      </g>
    </g>
    <g v-if="id === 'elliptic'">
      <g transform="translate(-18 0)">
        <polyline
          v-for="b in [-1, 1]"
          :key="b"
          :points="
            Array.from({ length: 241 }, (_, i) => {
              const x =
                (b < 0 ? -1.414 : 1.414) + (b < 0 ? 1.414 : 1.26) * Math.sin(((i - 120) * Math.PI) / 240) ** 2
              return [60 * x, Math.sign(i - 120) * Math.sqrt(Math.max(0, x * x * x - 2 * x)) * 26].join(',')
            }).join(' ')
          "
          stroke-width="3"
        />
        <path d="M-123 53 154 -67" stroke="#96e8ea" stroke-width="1.6" />
        <circle v-for="i of [-1, 0, 2]" :key="i" :cx="60 * i" :cy="-26 * i" r="4.5" fill="#fbe7b4" />
      </g>
    </g>
    <g v-if="id === 'primes'">
      <g v-for="i in 10" :key="i" :transform="'translate(' + (i - 5.5) * 24 + ' 0)'">
        <circle
          v-for="j in 6"
          :key="j"
          :cy="(j - 3.5) * 24"
          :r="[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59].includes((j - 1) * 10 + i) ? 8 : 2"
          :fill="j % 2 ? colors[1] : colors[2]"
        />
      </g>
    </g>
    <g v-if="id === 'padic'">
      <g v-for="a in 3" :key="a" :transform="'rotate(' + a * 120 + ') translate(0 -44)'">
        <circle r="37" :stroke="colors[2]" />
        <g v-for="b in 3" :key="b" :transform="'rotate(' + 120 * b + ') translate(0 -19)'">
          <circle r="16" :stroke="colors[1]" />
          <circle
            v-for="c in 3"
            :key="c"
            :transform="'rotate(' + 120 * c + ') translate(0 -8)'"
            r="6"
            :fill="gradient"
          />
        </g>
      </g>
    </g>
    <g v-if="id === 'lfunctions'">
      <g transform="rotate(-13)">
        <path
          v-for="n in 36"
          :key="n"
          :d="'M-125 ' + (n * 4 - 74) + ' Q0 ' + (n * 3 - 100) + ' 125 ' + (70 - ((n * 7) % 36) * 4)"
          stroke-width="1"
          :opacity="0.35 + (0.6 * n) / 36"
        />
        <path d="M-126 -72V72M126 -72V72" stroke-width="4" />
      </g>
    </g>
    <g v-if="id === 'units'">
      <g v-for="j in 3" :key="j" :transform="'translate(' + (j * 21 - 42) + ' ' + (j * 32 - 64) + ') rotate(-12)'">
        <rect x="-124" y="-12" width="248" height="24" rx="5" :fill="gradient" fill-opacity=".16" />
        <path
          v-for="i in 31"
          :key="i"
          :d="'M' + (i - 16) * 7.5 + ' -12v' + ((i - 1) % 5 ? 7 : 16)"
          stroke-width="2"
          :stroke="colors[(j % 2) + 1]"
        />
      </g>
    </g>
    <g v-if="id === 'sparse'">
      <g v-for="i in 9" :key="i" :transform="'translate(' + (i - 5) * 19 + ' 0) skewX(-16)'">
        <rect
          v-for="j in 9"
          :key="j"
          x="-7"
          :y="(j - 5) * 17 - 7"
          width="14"
          height="14"
          rx="3"
          :stroke="colors[2]"
          :stroke-opacity="0.36"
          :fill="colors[(i % 2) + 1]"
          :fill-opacity="i === j || j === ((i * 4) % 9) + 1 ? 0.9 : 0.025"
        />
      </g>
    </g>
    <g v-if="id === 'constants'">
      <g transform="translate(-4 -6)">
        <path d="M-157 58H157" stroke-width="2" />
        <circle v-for="n in 17" :key="n" :cx="(n - 9) * 12.5" cy="8" r="50" :opacity="0.22 + (0.72 * n) / 17" />
        <polyline
          :points="
            Array.from({ length: 101 }, (_, i) =>
              [-157 + 3.14 * i - 50 * Math.sin((Math.PI * i) / 50), 8 + 50 * Math.cos((Math.PI * i) / 50)].join(
                ',',
              ),
            ).join(' ')
          "
          stroke-width="3"
          :stroke="colors[1]"
        />
      </g>
    </g>
    <g v-if="id === 'sampling'">
      <g
        v-for="i in 71"
        :key="i"
        :transform="'rotate(' + i * 137.508 + ') translate(0 ' + Math.sqrt(i) * 9.7 + ')'"
      >
        <circle
          :r="i % 5 ? 4 : 6"
          :fill="colors[i % 5 ? 1 : 2]"
          :fill-opacity="i % 5 ? 0.38 : 1"
          :stroke="colors[i % 5 ? 1 : 2]"
        />
      </g>
    </g>
    <g v-if="id === 'distributions'">
      <polyline
        v-for="k in 17"
        :key="k"
        :points="curve((x) => 60 - 137 * Math.exp(-((x + 46 - k * 5) ** 2) / (1250 + 250 * k)))"
        :stroke-width="k === 9 ? 3 : 1"
        :opacity="k === 9 ? 1 : 0.54"
      />
    </g>
    <g v-if="id === 'fitting'">
      <polyline v-for="k in 14" :key="k" :points="curve((x) => x * (k * 0.04 - 0.53))" opacity=".29" />
      <path d="M-158 51 158 -51" stroke-width="2" />
      <circle
        v-for="n in 55"
        :key="n"
        :cx="(n - 28) * 5"
        :cy="-(n - 28) * 1.6 + Math.sin(n * 3.7) * 26 + Math.cos(n * 8) * 9"
        r="3.8"
        :fill="colors[(n % 2) + 1]"
      />
    </g>
    <g v-if="id === 'multivariate'">
      <ellipse rx="106" ry="63" :stroke="colors[1]" stroke-width="3" />
      <path
        v-for="n in 13"
        :key="n"
        :d="'M-149 ' + (112 - n * 6) + 'l298 -148'"
        :stroke="colors[2]"
        :opacity="n === 6 ? 1 : 0.3"
      />
      <circle v-for="n of [-1, 1]" :key="n" :cx="n * 81.3" :cy="-40.5 * n" r="5" fill="#ffdb92" />
    </g>
    <g v-if="id === 'series'">
      <polyline
        v-for="n in 18"
        :key="n"
        :points="curve((x) => -60 * ((1 - n / 18) * x * 0.023 + (n / 18) * Math.sin(x * 0.023)))"
        :opacity="n === 18 ? 1 : 0.32"
        :stroke-width="n === 18 ? 3 : 1"
      />
    </g>
    <g v-if="id === 'special'">
      <g v-for="n in 23" :key="n">
        <ellipse
          :rx="n * 5.6"
          :cy="54 - 111 * Math.exp(-0.008 * n * n)"
          :ry="n * 1.2"
          :stroke="colors[(n % 2) + 1]"
          :opacity="1 - 0.017 * n"
        />
      </g>
    </g>
    <g v-if="id === 'wire'">
      <g v-for="k in 6" :key="k">
        <path
          :d="
            'M-190 ' + (k * 18 - 63) + ' C-32 ' + (k * 18 - 63) + ' 32 ' + (64 - k * 18) + ' 190 ' + (64 - k * 18)
          "
          :stroke="colors[1]"
          opacity=".5"
        />
        <rect
          v-for="n of [-1, 1]"
          :key="n"
          :x="n * 112 - 26"
          :y="k * 18 - 70"
          rx="5"
          width="52"
          height="14"
          :fill="colors[1 + ((k + (n < 0 ? 1 : 0)) % 2)]"
        />
      </g>
    </g>
    <g v-if="id === 'bridges'">
      <g v-for="i in 16" :key="i" :transform="'translate(' + (i - 8.5) * 9 + ' 0) skewY(-18)'">
        <rect
          x="-27"
          y="-47"
          width="54"
          height="94"
          rx="14"
          :stroke="colors[(i % 2) + 1]"
          :fill="colors[0]"
          stroke-width="2"
        />
      </g>
      <path d="M-170 0H170" stroke-dasharray="6 6" stroke-width="4" />
    </g>
    <g v-if="id === 'parallel'">
      <g v-for="n in 8" :key="n">
        <path
          :d="
            'M-130 ' +
            (n * 20 - 90) +
            ' H-64L-29 ' +
            (40 * Math.ceil(n / 2) - 100) +
            ' H20L56 ' +
            (Math.ceil(n / 4) * 80 - 120) +
            'H75L116 0H150'
          "
          stroke-width="2"
          :stroke="colors[n <= 4 ? 1 : 2]"
        />
        <circle cx="-130" :cy="n * 20 - 90" r="5" :fill="colors[n <= 4 ? 1 : 2]" />
      </g>
      <circle cx="150" r="9" :fill="gradient" />
    </g>
    <g v-if="id === 'polynomials'">
      <g transform="skewX(-19)">
        <g v-for="n in 8" :key="n">
          <rect
            v-for="j in 1 + (n % 4) ** 2"
            :key="j"
            :x="(n - 4.5) * 24"
            :y="68 - j * 14"
            width="20"
            height="11"
            rx="2"
            :fill="colors[((n - 1) % 2) + 1]"
            :opacity="j * 0.064 + 0.38"
          />
        </g>
      </g>
    </g>
    <g v-if="id === 'exact'">
      <g transform="translate(0 -4)">
        <path
          v-for="n in 12"
          :key="n"
          :transform="'scale(' + n / 12 + ')'"
          d="M-79 -36 0 -76 79 -36V42L0 82 -79 42Z M-79 -36 0 4 79 -36 M0 4V82"
          :opacity="0.4 + n * 0.045"
          stroke-width="1.8"
        />
      </g>
    </g>
    <g v-if="id === 'convolution'">
      <g v-for="i of 39" :key="i">
        <path
          :d="'M' + (i - 20) * 7 + ' 14 v' + -1 * Math.exp(-((i - 13) ** 2) / 52) * (50 + 23 * Math.cos(i * 2.7))"
          :stroke="colors[1]"
          stroke-width="4"
        />
        <path
          :d="'M' + (i - 20) * 7 + ' 22 v' + Math.exp(-((i - 23) ** 2) / 52) * (30 + 18 * Math.cos((i - 10) * 2.7))"
          :stroke="colors[2]"
          stroke-width="4"
        />
      </g>
    </g>
    <g v-if="id === 'headphones'">
      <path d="M-71 22V-9a71 69 0 0 1 142 0V22" :stroke="gradient" stroke-width="11" />
      <g v-for="side in [-1, 1]" :key="side" :transform="'scale(' + side + ' 1)'">
        <rect
          x="49"
          y="-9"
          width="32"
          height="73"
          rx="14"
          transform="rotate(11 65 27)"
          :fill="colors[1]"
          stroke-width="5"
        />
        <path
          v-for="n in 4"
          :key="n"
          :d="'M' + (91 + 12 * n) + ' ' + (21 - n * 11) + ' q' + 9 * n + ' ' + n * 11 + ' 0 ' + 22 * n"
          stroke-width="2.5"
          :opacity="1.1 - 0.19 * n"
          :stroke="colors[2]"
        />
      </g>
      <polyline :points="curve((x) => (x > 45 || x < -45 ? 22 : 22 + 17 * Math.sin(x * 0.14)))" stroke-width="2" />
    </g>
    <g v-if="id === 'printing'">
      <g transform="rotate(-12)">
        <rect x="-62" y="-78" width="124" height="156" fill="#ffd6a2" stroke-width="0" />
        <rect x="-50" y="-65" width="100" height="129" :fill="colors[0]" />
        <circle cx="16" cy="-30" r="22" :fill="colors[1]" />
        <path d="M-43 13 H37L23 28H-32Z M-23 1 H20V10H-23Z M-13 -10H4V-2H-13Z" :fill="colors[2]" />
        <path
          v-for="n of 4"
          :key="n"
          :d="'M-47 ' + (28 + n * 7) + ' q12 -5 24 0t24 0t24 0t22 0'"
          :stroke="colors[2]"
          stroke-width="2"
        />
      </g>
      <path
        v-for="i in [-1, 1]"
        :key="i"
        :d="'M' + i * 95 + ' -75V75M' + i * 102 + ' -70h' + 14 * i + 'M' + i * 102 + ' 70h' + 14 * i"
        stroke-dasharray="2 4"
      />
    </g>
    <g v-if="id === 'umbrella'">
      <path
        v-for="i in 50"
        :key="i"
        :d="'M' + (((i * 39) % 320) - 160) + ' ' + (((i * 67) % 174) - 97) + 'l-9 17'"
        :stroke="colors[1]"
        stroke-width="2"
        opacity=".6"
      />
      <g transform="rotate(14)">
        <path d="M0 -70V53a15 15 0 0 0 30 0" stroke="#deefff" stroke-width="5" />
        <path
          d="M-90 6C-80 -87 80 -87 90 6Q68 -10 45 6Q22 -10 0 6Q-22 -10 -45 6Q-68 -10 -90 6Z"
          :fill="colors[2]"
        />
        <path d="M-45 6Q-30 -64 0 -64Q30 -64 45 6Q22 -10 0 6Q-22 -10 -45 6" fill="#f0885e" />
      </g>
    </g>
    <g v-if="id === 'bakery'">
      <g transform="rotate(-12)">
        <rect x="-125" y="-61" width="250" height="122" rx="17" stroke-width="3" />
        <g v-for="n in 4" :key="n" :transform="'translate(' + (n - 2.5) * 57 + ' 0)'">
          <rect x="-22" y="-47" width="44" height="94" rx="22" :fill="gradient" />
          <path
            d="M-12 -17L12 -29 M-12 4L12 -8 M-12 25 12 13"
            stroke="#ae5640"
            stroke-width="5"
            stroke-linecap="round"
          />
        </g>
      </g>
    </g>
    <g v-if="id === 'sorting'">
      <g transform="rotate(-14)">
        <rect x="-164" y="25" width="328" height="31" rx="15" stroke-width="2" />
        <circle v-for="n in 14" :key="n" :cx="(n - 7.5) * 22.5" cy="40" r="8" :fill="colors[1]" fill-opacity=".3" />
        <g v-for="n in 3" :key="n" :transform="'translate(' + (n - 2) * 79 + ' -6)'">
          <rect x="-33" y="-28" width="66" height="53" rx="4" :fill="colors[2]" />
          <path d="M-6 -28H6V-7H-6Z" fill="#cb8150" stroke="none" />
          <path d="M-23 3H-8V13H-23Z" fill="#fff2d7" stroke="none" />
        </g>
      </g>
    </g>
    <g v-if="id === 'pixels'">
      <g v-for="i in 12" :key="i" :transform="'translate(' + (i - 6.5) * 20 + ' 0)'">
        <rect
          v-for="j in 8"
          :key="j"
          x="-8"
          :y="(j - 5) * 20 + 2"
          width="16"
          height="16"
          rx="4"
          :fill="Math.abs(i - 6.5) < 1 && Math.abs(j - 4.5) < 1 ? '#fffbc4' : colors[Math.abs(i - 6.5) < 3 ? 2 : 1]"
          :fill-opacity="1 - 0.129 * Math.hypot(i - 6.5, j - 4.5)"
          stroke="none"
        />
      </g>
    </g>
    <g v-if="id === 'continued'">
      <g
        v-for="(w, i) in [144, 89, 55, 34, 21, 13]"
        :key="w"
        :transform="'translate(' + [-116, 28, 62, 28, 28, 49][i] + ' ' + [-72, -72, 17, 38, 17, 17][i] + ')'"
      >
        <rect :width="w - 3" :height="w - 3" :fill="colors[1 + (i % 2)]" rx="4" :opacity="0.45 + i * 0.09" />
      </g>
    </g>
    <g v-if="id === 'egyptian'">
      <g v-for="(n, i) in [2, 3, 6]" :transform="'translate(' + (i - 1) * 110 + ' 0)'">
        <circle r="47" :stroke="colors[1]" fill="none" stroke-width="2" />
        <path
          :fill="colors[2]"
          :d="'M0 0V-47A47 47 0 0 1 ' + 47 * Math.sin(6.283 / n) + ' ' + -47 * Math.cos(6.283 / n) + 'Z'"
        />
        <path v-for="j in n" d="M0 0V-47" :transform="'rotate(' + (360 * j) / n + ')'" :stroke="colors[1]" />
      </g>
    </g>
    <g v-if="id === 'bitwise'">
      <g
        v-for="(row, i) of ['10110101', '10101010', '10100000']"
        :transform="'translate(-137 ' + (i * 42 - 57) + ')'"
      >
        <rect
          v-for="(bit, j) of row.split('')"
          :x="j * 35"
          width="28"
          height="28"
          rx="6"
          :fill="colors[1 + (i % 2)]"
          :opacity="bit === '1' ? 1 : 0.13"
        />
      </g>
    </g>
    <g v-if="id === 'summaries'">
      <rect
        v-for="(h, i) of [1, 3, 2, 5, 7, 6, 4, 3, 2, 1]"
        :x="i * 28 - 138"
        :y="60 - h * 18"
        width="21"
        :height="h * 18"
        rx="4"
        :fill="gradient"
      />
      <path d="M-12 75V-75" stroke-width="3" :stroke="colors[2]" />
    </g>
    <g v-if="id === 'regression'">
      <circle
        v-for="i in 42"
        :cx="i * 7 - 150"
        :cy="45 - i * 2.1 + 20 * Math.sin(i * i * 4) + 14 * Math.cos(i * 13)"
        :fill="colors[1]"
        r="4"
      />
      <path d="M-160 48L160 -48" :stroke="colors[2]" stroke-width="3" />
    </g>
    <g v-if="id === 'arrivals'">
      <g v-for="(x, i) of [-148, -136, -64, -20, -3, 9, 66, 119, 136]" :transform="'translate(' + x + ' 0)'">
        <path d="M0 -42V42" :stroke="colors[1]" stroke-width="2" />
        <circle cy="-42" r="5" :fill="colors[2]" />
      </g>
      <path
        d="M-64 26Q-42 6 -20 26M9 26Q38 -8 66 26M-136 26Q-100 -23 -64 26"
        :stroke="colors[2]"
        stroke-width="3"
      />
    </g>
    <g v-if="id === 'euler'">
      <g v-for="j in 5" :transform="'translate(0 ' + (j - 3) * 31 + ')'">
        <circle
          v-for="i in 21"
          :cx="14 * (i - 11)"
          :r="i % [2, 3, 5, 7, 11][j - 1] ? 3 : 6"
          :opacity="i % [2, 3, 5, 7, 11][j - 1] ? 0.26 : 1"
          :fill="colors[1 + (j % 2)]"
        />
      </g>
    </g>
    <g v-if="id === 'zeta'">
      <polyline
        v-for="k in 14"
        :points="curve((x) => -2300 / (Math.abs(x) < 1 ? 1 : x) + (k - 7) * 4)"
        :opacity="k / 16"
        :stroke="colors[1 + (k % 2)]"
        stroke-width="2"
      />
      <path d="M0 -80V80" stroke-dasharray="4 6" stroke="#fff8" />
    </g>
    <g v-if="id === 'quadratic'">
      <g v-for="j in 9" :transform="'translate(0 ' + (j - 5) * 19 + ')'">
        <circle
          v-for="i in 15"
          :cx="19 * (i - 8)"
          :r="(j - 5) ** 2 + (i - 8) ** 2 === 13 ? 6 : 3"
          :fill="colors[(j - 5) ** 2 + (i - 8) ** 2 === 13 ? 2 : 1]"
        />
      </g>
      <circle r="68.5" :stroke="colors[2]" stroke-width="2" />
    </g>
    <g v-if="id === 'normalforms'">
      <g v-for="i in 5" :transform="'translate(0 ' + (i - 3) * 30 + ')'">
        <rect
          v-for="j in 5"
          :x="(j - 3) * 44 - 17"
          y="-12"
          width="34"
          height="24"
          rx="4"
          :fill="colors[i === j ? 2 : 1]"
          :opacity="i === j ? 1 : 0.18"
        />
      </g>
    </g>
    <g v-if="id === 'kernel'">
      <path
        v-for="i in 11"
        :transform="'translate(' + (i - 6) * 31 + ' 0)'"
        d="M-92 70L92 -70"
        :stroke="colors[i === 6 ? 2 : 1]"
        :opacity="i === 6 ? 1 : 0.35"
        stroke-width="2"
      />
      <circle v-for="i in 5" :cx="(i - 3) * 40" :cy="(3 - i) * 30" :fill="colors[2]" r="6" />
    </g>
    <g v-if="id === 'integralbasis'">
      <g v-for="i in 7" :transform="'translate(' + (i % 2) * 20 + ' ' + (i - 4) * 25 + ')'">
        <circle v-for="j in 8" :cx="(j - 4.75) * 40" r="4.5" :fill="colors[(i % 2) + 1]" />
      </g>
      <path
        d="M-70 50L-30 50L30 -25L-10 -25Z"
        :stroke="colors[1]"
        stroke-width="3"
        :fill="colors[1]"
        fill-opacity=".25"
      />
    </g>
    <g v-if="id === 'confidence'">
      <path d="M0 -84V84" :stroke="colors[1]" stroke-width="2" stroke-dasharray="3 6" />
      <g
        v-for="(x, i) in [-42, 25, 59, -15, -88, 22]"
        :transform="'translate(' + x + ' ' + (i * 26 - 65) + ')'"
        :stroke="colors[i === 4 ? 2 : 1]"
      >
        <path d="M-69 -5V5M-69 0H69M69 -5V5" stroke-width="2" />
        <circle r="5" :fill="colors[i === 4 ? 2 : 1]" />
      </g>
    </g>
    <g v-if="id === 'diagnostics'">
      <polyline :points="curve((x) => 64 - 130 * Math.exp((-x * x) / 6900))" stroke-width="3" :stroke="colors[1]" />
      <path
        v-for="i in 15"
        :d="'M' + (i - 8) * 20 + ' 64v' + (-8 - (110 + 18 * Math.cos(17 * i)) * Math.exp(-((i - 8) ** 2) / 17))"
        :stroke="colors[2]"
        stroke-width="11"
        opacity=".65"
      />
    </g>
    <g v-if="id === 'classification'">
      <path d="M-61 90L61 -90" stroke-width="3" stroke="#fff9" />
      <g v-for="k in [-1, 1]">
        <circle
          v-for="i in 24"
          :cx="k * 87 + 58 * Math.sin(9 * i)"
          :cy="49 * Math.cos(i * i) - k * 15"
          r="5"
          :fill="colors[k === 1 ? 1 : 2]"
        />
      </g>
    </g>
    <g v-if="id === 'catenary'">
      <polyline
        v-for="i in 8"
        :points="curve((x) => -66 + (Math.cosh(1.6) - Math.cosh(x / 95)) * i * 10)"
        :stroke="colors[i === 8 ? 2 : 1]"
        :opacity="0.25 + i * 0.08"
        stroke-width="3"
      />
    </g>
    <g v-if="id === 'diffraction'">
      <path
        v-for="n in 201"
        :d="'M' + (n - 101) * 1.6 + ' -78v156'"
        :stroke="gradient"
        stroke-width="2"
        :opacity="n === 101 ? 1 : Math.abs((Math.sin((n - 101) / 9) * 9) / (n - 101))"
      />
    </g>
    <g v-if="id === 'cancellation'">
      <path
        v-for="i in 39"
        :d="'M' + (i - 20) * 8 + ' 28v' + (i % 5 ? 14 : 28)"
        :stroke="colors[1]"
        stroke-width="2"
      />
      <path d="M-150 -44H65M-150 0H82" stroke-width="20" :stroke="gradient" />
      <path d="M65 -66V18M82 -20V18" :stroke="colors[2]" stroke-width="3" />
    </g>
    <g v-if="id === 'randomart'">
      <circle
        v-for="i in 104"
        :cx="144 * Math.cos(i * i * 4.36)"
        :cy="68 * Math.sin(i * 37.67)"
        :r="2 + (i % 4)"
        :fill="colors[1 + (i % 2)]"
        opacity=".74"
      />
    </g>
    <g v-if="id === 'projection'">
      <path d="M-150 55L150 -55M-58 23L40 -70" stroke-width="3" :stroke="colors[1]" />
      <path d="M40 -70L58 -21" stroke-dasharray="5 6" :stroke="colors[2]" stroke-width="2" />
      <circle cx="40" cy="-70" r="6" :fill="colors[2]" />
      <circle cx="58" cy="-21" r="6" :fill="colors[1]" />
    </g>
    <g v-if="id === 'modes'">
      <polyline
        v-for="i in 12"
        :points="curve((x) => Math.sin(x / 48) * 12 * (i - 6.5))"
        :stroke="colors[i > 6 ? 1 : 2]"
        stroke-width="2"
      />
    </g>
    <g v-if="id === 'bessel'">
      <g transform="scale(1.5 .75)">
        <ellipse
          v-for="i in 13"
          :rx="i * 7"
          :ry="i * 7"
          :cy="7 * Math.cos(i * 0.75)"
          :stroke="colors[(i % 2) + 1]"
          fill="none"
          stroke-width="2"
        />
      </g>
    </g>
    <g v-if="id === 'orthogonal'">
      <polyline
        v-for="i in 6"
        :points="curve((x) => (Math.abs(x) > 150 ? 0 : 60 * Math.cos(i * Math.acos(x / 150))))"
        :stroke="colors[(i % 2) + 1]"
        stroke-width="2"
        :opacity="i * 0.15"
      />
    </g>
    <g v-if="id === 'pendulum'">
      <g
        v-for="i in 11"
        :transform="'translate(0 -72) rotate(' + 11 * (i - 6) + ')'"
        :opacity="0.3 + (0.7 * Math.abs(i - 6)) / 5"
      >
        <path d="M0 0V130" :stroke="colors[1]" />
        <circle cy="130" r="11" :fill="colors[(i % 2) + 1]" />
      </g>
    </g>
    <g v-if="id === 'ideals'">
      <g v-for="i in 15" :transform="'translate(' + (i - 8) * 20 + ' 0)'">
        <rect
          v-for="j in 7"
          :y="(j - 4) * 20"
          x="-4"
          width="8"
          height="8"
          :transform="'rotate(0)'"
          :fill="colors[(i + 2 * j) % 5 === 0 ? 2 : 1]"
          :opacity="(i + 2 * j) % 5 === 0 ? 1 : 0.35"
        />
      </g>
    </g>
    <g v-if="id === 'fieldunits'">
      <g v-for="k in [1, -1]" :transform="'scale(' + k + ' ' + k + ')'">
        <path d="M8 -81Q8 -22 35 -15T157 -5" :stroke="colors[1]" stroke-width="3" />
        <circle
          v-for="(pt, i) in [
            [9, -65],
            [17, -30],
            [35, -15],
            [76, -8],
            [144, -5],
          ]"
          :cx="pt[0]"
          :cy="pt[1]"
          :fill="colors[2]"
          r="5"
        />
      </g>
    </g>
    <g v-if="id === 'lambert'">
      <polyline
        v-for="i in 5"
        :points="curve((x) => -20 - (x / 40) * Math.exp(x / 40) * 40 * i)"
        :stroke="colors[(i % 2) + 1]"
        stroke-width="2"
        :opacity="i * 0.19"
      />
    </g>
    <g v-if="id === 'clocks'">
      <g v-for="i in 12" :transform="'rotate(' + i * 30 + ')'">
        <circle cy="-67" r="6" :fill="colors[i % 3 ? 1 : 2]" />
      </g>
      <path d="M-50 -30L0 0L38 -38" :stroke="colors[2]" stroke-width="4" />
    </g>
    <g v-if="id === 'divisors'">
      <g v-for="i in 4" :transform="'translate(0 ' + (i * 41 - 102.5) + ')'">
        <rect
          v-for="j in i * 3"
          :x="((j - 1) * 288) / (3 * i) - 144"
          width="19"
          height="24"
          rx="4"
          :fill="colors[1 + (i % 2)]"
        />
      </g>
    </g>
    <g v-if="id === 'recurrences'">
      <path
        v-for="(v, i) in [1, 1, 2, 3, 5, 8, 13, 21, 34]"
        :d="'M' + (i - 4) * 30 + ' 63v' + -4 * v"
        :stroke="gradient"
        stroke-width="18"
        stroke-linecap="round"
      />
    </g>
    <g v-if="id === 'cubes'">
      <g v-for="i in 2" :transform="i === 1 ? 'translate(-50 11)' : 'translate(93 20) scale(.5)'">
        <path d="M-64 -32L0 -64L64 -32V32L0 64L-64 32Z" :fill="colors[i]" />
        <path d="M-64 -32L0 0L64 -32M0 0V64" stroke="#153047" stroke-width="3" />
      </g>
    </g>
    <g v-if="id === 'factorizations'">
      <g v-for="k in [-1, 1]" :transform="'translate(' + k * 77 + ' 0) scale(' + k + ' ' + k + ')'">
        <path d="M-63 -63H63V63Z" :fill="colors[k > 0 ? 1 : 2]" opacity=".4" />
        <g v-for="i in 5">
          <circle v-for="j in i" :cx="(i - 3) * 26" :cy="(j - 3) * 26" r="6" :fill="colors[k > 0 ? 1 : 2]" />
        </g>
      </g>
    </g>
    <g v-if="id === 'matrixfunctions'">
      <rect
        v-for="i in 13"
        x="-44"
        y="-44"
        width="88"
        height="88"
        fill="none"
        :stroke="gradient"
        :transform="'translate(' + (i - 7) * 16 + ' 0) rotate(' + i * 12 + ')'"
        stroke-width="2.3"
        :opacity="i * 0.075"
      />
    </g>
    <g v-if="id === 'iteration'">
      <g transform="rotate(-15)">
        <ellipse v-for="i in 9" :rx="i * 17" :ry="i * 7" :stroke="colors[1]" stroke-width="1.5" opacity=".48" />
        <path d="M-130 29L-76 -46L-47 25L-32 -22L-9 9L0 0" :stroke="colors[2]" stroke-width="3" />
      </g>
    </g>
    <g v-if="id === 'modular'">
      <g v-for="i in 14" :transform="'translate(' + (i - 7.5) * 21 + ' 0)'">
        <path :d="'M0 0v' + 70 * Math.sin(i * i * 2)" stroke-width="12" :stroke="colors[(i % 2) + 1]" />
      </g>
      <path d="M-167 0H167" stroke="#fff9" />
    </g>
    <g v-if="id === 'eisenstein'">
      <g v-for="i in 9" :transform="'translate(' + (i - 5) * 7 + ' ' + (i - 5) * 18 + ')'">
        <circle
          v-for="j in 13"
          :cx="(j - 7) * 24"
          :r="1 + 6 / (1 + 0.14 * ((i - 5) ** 2 + (j - 7) ** 2))"
          :fill="colors[1 + ((i + j) % 2)]"
        />
      </g>
    </g>
    <g v-if="id === 'periods'">
      <g v-for="j in 2" :transform="'scale(' + (j === 1 ? 1 : -1) + ' 1)'">
        <polyline
          v-for="i in 7"
          :points="curve((x) => 65 - 130 * Math.exp(-((x - i * 12) ** 2) / (1150 + i * 90)))"
          :stroke="colors[j]"
          stroke-width="2"
          :opacity="i * 0.13"
        />
      </g>
    </g>
    <g v-if="id === 'echo'">
      <path
        v-for="i in 32"
        :d="
          'M' +
          (i - 16) * 10 +
          ' ' +
          -50 * Math.exp(-((i - 10) ** 2) / 22) * Math.sin(i * 3.51) +
          'V' +
          -44 * Math.exp(-((i - 23) ** 2) / 22) * Math.sin((i - 13) * 3.51)
        "
        :stroke="colors[i > 16 ? 2 : 1]"
        stroke-width="5"
      />
    </g>
    <g v-if="id === 'heating'">
      <g v-for="j in 8" :transform="'translate(0 ' + (j - 5) * 18 + ')'">
        <rect
          v-for="i in 16"
          :x="(i - 9) * 18"
          width="16"
          height="16"
          rx="3"
          :fill="colors[1 + ((i + j) % 2)]"
          :opacity="0.12 + 0.88 * Math.exp(-((i - 8.5) ** 2 + (j - 4.5) ** 2) / 14)"
        />
      </g>
    </g>
    <g v-if="id === 'interpolation'">
      <polyline
        v-for="k in 10"
        :points="curve((x) => 52 * Math.sin((x + k * 2) / 49) * Math.cos(x / 81))"
        :stroke="colors[1]"
        :opacity="0.12 + k * 0.06"
        stroke-width="2"
      />
      <circle
        v-for="x in [-128, -77, -38, 24, 60, 102, 144]"
        :cx="x"
        :cy="52 * Math.sin((x + 20) / 49) * Math.cos(x / 81)"
        :fill="colors[2]"
        r="5"
      />
    </g>
    <g v-if="id === 'trajectories'">
      <path
        v-for="i in 10"
        :d="'M-125 72Q0 ' + (-80 - i * 16) + ' ' + (61 + 8 * i) + ' 72'"
        :stroke="colors[1 + (i % 2)]"
        stroke-width="2"
        :opacity="i * 0.095"
      />
      <circle r="8" cx="-125" cy="72" :fill="colors[2]" />
    </g>
    <g v-if="id === 'gradients'">
      <g v-for="i in 10" transform="rotate(20)">
        <ellipse :rx="i * 14" :ry="i * 6.7" :stroke="colors[1]" opacity=".56" stroke-width="2" />
      </g>
      <path d="M115 -16L35 45L44 -5L18 22L4 -3L0 0" :stroke="colors[2]" stroke-width="3" />
    </g>
    <g v-if="id === 'approximants'">
      <polyline
        v-for="k in 7"
        :points="curve((x) => -74 * Math.tanh(x / 65) + Math.pow(x / 136, 3) * 6 * k)"
        :stroke="colors[1 + (k % 2)]"
        stroke-width="2"
      />
    </g>
    <g v-if="id === 'towers'">
      <g v-for="k in 4" :transform="'translate(0 ' + (74 - k * 28) + ') scale(' + (1.15 - k * 0.16) + ')'">
        <path
          d="M-111 0L0 -39L111 0L0 39Z"
          :stroke="colors[(k % 2) + 1]"
          stroke-width="3"
          :fill="colors[(k % 2) + 1]"
          fill-opacity=".22"
        />
      </g>
    </g>
    <g v-if="id === 'certificates'">
      <path
        d="M0 -62L-73 1L-118 60M-73 1L-28 60M0 -62L73 1L118 60M73 1L28 60"
        :stroke="colors[1]"
        stroke-width="2"
      />
      <circle v-for="x in [-118, -28, 28, 118]" :cx="x" cy="60" :fill="colors[2]" r="9" />
      <circle v-for="x in [-73, 73]" :cx="x" cy="1" :fill="colors[1]" r="11" />
      <circle cy="-62" :fill="colors[2]" r="15" />
    </g>
    <g v-if="id === 'powersums'">
      <g v-for="i of 9">
        <rect
          v-for="j of i"
          :x="(i - 5) * 31 - 13"
          :y="87 - 18 * j"
          width="25"
          height="14"
          rx="2"
          :fill="colors[1 + ((i + j) % 2)]"
          :opacity="0.5 + j / 19"
        />
      </g>
    </g>
    <g v-if="id === 'quadrature'">
      <rect
        v-for="i in 14"
        :x="(i - 8) * 20"
        :y="60 - 124 * Math.exp(-((i - 7.5) ** 2) / 16)"
        width="18"
        :height="124 * Math.exp(-((i - 7.5) ** 2) / 16)"
        :fill="colors[1]"
        opacity=".55"
      />
      <polyline :points="curve((x) => 60 - 124 * Math.exp((-x * x) / 6400))" :stroke="colors[2]" stroke-width="3" />
    </g>
    <g v-if="id === 'spectra'">
      <g v-for="j in 7" :transform="'translate(0 ' + (j - 4) * 22 + ')'">
        <polyline
          :points="curve((x) => -10 * Math.sin((j * Math.PI * (x + 152)) / 304))"
          :stroke="colors[1 + (j % 2)]"
          stroke-width="2.5"
        />
      </g>
    </g>
  </svg>
</template>
<style scoped>
.cover {
  width: 100%;
  aspect-ratio: 400/180;
  display: block;
}
</style>

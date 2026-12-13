<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import course from './geometry'
import { ease, position, reveal } from './motion'
const p = defineProps<BoardProps>()
const chapter = computed(() => course.lessons.find((l) => l.id === p.lesson)!)
const scene = computed(() => position(p))
const part = (s: number) => reveal(scene.value, s - 1)
const TAU = Math.PI * 2
const label = (n: number) => n.toFixed(2).replace('.', p.lang === 'fr' ? ',' : '.')
const floor = computed(() => {
  const tiles = p.step === 0 && !p.reduced ? 12.9 * ease(p.time / 3.2) : 13
  const turn = part(1)
  const drift = p.step === 2 && !p.reduced ? 0.34 * Math.sin(1.4 * p.time) : 0
  const apex = 384 * (1 + part(2) * (-0.5 + drift))
  return { tiles, turn, apex }
})
const square = computed(() => {
  const copies = p.step === 1 && !p.reduced ? p.time / 1.05 : 3
  const vary = p.step === 3 && !p.reduced ? Math.sin(p.time * 1.3) : 0
  const a = 54 * (4 + part(3) * (1.5 * vary - 0.5)),
    b = 378 - a
  return { a, b, c: Math.hypot(a, b), copies, cut: part(2), variable: part(3) }
})
// A sector spans 2π/n. Its chord and apothem determine the exact
// staggering of alternate slices when we assemble the strip.
const disc = computed(() => {
  const cut = part(1),
    row = part(2)
  const roll = p.step === 0 && !p.reduced ? ease((p.time % 7) / 5) : 1
  const wheel = 62
  const centre = 300 + (roll - 0.5) * TAU * wheel
  const n = p.step < 3 ? 12 : 12 * 2 ** (p.reduced ? 3 : Math.min(3, Math.floor(p.time / 1.2)))
  const r = 141 - 12 * row
  const a = Math.PI / n,
    half = r * Math.sin(a),
    h = r * Math.cos(a)
  const slices = Array.from({ length: n }, (_, i) => {
    const angle = ((i + 0.5) * 360) / n
    const delta = (((i % 2) * 180 - angle + 540) % 360) - 180
    return (
      'translate(' +
      (i - (n - 1) / 2) * half * row +
      ' ' +
      (i % 2 ? -0.5 : 0.5) * h * row +
      ') rotate(' +
      (angle + row * delta) +
      ')'
    )
  })
  return {
    cut,
    row,
    roll,
    centre,
    wheel,
    n,
    r,
    slices,
    wedge: 'M0 0L' + -half + ' ' + -h + 'A' + r + ' ' + r + ' 0 0 1 ' + half + ' ' + -h + 'Z',
  }
})
</script>
<template>
  <svg
    viewBox="0 0 600 500"
    class="geometry"
    role="img"
    :data-stage="p.lesson + '-' + step"
    :aria-label="chapter.steps[step].heading[lang]"
  >
    <defs>
      <linearGradient id="geo-a" x2="1" y2=".7">
        <stop stop-color="#6ce5d4" stop-opacity=".56" />
        <stop offset="1" stop-color="#229b9e" stop-opacity=".14" />
      </linearGradient>
      <linearGradient id="geo-b" x2=".4" y2="1">
        <stop stop-color="#ffc671" stop-opacity=".56" />
        <stop offset="1" stop-color="#ff898c" stop-opacity=".14" />
      </linearGradient>
      <pattern
        id="geo-hatch"
        width="11"
        height="11"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(35)"
      >
        <path d="M0 0V11" stroke="#bba5ff" stroke-width="3" opacity=".38" />
      </pattern>
    </defs>
    <g v-if="p.lesson === 'area'" transform="translate(108 75)">
      <rect width="384" height="288" class="frame" />
      <g
        v-for="i in 12"
        :key="i"
        :transform="'translate(' + (4 + ((i - 1) % 4) * 96) + ' ' + (4 + Math.floor((i - 1) / 4) * 96) + ')'"
      >
        <rect
          width="88"
          height="88"
          rx="7"
          class="mint"
          :opacity="(0.2 + 0.8 * ease(floor.tiles - i + 1)) * (1 - 0.9 * floor.turn)"
        />
        <text x="44" y="52" :opacity="ease(floor.tiles - i + 1) * (1 - floor.turn)">{{ i }}</text>
      </g>
      <text x="192" y="-24">4 m</text>
      <text x="-44" y="153">3 m</text>
      <g :opacity="floor.turn">
        <path :d="'M0 288H384L' + floor.apex + ' 0Z'" class="mint" />
        <path :d="'M384 288H' + floor.apex + 'V0Z'" class="gold" :opacity="part(2)" />
        <path :d="'M' + floor.apex + ' 0V288h-16v-16h16'" class="dash" :opacity="part(2)" />
        <circle :cx="floor.apex" cy="0" r="7" fill="#ffc671" />
        <text x="192" y="230" :opacity="1 - part(2)">6 m²</text>
      </g>
      <g :opacity="Math.sin(Math.PI * floor.turn)">
        <path d="M0 0H384L0 288Z" class="gold" :transform="'rotate(' + 180 * floor.turn + ' 192 144)'" />
      </g>
      <text x="192" y="375">
        {{ step === 0 ? '4 × 3 = 12 m²' : step === 1 ? '12 ÷ 2 = 6 m²' : '½ × 4 × 3 = 6 m²' }}
      </text>
    </g>
    <g v-else-if="p.lesson === 'pythagoras'" transform="translate(111 46)">
      <rect width="378" height="378" class="frame" :opacity="part(1)" />
      <g :opacity="1 - part(1)" transform="translate(81 108)">
        <rect width="216" height="162" class="frame" />
        <text x="136" y="110">c ?</text>
      </g>
      <g :transform="'translate(' + 81 * (1 - part(1)) + ' ' + 108 * (1 - part(1)) + ')'">
        <g
          v-for="k in [0, 1, 2, 3]"
          :key="k"
          :transform="'rotate(' + 90 * Math.min(k, square.copies) + ' 189 189)'"
          :opacity="k === 0 ? 1 : part(1) * reveal(square.copies, k - 1, 0.35)"
        >
          <path :d="'M0 0H' + square.a + 'L0 ' + square.b + 'Z'" :class="k % 2 ? 'gold' : 'mint'" />
          <path d="M0 18H18V0" class="line" />
          <text
            :transform="'translate(62 54) rotate(' + -90 * k + ')'"
            y="8"
            :opacity="square.cut * (1 - square.variable)"
          >
            6
          </text>
        </g>
        <text :x="square.a / 2" y="-15">{{ step === 3 ? 'a' : '4' }}</text>
        <text x="-22" :y="square.b / 2 + 8">{{ step === 3 ? 'b' : '3' }}</text>
        <text :x="square.a + square.b / 2" y="-15" :opacity="part(1)">{{ step === 3 ? 'b' : '3' }}</text>
      </g>
      <g :opacity="part(1) * reveal(square.copies, 2.5, 0.5)">
        <path
          :d="'M' + square.a + ' 0L378 ' + square.a + ' ' + square.b + ' 378 0 ' + square.b + 'Z'"
          class="centre"
        />
        <text x="189" y="199" class="big">{{ step === 2 ? '25' : 'c²' }}</text>
      </g>
      <text x="189" y="425">
        {{ ['c = ?', '7 × 7 = 49', '49 − 4 × 6 = 25', 'c ≈ ' + label(square.c / 54)][step] }}
      </text>
    </g>
    <g v-else>
      <g :opacity="1 - disc.cut">
        <path d="M36 279H564" class="frame" />
        <path
          d="M105.221 279H494.779"
          pathLength="1"
          :stroke-dasharray="disc.roll + ' 1'"
          stroke-width="6"
          stroke="#ffc671"
        />
        <g
          v-for="i in [0, 1, 2, 3]"
          :key="i"
          :transform="'translate(' + (300 - Math.PI * disc.wheel + 124 * i) + ' 290)'"
        >
          <path d="M0 0V21" class="line" />
          <text v-if="i < 3" x="62" y="52">2r</text>
        </g>
        <g :transform="'translate(' + disc.centre + ' 217) rotate(' + disc.roll * 360 + ')'">
          <circle :r="disc.wheel" class="mint" />
          <circle r="49" class="frame" />
          <path v-for="i in 8" :key="i" d="M0 0V62" class="line" :transform="'rotate(' + 45 * i + ')'" />
          <circle r="7" fill="#6ce5d4" />
          <circle cy="62" r="8" fill="#ffc671" />
        </g>
        <text x="300" y="95">π ≈ {{ lang === 'fr' ? '3,14159' : '3.14159' }}…</text>
      </g>
      <g :opacity="disc.cut" transform="translate(300 224)">
        <path
          v-for="(tr, i) in disc.slices"
          :key="i"
          :transform="tr"
          :d="disc.wedge"
          :class="i % 2 ? 'mint' : 'gold'"
          :stroke-width="disc.n > 24 ? 1.1 : 2.2"
        />
        <g :opacity="1 - disc.row">
          <text x="-64" y="-16">r</text>
          <path d="M0 0H-141" class="line" />
          <circle r="5" fill="#fff" />
        </g>
        <g :opacity="disc.row">
          <text y="-107">πr</text>
          <text x="251" y="8">r</text>
          <path d="M-202 -80V-88H202V-80M223 -65H231V65H223" class="line" />
        </g>
      </g>
      <text x="300" y="453">{{ step === 0 ? 'C = 2πr' : step === 3 ? 'πr × r = πr²' : '½ × 2πr = πr' }}</text>
    </g>
  </svg>
</template>
<style scoped>
.geometry {
  width: 100%;
  height: 100%;
  display: block;
  fill: none;
  stroke-linejoin: round;
}
text {
  font: 500 23px var(--font-mono, monospace);
  text-anchor: middle;
  fill: #fbf7ed;
  stroke: #0b1724;
  paint-order: stroke;
  stroke-width: 4;
}
.big {
  font-size: 34px;
}
.frame,
.line,
.dash,
.mint,
.gold,
.centre {
  stroke-width: 2;
}
.frame {
  stroke: #7294b7;
}
.line,
.dash {
  stroke: #fbf7ed;
}
.dash {
  stroke-dasharray: 6 5;
}
.mint {
  fill: url(#geo-a);
  stroke: #6ce5d4;
}
.gold {
  fill: url(#geo-b);
  stroke: #ffc671;
}
.centre {
  stroke: #bba5ff;
  fill: url(#geo-hatch);
}
</style>

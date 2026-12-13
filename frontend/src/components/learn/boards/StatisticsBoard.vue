<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { text, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()

const s = computed(() => position(p) + ({ average: 0, spread: 3, 'least-squares': 6 }[p.lesson] ?? 0))
const guess = ref(4)
const label = text('Predicted height', 'Hauteur prédite', '予測した高さ')
watch(
  () => p.step,
  () => (guess.value = 4),
)
function drag(e: PointerEvent) {
  if (e.type === 'pointerdown') (e.currentTarget as Element).setPointerCapture(e.pointerId)
  if (!(e.currentTarget as Element).hasPointerCapture(e.pointerId)) return
  const coord = new DOMPoint(e.clientX, e.clientY).matrixTransform(
    (e.currentTarget as SVGRectElement).getScreenCTM()!.inverse(),
  )
  guess.value = Math.max(0, Math.min(8, Math.round((coord.x - 60) / 6) / 10))
}
const cost = (x: number) => 50 + 5 * (x - 4) ** 2
const curve = Array.from({ length: 81 }, (_, i) => [60 + i * 6, 520 - 3.5 * cost(i / 10)].join(',')).join(' ')
const state = computed(() => {
  const t = s.value,
    move = reveal(t, 0),
    median = reveal(t, 1),
    open = reveal(t, 2),
    square = reveal(t, 3),
    sigma = reveal(t, 4) * (1 - reveal(t, 5)),
    chart = reveal(t, 7)
  const c = 3 + move - reveal(t, 5) + reveal(t, 6) + chart * (guess.value - 4)
  const scale = 47 - 23 * square
  let offset = 78
  const values = [1, 2, 3, 4, 5 + 5 * move].map((x, i) => {
    const y = 244 + (i - 2) * 78 * open * (1 - square) + (offset - 244) * square
    const side = Math.abs(x - c) * scale
    offset += side + 12
    return { x, y, side, px: 65 + x * scale }
  })
  return { median, move, open, square, sigma, chart, c, cx: 65 + c * scale, values }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g :opacity="1 - state.chart">
      <g :opacity="1 - state.open">
        <path d="M48 246H552" stroke="var(--muted)" stroke-width="6" />
        <path :d="'M' + state.cx + ' 250l-25 48h50Z'" fill="var(--sun)" />
        <text :x="state.cx" y="338" class="sun large">{{ +state.c.toFixed(1) }}</text>
        <text x="300" y="79" class="large">
          {{ state.move > 0.5 ? '(1 + 2 + 3 + 4 + 10) / 5' : '(1 + 2 + 3 + 4 + 5) / 5' }}
        </text>
        <path d="M206 135V186" stroke="var(--rose)" stroke-width="3" :opacity="state.median" />
        <text x="206" y="119" class="rose" :opacity="state.median">3</text>
      </g>
      <g :opacity="state.open">
        <line
          :x1="state.cx"
          y1="55"
          :x2="state.cx"
          y2="455"
          stroke="var(--sun)"
          stroke-dasharray="4 6"
          stroke-width="2"
        />
        <text :x="state.cx" y="34" class="sun">{{ +state.c.toFixed(1) }}</text>
      </g>
      <g v-for="(b, i) in state.values" :key="i">
        <line
          :x1="state.cx"
          :x2="b.px"
          :y1="b.y"
          :y2="b.y"
          stroke="var(--mint)"
          :opacity="state.open"
          stroke-width="4"
        />
        <rect
          :x="Math.min(b.px, state.cx)"
          :y="b.y"
          :width="b.side"
          :height="b.side * state.square"
          fill="#76ded74f"
          stroke="var(--mint)"
          :opacity="state.square"
        />
        <circle
          :cx="b.px"
          :cy="b.y - 22 * (1 - state.open)"
          :r="19 - 13 * state.open"
          :fill="i === 2 && s >= 1.5 && s < 3 ? 'var(--rose)' : 'var(--mint)'"
        />
        <text v-if="s < 2.55" :x="b.px" :y="b.y - 22 * (1 - state.open)" class="dark">{{ +b.x.toFixed(1) }}</text>
        <text
          v-else
          :x="(b.px + state.cx) / 2 + (b.side < 1 ? 25 : 0)"
          :y="b.y - 24 * (1 - state.square) + (state.square * b.side) / 2"
          class="halo"
        >
          {{ +(s < 3.5 ? b.x - state.c : (b.x - state.c) ** 2).toFixed(1) }}
        </text>
      </g>
      <g :opacity="state.square">
        <text x="440" y="122" class="large">Σ = {{ +cost(state.c).toFixed(1) }}</text>
        <g :opacity="reveal(s, 6)">
          <text x="438" y="198" class="mint">−3 − 2 − 1 + 6</text>
          <path d="M350 221H525" stroke="var(--rose)" stroke-width="10" />
          <path d="M350 250H525" stroke="var(--mint)" stroke-width="10" />
          <path d="M438 212V230M496 212V230" stroke="var(--ink)" stroke-width="3" />
          <text x="438" y="290">−6 + 6 = 0</text>
          <text x="438" y="349" class="sun">C = 50 + 5d²</text>
        </g>
        <g :opacity="state.sigma">
          <rect
            x="402"
            y="206"
            width="75.895"
            height="75.895"
            fill="#ffc06833"
            stroke="var(--sun)"
            stroke-width="3"
          />
          <text x="440" y="245">10</text>
          <text x="440" y="314" class="sun">√10 cm</text>
        </g>
      </g>
    </g>
    <g v-if="state.chart > 0" :opacity="state.chart">
      <path d="M60 45V390H540 M60 345H540" class="line" />
      <text x="31" y="345" class="small">50</text>
      <text v-for="n in 9" :key="n" :x="60 * (n - 1) + 60" y="419">{{ n - 1 }}</text>
      <polyline :points="curve" stroke="var(--mint)" stroke-width="4" />
      <g :transform="'translate(' + (60 + 60 * guess) + ' ' + (520 - 3.5 * cost(guess)) + ')'">
        <line :y2="3.5 * cost(guess) - 130" stroke="var(--sun)" stroke-width="3" />
        <circle r="16" fill="#ffd38655" />
        <circle r="8" class="sun" />
      </g>
      <text x="300" y="74" class="sun halo">C({{ guess }}) = {{ +cost(guess).toFixed(2) }}</text>
      <text x="300" y="154" class="halo">50 + 5 × ({{ +(guess - 4).toFixed(1) }})²</text>
      <rect
        v-if="step === 2"
        x="35"
        y="30"
        width="530"
        height="405"
        fill="transparent"
        style="cursor: ew-resize; touch-action: pan-y"
        tabindex="0"
        role="slider"
        :aria-label="label[lang]"
        aria-valuemin="0"
        aria-valuemax="8"
        :aria-valuenow="guess"
        @pointermove="drag"
        @pointerdown="drag"
        @keydown.left.prevent="guess = Math.max(0, Math.round(guess * 10 - 1) / 10)"
        @keydown.right.prevent="guess = Math.min(8, Math.round(guess * 10 + 1) / 10)"
      />
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

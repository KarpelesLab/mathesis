<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ stretch: 0, turn: 3, skew: 6 }[p.lesson] ?? 0))

const step = computed(() => Math.max(0, Math.round(s.value)))
const drawing = computed(() => {
  const t = s.value
  const first = !p.reduced && step.value === 0 ? reveal(p.time, 0.25, 1.65) : 1
  const half = !p.reduced && step.value === 2 ? reveal(p.time, 0.1, 1.75) : 1
  const stage = (first + reveal(t, 0) - reveal(t, 1) * half) / 2
  return { stage, x: 2 ** (2 * stage), y: 3 ** (2 * stage) }
})
const spin = computed(() => {
  const t = p.reduced ? Math.PI / 3 : p.time * 0.84
  const q = Math.floor(t) % 4
  const angle =
    step.value === 3 ? 0 : step.value === 4 ? ((q + reveal(t % 1, 0.47, 0.48)) * Math.PI) / 2 : t % (2 * Math.PI)
  return { angle, turn: (-angle * 180) / Math.PI, dx: 148 * Math.cos(angle), dy: -148 * Math.sin(angle), q }
})
const shear = computed(() => {
  const h = step.value === 8 && !p.reduced ? Math.round(10 * reveal(p.time, 0.2, 1.85)) / 100 : 0.1
  const a = step.value === 7 ? 0 : 2 * h
  const b = step.value === 6 ? 0 : 3 * h
  return { a, b, h, dx: (a + b) * 440 }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <g id="matrix-sail">
        <rect
          width="86"
          height="43"
          fill="var(--sky)"
          fill-opacity=".12"
          stroke="var(--muted)"
          stroke-width="1.6"
          vector-effect="non-scaling-stroke"
        />
        <path d="M43 4V33" stroke="var(--pale)" stroke-width="1.1" vector-effect="non-scaling-stroke" />
        <path d="M41 5L14 28H41Z" class="mint" />
        <path d="M46 10Q63 14 69 28H46Z" class="sun" />
        <path d="M8 30H77L68 37H20Z M44 3L57 5L44 7Z" class="rose" />
        <path
          d="M2 38Q9 35 18 38T34 38T50 38T66 38T83 38"
          stroke="var(--sky)"
          stroke-width="1.1"
          vector-effect="non-scaling-stroke"
        />
      </g>
      <marker id="matrix-turn" refX="8" refY="4" markerWidth="9" markerHeight="8" orient="auto">
        <path d="M0 0L8 4L0 8Z" class="sun" />
      </marker>
    </defs>
    <g v-if="step < 3">
      <text x="300" y="34" class="sun">
        {{ ['(x,y) → (2x,3y)', '(x,y) → (4x,9y)', 'Bᵗ    t = ' + drawing.stage.toFixed(2)][step] }}
      </text>
      <g transform="translate(142 447)">
        <path
          v-for="k in 9"
          :key="k"
          :d="'M0 ' + -43 * k + 'h344M' + (k - 1) * 43 + ' 0v-387'"
          class="guide"
          opacity=".46"
        />
        <path d="M0 -390V0H364" class="line" />
        <use href="#matrix-sail" y="-43" opacity=".20" />
        <use
          v-if="step > 0"
          href="#matrix-sail"
          y="-43"
          :transform="step === 1 ? 'scale(2,3)' : 'scale(4,9)'"
          opacity=".24"
        />
        <use href="#matrix-sail" y="-43" :transform="'scale(' + drawing.x + ',' + drawing.y + ')'" />
        <text :x="43 * drawing.x" y="26" class="mint">{{ +(2 * drawing.x).toFixed(1) }}</text>
        <text x="-32" :y="-21.5 * drawing.y" class="sun">{{ +drawing.y.toFixed(1) }}</text>
      </g>
    </g>
    <g v-else-if="step < 6">
      <text x="300" y="37" class="sun">
        {{
          step === 3
            ? 'J (1,0) = (0,1)'
            : step === 4
              ? 'J² = −I     J⁴ = I'
              : 't = ' + spin.angle.toFixed(2) + ' rad'
        }}
      </text>
      <g transform="translate(300 247)">
        <circle r="148" stroke="var(--sky)" stroke-opacity=".58" stroke-width="2" />
        <path d="M-212 0H212M0 -185V185" class="guide" />
        <g v-for="i in [0, 1, 2, 3]" :key="i" :transform="'rotate(' + -90 * i + ')'">
          <circle cx="148" r="5" class="iris" />
          <path
            v-if="step === 3 && i !== 0"
            d="M148 0V-88"
            stroke="var(--sun)"
            stroke-width="2"
            opacity=".46"
            marker-end="url(#matrix-turn)"
          />
        </g>
        <g v-if="step === 5">
          <path :d="'M0 0H' + spin.dx" stroke="var(--mint)" stroke-width="8" />
          <path :d="'M' + spin.dx + ' 0V' + spin.dy" stroke="var(--iris)" stroke-width="8" />
        </g>
        <g :transform="'rotate(' + spin.turn + ')'">
          <path d="M0 0H148" stroke="var(--pale)" stroke-width="4" />
          <g :opacity="step === 4 ? 0 : 1">
            <path d="M148 0V-104" stroke="var(--sun)" stroke-width="4" marker-end="url(#matrix-turn)" />
            <path d="M134 0V-14H148" class="line" />
          </g>
          <circle cx="148" r="8" class="mint" />
        </g>
        <g v-if="step === 4">
          <text x="196" y="3" class="mint">I</text>
          <text y="-177" class="mint">J</text>
          <text x="-191" y="3" class="mint">−I</text>
          <text y="179" class="mint">−J</text>
        </g>
        <circle r="5" fill="var(--pale)" />
      </g>
      <g v-if="step === 5">
        <text x="165" y="457" class="mint">cos t = {{ Math.cos(spin.angle).toFixed(2) }}</text>
        <text x="435" y="457" class="iris">sin t = {{ Math.sin(spin.angle).toFixed(2) }}</text>
      </g>
      <text v-else x="300" y="461" class="mint">{{ step === 3 ? '(x,y) → (−y,x)' : 'I → J → −I → −J → I' }}</text>
    </g>
    <g v-else>
      <text x="300" y="39" class="sun">
        {{ step === 6 ? 'A (A + hE)' : step === 7 ? '(A + hE) A' : '(A + hE)²' }} h = {{ shear.h.toFixed(2) }}
      </text>
      <text x="300" y="77" class="small">
        {{ ['2h', '3h', '2h + 3h'][step - 6] }} = {{ (shear.a + shear.b).toFixed(2) }}
      </text>
      <g transform="translate(160 411)">
        <path d="M0 -278V0H320" class="line" />
        <path d="M0 -270H310" class="guide" />
        <text v-for="k in [0, 3, 6, 9]" :key="k" x="-30" :y="-30 * k" class="small">{{ k }}</text>
        <path v-for="j in 6" :key="j" :d="'M' + 44 * j + ' 6V-270'" class="guide" />
        <text v-for="j in [0, 2, 4, 6]" :key="j" :x="44 * j" y="28" class="small">{{ (j * 0.1).toFixed(1) }}</text>
        <path d="M0 0V-270" stroke="var(--muted)" stroke-width="4" />
        <path :d="'M0 0L' + shear.dx + ' -270H0Z'" fill="var(--sky)" opacity=".12" />
        <path :d="'M0 0L' + shear.dx + ' -270'" stroke="var(--pale)" stroke-width="4" />
        <path :d="'M0 -270H' + 440 * shear.a" stroke="var(--mint)" stroke-width="9" />
        <path :d="'M' + 440 * shear.a + ' -270H' + shear.dx" stroke="var(--iris)" stroke-width="9" />
        <circle :cx="shear.dx" cy="-270" r="7" class="sun" />
        <circle r="6" fill="var(--pale)" />
        <text x="338" y="0">x</text>
        <text x="-30" y="-302">y</text>
      </g>
      <text x="195" y="475" class="mint">Δx₁ = {{ shear.a.toFixed(2) }}</text>
      <text x="406" y="475" class="iris">Δx₂ = {{ shear.b.toFixed(2) }}</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

<script setup lang="ts">
import { computed } from 'vue'
import { compact, eigenArrows, shearStretch } from '../../courses'

const props = defineProps<{ id: string; value: number; label: string; target?: boolean }>()
const emit = defineEmits<{ change: [value: number] }>()

const arrow = computed(() => eigenArrows(props.value))

// Directions of the longest axes of MᵀM and MMᵀ for M = [[1, k], [0, 1]].
// For k = 0 either pair of perpendicular directions works. Use the limit at 0.
const outputAngle = computed(() => Math.atan2(2, props.value) * 90 / Math.PI)
const inputAngle = computed(() => 90 - outputAngle.value)
const stretch = computed(() => shearStretch(props.value))

// The slider also makes these adjustments available from a keyboard.
function drag(event: PointerEvent) {
  const target = event.currentTarget as SVGGraphicsElement
  if (event.type === 'pointerdown') target.setPointerCapture(event.pointerId)
  if (!target.hasPointerCapture(event.pointerId)) return
  const {x, y} = new DOMPoint(event.clientX, event.clientY).matrixTransform(target.getScreenCTM()!.inverse())
  if (props.id === 'shear') {
    // The top edge is 2 × 54 pixels above the base.
    emit('change', Math.max(-2, Math.min(2, Math.round(x / 108 * 10) / 10)))
  } else if (props.id === 'svd') {
    // Stretch s and its reciprocal differ by the shear k.
    const s = Math.max(1, Math.hypot(x,y)/50)
    emit('change', s - 1/s)
  } else if (Math.hypot(x, y) > 5) {
    const angle = Math.atan2(-y, x) * 180 / Math.PI
    emit('change', Math.round((angle < 0 ? angle + 180 : angle) / 5) * 5)
  }
}
</script>

<template>
  <svg viewBox="0 0 600 315" class="matrix" role="img" :aria-label="label">
    <defs>
      <marker id="head" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
        <path d="M0 0L6 3L0 6Z" fill="context-stroke"/>
      </marker>
    </defs>

    <g v-if="id === 'shear'" transform="translate(300,219)">
      <!-- A square on a stack of horizontal layers. Keep the bottom row
           fixed, applying the same matrix to every line of the grid. -->
      <g :transform="`matrix(1 0 ${-value} 1 0 0)`">
        <path v-for="i in 23" :key="i" :d="`M${54*(i-12)} -160v215`" class="grid"/>
        <path v-for="i in 9" :key="i" :d="`M-660 ${27*(i-7)}h1320`" class="grid"/>
        <rect x="-54" y="-108" width="108" height="108" class="region"/>
        <path class="thin" d="M-54 -27h108 M-54 -54h108 M-54 -81h108 M0 0v-108"/>
      </g>
      <rect x="-54" y="-108" width="108" height="108" class="guide"/>
      <path class="gold" :d="`M${108*value-54} -108 h108`"/>
      <path class="axis" d="M-290 0H290 M0 -162V32"/>
      <line v-if="value !== 0" class="gold" x1="0" y1="-143" :x2="108*value" y2="-143" marker-end="url(#head)"/>
      <circle v-if="target" r="16" cx="162" cy="-108" class="goal"/>
      <circle class="handle" :cx="108*value" cy="-108" r="8"/>
      <text :x="54*value" y="-164">Δx = {{ compact(2*value) }}</text>
      <text x="0" y="66">2 × 2 = 4</text>
      <rect x="-280" y="-133" width="560" height="50" class="drag" @pointerdown="drag" @pointermove="drag"/>
    </g>

    <g v-else-if="id === 'eigenvectors'" transform="translate(165,158)">
      <path class="axis" d="M-145 0H145 M0 -145V145"/>
      <path class="guide" d="M-117 117L117 -117 M-117 -117L117 117"/>
      <circle r="51" class="ring"/>
      <circle v-if="target" r="14" cx="108.187" cy="-108.187" class="goal"/>
      <ellipse rx="153" ry="51" transform="rotate(-45)" class="region"/>
      <line :x2="51*arrow.u" :y2="-51*arrow.v" class="cyan" marker-end="url(#head)"/>
      <line :x2="51*arrow.x" :y2="-51*arrow.y" class="gold" marker-end="url(#head)"/>
      <circle r="4" fill="var(--chalk)"/>
      <circle r="150" class="drag" @pointerdown="drag" @pointermove="drag"/>
      <g transform="translate(288,0)">
        <text x="-60" y="-60">M =</text>
        <path d="M-2 -105H-10V-30H-2 M80 -105H88V-30H80" class="bracket"/>
        <text x="12" y="-76">2</text><text x="63" y="-76">1</text>
        <text x="12" y="-44">1</text><text x="63" y="-44">2</text>
        <path d="M-99 19H-67" class="gold" marker-end="url(#head)"/>
        <path d="M-99 68H-67" class="cyan" marker-end="url(#head)"/>
        <text x="12" y="26">‖v‖ = 1</text>
        <text x="28" y="75">‖Mv‖ ≈ {{ compact(Math.hypot(arrow.u,arrow.v)) }}</text>
      </g>
    </g>

    <g v-else transform="translate(0,142)">
      <g v-for="output in [false,true]" :key="String(output)" :transform="`translate(${output ? 426 : 133},0)`">
        <path class="axis" :d="output ? 'M-148 0H148M0 -110V110' : 'M-105 0H105M0 -110V110'"/>
        <circle v-if="target && output" class="goal" r="100"/>
        <circle v-if="output" class="guide" r="50"/>
        <g :transform="`rotate(${output ? -outputAngle : -inputAngle})`">
          <ellipse :rx="50*(output ? stretch : 1)" :ry="50/(output ? stretch : 1)" class="region"/>
          <g :transform="`scale(${output ? stretch : 1} ${output ? 1/stretch : 1})`">
            <path class="cyan" d="M-50 0H50"/>
            <path class="gold" d="M0 -50V50"/>
            <path class="bracket" d="M0 -9H9V0"/>
          </g>
          <circle :cx="50*(output ? stretch : 1)" r="6" fill="var(--course)"/>
          <circle :cy="-50/(output ? stretch : 1)" r="6" fill="var(--amber)"/>
        </g>
        <circle v-if="output" r="150" class="drag" @pointerdown="drag" @pointermove="drag"/>
        <text v-if="output" y="143"><tspan fill="var(--course)">σ₁</tspan> × <tspan fill="var(--amber)">σ₂</tspan> = 1</text>
        <text v-else y="143"><tspan fill="var(--course)">1</tspan> × <tspan fill="var(--amber)">1</tspan> = 1</text>
      </g>
      <path d="M230 0H268" class="bracket" marker-end="url(#head)"/>
      <text x="249" y="-18">M</text>
    </g>
  </svg>
</template>

<style scoped>
.goal { fill: none; stroke: var(--chalk); stroke-dasharray: 4 4; stroke-width: 2; pointer-events: none }
.matrix { display: block; width: 100%; fill: none }
text { fill: var(--chalk); font: 18px var(--font-mono); text-anchor: middle }
path, rect, ellipse { vector-effect: non-scaling-stroke }
.grid, .axis, .bracket, .guide { stroke: var(--dust) }
.grid { opacity: .32 }
.axis { opacity: .54 }
.bracket { stroke-width: 2 }
.guide, .ring { stroke-dasharray: 5 5; opacity: .9; stroke-width: 1.5 }
.region { fill: color-mix(in srgb, var(--course) 12%, transparent); stroke: var(--course); stroke-width: 2.4 }
.thin, .cyan { stroke: var(--course) }
.cyan, .gold { stroke-width: 3 }
.ring, .gold { stroke: var(--amber) }
.handle { fill: var(--amber); stroke: var(--slate); stroke-width: 2 }
.drag { fill: transparent; cursor: grab; touch-action: none }
.drag:active { cursor: grabbing }
@media (max-width:560px) { text { font-size: 21px } }
</style>

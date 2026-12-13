<script setup lang="ts">
import { computed } from 'vue'
import { fourier, radians } from '../../courses'

const props = defineProps<{ id: string; value: number; label: string; target?: boolean }>()
const emit = defineEmits<{ change: [value: number] }>()

// Drag anywhere on the wheel. Give quarter turns a generous touch target.
// The range input remains available for precise values and keyboard control.
function turn(event: PointerEvent) {
  const wheel = event.currentTarget as SVGCircleElement
  if (event.type === 'pointerdown') wheel.setPointerCapture(event.pointerId)
  if (!wheel.hasPointerCapture(event.pointerId)) return
  const box = wheel.getBoundingClientRect()
  const x = event.clientX - box.left - box.width / 2
  const y = box.top + box.height / 2 - event.clientY
  if (Math.hypot(x, y) < 4) return
  const degrees = Math.round(Math.atan2(y, x) * 180 / Math.PI)
  const quarter = Math.round(degrees / 90) * 90
  const rounded = Math.abs(degrees - quarter) < 5 ? quarter : degrees
  emit('change', (rounded + 360) % 360)
}

// Convert pointer positions to the graph's own coordinates. LessonDemo
// snaps values to the lesson's step and range for both touch and keyboard.
function drag(event: PointerEvent) {
  const handle = event.currentTarget as SVGGraphicsElement
  if (event.type === 'pointerdown') handle.setPointerCapture(event.pointerId)
  if (!handle.hasPointerCapture(event.pointerId)) return
  const {x,y} = new DOMPoint(event.clientX,event.clientY).matrixTransform(handle.getScreenCTM()!.inverse())
  switch (props.id) {
    case 'slope': emit('change', (225-y)/30); break
    case 'derivative': emit('change', (x-300)/95); break
    case 'vectors': emit('change', (x-144)/48); break
    case 'determinant': emit('change', -y/35); break
  }
}

function trace(fn: (x: number) => number, from: number, to: number, scale: number, start: number, half: number) {
  return Array.from({ length: 481 }, (_, i) => {
    const x = from + (to - from) * i / 480
    return `${start + scale * x},${half - 76 * fn(x)}`
  }).join(' ')
}

// The full circle and the horizontal axis both represent one turn.
const unitWave = trace(Math.sin, 0, 2 * Math.PI, 340 / (2 * Math.PI), 232, 131)
const reference = trace(Math.sin, 0, 2 * Math.PI, 504 / (2 * Math.PI), 48, 131)
const wave = computed(() => trace(
  (x) => props.id === 'frequency' ? Math.sin(props.value * x) : fourier(props.value, x),
  0, 2 * Math.PI, 504 / (2 * Math.PI), 48, 131,
))
const angle = computed(() => radians(props.value))
const height = computed(() => 131 - 76 * Math.sin(angle.value))
const xCircle = computed(() => 112 + 76 * Math.cos(angle.value))
const xGraph = computed(() => 232 + 340 * props.value / 360)

// Use equal horizontal and vertical units so that vector lengths are comparable.
const plane = computed(() => {
  switch (props.id) {
    case 'vectors': return { x: 180, y: 220, step: 48 }
    case 'determinant': return { x: 220, y: 135, step: 35 }
    default: return { x: 242, y: 135, step: 21 }
  }
})

const lattice: {x: number; y: number}[] = []
for (let x = -11; x <= 16; x++) {
  for (let y = -5; y <= 5; y++) {
    // If (x, y) = a(3, 1) + b(2, 2), then b = (3y − x)/4.
    if ((3 * y - x) % 4 === 0) lattice.push({ x, y })
  }
}
</script>

<template>
  <svg viewBox="0 0 600 270" role="img" :aria-label="label" class="diagram">
    <defs>
      <marker id="tip" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0 L7,3.5 L0,7 Z" fill="context-stroke" />
      </marker>
    </defs>
    <g v-if="id === 'sine'">
      <path class="axis" d="M16 131H204 M112 35V227 M232 35V227 M224 131H588"/>
      <path class="guide" d="M232 55H572 M232 207H572 M317 55V207 M402 55V207 M487 55V207 M572 55V207"/>
      <g v-for="i in 5" :key="i">
        <text :x="232 + (i-1) * 85" y="249">{{ (i-1)*90 }}°</text>
      </g>
      <text x="213" y="60">1</text>
      <text x="213" y="212">−1</text>
      <circle cx="112" cy="131" r="76" class="track"/>
      <path v-if="value > 0 && value < 360"
        :d="`M112,131 h27 A27 27 0 ${value > 180 ? 1 : 0} 0 ${112+27*Math.cos(angle)} ${131-27*Math.sin(angle)} Z`"
        class="sector"/>
      <line x1="112" y1="131" :x2="xCircle" :y2="height" class="arm"/>
      <line :x1="xCircle" :x2="xCircle" y1="131" :y2="height" class="main"/>
      <polyline :points="unitWave" class="track"/>
      <polyline :points="unitWave" class="main" pathLength="360" :stroke-dasharray="`${value} 361`"/>
      <line :x1="xCircle" :x2="xGraph" :y1="height" :y2="height" class="projection"/>
      <line :x1="xGraph" :x2="xGraph" y1="131" :y2="height" class="arm"/>
      <circle cx="112" cy="131" r="3" fill="var(--chalk)"/>
      <circle v-for="x in [xCircle, xGraph]" :key="x" :cx="x" :cy="height" r="6.5" class="point"/>
      <circle v-if="target" class="goal" cx="112" cy="207" r="13"/>
      <circle cx="112" cy="131" r="95" class="wheel" @pointerdown="turn" @pointermove="turn"/>
    </g>

    <g v-else-if="id === 'frequency' || id === 'fourier'">
      <path class="axis" d="M48 23V233 M30 131H570"/>
      <path class="guide" d="M48 55H552 M48 207H552 M174 35V227 M300 35V227 M426 35V227 M552 35V227"/>
      <text x="25" y="60">1</text>
      <text x="25" y="212">−1</text>
      <text v-for="i in 5" :key="i" :x="48 + (i-1)*126" y="252">{{ (i-1)*90 }}°</text>
      <polyline v-if="id === 'frequency'" :points="reference" class="projection"/>
      <path v-else class="projection" d="M48 55H300V207H552"/>
      <polyline :points="wave" class="main"/>
      <circle v-if="id === 'fourier'" cx="174" :cy="131-76*fourier(value,Math.PI/2)" r="6" class="point"/>
    </g>

    <g v-else-if="id === 'slope'">
      <path class="axis" d="M90 20V225H540"/>
      <circle v-if="target" cx="510" cy="105" r="15" class="goal"/>
      <path class="guide" d="M90 165H510 M90 105H510 M90 45H510 M230 45V225 M370 45V225 M510 45V225"/>
      <g v-for="i in 4" :key="i">
        <text x="54" :y="230-(i-1)*60">{{ (i-1)*6 }} m</text>
        <text :x="90+(i-1)*140" y="249">{{ i-1 }} s</text>
      </g>
      <path :d="`M90 225 H510 V${225-value*30}`" class="projection"/>
      <line x1="90" y1="225" x2="510" :y2="225-value*30" class="main"/>
      <g :transform="`translate(510,${225-value*30})`">
        <g class="bike" transform="translate(-12,-13)">
          <circle cx="-12" cy="1" r="8"/><circle cx="12" cy="1" r="8"/>
          <path d="M-12 1L-5 -10L0 1Z M-5 -10H8L0 1 M12 1L6 -15H11 M-6 -13H-2 M-2 -19L-6 -12L1 -8V-2 M-2 -19L7 -15"/>
          <circle cx="0" cy="-23" r="3"/>
        </g>
        <circle r="6" class="point"/>
      </g>
      <rect x="475" width="80" height="245" class="wheel" @pointerdown="drag" @pointermove="drag"/>
    </g>
    <g v-else-if="id === 'derivative'">
      <path class="axis" d="M54 205H550 M300 20V256"/>
      <path class="guide" d="M110 45V205 M205 45V205 M395 45V205 M490 45V205 M110 45H490 M110 125H490"/>
      <text v-for="x in 5" :key="x" :x="300+(x-3)*95" y="230">{{ x-3 }}</text>
      <text x="275" y="50">4</text>
      <text x="275" y="130">2</text>
      <text x="565" y="210">x</text>
      <path class="main" d="M100.5 28.6 Q300 381.4 499.5 28.6"/>
      <g v-if="target">
        <line class="goal" x1="104.3" y1="47.8" x2="210.7" y2="182.2"/>
      </g>
      <g :transform="`translate(${300 + value*95} ${205-40*value*value})`">
        <line x1="-68" :y1="68*80*value/95" x2="68" :y2="-68*80*value/95" class="arm"/>
        <g class="bike" :transform="`rotate(${-Math.atan(80*value/95)*180/Math.PI})`">
          <path d="M-34 -16L-26 -11H26L34 -16" stroke-width="5"/>
          <circle cx="-18" cy="-5" r="5"/><circle cx="18" cy="-5" r="5"/>
        </g>
        <circle r="6" class="point"/>
      </g>
      <rect x="66" width="468" height="244" class="wheel" @pointerdown="drag" @pointermove="drag"/>
    </g>
    <g v-else-if="id === 'integral'">
      <path class="axis" d="M90 18V225H540"/>
      <path class="guide" d="M90 35H510V225 M90 130H510 M300 35V225"/>
      <text x="65" y="40">1</text>
      <text x="65" y="135">0.5</text>
      <text x="90" y="249">0</text>
      <text x="300" y="249">0.5</text>
      <text x="510" y="249">1</text>
      <text x="555" y="230">x</text>
      <rect v-for="i in value" :key="i" :x="90+(i-1)*420/value" :y="225-190*((i-.5)/value)**2"
        :width="420/value" :height="190*((i-.5)/value)**2" class="sector"/>
      <path class="main" d="M90 225 Q300 225 510 35"/>
    </g>

    <g v-else :transform="`translate(${plane.x} ${plane.y})`">
      <g :transform="`scale(${plane.step} ${-plane.step})`">
        <path v-for="i in 35" :key="i" :d="`M${i-18} -8v16 M-18 ${i-18}h36`" class="grid"/>
        <path class="axis" d="M-18 0H18 M0 -8V8"/>
        <template v-if="id === 'lattice'">
          <circle v-for="p in lattice" :key="p.x+','+p.y" :cx="p.x" :cy="p.y" r=".135" fill="var(--dust)"/>
        </template>
        <polygon v-if="id === 'determinant'" :points="`0,0 3,0 4,${value} 1,${value}`" class="sector"/>
      </g>
      <g v-if="id === 'vectors'">
        <path class="main" d="M0 0L144 -48" marker-end="url(#tip)"/>
        <line class="arm" x1="144" y1="-48" :x2="144+48*value" y2="-144" marker-end="url(#tip)"/>
        <line class="sum" :x2="144+48*value" y2="-144" marker-end="url(#tip)"/>
        <text class="backed" x="72" y="2">A</text>
        <text class="backed" :x="164+24*value" y="-100">B</text>
        <circle v-if="target" cx="0" cy="-144" r="14" class="goal"/>
        <circle :cx="144+48*value" cy="-144" r="6" class="point"/>
        <rect x="-120" y="-180" width="440" height="72" class="wheel" @pointerdown="drag" @pointermove="drag"/>
      </g>
      <g v-else-if="id === 'determinant'">
        <path v-if="target" class="goal" d="M0 0 H105 L140 70 H35 Z"/>
        <path class="main" d="M0 0H105" marker-end="url(#tip)"/>
        <line class="arm" x2="35" :y2="-35*value" marker-end="url(#tip)"/>
        <text x="82" :y="value >= 0 ? 22 : -12">A</text>
        <text x="24" :y="-35*value + (value >= 0 ? -10 : 20)">B</text>
        <circle cx="140" :cy="-35*value" r="7" class="point"/>
        <rect x="15" y="-130" width="155" height="260" class="wheel" @pointerdown="drag" @pointermove="drag"/>
      </g>
      <g v-else>
        <circle v-if="target" r="42" class="goal"/>
        <g v-for="n in 6" :key="n" :transform="`translate(${63+42*(n-4)} ${-21-42*(n-4)})`" class="pick" @click="emit('change',n-4)">
          <circle r="22" fill="transparent"/>
          <circle r="7" class="target"/>
        </g>
        <path class="main" d="M0 0L63 -21" marker-end="url(#tip)"/>
        <line class="arm" pointer-events="none" x1="63" y1="-21" :x2="63+42*value" :y2="-21-42*value"/>
        <line class="sum" :x2="63+42*value" :y2="-21-42*value"/>
        <circle :cx="63+42*value" :cy="-21-42*value" r="6" class="point"/>
        <text class="backed" x="133" y="30">A{{ value > 0 ? ' + ' : value < 0 ? ' − ' : '' }}{{ Math.abs(value) > 1 ? Math.abs(value) : '' }}{{ value === 0 ? '' : 'B' }}</text>
      </g>
      <circle r="4" fill="var(--chalk)"/>
    </g>
  </svg>
</template>

<style scoped>
.goal { fill: none; stroke: var(--chalk); stroke-dasharray: 4 4; stroke-width: 2; pointer-events: none }
.diagram { display: block; width: 100%; overflow: hidden }
.wheel { cursor: grab; touch-action: none; fill: transparent }
.wheel:active { cursor: grabbing }
.bike { stroke: var(--amber); stroke-width: 2; stroke-linecap: round; fill: var(--slate) }
.pick { cursor: pointer }
.pick:hover .target { fill: var(--amber) }
.target { fill: var(--slate-raised); stroke: var(--course); stroke-width: 3 }
.diagram text { font: 15px var(--font-mono); fill: var(--chalk-dim); text-anchor: middle }
.axis, .guide, .grid, .track, .main, .arm, .projection, .sum {
  vector-effect: non-scaling-stroke;
  stroke: var(--dust);
  fill: none;
  stroke-linejoin: round;
}
.backed { stroke: var(--slate-raised); stroke-width: 6; paint-order: stroke }
.axis { opacity: .56 }
.guide { stroke-dasharray: 3 5; opacity: .36 }
.grid { opacity: .19 }
.track { stroke: var(--course); stroke-width: 2; opacity: .54 }
.main, .arm { stroke: var(--course); stroke-width: 3 }
.arm, .projection { stroke: var(--amber) }
.projection, .sum { stroke-width: 2; stroke-dasharray: 5 5 }
.sum { stroke: var(--chalk) }
.point { fill: var(--amber); stroke: var(--slate); stroke-width: 2 }
.sector { fill: var(--amber-soft); stroke: var(--amber); vector-effect: non-scaling-stroke }
@media (max-width: 560px) {
  .diagram text { font-size: 19px }
}
</style>

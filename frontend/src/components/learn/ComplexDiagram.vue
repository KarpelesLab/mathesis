<script setup lang="ts">
import { computed } from 'vue'
import { compact, turns } from '../../courses'

const props = defineProps<{ id: string; value: number; label: string; target?: boolean }>()
const emit = defineEmits<{ change: [value: number] }>()
const count = computed(() => props.id === 'rotation' ? 4 : props.value)
const points = computed(() => Array.from({length: count.value}, (_, j) => {
  const angle = 2 * Math.PI * j / count.value + (props.id === 'rotation' ? Math.atan(0.5) : 0)
  return { x: 105*Math.cos(angle), y: -105*Math.sin(angle) }
}))

function pick(event: PointerEvent) {
  const surface = event.currentTarget as SVGGraphicsElement
  const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(surface.getScreenCTM()!.inverse())
  emit('change', Math.max(2, Math.min(12, Math.round(point.x/22) + 2)))
}
</script>

<template>
  <svg viewBox="0 0 600 315" class="complex-plane" role="img" :aria-label="label">
    <g transform="translate(155,157)">
      <path class="axis" d="M-130 0H130 M0 -130V130"/>
      <circle r="105" class="track"/>
      <text x="125" y="24">Re</text>
      <text x="25" y="-121">Im</text>
      <template v-if="id === 'rotation'">
        <circle v-if="target" class="goal" cx="47" cy="94" r="16"/>
        <g v-for="j in 4" :key="j" :transform="`rotate(${-90*(j-1)})`">
          <path d="M-5 -47H5 M-5 -94H5" class="axis"/>
          <path d="M93.9 -47 A105 105 0 0 0 -47 -93.9" :class="j <= value ? 'arc' : 'guide'"/>
        </g>
        <g :style="{transform: 'rotate(' + (-90*value) + 'deg)'}" class="spin">
          <path class="ray" d="M0 0L94 -47"/>
          <path d="M70 -49L94 -47L82 -27Z" fill="var(--amber)"/>
        </g>
        <g v-for="(p,i) in points" :key="i" :transform="`translate(${p.x} ${p.y})`" class="pick" @click="emit('change', i)">
          <circle r="21" fill="transparent"/>
          <circle r="8" :class="i === (value % 4) ? 'active' : 'point'"/>
        </g>
        <path :d="`M0 ${points[value%4].y} H${points[value%4].x} V0`" class="guide"/>
      </template>
      <template v-else>
        <circle v-if="target" class="goal" cx="74.246" cy="-74.246" r="16"/>
        <polygon :points="points.map(p => p.x+','+p.y).join(' ')" class="polygon"/>
        <path :d="`M0 0L45 0 A45 45 0 0 0 ${45*points[1].x/105} ${45*points[1].y/105}Z`" fill="var(--amber-soft)"/>
        <path v-for="(p,i) in points" :key="i" :d="`M0 0L${p.x} ${p.y}`" :class="i===1 ? 'ray' : 'guide'"/>
        <circle v-for="(p,i) in points" :key="i" :cx="p.x" :cy="p.y" r="6" :class="i===1 ? 'active' : 'point'"/>
        <text x="107" y="-16">1</text>
      </template>
      <circle r="3" fill="var(--chalk)"/>
    </g>
    <g v-if="id === 'rotation'" transform="translate(340,47)">
      <g v-for="(s,i) in turns" :key="i" :transform="`translate(0 ${i*54})`" class="pick" @click="emit('change', i)">
        <rect x="-7" y="-22" width="228" height="46" rx="10" :fill="value===i ? 'var(--amber-soft)' : 'transparent'"/>
        <text x="31" y="7" :class="{lit: value===i}">{{ i*90 }}°</text>
        <text x="94" y="7">→</text>
        <text x="159" y="7" :class="{lit: value===i}">{{ s }}</text>
      </g>
    </g>
    <g v-else transform="translate(344,0)">
      <text x="106" y="79" class="formula">z{{ count >=10 ? '¹' : '' }}{{ '⁰¹²³⁴⁵⁶⁷⁸⁹'[count%10] }} = 1</text>
      <text x="106" y="124">{{ count }} × {{ compact(360/count) }}°</text>
      <text x="106" y="154">≈ 360°</text>
      <g v-for="i in count" :key="i">
        <rect :x="(i-1)*220/count" y="186" :width="220/count-3" height="24" rx="3"
          :fill="i===1 ? 'var(--amber)' : 'var(--course)'" :opacity="i===1 ? 1 : .75"/>
      </g>
      <g @pointerdown="pick" class="pick">
        <rect y="218" x="-11" width="242" height="54" fill="transparent"/>
        <circle v-for="i in 11" :key="i" :cx="22*(i-1)" cy="247" r="6"
          :fill="count===i+1 ? 'var(--amber)' : 'var(--faint)'"/>
        <text x="0" y="281">2</text><text x="220" y="281">12</text>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.goal { fill: none; stroke: var(--chalk); stroke-dasharray: 4 4; stroke-width: 2; pointer-events: none }
.complex-plane { width: 100%; display: block; fill: none }
text { font: 19px var(--font-mono); fill: var(--chalk-dim); text-anchor: middle }
.formula { font: 600 2.6rem var(--font-serif); fill: var(--course) }
.axis, .guide, .track { stroke: var(--dust); opacity: .55 }
.guide { stroke-dasharray: 5 4; stroke-width: 1.5 }
.track { opacity: .25 }
.arc, .polygon, .ray { stroke: var(--course); stroke-width: 3 }
.ray { stroke: var(--amber); stroke-width: 4 }
.polygon { fill: color-mix(in srgb, var(--course) 12%, transparent) }
.active, .lit { fill: var(--amber) }
.point { fill: var(--course) }
.active, .point { stroke: var(--slate); stroke-width: 2 }
.spin { transition: transform .42s ease }
.pick { cursor: pointer }
.pick:hover text { fill: var(--amber) }
@media (max-width: 560px) { text { font-size: 22px } }
</style>

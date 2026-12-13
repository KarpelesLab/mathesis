<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { compact } from '../../courses'

const props = defineProps<{ label: string; value: number }>()
const canvas = ref<HTMLCanvasElement>()
const seed = ref({x: 0, y: 0})
const limit = 60
const width = 700, height = 570
const step = 4.1/width
let frame = 0

// Color by the first time the orbit leaves the disk of radius two.
// Each RGB triplet is one escape-time band. Black is reserved for
// the points that remain inside throughout this finite experiment.
const palette = Array.from({length: limit+1}, (_, i) => {
  const t = 1 - Math.exp(-i/6)
  return [15+231*t, 25+164*t*t, 24+102*Math.sin(2.6*t)]
})
function render() {
  const ctx = canvas.value?.getContext('2d')
  if (!ctx) return
  const pixels = ctx.createImageData(width, height)
  const c = props.value
  // c is real, so complex conjugation mirrors the top half.
  for (let row=0; row<height/2; row++) {
    for (let col=0; col<width; col++) {
      let x = (col+0.5-width/2)*step, y = (height/2-row-0.5)*step
      let n = 0
      while (n < limit && x*x+y*y <= 4) {
        const nextX = x*x-y*y+c
        y = 2*x*y
        x = nextX
        n++
      }
      const color = x*x+y*y > 4 ? palette[n] : [6,13,18]
      const k = (row*width+col)*4
      pixels.data[k] = color[0]
      pixels.data[k+1] = color[1]
      pixels.data[k+2] = color[2]
      pixels.data[k+3] = 255
    }
    const start = row*width*4
    pixels.data.copyWithin((height-1-row)*width*4, start, start+width*4)
  }
  ctx.putImageData(pixels, 0, 0)
}

function select(event: PointerEvent) {
  const bounds = canvas.value!.getBoundingClientRect()
  seed.value = {
    x: ((event.clientX-bounds.left)/bounds.width - .5)*width*step,
    y: (.5 - (event.clientY-bounds.top)/bounds.height)*height*step,
  }
}

const orbit = computed(() => {
  const points = [seed.value]
  for (let n=1;n<=5;n++) {
    const {x,y} = points[n-1]
    if (x*x+y*y > 4) break
    points.push({ x: x*x-y*y+props.value, y: 2*x*y })
  }
  return points
})

function display(x: number, y: number) {
  if (y === 0) return String(compact(x))
  return `${x.toFixed(2)} ${y<0?'−':'+'} ${Math.abs(y).toFixed(2)}i`
}

watch(() => props.value, () => {
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(render)
})
onMounted(render)
onBeforeUnmount(() => cancelAnimationFrame(frame))
defineExpose({ reset: () => { seed.value = {x:0, y:0} } })
</script>

<template>
  <div class="julia">
    <div class="fractal">
      <canvas :width="width" :height="height" ref="canvas" role="img" :aria-label="label" @pointerdown="select"/>
      <svg :viewBox="`0 0 ${width} ${height}`" aria-hidden="true">
        <g :transform="`translate(${width/2} ${height/2})`">
          <polyline :points="orbit.map(p => p.x/step+','+(-p.y/step)).join(' ')"/>
          <circle v-for="(p,i) in orbit" :key="i" :cx="p.x/step" :cy="-p.y/step" :r="i===0?10:6"/>
        </g>
      </svg>
    </div>
    <div class="orbit">
      <button @click="seed={x:0,y:0}">↺ z₀ = 0</button>
      <span v-for="(p,i) in orbit" :key="i">z{{ '₀₁₂₃₄₅'[i] }} = {{ display(p.x,p.y) }}</span>
      <span v-if="orbit.length<6">|z| &gt; 2 → ∞</span>
    </div>
  </div>
</template>

<style scoped>
.julia { display: grid; grid-template-columns: 58% 1fr; align-items: center; gap: 1.2rem }
.fractal { position: relative; border-radius: .85rem; overflow: hidden }
canvas, svg { display: block; width: 100% }
canvas { cursor: crosshair }
svg { position: absolute; inset: 0; pointer-events: none }
circle { fill: #fff6d5; stroke: var(--slate); stroke-width: 2 }
polyline { fill: none; stroke: #fff8ed; stroke-width: 3; stroke-dasharray: 8 5 }
.orbit { display: grid; gap: 1rem; font: clamp(.72rem,1vw,1rem) var(--font-mono) }
.orbit span:first-of-type { color: var(--course) }
button { justify-self: start; font: inherit; color: var(--amber); border: 1px solid var(--rule); border-radius: .5rem; padding: .6rem; background: var(--slate-raised); cursor: pointer }
button:hover { border-color: var(--amber) }
@media (max-width: 680px) {
  .julia { grid-template-columns: 1fr; gap: .5rem }
  .orbit { grid-template-columns: repeat(2,minmax(0,1fr)); gap: .5rem; align-items: center; font-size: clamp(.62rem,2.75vw,.83rem) }
}
</style>

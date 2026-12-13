<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { text, type BoardProps } from '../../../courseTypes'
import { ease, position, reveal } from './motion'
import course from './topology'
type Vec = [number, number, number]
type Patch = { d: string; z: number; fill: string; stroke: string; width: number }
const p = defineProps<BoardProps>()
const chapter = computed(() => course.lessons.find((l) => l.id === p.lesson)!)
const turn = text('Drag to turn', 'Glisser pour tourner', 'ドラッグで回転')
const captions = [
  text('Cube', 'Cube', '立方体'),
  text('Sphere', 'Sphère', '球面'),
  text('Torus', 'Tore', 'トーラス'),
  text('Paper strip', 'Bande de papier', '紙の帯'),
  text('2 boundary loops', '2 bords', '2 本の縁'),
  text('½ twist', '½ tour', '半回転'),
  text('1 boundary loop', '1 seul bord', '1 本の縁'),
  text('1 lap · reversed', '1 tour · sens inversé', '1 周で逆向き'),
]
const TAU = 2 * Math.PI
const mint = '#6ce5d4',
  gold = '#ffc671',
  rose = '#ff898c',
  white = '#fbf7ed'
const yaw = ref(0),
  pitch = ref(0)
const degrees = computed(() => (p.lesson === 'mobius' ? 0.03 : -0.52))
const camera = computed(() => {
  const u = yaw.value + degrees.value,
    v = 0.53 + pitch.value
  const ca = Math.cos(u),
    sa = Math.sin(u),
    cv = Math.cos(v),
    sv = Math.sin(v)
  return ([x, y, z]: Vec): Vec => {
    const depth = x * sa + y * ca
    return [x * ca - y * sa, z * cv + depth * sv, z * sv - depth * cv]
  }
})
function reset() {
  yaw.value = 0
  pitch.value = 0
}
watch(() => p.lesson, reset)
let x0 = 0,
  y0 = 0
function move(e: PointerEvent) {
  const el = e.currentTarget as SVGRectElement
  if (e.type === 'pointerdown') el.setPointerCapture(e.pointerId)
  else {
    if (!el.hasPointerCapture(e.pointerId)) return
    yaw.value += (e.clientX - x0) * 0.01
    pitch.value = Math.min(1, Math.max(-1.6, pitch.value + (e.clientY - y0) * 0.009))
  }
  x0 = e.clientX
  y0 = e.clientY
}
function key(e: KeyboardEvent) {
  if (e.key === 'Home') reset()
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') yaw.value += e.key === 'ArrowLeft' ? -0.15 : 0.15
  else return
  e.preventDefault()
}
// Helpers for smooth interpolation and two-sided lighting in camera space.
function interpolate(a: Vec, b: Vec, t: number): Vec {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
}
function shade(a: Vec, b: Vec, c: Vec, purple: boolean, zoom: number) {
  const [x, y, z] = b.map((v, i) => v - a[i]),
    [u, v, w] = c.map((v, i) => v - a[i])
  // Restore depth to the same units as the projected image coordinates.
  const i = zoom * (y * w - z * v),
    j = zoom * (z * u - x * w),
    k = x * v - y * u
  const l = Math.abs((-0.35 * i - 0.6 * j + 0.72 * k) / (Math.hypot(i, j, k) || 1))
  return purple
    ? 'hsl(256,49%,' + Math.round(21 + 40 * l) + '%)'
    : 'hsl(177,56%,' + Math.round(13 + 34 * l) + '%)'
}
function torus(a: number, b: number): Vec {
  const r = 1.16 + 0.46 * Math.cos(b)
  return [r * Math.cos(a), r * Math.sin(a), 0.46 * Math.sin(b)]
}
// Part of a cylinder for the centre line, then rotate the width vector
// around its tangent. The limiting case at bend=0 is a flat rectangle.
function band(t: number, s: number, bend: number, twist: number): Vec {
  const u = (t - 0.5) * TAU,
    a = bend * u,
    b = t * Math.PI * twist,
    R = 1.18
  const x = bend ? (R * Math.sin(a)) / bend : R * u,
    y = bend ? R * ((1 - Math.cos(a)) / bend - bend) : 0
  return [x + s * Math.sin(b) * Math.sin(a), y - s * Math.sin(b) * Math.cos(a), s * Math.cos(b)]
}
const scene = computed(() => {
  const stage = position(p),
    count = p.lesson === 'euler',
    strip = p.lesson === 'mobius'
  const ring = count ? p.step === 3 : !strip && p.step === 2
  const sphere = !count && !strip && !ring && p.step === 1
  const time = p.reduced ? 0 : p.time
  const wrap = p.reduced ? 1 : ease(time / 3.8)
  const bend = strip
    ? p.step === 0
      ? 0
      : p.step === 1
        ? wrap
        : p.step === 2
          ? 1 - reveal(wrap, 0, 0.28) + reveal(wrap, 0.6, 0.4)
          : 1
    : 0
  const twist = strip ? (p.step < 2 ? 0 : p.step === 2 ? reveal(wrap, 0.28, 0.32) : 1) : 0
  const rounding = sphere ? reveal(stage, 0) : 0
  const zoom = strip ? 66 + 69 * bend * bend : ring ? 149 : 103 + 34 * rounding
  const project = (v: Vec): Vec => {
    const [x, y, z] = camera.value(v)
    return [300 + zoom * x, 230 - zoom * y, z]
  }
  const pieces: Patch[] = []
  const pt = (u: Vec) => u[0].toFixed(1) + ' ' + u[1].toFixed(1)
  function segment(a: Vec, b: Vec, stroke: string, width: number, front = false) {
    const x = project(a),
      y = project(b)
    pieces.push({
      d: 'M' + pt(x) + 'L' + pt(y),
      z: front ? 5 : (x[2] + y[2]) * 0.5 + 0.06,
      stroke,
      fill: 'none',
      width,
    })
  }
  function facet(points: Vec[], stroke: string, width: number, purple = false) {
    const [a, b, c, ...rest] = points.map(project)
    const face = [a, b, c, ...rest]
    pieces.push({
      d: 'M' + face.map(pt).join('L') + 'Z',
      z: face.reduce((z, x) => z + x[2], 0) / face.length,
      fill: shade(a, b, c, purple, zoom),
      stroke,
      width,
    })
  }
  const dots: Vec[] = []
  const v0: Vec = [-1, -1, 1],
    v1: Vec = [1, 1, 1]
  let marker: Vec | undefined, normal: string | undefined, ghost: string | undefined
  let caption = strip ? captions[3 + p.step][p.lang] : count ? '' : captions[p.step][p.lang]
  if (strip) {
    const n = 56,
      w = 0.55
    for (let i = 0; i < n; i++) {
      const slice = (s: number, j = 0) => band((i + j) / n, s, bend, twist)
      for (let j = 0; j < 3; j++) {
        const lo = w * ((2 * j) / 3 - 1),
          hi = lo + (2 * w) / 3
        facet([slice(lo), slice(lo, 1), slice(hi, 1), slice(hi)], '#93d4d95e', 0.85)
      }
      for (const side of [-1, 1]) segment(slice(w * side), slice(w * side, 1), side === 1 ? gold : rose, 4)
      if (p.step === 4 && i % 2 === 0) segment(slice(0), slice(0, 1), white, 2)
    }
    if (p.step === 3) {
      const travel = p.reduced ? 1.45 : (time % 10) / 5
      marker = project(band(travel, w, 1, 1))
    } else if (p.step === 4) {
      const progress = p.reduced ? 1 : ease((time % 8) / 5.7)
      function arrow(t: number) {
        const a = (t - 0.5) * TAU,
          b = t * Math.PI
        const start = band(t, 0, 1, 1)
        const dir = [-Math.sin(a) * Math.cos(b), Math.cos(a) * Math.cos(b), Math.sin(b)]
        const stop = start.map((v, i) => v + 0.69 * dir[i]) as Vec
        return 'M' + pt(project(start)) + 'L' + pt(project(stop))
      }
      normal = arrow(0.5 + progress)
      ghost = arrow(0.5)
      marker = project(band(0.5 + progress, 0, 1, 1))
    }
  } else if (ring) {
    const m = count ? 8 : 32,
      n = count ? 4 : 12
    for (let i = 0; i < m; i++)
      for (let j = 0; j < n; j++) {
        const patch = (di = 0, dj = 0) => torus((TAU * (i + di)) / m, (TAU * (j + dj)) / n)
        facet(
          [patch(), patch(1), patch(1, 1), patch(0, 1)],
          count ? mint : '#c8c4ff70',
          count ? 2 : 0.9,
          true,
        )
        if (count) dots.push(project(patch()))
      }
    if (!count) {
      for (let i = 0; i < 80; i++)
        segment(torus((TAU * i) / 80, TAU / 4), torus((TAU * (i + 1)) / 80, TAU / 4), gold, 4.5, true)
      marker = project(torus(p.reduced ? 0 : time, TAU / 4))
      segment([0, 0, -1.15], [0, 0, 1.15], '#fbf7ed7d', 1.6, true)
    }
  } else {
    const n = count ? 1 : 6
    for (const k of [0, 1, 2])
      for (const side of [-1, 1]) {
        function cube(i: number, j: number): Vec {
          const v: Vec = [0, 0, 0]
          v[k] = side
          v[(k + 1) % 3] = (i * 2) / n - 1
          v[(k + 2) % 3] = (j * 2) / n - 1
          const scale = 1 + rounding * (1.19 / Math.hypot(...v) - 1)
          return [v[0] * scale, v[1] * scale, v[2] * scale]
        }
        for (let i = 0; i < n; i++)
          for (let j = 0; j < n; j++) {
            const face = [cube(i, j), cube(i + 1, j), cube(i + 1, j + 1), cube(i, j + 1)]
            facet(face, count ? mint : '#9aeceaad', count ? 2 : 1, k === 2 && !sphere)
          }
      }
    if (count) {
      for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) dots.push(project([x, y, z]))
      if (p.step > 0) segment(v0, interpolate(v0, v1, reveal(stage, 0)), gold, 4, true)
      if (p.step === 2) marker = project([0, 0, 1])
    } else if (sphere && rounding > 0.98) {
      const angle = ((p.reduced ? 0.62 : ease((time % 7) / 5)) * Math.PI) / 2
      const loop = (i: number): Vec => [
        1.19 * Math.cos(angle) * Math.cos((i * TAU) / 72),
        1.19 * Math.cos(angle) * Math.sin((i * TAU) / 72),
        1.19 * Math.sin(angle),
      ]
      for (let i = 0; i < 72; i++) segment(loop(i), loop(i + 1), gold, 4, true)
      marker = project(loop(0))
    }
  }
  if (count) caption = ['8 − 12 + 6 = 2', '8 − 13 + 7 = 2', '9 − 14 + 7 = 2', '32 − 64 + 32 = 0'][p.step]
  return { pieces: pieces.sort((a, b) => a.z - b.z), dots, marker, normal, ghost, caption, count }
})
</script>
<template>
  <svg
    viewBox="0 0 600 500"
    class="topology"
    role="img"
    :aria-label="chapter.steps[step].heading[lang]"
    :data-stage="p.lesson + '-' + step"
  >
    <defs>
      <radialGradient id="top-halo">
        <stop stop-color="#ffc671" stop-opacity=".8" />
        <stop offset="1" stop-color="#ffc671" stop-opacity="0" />
      </radialGradient>
      <marker id="top-tip" markerWidth="5" markerHeight="5" refX="4.7" refY="2.5" orient="auto">
        <path d="M0 0L5 2.5L0 5L1 2.5Z" fill="#fbf7ed" />
      </marker>
    </defs>
    <path
      v-for="(s, i) in scene.pieces"
      :key="i"
      :d="s.d"
      :stroke="s.stroke"
      :stroke-width="s.width"
      :fill="s.fill"
      :fill-opacity="scene.count ? 0.72 : 1"
    />
    <circle
      v-for="(d, i) in scene.dots"
      :key="'v' + i"
      :cx="d[0]"
      :cy="d[1]"
      r="5.5"
      stroke="#0b1724"
      stroke-width="1.5"
      fill="#fbf7ed"
      :opacity="d[2] < -0.6 ? 0.5 : 1"
    />
    <path
      v-if="scene.ghost"
      :d="scene.ghost"
      stroke="#fbf7ed"
      stroke-width="4"
      stroke-dasharray="5 6"
      marker-end="url(#top-tip)"
      opacity=".55"
    />
    <path
      v-if="scene.normal"
      :d="scene.normal"
      stroke="#fbf7ed"
      stroke-width="5"
      marker-end="url(#top-tip)"
    />
    <g v-if="scene.marker" :transform="'translate(' + scene.marker[0] + ' ' + scene.marker[1] + ')'">
      <circle r="27" fill="url(#top-halo)" />
      <circle r="7.5" fill="#ffc671" stroke="#fbf7ed" stroke-width="2.4" />
    </g>
    <text x="300" y="30" class="small">{{ turn[lang] }}</text>
    <text v-if="scene.count" x="300" y="431" class="small">V − E + F = χ</text>
    <text x="300" y="473">{{ scene.caption }}</text>
    <rect
      width="600"
      height="449"
      fill="transparent"
      tabindex="0"
      :aria-label="turn[lang]"
      @keydown="key"
      @pointerdown="move"
      @pointermove="move"
      @dblclick="reset"
    />
  </svg>
</template>
<style scoped>
.topology {
  width: 100%;
  height: 100%;
  display: block;
  fill: none;
  stroke-linejoin: round;
  stroke-linecap: round;
}
text {
  font: 500 24px var(--font-mono, monospace);
  fill: #fbf7ed;
  text-anchor: middle;
  stroke: #0b1724;
  stroke-width: 5;
  paint-order: stroke;
}
.small {
  font-size: 18px;
  fill: #b3c7d9;
}
rect {
  cursor: grab;
  touch-action: pan-y;
}
rect:active {
  cursor: grabbing;
}
</style>

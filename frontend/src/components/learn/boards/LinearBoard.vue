<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import linear from './linear'
import { clamp, ease, position, reveal } from './motion'

const props = defineProps<BoardProps>()
const vectors = computed(() => props.lesson === 'vectors')
const lattice = computed(() => props.lesson === 'lattice')
const lesson = computed(() => linear.lessons.find((l) => l.id === props.lesson)!)
const heading = computed(() => lesson.value.steps[props.step].heading[props.lang])
const turn = t('Drag to rotate', 'Glisser pour tourner', 'ドラッグで回転')
const surface = t('Area', 'Aire', '面積')
const phase = computed(() => position(props))
const part = (i: number) => reveal(phase.value, i - 1)
const mix = (a: number, b: number, f: number) => a + (b - a) * f
const fmt = (n: number) => String(Number(n.toFixed(2))).replace('.', props.lang === 'fr' ? ',' : '.')

type Point = [number, number]
const coords = (points: Point[]) => points.map((p) => p.join(',')).join(' ')
const shift = (a: Point, b: Point): Point => [a[0] + b[0], a[1] + b[1]]
const times = (s: number, [x, y]: Point): Point => [s * x, s * y]
const arrow = (a: Point, b: Point) => `M${a.join(',')} L${b.join(',')}`
const origin: Point = [0, 0]
const a: Point = [222, -74],
  b: Point = [-74, -148],
  sum = shift(a, b)
const initial = computed(() => (props.reduced ? 1 : Math.max(part(0), ease(props.time / 2))))
const moved = computed(() => times(reveal(phase.value, 0.2, 0.8), a))
const blocks = Array.from({ length: 7 * 5 }, (_, i) => ({
  x: -216 + (i % 7) * 74,
  y: -216 + Math.floor(i / 7) * 74,
  shade: 0.09 + 0.025 * ((i * 17) % 4),
}))
// The columns are where the horizontal and vertical unit vectors land.
// Construct the grid from the columns directly, including at determinant 0.
const tile = computed(() => {
  const stretch = part(1),
    shear = part(2),
    flip = part(3),
    upright = reveal(phase.value, 3, 0.35)
  const u = 1 + 2 * stretch,
    v = reveal(phase.value, 3.28, 0.42)
  const h = 1 + stretch - 2 * ease(flip / 0.4) - 2 * ease((flip - 0.6) / 0.4) + 4 * upright
  const det = u * h - v * shear
  const p = (x: number, y: number): Point => [75 * (u * x + shear * y), -75 * (v * x + h * y)]
  const polygon = (left: Point, right: Point) => coords([origin, left, shift(left, right), right])
  const basis = [p(1, 0), p(0, 1)]
  const offset = reveal(phase.value, 3.7, 0.3)
  const horizontal = p(1, -0.5 * offset)
  return {
    a: basis[0],
    b: basis[1],
    det,
    horizontal,
    sides: polygon(basis[0], basis[1]),
    comparison: polygon(horizontal, basis[1]),
    offset,
    unit: stretch * (1 - shear),
    triangles: shear * (1 - flip),
    grid: Array.from(
      { length: 15 },
      (_, i) => arrow(p(i - 7, -9), p(i - 7, 9)) + arrow(p(-9, i - 7), p(9, i - 7)),
    ).join(''),
  }
})

// Integer spans of a=(3,1,0), b=(2,2,0), c=(0,0,2). Distances and the
// nearest-neighbour test use world coordinates, never image-plane distances.
type World = [number, number, number]
const directions: World[] = [
  [3, 1, 0],
  [2, 2, 0],
  [0, 0, 2],
]
const samples: World[] = []
for (let m = -6; m <= 6; m++) {
  for (let n = -7; n <= 7; n++) {
    const x = 3 * m + 2 * n,
      y = m + 2 * n
    if (x * x + y * y > 43) continue
    for (let k = -2; k <= 2; k++) samples.push([x, y, 2 * k])
  }
}

const yaw = ref(0)
const pitch = ref(0)
const dragging = ref(false)
const manual = ref(false)
const drift = computed(() => (props.reduced || manual.value ? 0 : 0.16 * Math.sin(props.time * 0.4)))
function takeOver() {
  yaw.value += drift.value
  manual.value = true
}
let startX = 0,
  startY = 0
function rotate(event: PointerEvent) {
  const svg = event.currentTarget as SVGGElement
  if (event.type === 'pointerdown') {
    takeOver()
    svg.setPointerCapture(event.pointerId)
    dragging.value = true
  } else {
    if (!svg.hasPointerCapture(event.pointerId)) return
    yaw.value += (event.clientX - startX) * 0.009
    pitch.value = Math.max(-0.65, Math.min(0.65, pitch.value + (event.clientY - startY) * 0.007))
  }
  startX = event.clientX
  startY = event.clientY
}
function keys(e: KeyboardEvent) {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    takeOver()
    yaw.value += e.key === 'ArrowLeft' ? -0.15 : 0.15
  } else if (e.key === 'Home') resetView()
  else return
  e.preventDefault()
}
function resetView() {
  yaw.value = pitch.value = 0
  manual.value = dragging.value = false
}
watch(() => props.lesson, resetView)

const space = computed(() => {
  const floor = part(1),
    rise = part(2),
    walk = part(3),
    proof = part(4)
  const tilted = rise * (1 - proof)
  const angle = tilted * (-0.42 + drift.value + yaw.value)
  const elevation = tilted * (1.07 + pitch.value)
  const ca = Math.cos(angle),
    sa = Math.sin(angle),
    cp = Math.cos(elevation),
    sp = Math.sin(elevation)
  const scale = 80 - 38 * floor - 9 * rise + 13 * walk + 27 * proof
  const cx = mix(180, 300, floor),
    cy = mix(334, 248, floor)

  function project([x, y, z]: World) {
    const horizontal = x * ca - y * sa
    const depth = x * sa + y * ca
    const vertical = depth * cp + z * sp
    const zView = z * cp - depth * sp
    const perspective = 26 / (26 - zView * tilted)
    const screen: Point = [cx + scale * horizontal * perspective, cy - scale * vertical * perspective]
    return { screen, depth: zView, size: perspective }
  }

  const points = samples
    .map(([x, y, z]) => {
      const distance = Math.hypot(x, y, z)
      const layer = z === 0 ? 1 : reveal(rise, 0.08 + 0.08 * Math.abs(z), 0.56) * (1 - proof)
      const spread = reveal(floor, Math.min(0.65, distance * 0.08), 0.35)
      const fade = 1 - 0.87 * walk * reveal(distance, 1.6, 3)
      const p = project([x, y, z * rise])
      return {
        ...p,
        distance,
        key: [x, y, z].join(),
        opacity: layer * spread * fade * (0.8 + clamp((p.depth + 4) / 8) * 0.2),
        color: z === 0 ? '#6ce5d4' : z > 0 ? '#bba5ff' : '#ff898c',
        radius: (z === 0 ? 4.3 : 3.3) * p.size,
      }
    })
    .filter((p) => p.opacity > 0.003)
    .sort((p, q) => p.depth - q.depth)

  const links = []
  for (const [x, y, z] of samples) {
    if (z !== 0 || floor === 0) continue
    for (const [dx, dy] of directions.slice(0, 2)) {
      if ((x + dx) ** 2 + (y + dy) ** 2 <= 43) {
        links.push(arrow(project([x, y, 0]).screen, project([x + dx, y + dy, 0]).screen))
      }
    }
  }
  const layers = [-4, -2, 0, 2, 4].map((z) => ({
    z,
    path: coords(
      [
        [-4, -4],
        [4, -4],
        [4, 4],
        [-4, 4],
      ].map(([x, y]) => project([x, y, z * rise]).screen),
    ),
  }))
  const posts = [
    [0, 0],
    [2, 2],
    [-2, -2],
    [3, 1],
    [-3, -1],
  ].map(([x, y]) => arrow(project([x, y, -4 * rise]).screen, project([x, y, 4 * rise]).screen))
  const axis = directions.map(([x, y, z]) => project([x, y, z * rise]).screen)
  const home = project([0, 0, 0]).screen
  const goal = project([1, -1, 0]).screen
  const travelTime = props.reduced ? 0 : props.time % 5.5
  const forward = ease(travelTime / 2),
    back = ease((travelTime - 2.25) / 2)
  const robot = project([3 * forward - 2 * back, forward - 2 * back, 0]).screen
  return {
    floor,
    rise,
    walk,
    proof,
    home,
    goal,
    axis,
    scale,
    robot,
    robotOpacity: walk * (1 - proof) * (props.reduced ? 0 : 1 - ease((travelTime - 4.75) / 0.75)),
    reverse: project([-1, 1, 0]).screen,
    layers,
    points,
    links: links.join(''),
    posts: posts.join(''),
    excluded: [
      [1, 0],
      [0, 1],
      [-1, 0],
      [0, -1],
    ].map(([x, y]) => project([x, y, 0]).screen),
    travel: arrow(home, axis[0]) + arrow(axis[0], goal),
    tile: coords([home, axis[0], project([5, 3, 0]).screen, axis[1]]),
  }
})
const running = computed(() => (props.reduced ? 0 : -props.time * 26))
const caption = computed(() => {
  if (vectors.value) return ['a = (3, 1)', 'b = (−1, 2)', 'a + b = (2, 3)', 'a + b = b + a'][props.step]
  if (lattice.value)
    return ['a = (3, 1)    b = (2, 2)', 'ma + nb', 'ma + nb + kc', 'a − b = (1, −1, 0)', 'dₘᵢₙ = √2'][props.step]
  return 'det = ' + fmt(tile.value.det) + '      ' + surface[props.lang] + ' = ' + fmt(Math.abs(tile.value.det))
})
</script>

<template>
  <svg
    viewBox="0 0 600 500"
    :data-stage="lesson.id + '-' + step"
    class="linear-board"
    role="img"
    :aria-label="heading + ' · ' + caption"
  >
    <defs>
      <radialGradient id="lin-halo">
        <stop stop-color="#e4ffff" stop-opacity=".8" />
        <stop offset=".24" stop-color="#6ce5d4" stop-opacity=".4" />
        <stop offset="1" stop-color="#6ce5d4" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="lin-cell" x1="0" x2=".8" y1="0" y2="1">
        <stop stop-color="#6ce5d4" stop-opacity=".4" />
        <stop offset="1" stop-color="#6ce5d4" stop-opacity=".06" />
      </linearGradient>
      <clipPath id="lin-clip"><rect x="15" y="14" width="570" height="425" rx="24" /></clipPath>
      <marker
        v-for="(color, i) in ['#6ce5d4', '#ffc671', '#ff898c', '#bba5ff']"
        :key="color"
        :id="'lin-tip-' + i"
        markerWidth="5"
        markerHeight="5"
        refX="4.2"
        refY="2.5"
        orient="auto"
      >
        <path d="M0 0L5 2.5L0 5L1.2 2.5Z" :fill="color" />
      </marker>
    </defs>
    <g clip-path="url(#lin-clip)">
      <g v-if="vectors" transform="translate(225,300)">
        <!-- City blocks become a coordinate grid. The two routes are paths
             through the same four corners, independent of drawing order. -->
        <g :opacity="1 - part(3) * 0.65">
          <g v-for="block in blocks" :key="block.x + ',' + block.y" :transform="`translate(${block.x} ${block.y})`">
            <rect width="62" height="62" rx="6" fill="#6ca6d1" :opacity="block.shade" />
            <path d="M-6 2V60 M2 -6H60" class="grid" stroke-dasharray="3 6" />
          </g>
        </g>
        <path d="M-222 0H298 M0 -255V125" class="axis" />
        <text v-for="n in [-2, -1, 1, 2, 3]" :key="n" :x="74 * n" y="29" class="tick">{{ n }}</text>
        <text v-for="n in [1, 2, 3]" :key="'y' + n" x="-22" :y="5 - 74 * n" class="tick">{{ n }}</text>
        <polygon :points="coords([origin, a, sum, b])" fill="url(#lin-cell)" :opacity="part(3)" />
        <path
          d="M0 0H222V-74"
          pathLength="1"
          :stroke-dasharray="initial + ' 1'"
          class="route"
          :opacity="1 - part(1) * 0.78"
        />
        <path d="M0 0H222V-74" class="march" :stroke-dashoffset="running" :opacity="initial * (1 - part(1))" />
        <path :d="arrow(origin, times(initial, a))" class="arrow mint" marker-end="url(#lin-tip-0)" />
        <text x="114" y="-56" class="mint-label">a</text>
        <g :opacity="part(1)">
          <path :d="arrow(origin, b)" class="guide" :opacity="1 - part(3)" />
          <path :d="arrow(moved, shift(moved, b))" class="arrow gold" marker-end="url(#lin-tip-1)" />
          <text :x="moved[0] - 12" :y="moved[1] - 78" class="gold-label">b</text>
        </g>
        <g :opacity="part(3)">
          <path :d="arrow(origin, b)" class="arrow gold" marker-end="url(#lin-tip-1)" />
          <path :d="arrow(b, sum)" class="arrow mint" marker-end="url(#lin-tip-0)" />
          <path :d="arrow(origin, b) + arrow(b, sum)" class="march" :stroke-dashoffset="running" />
        </g>
        <g :opacity="part(2)">
          <path :d="arrow(origin, times(part(2), sum))" class="arrow lilac" marker-end="url(#lin-tip-3)" />
          <text x="150" y="-246" class="lilac-label">(2, 3)</text>
        </g>
        <circle r="7" class="home" />
      </g>

      <g v-else-if="!lattice" transform="translate(165,255)">
        <path v-for="n in 11" :key="n" :d="`M${(n - 5) * 75} -300V240 M-190 ${(n - 5) * 75}H455`" class="grid" />
        <path :d="tile.grid" class="transformed" :opacity="Math.min(1, Math.abs(tile.det)) * 0.65" />
        <path d="M-160 0H420 M0 -250V190" class="axis" />
        <polygon
          :points="tile.sides"
          :fill="tile.det < 0 ? '#ff898c42' : 'url(#lin-cell)'"
          :stroke="tile.det < 0 ? '#ff898c' : '#6ce5d4'"
          stroke-width="2"
        />
        <path d="M75 0V-150 M150 0V-150 M0 -75H225" :opacity="tile.unit" class="guide" />
        <g :opacity="tile.triangles">
          <path d="M0 0V-150H225V0Z" class="guide" />
          <path d="M0 0V-150H75Z" class="cut" />
          <path d="M225 0V-150H300Z" class="cut" />
          <path d="M35 -130H253" class="march" :stroke-dashoffset="running" />
        </g>
        <path :d="arrow(origin, tile.a)" class="arrow mint" marker-end="url(#lin-tip-0)" />
        <path
          :d="arrow(origin, tile.b)"
          :class="['arrow', tile.det < 0 ? 'rose' : 'gold']"
          :marker-end="tile.det < 0 ? 'url(#lin-tip-2)' : 'url(#lin-tip-1)'"
        />
        <text :x="tile.a[0] + 18" :y="tile.a[1] + 24" class="mint-label">a</text>
        <text :x="tile.b[0] - 20" :y="tile.b[1] + (tile.det < 0 ? 20 : -12)" class="gold-label">b</text>
        <g :opacity="tile.offset">
          <polygon :points="tile.comparison" class="comparison" />
          <path :d="arrow(tile.a, tile.horizontal)" class="arrow lilac" marker-end="url(#lin-tip-3)" />
          <text x="94" y="32" class="lilac-label">{{ fmt(2.5) }}</text>
          <path d="M0 0V-150H75" class="guide" />
          <text x="-24" y="-65" class="lilac-label">2</text>
        </g>
        <circle r="7" class="home" />
      </g>

      <g v-else>
        <!-- Draw projected layers first, then translucent links, then points
             back to front. The highlighted route stays visible on top. -->
        <g
          v-if="space.floor < 1"
          :opacity="1 - space.floor"
          :transform="`translate(${space.home.join(' ')}) scale(${space.scale / 80})`"
        >
          <path v-for="n in 8" :key="n" :d="`M${(n - 3) * 80} -320V120 M-165 ${(n - 5) * 80}H400`" class="grid" />
          <path d="M-165 0H410 M0 -320V110" class="axis" />
          <path d="M240 0V-80H0 M160 0V-160H0" class="guide" />
          <text v-for="n in 3" :key="n" :x="80 * n" y="30" class="tick">{{ n }}</text>
          <text v-for="n in 2" :key="'y' + n" x="-18" :y="6 - 80 * n" class="tick">{{ n }}</text>
        </g>
        <g :opacity="space.rise * (1 - space.proof) * (0.8 - 0.55 * space.walk)">
          <polygon
            v-for="layer in space.layers"
            :key="layer.z"
            :points="layer.path"
            :class="layer.z === 0 ? 'floor' : 'layer'"
          />
          <path :d="space.posts" class="guide" />
        </g>
        <path v-if="space.links" :d="space.links" class="grid" :opacity="space.floor * (1 - 0.75 * space.walk)" />
        <polygon :points="space.tile" class="floor" :opacity="space.floor * (1 - space.walk)" />
        <g v-for="p in space.points" :key="p.key" :opacity="p.opacity">
          <circle
            v-if="p.distance <= 4.3"
            :cx="p.screen[0]"
            :cy="p.screen[1]"
            :r="p.radius * 4"
            fill="url(#lin-halo)"
          />
          <circle :cx="p.screen[0]" :cy="p.screen[1]" :r="p.radius" :fill="p.color" />
        </g>
        <g :opacity="1 - space.proof">
          <path :d="arrow(space.home, space.axis[0])" class="arrow mint" marker-end="url(#lin-tip-0)" />
          <path
            :d="arrow(space.home, space.axis[1])"
            :opacity="1 - 0.78 * space.walk"
            class="arrow gold"
            marker-end="url(#lin-tip-1)"
          />
          <path
            :d="arrow(space.home, space.axis[2])"
            :opacity="space.rise"
            class="arrow lilac"
            marker-end="url(#lin-tip-3)"
          />
          <text
            v-for="(p, i) in space.axis"
            :key="i"
            :x="p[0] + 16"
            :y="p[1] - 12"
            :opacity="i === 2 ? space.rise : 1"
            class="letter"
          >
            {{ 'abc'[i] }}
          </text>
          <g :opacity="space.walk">
            <path :d="arrow(space.axis[0], space.goal)" class="arrow gold" marker-end="url(#lin-tip-1)" />
            <path :d="space.travel" class="march" :stroke-dashoffset="running" />
          </g>
        </g>
        <g :opacity="space.proof" :transform="`translate(${space.home.join(' ')})`">
          <circle :r="Math.SQRT2 * space.scale" class="guide" />
          <path
            :d="arrow(origin, [space.scale, -space.scale]) + arrow(origin, [-space.scale, space.scale])"
            class="grid"
          />
          <text y="-127" class="small">r = √2</text>
        </g>
        <g :opacity="space.proof">
          <path :d="arrow(space.home, space.reverse)" class="arrow rose" marker-end="url(#lin-tip-2)" />
          <path
            v-for="(p, i) in space.excluded"
            :key="i"
            :transform="`translate(${p.join(' ')})`"
            d="M-6 -6L6 6M-6 6L6 -6"
            class="cross"
          />
          <text :x="space.reverse[0] - 22" :y="space.reverse[1] - 18" class="small">(−1, 1)</text>
          <text :x="space.goal[0] + 22" :y="space.goal[1] + 34" class="small">(1, −1)</text>
        </g>
        <path
          :d="arrow(space.home, space.goal)"
          class="arrow rose"
          marker-end="url(#lin-tip-2)"
          :opacity="space.walk"
        />
        <circle :cx="space.home[0]" :cy="space.home[1]" r="7" class="home" />
        <g
          v-if="space.robotOpacity > 0"
          :opacity="space.robotOpacity"
          :transform="`translate(${space.robot.join(' ')})`"
        >
          <circle r="24" fill="url(#lin-halo)" />
          <circle r="7" class="home" />
        </g>
        <g
          v-if="step === 2 || step === 3"
          class="rotate"
          :class="{ dragging }"
          tabindex="0"
          role="group"
          :aria-label="turn[lang]"
          @keydown="keys"
          @pointerdown="rotate"
          @pointermove="rotate"
          @lostpointercapture="dragging = false"
        >
          <rect width="600" height="443" fill="transparent" />
          <text x="300" y="35" class="small">↻ {{ turn[lang] }}</text>
        </g>
      </g>
    </g>
    <text x="300" y="476" class="caption">{{ caption }}</text>
  </svg>
</template>

<style scoped>
.linear-board {
  display: block;
  width: 100%;
  height: 100%;
}
text {
  fill: #fbf7ed;
  text-anchor: middle;
  font: 500 22px var(--font-mono, monospace);
  white-space: pre;
}
.caption {
  fill: #fbf7ed;
  font-size: 23px;
}
.tick,
.small {
  fill: #c2d3e3;
  font-size: 18px;
}
.grid,
.axis,
.transformed,
.guide,
.arrow,
.cross,
.route,
.march {
  fill: none;
  stroke-linejoin: round;
  stroke-linecap: round;
}
.grid {
  stroke: #506b8a;
  stroke-opacity: 0.53;
  stroke-width: 1.2;
}
.transformed {
  stroke: #609a9d;
  stroke-width: 1.5;
}
.axis {
  stroke: #7294b7;
  stroke-width: 1.6;
}
.guide {
  stroke: #9ab8d2;
  stroke-width: 2;
  stroke-dasharray: 5 6;
}
.arrow {
  stroke-width: 5;
}
.route {
  stroke: #455f80;
  stroke-width: 8;
}
.march {
  stroke: #fbf7ed;
  stroke-width: 2;
  stroke-dasharray: 3 10;
}
.mint {
  stroke: #6ce5d4;
}
.gold {
  stroke: #ffc671;
}
.lilac {
  stroke: #bba5ff;
}
.rose {
  stroke: #ff898c;
}
.mint-label {
  fill: #6ce5d4;
}
.gold-label {
  fill: #ffc671;
}
.lilac-label {
  fill: #bba5ff;
}
.letter,
.small,
.mint-label,
.gold-label,
.lilac-label {
  stroke: #0b1724;
  stroke-width: 5;
  paint-order: stroke;
}
.home {
  fill: #fbf7ed;
  stroke: #0b1724;
  stroke-width: 2;
}
.cut {
  fill: #ffc6714d;
  stroke: #ffc671;
  stroke-width: 2;
}
.comparison {
  fill: #bba5ff29;
  stroke: #bba5ff;
  stroke-width: 2.2;
  stroke-dasharray: 7 5;
}
.layer {
  fill: #bba5ff0d;
  stroke: #bba5ff7a;
}
.floor {
  fill: #6ce5d42e;
  stroke: #6ce5d4;
  stroke-width: 1.6;
}
.cross {
  stroke: #ff898c;
  stroke-width: 3;
}
.rotate {
  cursor: grab;
  touch-action: pan-y;
}
.rotate.dragging {
  cursor: grabbing;
}
</style>

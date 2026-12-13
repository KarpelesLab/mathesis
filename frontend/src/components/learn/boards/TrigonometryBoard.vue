<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { text, type BoardProps } from '../../../courseTypes'
import course from './trigonometry'
import { position, reveal, ease } from './motion'
const p = defineProps<BoardProps>()
const chapter = computed(() => course.lessons.find((l) => l.id === p.lesson)!)
const part = (i: number) => reveal(position(p), i - 1)
const tau = 2 * Math.PI
const theta = Math.atan2(3, 4)
const tint = text('Drag the point', 'Déplacez le point', '点をドラッグ')
const label = (x: number, places = 2) =>
  String(Number(x.toFixed(places))).replace('.', p.lang === 'fr' ? ',' : '.')
const triangle = (w: number) => 'M0 0H' + w + 'V' + -0.75 * w + 'Z'
const shadow = computed(() => {
  const show = part(1)
  const run = p.step === 2 ? (p.reduced ? 1 : ease(p.time / 4.5)) : 0
  const slide = ease(run / 0.36),
    match = ease((run - 0.36) / 0.64)
  const start = 130 - 67 * show + 109 * slide,
    width = 300 - 208 * show + 276 * match
  return { show, start, width, match, slide }
})

const manual = ref<number | null>(null)
watch(
  () => p.lesson + p.step,
  () => {
    manual.value = null
  },
)
const circle = computed(() => {
  const sweep = part(2)
  const x = 300 - 169 * sweep,
    y = 225,
    r = 171 - 69 * sweep
  const spin = manual.value ?? (p.reduced ? (5 * Math.PI) / 3 : (0.55 + p.time * 0.7) % tau)
  const a = theta + (Math.PI - 2 * theta) * part(1) + sweep * (spin - Math.PI + theta)
  const cos = Math.cos(a),
    sin = Math.sin(a)
  const path = (n: number) =>
    Array.from({ length: 121 }, (_, i) => {
      const u = (n * i) / 120
      return (i === 0 ? 'M' : 'L') + (267 + (301 * u) / tau) + ' ' + (y - r * Math.sin(u))
    }).join('')
  return {
    x,
    y,
    r,
    sweep,
    a,
    cos,
    sin,
    dx: r * cos,
    dy: -r * sin,
    full: path(tau),
    trace: path(a),
    tip: 267 + (301 * a) / tau,
  }
})
function point(e: PointerEvent) {
  const el = e.currentTarget as SVGCircleElement
  if (e.type === 'pointerdown') el.setPointerCapture(e.pointerId)
  if (!el.hasPointerCapture(e.pointerId)) return
  const m = el.getScreenCTM()
  if (!m) return
  const { x, y } = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse())
  manual.value = (tau + Math.atan2(-y, x)) % tau
}
function key(e: KeyboardEvent) {
  if (e.key === 'Home') manual.value = null
  else if (['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
    const sign = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : -1
    manual.value = (circle.value.a + (sign * Math.PI) / 36 + tau) % tau
  } else return
  e.preventDefault()
}
</script>
<template>
  <svg
    viewBox="0 0 600 500"
    class="trig"
    :data-stage="p.lesson + '-' + step"
    :aria-label="chapter.steps[step].heading[lang]"
    role="img"
  >
    <defs>
      <linearGradient id="trig-light" x2=".7" y2="1">
        <stop stop-color="#ffc671" stop-opacity=".47" />
        <stop offset="1" stop-color="#ffc671" stop-opacity=".08" />
      </linearGradient>
      <radialGradient id="trig-sun">
        <stop stop-color="#ffc671" stop-opacity=".8" />
        <stop offset="1" stop-color="#ffc671" stop-opacity="0" />
      </radialGradient>
    </defs>
    <g v-if="p.lesson === 'similarity'">
      <circle cx="527" cy="54" r="52" fill="url(#trig-sun)" :opacity="1 - shadow.show" />
      <circle cx="527" cy="54" r="22" fill="#ffc671" :opacity="1 - shadow.show" />
      <path
        d="M28 340H572M38 420Q59 409 80 420T122 420T164 420M462 407Q479 396 496 407T530 407"
        class="muted"
      />
      <path d="M32 351H568L516 376H198L168 365H62Z" fill="#6ce5d424" />
      <g :opacity="shadow.show" transform="translate(172 340)">
        <path d="M330 0L346 -206H390L406 0Z" fill="#acc3d1" />
        <path d="M336 -76L339 -118H397L400 -76ZM343 -158L346 -202H390L393 -158Z" fill="#b94f53" />
        <rect x="338" y="-247" width="60" height="41" fill="#6ce5d4" opacity=".7" />
        <path d="M322 -206H414M338 -206V-246H398V-206" stroke="#fbf7ed" stroke-width="4" />
        <path d="M328 -247L368 -276L408 -247Z" fill="#ff898c" />
        <circle cx="368" cy="-225" r="36" fill="url(#trig-sun)" />
        <path :d="triangle(368)" class="shade" />
        <path d="M0 0H368V-276" class="mint" />
        <path d="M40 0A40 40 0 0 0 32 -24M352 0V-16H368" class="bright" />
        <text x="184" y="62">8 m</text>
        <text x="317" y="-131">{{ shadow.match === 1 ? '6 m' : '?' }}</text>
      </g>
      <g :transform="'translate(' + shadow.start + ' 340)'">
        <path :d="'M0 0L' + (shadow.width + 125) + ' ' + -0.75 * (shadow.width + 125)" class="dash" />
        <path :d="triangle(shadow.width)" class="sunlight" />
        <path :d="'M' + shadow.width + ' 0V' + -0.75 * shadow.width" stroke="#ffc671" stroke-width="6" />
        <path d="M32 0A32 32 0 0 0 25.6 -19.2" class="bright" />
        <g :opacity="1 - shadow.slide">
          <text :x="shadow.width / 2" y="55">2 m</text>
          <text :x="shadow.width - 22" :y="-0.75 * shadow.width - 17">{{ label(1.5) }} m</text>
        </g>
      </g>
      <text x="300" y="466">
        {{ [label(1.5) + ' m ÷ 2 m = ¾', '? ÷ 8 = ' + label(1.5) + ' ÷ 2', '× 4'][step] }}
      </text>
    </g>
    <g v-else-if="p.lesson === 'ratios'" transform="translate(108 370)">
      <path :d="triangle(384)" class="shade" />
      <path
        v-for="i in 5"
        :key="i"
        :d="'M' + 96 * (i - 1) + ' 0V-288M0 ' + -72 * (i - 1) + 'H384'"
        class="grid"
      />
      <path d="M0 0L384 -288" class="bright" />
      <path d="M0 0H384" class="mint" />
      <path d="M384 0V-288" class="coral" />
      <path d="M362 0V-22H384M52 0A52 52 0 0 0 41.6 -31.2" class="bright" />
      <text x="73" y="-15">θ</text>
      <text x="156" y="-159" class="yellow">5</text>
      <text x="424" y="-137" class="rose">3</text>
      <text x="192" y="40" class="teal">4</text>
      <g :opacity="part(1) * (1 - part(2))">
        <text x="85" y="-294" class="rose">sin θ = 3/5</text>
        <text x="85" y="-246" class="teal">cos θ = 4/5</text>
      </g>
      <g :opacity="part(2)">
        <path d="M0 0H96V-72H192V-144H288V-216H384V-288" class="dash" />
        <text x="88" y="-254">tan θ = 3/4</text>
      </g>
      <text x="192" y="101">
        {{ step === 0 ? '3² + 4² = 5²' : step === 1 ? '5 → 1' : 'θ ≈ ' + label((theta * 360) / tau) + '°' }}
      </text>
    </g>
    <g v-else>
      <g :transform="'translate(' + circle.x + ' ' + circle.y + ')'">
        <circle :r="circle.r" class="rim" />
        <g v-for="i in 36" :key="i" :transform="'rotate(' + i * 10 + ')'">
          <path :d="'M0 ' + circle.r + 'v' + (i % 3 === 0 ? 10 : 5)" class="muted" />
        </g>
        <path
          :d="
            'M' +
            (-circle.r - 12) +
            ' 0H' +
            (circle.r + 12) +
            'M0 ' +
            (-circle.r - 12) +
            'V' +
            (circle.r + 12)
          "
          class="muted"
        />
        <g :opacity="part(1) * (1 - circle.sweep)">
          <path
            :d="
              'M0 0H' +
              0.8 * circle.r +
              'V' +
              -0.6 * circle.r +
              'H' +
              -0.8 * circle.r +
              'M0 0L' +
              0.8 * circle.r +
              ' ' +
              -0.6 * circle.r
            "
            class="dash"
          />
          <circle :cx="0.8 * circle.r" :cy="-0.6 * circle.r" r="6" fill="#bba5ff" />
        </g>
        <path :d="'M0 0H' + circle.dx + 'V' + circle.dy + 'Z'" class="shade" />
        <path :d="'M0 0H' + circle.dx" class="mint" />
        <path :d="'M' + circle.dx + ' 0V' + circle.dy" class="coral" />
        <path :d="'M0 0L' + circle.dx + ' ' + circle.dy" class="bright" />
        <path
          :d="
            'M36 0A36 36 0 ' + (circle.a > Math.PI ? 1 : 0) + ' 0 ' + 36 * circle.cos + ' ' + -36 * circle.sin
          "
          class="angle"
        />
        <text x="0" :y="-circle.r - 21" :opacity="1 - circle.sweep">1</text>
        <circle r="5" fill="#fbf7ed" />
        <circle :cx="circle.dx" :cy="circle.dy" r="15" fill="#ffc671" opacity=".24" />
        <circle :cx="circle.dx" :cy="circle.dy" r="7" fill="#ffc671" />
        <circle
          v-if="step === 2"
          :r="circle.r + 22"
          class="target"
          fill="transparent"
          tabindex="0"
          :aria-label="tint[lang]"
          @pointerdown="point"
          @pointermove="point"
          @keydown="key"
          @dblclick="manual = null"
        />
      </g>
      <g :opacity="circle.sweep">
        <path d="M267 108V342M267 225H570" class="muted" />
        <path :d="circle.full" class="grid" />
        <path :d="circle.trace" class="coral" />
        <path
          :d="'M' + (circle.x + circle.dx) + ' ' + (circle.y + circle.dy) + 'H' + circle.tip + 'V225'"
          class="dash"
        />
        <circle :cx="circle.tip" :cy="circle.y + circle.dy" r="7" fill="#ff898c" />
        <text v-for="i in [0, 1, 2]" :key="i" :x="267 + 150.5 * i" y="366">{{ ['0', 'π', '2π'][i] }}</text>
        <text x="300" y="61">{{ tint[lang] }}</text>
        <text x="300" y="418">θ ≈ {{ label((360 * circle.a) / tau, 1) }}°</text>
      </g>
      <text x="155" y="466" class="teal">cos θ ≈ {{ label(circle.cos) }}</text>
      <text x="445" y="466" class="rose">sin θ ≈ {{ label(circle.sin) }}</text>
    </g>
  </svg>
</template>
<style scoped>
.trig {
  display: block;
  width: 100%;
  height: 100%;
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}
text {
  fill: #fbf7ed;
  stroke: #0b1724;
  stroke-width: 4;
  paint-order: stroke;
  text-anchor: middle;
  font: 500 23px var(--font-mono, monospace);
}
.muted,
.grid {
  stroke: #7c9cb5;
  stroke-width: 2;
}
.grid {
  opacity: 0.36;
  stroke-dasharray: 3 6;
}
.shade {
  fill: #6ce5d418;
  stroke: #6ce5d4;
  stroke-width: 2;
}
.rim {
  stroke: #bba5ff;
  stroke-width: 2.6;
  fill: #bba5ff08;
}
.bright,
.sunlight,
.angle {
  stroke: #ffc671;
  stroke-width: 3;
}
.sunlight {
  fill: url(#trig-light);
}
.angle {
  stroke: #fbf7ed;
  stroke-width: 1.8;
}
.dash {
  stroke: #fbf7ed;
  stroke-dasharray: 5 7;
  stroke-width: 1.7;
  opacity: 0.73;
}
.mint,
.coral {
  stroke: #6ce5d4;
  stroke-width: 5;
}
.coral {
  stroke: #ff898c;
}
.teal {
  fill: #6ce5d4;
}
.rose {
  fill: #ff898c;
}
.yellow {
  fill: #ffc671;
}
.target {
  cursor: grab;
  touch-action: none;
}
.target:active {
  cursor: grabbing;
}
</style>

<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ crossings: 0, plane: 3, disks: 6 }[p.lesson] ?? 0))
const labels = {
  input: t('Input plane', 'Plan des entrées', '入力の平面'),
  magnified: t('Zoom', 'Zoom', '拡大'),
  radius: t('radius', 'rayon', '半径'),
}
const d = computed(() => {
  const v = s.value,
    multiply = reveal(v, 0),
    double = reveal(v, 1),
    lift = reveal(v, 2.28, 0.72),
    plane = reveal(v, 3),
    change = reveal(v, 5),
    zoom = reveal(v, 6),
    disks = reveal(v, 7)
  const factor = multiply * (1 - reveal(v, 2, 0.28))
  const x = (u: number) => 300 + u * (161 - 51 * plane)
  const y = (u: number) => 243 - u * (116 - 40 * factor - 63 * lift * (1 - plane) - 6 * plane)
  const f = (u: number) => (u * u - 1 + 2 * lift) * (1 - factor + factor * (u - double))
  const curve = Array.from({ length: 161 }, (_, i) => {
    const u = (i / 80 - 1) * 1.46
    return x(u) + ',' + y(f(u))
  }).join(' ')
  const c =
    p.lesson === 'plane' && p.step === 2 && !p.reduced ? -1 + 2 * reveal(p.time % 6, 0.5, 4) : 2 * lift - 1 + change
  const rx = Math.sqrt(Math.max(0, -c)),
    iy = Math.sqrt(Math.max(0, c))
  return { multiply, double, lift, plane, change, zoom, disks, x, y, curve, c, rx, iy, factor }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g :opacity="1 - d.zoom">
      <path d="M42 243H558m-10 -7l10 7l-10 7" class="line" />
      <path d="M300 420V62m-7 10l7 -10l7 10" class="line" />
      <text x="552" y="213" class="small">{{ d.plane < 0.5 ? 'x' : 'Re' }}</text>
      <text x="337" y="72" class="small">{{ d.plane < 0.5 ? 'f(x)' : 'Im' }}</text>
      <g v-for="k in [-1, 1]" :key="k">
        <path :d="'M' + d.x(k) + ' 236v14'" class="line" />
        <text :x="d.x(k)" y="274" class="small halo">{{ k }}</text>
      </g>
      <g :opacity="1 - d.plane">
        <text x="300" y="30" class="mint">
          {{ s < 0.5 ? 'x² − 1' : s < 1.5 ? 'x(x² − 1)' : s < 2.5 ? '(x − 1)(x² − 1)' : 'x² + 1' }}
        </text>
        <polyline :points="d.curve" stroke="var(--mint)" stroke-width="4" />
        <g :opacity="d.factor">
          <circle :cx="d.x(d.double)" cy="243" :r="8 + d.double * 7" stroke="var(--rose)" stroke-width="4" />
          <text :x="d.x(d.double) + 23" :y="185 - 30 * d.double" class="rose halo">
            {{ d.double > 0.5 ? '× 2' : '0' }}
          </text>
        </g>
        <text x="300" y="459" class="sun large">
          {{ s < 0.5 ? '−1,  +1' : s < 1.5 ? '−1,  0,  +1' : s < 2.5 ? '−1,  +1,  +1' : 'x² + 1 ≥ 1' }}
        </text>
      </g>
      <g :opacity="d.plane">
        <text x="300" y="30" class="mint">{{ labels.input[lang] }}</text>
        <path
          d="M190 243H410M300 133V353"
          stroke="var(--mint)"
          stroke-width="4"
          stroke-dasharray="5 10"
          :opacity="0.3 + 0.55 * reveal(s, 4)"
        />
        <g v-for="k in [-1, 1]" :key="k">
          <path :d="'M293 ' + d.y(k) + 'h14'" class="line" />
          <text x="267" :y="d.y(k)" class="mint">{{ k === 1 ? 'i' : '−i' }}</text>
          <circle
            :cx="d.x(k * d.rx)"
            :cy="d.y(k * d.iy)"
            r="16"
            stroke="var(--sun)"
            stroke-opacity=".4"
            stroke-width="3"
          />
          <text :opacity="d.change" x="390" :y="d.y(k * d.iy)" class="sun">{{ k === 1 ? '√2 i' : '−√2 i' }}</text>
        </g>
        <text x="300" y="456" class="sun" v-if="s < 4.5">i² = (−i)² = −1</text>
        <text x="300" y="456" class="sun" v-else-if="s < 5.5">
          z² {{ d.c < 0 ? '−' : '+' }} {{ Math.abs(d.c).toFixed(2) }} = 0
        </text>
        <text x="300" y="456" class="sun" v-else>z² + 2 = 0</text>
        <g :opacity="d.change">
          <circle cx="300" :cy="d.y(1.41)" r="27" stroke="var(--rose)" stroke-width="2.5" />
          <path d="M326 96L405 143" stroke="var(--rose)" stroke-width="2.5" />
          <text x="441" y="166" class="rose">1.41 i</text>
        </g>
      </g>
      <g v-if="d.lift <= 0.5 || d.plane > 0" :opacity="d.lift <= 0.5 ? 1 : d.plane">
        <circle v-for="k in [-1, 1]" :key="k" :cx="d.x(k * d.rx)" :cy="d.y(k * d.iy)" r="8" class="sun" />
      </g>
    </g>
    <g :opacity="d.zoom" v-if="d.zoom">
      <text x="300" y="41" class="mint">{{ labels.magnified[lang] }} · {{ labels.radius[lang] }} = 0.01</text>
      <g
        v-for="k in [1, -1]"
        :key="k"
        :opacity="k === 1 ? 1 : d.disks"
        :transform="'translate(' + (300 - 142 * k * d.disks) + ' 230) scale(' + (1 - 0.14 * d.disks) + ')'"
      >
        <path d="M0 -165V165M-156 0H156" class="guide" />
        <circle r="134" fill="#7ce5d520" stroke="var(--mint)" stroke-width="3" />
        <circle r="5" class="rose" />
        <text x="66" y="23" class="rose">{{ k > 0 ? '1.41 i' : '−1.41 i' }}</text>
        <text x="78" :y="-137 * k" class="small">{{ k > 0 ? '1.42 i' : '−1.42 i' }}</text>
        <line x1="0" y1="0" x2="0" :y2="-k * 134" stroke="var(--mint)" stroke-width="3" />
        <circle :cy="-k * 13400 * (Math.SQRT2 - 1.41)" r="8" class="sun" />
        <text x="-56" :y="-k * 13400 * (Math.SQRT2 - 1.41)" class="sun">{{ k > 0 ? '√2 i' : '−√2 i' }}</text>
      </g>
      <text x="300" y="444" class="sun large">{{ d.disks < 0.5 ? '1.41 &lt; √2 &lt; 1.42' : '1 + 1 = 2' }}</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

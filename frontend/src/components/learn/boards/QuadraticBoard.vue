<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ rings: 0, rotations: 3, ideals: 6 }[p.lesson] ?? 0))
const title = t('Squared distance', 'Distance au carré', '距離の 2 乗')
const grid = Array.from({ length: 49 }, (_, i) => ({ x: (i % 7) - 3, y: Math.floor(i / 7) - 3 }))
const orbit = [
  [2, 1],
  [-1, 2],
  [-2, -1],
  [1, -2],
]
const counts = [1, 4, 4, 0, 4, 8, 0, 0, 4, 4, 8]
const chi = [1, 0, -1, 0, 1, 0, -1, 0, 1, 0]
const d = computed(() => {
  const v = s.value,
    sweep = reveal(v, 0),
    bar = reveal(v, 1),
    named = reveal(v, 2),
    tile = reveal(v, 3),
    tilts = reveal(v, 4),
    signs = reveal(v, 5),
    empty = reveal(v, 6),
    total = reveal(v, 7)
  const angle = p.lesson === 'rings' && p.step === 1 && !p.reduced ? Math.atan(0.5) + p.time * 1.2 : Math.atan(0.5)
  return { sweep, bar, named, tile, tilts, signs, empty, total, angle }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g :opacity="1 - d.bar + d.named - d.signs">
      <g
        v-for="k in [1, -1]"
        :key="k"
        :opacity="k === 1 ? 1 : d.tilts"
        :transform="'translate(' + (300 - 144 * k * d.tilts) + ' 222) scale(' + (1 - 0.34 * d.tilts) + ')'"
      >
        <path d="M-211 0H211M0 -200V200" class="line" />
        <g v-for="pt in grid" :key="pt.x + 7 * pt.y">
          <circle :cx="pt.x * 55" :cy="-pt.y * 55" r="3.7" fill="#55728c" />
        </g>
        <path d="M0 0H110V-55" stroke="var(--sun)" stroke-width="2" :opacity="1 - d.named" />
        <g :opacity="1 - d.sweep">
          <text x="55" y="24" class="sun">2</text>
          <text x="133" y="-28" class="sun">1</text>
          <text x="37" y="-50" class="mint">√5</text>
        </g>
        <circle
          :r="55 * Math.sqrt(5)"
          stroke="var(--sun)"
          stroke-width="2.7"
          :opacity="d.sweep * (1 - 0.85 * d.tile)"
        />
        <g :transform="'scale(1 ' + k + ')'">
          <g :opacity="d.tile">
            <path
              d="M-110 55L-165 -55L-55 -110L0 0L110 -55L165 55L55 110L0 0ZM-55 -110L55 -165L110 -55M-110 55L-55 165L55 110"
              stroke-width="2"
              stroke="var(--mint)"
            />
            <path
              d="M0 0L110 -55L55 -165L-55 -110Z"
              :fill="k === 1 ? '#7ce5d53d' : '#b9a5ff50'"
              stroke="var(--mint)"
              stroke-width="3"
            />
          </g>
          <path
            :d="'M0 0L' + 55 * Math.sqrt(5) * Math.cos(d.angle) + ' ' + -55 * Math.sqrt(5) * Math.sin(d.angle)"
            stroke="var(--mint)"
            stroke-width="4"
          />
          <path d="M0 0L-55 -110" stroke="var(--mint)" stroke-width="4" :opacity="d.named" />
          <g v-for="([x, y], i) in orbit" :key="i">
            <circle
              :cx="55 * x"
              :cy="-55 * y"
              r="7"
              :class="k === 1 ? 'mint' : 'iris'"
              :opacity="i ? d.sweep : 1"
            />
            <circle :cx="55 * x" :cy="55 * y" r="7" class="iris" :opacity="d.sweep * (1 - d.named)" />
          </g>
        </g>
        <g :opacity="d.named * (1 - d.tile)">
          <text x="150" y="-82" class="mint halo">2+i</text>
          <text x="-75" y="-142" class="mint halo">−1+2i</text>
        </g>
        <text x="30" :y="-81 * k" class="sun large" :opacity="d.tile">5</text>
      </g>
      <text x="300" y="461" class="sun">
        {{
          s < 0.5
            ? '2² + 1² = 5'
            : s < 1.5
              ? '8'
              : s < 3.5
                ? 'i × (2 + i) = −1 + 2i'
                : s < 4.5
                  ? '(√5)² = 5'
                  : '(2 + i)　　(2 − i)'
        }}
      </text>
    </g>
    <g :opacity="d.bar * (1 - d.named)">
      <text x="300" y="55" class="mint">Θ(q)</text>
      <g v-for="(n, i) in counts" :key="i" :transform="'translate(' + (55 + i * 49) + ' 354)'">
        <circle v-for="j in n" :key="j" :cy="12 - 32 * j" r="11" :class="i === 5 ? 'sun' : 'mint'" />
        <text y="26" class="small">{{ i }}</text>
      </g>
      <path d="M35 354H565" class="line" />
      <text x="300" y="435">{{ title[lang] }}</text>
    </g>
    <g :opacity="d.signs * (1 - d.total)">
      <g
        v-for="(sign, i) in chi"
        :key="i"
        :transform="'translate(' + (62 + 53 * i) + ' ' + (194 - 81 * d.empty) + ')'"
      >
        <text y="-52" class="small">{{ i + 1 }}</text>
        <rect
          x="-22"
          y="-26"
          width="44"
          height="52"
          rx="6"
          :fill="sign === 1 ? 'var(--mint)' : sign === -1 ? 'var(--iris)' : '#395267'"
          :opacity="i === 0 || i === 2 || i === 4 ? 1 : 1 - 0.7 * d.empty"
        />
        <text :class="sign ? 'dark' : 'small'">{{ sign }}</text>
      </g>
      <text x="300" y="320" class="mint" :opacity="1 - d.empty">χ(n + 4) = χ(n)</text>
      <g v-for="(n, i) in [3, 5]" :key="n" :transform="'translate(' + (157 + 286 * i) + ' 289)'" :opacity="d.empty">
        <circle :r="41 * Math.sqrt(n)" stroke="var(--sun)" stroke-width="3" />
        <circle
          v-for="pt in grid.filter((a) => Math.max(Math.abs(a.x), Math.abs(a.y)) <= 2)"
          :key="pt.x + 7 * pt.y"
          :cx="pt.x * 41"
          :cy="pt.y * 41"
          :r="pt.x ** 2 + pt.y ** 2 === n ? 7 : 3"
          :fill="pt.x ** 2 + pt.y ** 2 === n ? 'var(--mint)' : '#436986'"
        />
        <text y="146" class="sun">{{ i ? 'a(5) = 1 + 1' : 'a(3) = 1 − 1' }}</text>
      </g>
    </g>
    <g :opacity="d.total">
      <text x="300" y="65" class="mint large">ζ(2) × L(2, χ)</text>
      <g v-for="(n, i) in counts.slice(1)" :key="i" :transform="'translate(' + (61 + 53 * i) + ' 138)'">
        <text class="small">{{ i + 1 }}</text>
        <text y="63" class="mint">{{ n / 4 }}</text>

        <path :d="'M0 91V135L' + (239 - 53 * i) + ' 204'" stroke="#557089" stroke-width="2" />
      </g>
      <text x="300" y="415" class="sun large">1.506703…</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

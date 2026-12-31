<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => Math.max(0, position(p) + ({ forward: 0, newton: 3, backward: 6 }[p.lesson] ?? 0)))
const trade = computed(() => (2 / 3) * reveal(s.value, 2) + (1 / 3) * reveal(s.value, 4))
const scale = 96
const w = computed(() => scale * (4 - trade.value))
const h = computed(() => scale * (1 + trade.value))
const strips = computed(() => reveal(s.value, 0) * (1 - reveal(s.value, 2, 0.65)))
const gate = computed(() => reveal(s.value, 7.15, 0.85))
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <pattern id="garden-tile" x="108" y="272" width="96" height="96" patternUnits="userSpaceOnUse">
        <rect width="96" height="96" fill="#123f42" stroke="var(--mint)" stroke-opacity=".45" />
        <g v-for="a in [23, 71]" :key="a">
          <g
            v-for="b in [22, 70]"
            :key="b"
            :transform="'translate(' + a + ' ' + b + ') rotate(' + (a - 1 === b ? -20 : 20) + ')'"
            fill="var(--mint)"
            opacity=".5"
          >
            <path d="M0 12Q-15 11 -12 -4Q0 -2 0 12M0 7Q0 -10 11 -10Q15 4 0 7" />
          </g>
        </g>
      </pattern>
      <pattern id="missing-corner" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <path stroke="var(--rose)" stroke-width="3" d="M0 0V8" />
      </pattern>
      <marker id="changes-arrow" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto-start-reverse">
        <path d="M0 0L5 3L0 6Z" fill="var(--muted)" />
      </marker>
    </defs>
    <g v-if="s < 6" :opacity="1 - reveal(s, 5.15, 0.55)">
      <rect
        x="108"
        :y="272 - h"
        :width="w"
        :height="h"
        fill="url(#garden-tile)"
        stroke-width="3"
        stroke="var(--mint)"
      />
      <g :opacity="strips">
        <rect x="108" y="166.4" width="384" height="9.6" fill="var(--iris)" />
        <rect x="492" y="176" width="9.6" height="96" fill="var(--sun)" />
        <text class="sun" x="535" y="224">+0.1</text>
        <text x="300" y="131" class="iris">+0.4</text>
      </g>
      <g :opacity="reveal(s, 2) * (1 - reveal(s, 4))">
        <rect :x="108 + w" y="176" :width="384 - w" height="96" fill="var(--rose)" opacity=".3" />
        <rect x="108" :y="272 - h" :width="w" :height="h - 96" fill="var(--iris)" opacity=".5" />
        <rect
          :x="108 + w"
          :y="272 - h"
          :width="384 - w"
          :height="h - 96"
          fill="var(--iris)"
          :opacity="0.5 * (1 - reveal(s, 3))"
        />
        <rect
          x="108"
          y="176"
          width="384"
          height="96"
          stroke="var(--rose)"
          stroke-width="2"
          stroke-dasharray="4 7"
        />
        <rect
          :x="108 + w"
          :y="272 - h"
          :width="384 - w"
          :height="h - 96"
          fill="url(#missing-corner)"
          :opacity="reveal(s, 3)"
        />
        <text x="461" y="142" class="rose halo" :opacity="reveal(s, 3)">d²</text>
        <text x="461" y="225" class="rose halo">−d</text>
        <text :x="108 + w / 2" :y="224 - h / 2" class="iris halo">{{ s < 3.5 ? '+4d' : '+(4−d)d' }}</text>
      </g>
      <path :d="'M108 289v6h' + w + 'v-6'" class="line" />
      <text :x="108 + w / 2" y="322" :class="strips ? 'sun' : 'mint'">
        x = {{ s < 2.5 ? '4' : s < 4.5 ? '10/3' : '3' }}
      </text>
      <path :d="'M93 272h-6v' + -h + 'h6'" class="line" />
      <text :transform="'translate(55 ' + (272 - h / 2) + ') rotate(-90)'" :class="strips ? 'iris' : 'mint'">
        y = {{ s < 2.5 ? '1' : s < 4.5 ? '5/3' : '2' }}
      </text>
      <g :opacity="1 - reveal(s, 0)">
        <text x="300" y="57" class="mint large">2(4 + 1) = 10 m</text>
        <text x="300" y="118">4 × 1 = 4 m²</text>
        <g v-for="i in 6" :key="i">
          <rect
            :x="90 + (i - 1) * 72"
            y="373"
            width="60"
            height="60"
            rx="5"
            :fill="i < 5 ? 'var(--mint)' : 'url(#missing-corner)'"
            :fill-opacity="i < 5 ? '.35' : '1'"
            :stroke="i < 5 ? 'var(--mint)' : 'var(--rose)'"
          />
          <text x="300" y="465" v-if="i === 1" class="rose">4 − 6 = −2</text>
        </g>
      </g>
      <g :opacity="strips">
        <text x="300" y="52">{{ s < 1.5 ? 'Δ = 0.1' : 'J(4,1)' }}</text>
        <g :opacity="1 - reveal(s, 1)">
          <text class="sun" x="300" y="385">0.1 × 1 = 0.1</text>
          <text class="iris" x="300" y="443">4 × 0.1 = 0.4</text>
        </g>
        <g :opacity="reveal(s, 1)">
          <text x="196" y="395">x + y − 5</text>
          <text x="196" y="443">xy − 6</text>
          <path d="M335 369H324V466H335M466 369H477V466H466" class="line" />
          <g v-for="i in [0, 1]" :key="i" :class="i ? 'iris' : 'sun'">
            <text :x="364 + i * 74" y="351" :class="i ? 'iris' : 'sun'">{{ i ? 'y' : 'x' }}</text>
            <text :x="364 + i * 74" y="395" :class="i ? 'iris' : 'sun'">1</text>
            <text :x="364 + i * 74" y="443" :class="i ? 'iris' : 'sun'">{{ i ? 4 : 1 }}</text>
          </g>
        </g>
      </g>
      <g :opacity="reveal(s, 2)">
        <text x="300" y="43" :class="s < 4.5 ? 'iris' : 'mint'">
          {{ s < 3.5 ? 'd = 2/3' : s < 4.5 ? 'd² = 4/9' : '3 × 2 = 6' }}
        </text>
        <text x="300" y="395" class="mint">{{ s < 4.5 ? '10/3 + 5/3 = 5' : '3 + 2 = 5' }}</text>
        <text x="300" y="445" :class="s < 4.5 ? 'rose' : 'mint'">
          {{ s < 3.5 ? '4 + 3d = 6' : s < 4.5 ? '50/9 − 6 = −4/9' : '6 − 6 = 0' }}
        </text>
      </g>
    </g>
    <g v-if="s > 5 && s < 8" :opacity="reveal(s, 5.55, 0.45) * (1 - reveal(s, 7, 0.55))">
      <g v-for="(label, i) in ['x = 4', 'y = 1']" :key="i">
        <rect
          :x="104 + 250 * i"
          y="62"
          width="142"
          height="56"
          rx="8"
          :fill="i ? 'var(--iris)' : 'var(--sun)'"
          opacity=".18"
        />
        <text :x="175 + i * 250" y="90" :class="i ? 'iris' : 'sun'">{{ label }}</text>
        <text :x="175 + 250 * i" y="36" :class="i ? 'iris' : 'sun'" :opacity="reveal(s, 6)">
          {{ i ? '−8' : '−2' }}
        </text>
        <path
          v-for="j in [0, 1]"
          :key="j"
          :d="'M' + (175 + i * 250 + (j - i) * 23) + ' 132L' + (175 + j * 250 + (i - j) * 23) + ' 226'"
          stroke="var(--muted)"
          :opacity="j === 0 ? 1 - 0.7 * reveal(s, 6) : 1"
          stroke-width="2"
          :marker-end="s < 6.5 ? 'url(#changes-arrow)' : undefined"
          :marker-start="s >= 6.5 ? 'url(#changes-arrow)' : undefined"
        />
        <rect :x="82 + 250 * i" y="239" width="186" height="56" rx="8" fill="var(--sky)" opacity=".17" />
        <text :x="175 + i * 250" y="267">{{ i ? 'xy−6 = −2' : 'x+y−5 = 0' }}</text>
        <path
          :d="'M' + (175 + 250 * i) + ' 308L' + (270 + i * 60) + ' 386'"
          stroke="var(--muted)"
          stroke-width="2"
          :marker-end="s < 6.5 ? 'url(#changes-arrow)' : undefined"
          :marker-start="s >= 6.5 ? 'url(#changes-arrow)' : undefined"
        />
      </g>
      <g :opacity="reveal(s, 6)">
        <text x="380" y="200" class="sun halo">×1</text>
        <text x="454" y="178" class="iris halo">×4</text>
        <text x="175" y="361" class="halo">0</text>
        <text x="425" y="361" class="halo">−2</text>
      </g>
      <rect x="105" y="400" width="390" height="63" rx="10" fill="var(--mint)" opacity=".15" />
      <text x="300" y="431" class="mint">L = (0² + (−2)²)/2 = 2</text>
    </g>
    <g v-if="s > 7" :opacity="gate">
      <text x="300" y="43" class="sun">x ≥ 3.5</text>
      <rect
        x="108"
        :y="176 - 48 * gate"
        :width="384 - 48 * gate"
        :height="96 + 48 * gate"
        stroke-width="3"
        stroke="var(--mint)"
        fill="url(#garden-tile)"
      />
      <rect
        x="108"
        y="80"
        width="288"
        height="192"
        stroke-width="2.5"
        stroke="var(--muted)"
        stroke-dasharray="5 6"
      />
      <path stroke="var(--sun)" stroke-width="6" d="M108 261V292M108 272H444M444 261V292M276 263V282" />
      <text x="276" y="319" class="sun">3.5 m</text>
      <text x="502" y="200" class="mint">1.5 m</text>
      <text x="300" y="389" class="mint large">5.25 m²</text>
      <text x="300" y="444" class="rose">5.25 − 6 = −0.75</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

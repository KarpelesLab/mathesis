<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ area: 0, reversion: 3, pade: 6 }[p.lesson] ?? 0))
const label = {
  guess: t('Estimated width', 'Largeur estimée', '幅の予想値'),
  powers: t('Powers of A', 'Puissances de A', 'A のべき'),
  errors: t('Absolute error at x = 1', 'Erreur absolue en x = 1', 'x = 1 での絶対誤差'),
}
const catalan = [1, 1, 2, 5, 14, 42]
const widths = catalan.map((_, i) => catalan.slice(0, i + 1).reduce((sum, n, j) => sum + n * 0.16 ** (j + 1), 0))
const d = computed(() => {
  const v = s.value,
    draw = reveal(v, 0),
    narrow = reveal(v, 1),
    guess = reveal(v, 2),
    cells = reveal(v, 3),
    sequence = reveal(v, 4),
    fraction = reveal(v, 5),
    cancel = reveal(v, 6),
    compare = reveal(v, 7)
  const x = 0.2 + (0.3 + 0.3 * Math.sin(p.reduced ? -0.85 : 1.13 * p.time)) * (1 - draw),
    w = 352 * x,
    h = 352 * (1 - x)
  return { draw, narrow, guess, cells, sequence, fraction, cancel, compare, x, w, h }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g :opacity="1 - d.draw">
      <text x="300" y="43" class="sun">2x + 2(1−x) = 2 m</text>
      <g :transform="'translate(' + (300 - d.w / 2) + ' ' + (248 - d.h / 2) + ')'">
        <rect
          :width="d.w"
          :height="d.h"
          rx="4"
          fill="var(--mint)"
          fill-opacity=".17"
          stroke="var(--mint)"
          stroke-width="5"
        />
        <g v-for="n in 9" :key="n" class="guide">
          <path v-if="d.w > n * 35.2" :d="'M' + n * 35.2 + ' 0V' + d.h" />
          <path v-if="d.h > n * 35.2" :d="'M0 ' + n * 35.2 + 'H' + d.w" />
        </g>
        <text :x="d.w / 2" y="-28" class="mint">{{ d.x.toFixed(2) }} m</text>
        <text :x="d.w + 67" :y="d.h / 2" class="mint">{{ (1 - d.x).toFixed(2) }} m</text>
      </g>
      <text x="300" y="450" class="sun large">A = {{ (d.x * (1 - d.x)).toFixed(3) }} m²</text>
    </g>
    <g :opacity="d.draw * (1 - d.guess)">
      <path d="M65 68V373H552" class="line" />
      <path d="M65 373Q182.5 103 300 103" stroke="var(--mint)" stroke-width="5" />
      <g :opacity="1 - d.narrow">
        <path d="M300 103Q417.5 103 535 373" stroke="var(--iris)" stroke-width="5" />
        <path d="M159 200.2H441V373" class="guide" />
        <circle cx="441" cy="200.2" r="8" class="iris" />
        <text x="441" y="400" class="iris">0.8</text>
        <rect x="405" y="112" width="102" height="26" rx="3" fill="var(--iris)" />
      </g>
      <path d="M65 200.2H159V373M300 103V373" class="guide" />
      <text x="31" y="200" class="sun small">0.16</text>
      <text x="65" y="44" class="mint">A</text>
      <text x="555" y="399" class="mint">x</text>
      <text x="159" y="400" class="mint">0.2</text>
      <text x="300" y="400">0.5</text>
      <circle cx="159" cy="200.2" r="8" class="mint" />
      <circle cx="300" cy="103" r="6" class="sun" />
      <rect x="121" y="59" width="26" height="102" rx="3" fill="var(--mint)" />
      <text x="300" y="457" class="sun">{{ s < 1.5 ? 'A = 0.16' : '0 ≤ x ≤ 0.5' }}</text>
    </g>
    <g :opacity="d.guess * (1 - d.cells)">
      <text x="300" y="59" class="sun">{{ label.guess[lang] }}</text>
      <g v-for="(v, i) in [0.16, 0.1856, 0.2]" :key="i" :transform="'translate(75 ' + (129 + i * 104) + ')'">
        <text y="-20" x="44">{{ ['A', 'A + A²', 'x'][i] }}</text>
        <text x="407" y="-20">{{ v }}</text>
        <rect height="36" width="450" fill="#183248" rx="5" />
        <rect height="36" :width="2250 * v" :class="['iris', 'mint', 'sun'][i]" rx="5" />
      </g>
      <path d="M435 170V239" class="guide" />
      <text x="300" y="447" class="mint">0.16² = 0.0256</text>
    </g>
    <g :opacity="d.cells * (1 - d.sequence)">
      <text x="300" y="47" class="sun">(A + A²)²</text>
      <g v-for="(l, i) in ['A', 'A²']" :key="l">
        <text :x="242 + 141 * i" y="106">{{ l }}</text>
        <text x="118" :y="186 + 119 * i">{{ l }}</text>
        <g v-for="j in [0, 1]" :key="j" :transform="'translate(' + (176 + 141 * i) + ' ' + (131 + 119 * j) + ')'">
          <rect width="132" height="110" rx="8" :fill="i === j ? '#1c374a' : '#315952'" />
          <text class="large" :class="i === j ? '' : 'mint'" x="66" y="55">{{ ['A²', 'A³', 'A⁴'][i + j] }}</text>
        </g>
      </g>
      <text x="300" y="440" class="mint">A³ + A³ = 2A³</text>
    </g>
    <g :opacity="d.sequence * (1 - d.fraction)">
      <text x="300" y="41" class="sun">{{ label.powers[lang] }}</text>
      <g v-for="(n, i) in catalan" :key="n + '-' + i" :transform="'translate(0 ' + (108 + i * 54) + ')'">
        <text x="66" class="mint">{{ ['A', 'A²', 'A³', 'A⁴', 'A⁵', 'A⁶'][i] }}</text>
        <text x="132">{{ n }}</text>
        <rect x="182" :width="(widths[i] - 0.15) * 4620" height="26" y="-13" fill="#337768" rx="5" />
        <text x="494" class="sun">{{ widths[i].toFixed(5) }}</text>
      </g>
      <path d="M182 79V401M413 79V401" class="guide" />
      <text x="182" y="415" class="small">0.15</text>
      <text x="413" y="415" class="small">0.20</text>
      <text x="300" y="462" class="sun">A = 0.16 → x = 0.2</text>
    </g>
    <g :opacity="d.fraction * (1 - d.compare)">
      <text x="300" y="51" class="sun">{{ s < 6.5 ? 'eˣ' : '(1 − x/2 + x²/12) eˣ' }}</text>
      <g
        v-for="(pow, i) in ['1', 'x', 'x²', 'x³', 'x⁴']"
        :key="pow"
        :transform="'translate(' + (96 + i * 102) + ' 0)'"
      >
        <text y="109" class="small">{{ pow }}</text>
        <g v-for="j in 3" :key="j" :opacity="j === 1 ? 1 : d.cancel">
          <rect
            x="-46"
            :y="135 + (j - 1) * 53"
            width="92"
            height="47"
            rx="6"
            :fill="['#225452', '#563546', '#293d59'][j - 1]"
          />
          <text :y="158 + (j - 1) * 53" :class="['mint', 'rose', 'iris'][j - 1]">
            {{
              [
                ['1', '1', '1/2', '1/6', '1/24'],
                ['', '−1/2', '−1/2', '−1/4', '−1/12'],
                ['', '', '1/12', '1/12', '1/24'],
              ][j - 1][i]
            }}
          </text>
        </g>
        <text y="350" :opacity="d.cancel" :class="i > 2 ? 'sun' : 'mint'">
          {{ ['1', '1/2', '1/12', '0', '0'][i] }}
        </text>
      </g>
      <g :opacity="1 - d.cancel">
        <text x="300" y="278" class="mint">a + bx + cx²</text>
        <path d="M149 315H451" class="line" />
        <text x="300" y="351" class="iris">1 + dx + ex²</text>
      </g>
      <path d="M48 311H552" class="line" :opacity="d.cancel" />
      <text x="300" y="440" class="sun">{{ s < 6.5 ? 'a, b, c, d, e' : '1 + x/2 + x²/12' }}</text>
    </g>
    <g :opacity="d.compare">
      <text x="300" y="55" class="sun">e ≈ 2.718282</text>
      <text x="300" y="116">{{ label.errors[lang] }}</text>
      <g v-for="(n, i) in [65 / 24, 19 / 7]" :key="n" :transform="'translate(75 ' + (211 + i * 129) + ')'">
        <text x="62" y="-29" :class="i ? 'mint' : 'iris'">{{ i ? '19 / 7' : '65 / 24' }}</text>
        <text x="371" y="-29">{{ (Math.E - n).toFixed(6) }}</text>
        <rect width="450" height="47" rx="7" fill="#183248" />
        <rect :width="45000 * (Math.E - n)" height="47" rx="7" :class="i ? 'mint' : 'iris'" />
      </g>
      <text x="300" y="448" class="sun">0.003996 &lt; 0.009948</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

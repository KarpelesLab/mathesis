<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ pocklington: 0, bls: 3, points: 6 }[p.lesson] ?? 0))
const labels = {
  square: t('Perfect squares', 'Carrés parfaits', '平方数'),
  cycle: t('Step', 'Étape', '回数'),
  seats: t('Upper bound', 'Borne supérieure', '上限'),
  proof: t('A shorter proof', 'Une preuve plus petite', '小さな証明'),
  order: t('Prime order', 'Ordre premier', '素数の位数'),
}
const residues = [1]
for (let n = 1; n <= 96; n++) residues.push((5 * residues[n - 1]) % 97)
const ticks = Array.from({ length: 96 }, (_, n) => ({
  x: 300 + 164 * Math.sin((n * Math.PI) / 48),
  y: 243 - 164 * Math.cos((n * Math.PI) / 48),
}))
const points = Array.from({ length: 17 }, (_, x) =>
  Array.from({ length: 17 }, (_, y) => ({ x, y })).filter(({ x, y }) => (x * x * x + 6 * x + 8 - y * y) % 17 === 0),
).flat()
const d = computed(() => {
  const v = s.value,
    cycle = reveal(v, 0),
    long = reveal(v, 1),
    short = reveal(v, 2),
    cube = reveal(v, 3),
    square = reveal(v, 4),
    grid = reveal(v, 5),
    seats = reveal(v, 6),
    proof = reveal(v, 7)
  const frame = p.reduced ? 53 : Math.floor(p.time * 5) % 112
  const step = frame <= 48 ? frame : frame <= 56 ? 48 : Math.min(96, frame - 8)
  return { cycle, long, short, cube, square, grid, seats, proof, step }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <g :opacity="1 - d.cycle">
      <text x="300" y="49" class="sun">96 = 8 × 12</text>
      <g v-for="i in 8" :key="i" :transform="'translate(95 ' + (94 + (i - 1) * 34) + ')'">
        <rect
          v-for="j in 12"
          :key="j"
          :x="(j - 1) * 34"
          height="30"
          width="30"
          rx="4"
          :fill="i % 2 ? '#3f938e' : '#307376'"
        />
      </g>
      <path d="M80 95h-7v268h7M96 383v7h404v-7" class="line" />
      <text x="48" y="229" class="mint">8</text>
      <text x="300" y="416" class="mint">12</text>
      <text x="300" y="465" class="sun">8 &lt; √96 &lt; 12</text>
    </g>
    <g :opacity="d.cycle * (1 - d.long)">
      <g v-for="(tick, i) in ticks" :key="i">
        <circle
          :cx="tick.x"
          :cy="tick.y"
          :r="i % 48 === 0 ? 6 : 3.4"
          :fill="i === 48 ? 'var(--sun)' : i <= d.step ? 'var(--mint)' : '#35526a'"
        />
      </g>
      <circle :cx="ticks[d.step % 96].x" :cy="ticks[d.step % 96].y" r="11" stroke="var(--sun)" stroke-width="3" />
      <text x="300" y="37" class="mint">5⁹⁶ ≡ 1</text>
      <text x="300" y="204">{{ labels.cycle[lang] }} {{ d.step }}</text>
      <text x="300" y="268" class="large sun">{{ residues[d.step] }} (mod 97)</text>
      <text x="300" y="453" class="sun">5⁴⁸ ≡ 96 ≡ −1</text>
    </g>
    <g :opacity="d.long * (1 - d.cube)">
      <text x="300" y="49" class="sun">{{ s < 2.5 ? 'n = 97' : 'n = 89' }}</text>
      <g v-for="(n, i) in s < 2.5 ? [5, 4] : [3, 2]" :key="i" :transform="'translate(0 ' + (133 + 84 * i) + ')'">
        <text x="62">{{ (s < 2.5 ? 96 : 88) / 2 ** i }}</text>
        <text x="110">=</text>
        <g v-for="j in n" :key="j">
          <rect
            :x="133 + 55 * (j - 1)"
            y="-23"
            width="50"
            height="46"
            rx="5"
            :class="i === 0 && j === n ? 'sun' : 'mint'"
          />
          <text :x="158 + 55 * (j - 1)" class="dark">2</text>
        </g>
        <text :x="177 + 55 * n">{{ s < 2.5 ? '× 3' : '× 11' }}</text>
      </g>
      <text x="300" y="301" class="mint">{{ s < 2.5 ? 'p = 1 + 32k' : 'p = 1 + 8k' }}</text>
      <path d="M56 380H546" class="line" />
      <path d="M191 354v52" stroke="var(--rose)" stroke-width="3" />
      <text x="191" y="436" class="rose">{{ s < 2.5 ? '√97' : '√89' }}</text>
      <circle :cx="518 - d.short * 333" cy="380" r="8" class="mint" />
      <text :x="518 - d.short * 333" y="341" class="mint halo">{{ s < 2.5 ? '33' : '9' }}</text>
    </g>
    <g :opacity="d.cube * (1 - d.square)">
      <text x="300" y="42" class="sun">8 × 8 × 8 = 512</text>
      <g transform="translate(300 255) scale(144)">
        <path d="M0 -1L1 -.5L0 0L-1 -.5Z" fill="var(--mint)" />
        <path d="M0 0L1 -.5V.5L0 1Z" fill="#427786" />
        <path d="M0 0L-1 -.5V.5L0 1Z" fill="#509e9a" />
        <g v-for="k in 7" :key="k" stroke="#173348" stroke-width=".008">
          <path :d="'M' + k / 8 + ' ' + (-1 + k / 16) + 'l-1 .5v1M' + -k / 8 + ' ' + (-1 + k / 16) + 'l1 .5v1'" />
          <path :d="'M-1 ' + (k / 8 - 0.5) + 'l1 .5l1 -.5'" />
        </g>
      </g>
      <text x="300" y="450" class="sun">89 &lt; 512</text>
    </g>
    <g :opacity="d.square * (1 - d.grid)">
      <text x="300" y="52" class="sun">8ab + a + b = 11</text>
      <g v-for="i in 11" :key="i">
        <rect :x="63 + (i - 1) * 43" y="90" width="38" height="41" rx="4" :class="i <= 8 ? 'mint' : 'iris'" />
      </g>
      <text x="233" y="170" class="mint">8ab = 8</text>
      <text x="467" y="170" class="iris">a + b = 3</text>
      <text x="300" y="243" class="sun">(a − b)² = 5</text>
      <text x="300" y="310">{{ labels.square[lang] }}</text>
      <path d="M75 388H525" class="line" />
      <g v-for="n in [0, 1, 4, 9]" :key="n" :transform="'translate(' + (75 + 50 * n) + ' 388)'">
        <circle r="8" class="mint" />
        <text y="41" class="mint">{{ n }}</text>
      </g>
      <path d="M315 378l20 20m0 -20l-20 20" stroke="var(--rose)" stroke-width="4" />
      <text x="325" y="353" class="rose">5</text>
    </g>
    <g :opacity="d.grid * (1 - d.seats)">
      <text x="300" y="35" class="mint">y² ≡ x³ + 6x + 8 (mod 17)</text>
      <g transform="translate(122 401)">
        <g v-for="n in 17" :key="n">
          <path
            :d="'M0 ' + (1 - n) * 20 + 'h320M' + (n - 1) * 20 + ' 0v-320'"
            stroke="#2c4c62"
            stroke-width="1.4"
          />
          <text v-if="n % 4 === 1" :x="(n - 1) * 20" y="27" class="small">{{ n - 1 }}</text>
          <text v-if="n % 4 === 1" x="-29" :y="(1 - n) * 20" class="small">{{ n - 1 }}</text>
        </g>
        <path d="M0 0H320M0 0V-320" class="line" />
        <circle
          v-for="pt in points"
          :key="pt.y + '-' + pt.x"
          :cx="20 * pt.x"
          :cy="-20 * pt.y"
          r="6.4"
          :class="pt.x === 0 ? 'sun' : 'mint'"
        />
        <circle cx="396" cy="-173" r="23" stroke="var(--iris)" stroke-width="2" />
        <text x="396" y="-173" class="iris large">∞</text>
        <text x="-55" y="-317" class="mint">y</text>
        <text x="350" y="1" class="mint">x</text>
      </g>
      <text x="300" y="467" class="sun">12 + 1 = 13</text>
    </g>
    <g :opacity="d.seats * (1 - d.proof)">
      <text x="300" y="57" class="sun">{{ labels.seats[lang] }}</text>
      <text x="300" y="119">(1 + √p)² ≤ 9.184…</text>
      <g
        v-for="i in 13"
        :key="i"
        :transform="
          'translate(' +
          (i <= 9 ? 102 + 82 * ((i - 1) % 3) : 436 + 76 * ((i - 10) % 2)) +
          ' ' +
          (219 + 75 * (i <= 9 ? Math.floor((i - 1) / 3) : 0.5 + Math.floor((i - 10) / 2))) +
          ')'
        "
      >
        <rect v-if="i <= 9" x="-32" y="-32" width="64" height="64" rx="7" stroke="var(--sky)" stroke-width="2" />
        <circle r="16" :class="i <= 9 ? 'mint' : 'rose'" />
      </g>
      <text x="186" y="445" class="mint">9</text>
      <text x="474" y="445" class="rose">+ 4</text>
    </g>
    <g :opacity="d.proof">
      <text x="300" y="53" class="sun">{{ labels.proof[lang] }}</text>
      <rect x="108" y="104" width="384" height="275" rx="18" fill="#122c42" stroke="var(--sky)" stroke-width="2" />
      <text x="300" y="148">n = 17</text>
      <rect x="152" y="192" width="296" height="148" rx="14" fill="#1b454c" stroke="var(--mint)" stroke-width="2" />
      <text x="300" y="236" class="mint">{{ labels.order[lang] }}</text>
      <text x="300" y="292" class="large">q = 13</text>
      <text x="300" y="441" class="sun">9.184… &lt; 13 &lt; 17</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

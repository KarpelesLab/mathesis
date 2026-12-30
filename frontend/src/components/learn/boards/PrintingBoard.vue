<script setup lang="ts">
import { computed } from 'vue'
import type { BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => Math.max(0, position(p) + ({ resize: 0, margins: 4, placement: 8 }[p.lesson] ?? 0)))
// The art is 320 × 400. The moon at (240,120) is (6,3) on the card.
// On the final page there are fourteen drawing units per centimetre.
const frames = [
  [90, 118.75, 210, 262.5],
  [90, 118.75, 420, 262.5],
  [160, 75, 280, 350],
  [59, 100, 240, 300],
  [188, 96, 224, 280],
  [188, 96, 224, 280],
  [176.8, 96, 246.4, 308],
  [188, 110, 224, 280],
  [164, 80, 272, 340],
  [188, 110, 224, 280],
  [46, 135, 176, 220],
  [188, 110, 224, 280],
  [188, 110, 224, 280],
]
const art = computed(() => {
  const n = Math.floor(s.value),
    k = s.value - n
  const [x, y, w, h] = frames[n].map((v, i) => v + k * ((frames[n + 1]?.[i] ?? v) - v))
  return { x, y, w, h, moonX: x + 0.75 * w, moonY: y + 0.3 * h }
})
const show = (n: number) => reveal(s.value, n - 0.61, 0.47) * (1 - reveal(s.value, n + 0.12, 0.48))
const frame = computed(() => reveal(s.value, 3.45, 0.45) * (1 - reveal(s.value, 4.1, 0.65)) + reveal(s.value, 11))
const page = computed(
  () =>
    reveal(s.value, 3.36, 0.52) -
    reveal(s.value, 7.18, 0.5) +
    reveal(s.value, 8.15, 0.66) -
    reveal(s.value, 9.19, 0.42) +
    reveal(s.value, 10.4, 0.47),
)
const decimals = (v: number) => String(v).replace('.', p.lang === 'fr' ? ',' : '.')
const stars = Array.from({ length: 41 }, (_, i) => ({
  x: 6 + ((i * 167) % 307),
  y: 7 + ((i * 47) % 132),
  r: 0.6 + (i % 4) * 0.32,
}))
const glow = computed(() => (p.reduced ? 0.6 : 0.6 + 0.28 * Math.sin(p.time * 1.8)))
const title = computed(() => ({ en: 'NIGHT FERRY', fr: 'FERRY DE NUIT', ja: '夜のフェリー' })[p.lang])
const locations = [
  [188, 110, 76, 110, '(3, 4)'],
  [412, 110, 526, 110, '(19, 4)'],
  [412, 390, 526, 390, '(19, 24)'],
  [188, 390, 76, 390, '(3, 24)'],
  [356, 194, 526, 194, '(15, 10)'],
] as const
const lockLabels = computed(
  () => ({ en: ['Width', 'Height'], fr: ['Largeur', 'Hauteur'], ja: ['幅', '高さ'] })[p.lang],
)
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="posterSky" x2="0" y2="1">
        <stop stop-color="#11294c" />
        <stop offset=".29" stop-color="#455183" />
        <stop offset=".58" stop-color="#a07499" />
        <stop offset=".83" stop-color="#ed957c" />
        <stop offset="1" stop-color="#ffd77f" />
      </linearGradient>
      <linearGradient id="posterSea" x2=".12" y2="1">
        <stop stop-color="#5dacaa" />
        <stop offset=".36" stop-color="#206878" />
        <stop offset=".82" stop-color="#102f4e" />
        <stop offset="1" stop-color="#112643" />
      </linearGradient>
      <linearGradient id="posterFrame" x2=".7" y2="1">
        <stop stop-color="#9e694a" />
        <stop offset=".23" stop-color="#b67e56" />
        <stop offset=".55" stop-color="#7a4b36" />
        <stop offset="1" stop-color="#4d3028" />
      </linearGradient>
      <linearGradient id="posterSilver" x2="1" y2=".3">
        <stop stop-color="#94a7c6" />
        <stop offset=".38" stop-color="#f9fdff" />
        <stop offset=".56" stop-color="#bac7dc" />
        <stop offset="1" stop-color="#dee4f2" />
      </linearGradient>
      <clipPath id="posterCrop"><rect width="320" height="400" /></clipPath>
      <pattern id="posterGrid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M0 40V0H40" stroke="var(--pale)" stroke-width="2" opacity=".75" />
      </pattern>
      <path id="pine" d="M0 -23 -5 -11 -3 -11 -8 -3 -4 -3 -9 4 9 4 4 -3 8 -3 3 -11 5 -11Z" fill="#133655" />
      <path id="glint" d="M0-8 Q1 0 6 0 Q0 1 0 8 Q-1 0 -6 0 Q0 -1 0 -8Z" fill="#fff6cb" />
    </defs>
    <g v-if="page > 0" :opacity="page">
      <rect x="152" y="61" width="308" height="392" rx="4" fill="#040e1e" />
      <rect x="146" y="54" width="308" height="392" fill="#f9f0db" />
    </g>
    <g
      :opacity="1 - show(4)"
      :transform="'translate(' + art.x + ' ' + art.y + ') scale(' + art.w / 320 + ' ' + art.h / 400 + ')'"
    >
      <g clip-path="url(#posterCrop)">
        <rect width="320" height="248" fill="url(#posterSky)" />
        <circle
          v-for="(pt, i) in stars"
          :key="i"
          :cx="pt.x"
          :cy="pt.y"
          :r="pt.r"
          fill="#fff4cc"
          :opacity="0.65 + 0.28 * Math.sin(i + p.time)"
        />
        <path d="M32 81Q175 -20 207 28" stroke="#dcecf1" stroke-width=".8" opacity=".32" />
        <path d="M66 59Q105 37 142 27" stroke="#fff1c7" stroke-width="1.7" opacity=".8" />
        <use href="#glint" x="68" y="58" />
        <use href="#glint" x="15" y="107" />
        <use href="#glint" x="160" y="96" />
        <use href="#glint" x="307" y="63" />
        <circle cx="240" cy="120" r="61" fill="#fff1a5" opacity=".09" />
        <circle cx="240" cy="120" r="50" fill="#ffeabc" opacity=".22" />
        <circle cx="240" cy="120" r="39" fill="#fff2c5" />
        <circle cx="240" cy="120" r="39" fill="url(#posterSilver)" :opacity="reveal(s, 11)" />
        <use href="#glint" transform="translate(269 94) scale(2.2)" :opacity="glow * reveal(s, 11)" />
        <path d="M-20 193 52 133 88 165 110 150 190 212 208 203 240 221 313 149 335 151V242H0Z" fill="#9f6683" />
        <path
          d="M0 184 54 142 81 180 113 130 122 112 132 120 138 119 204 207 218 201 254 228 307 178 340 183V246H0Z"
          fill="#4f4c79"
        />
        <path d="M113 130 122 112 132 120 138 119 170 162 134 137 141 160 122 136 103 157Z" fill="#fac39f" />
        <path
          d="M0 179 31 154 69 194 94 177 127 207 149 202 193 227 243 235 300 202 340 191V249H0Z"
          fill="#253e68"
        />
        <path d="M2 146Q24 147 36 153M157 175H227M181 167H245M266 181H307" stroke="#fec49c" stroke-width="3" />
        <path d="M0 166 70 207 164 232 171 246H0Z" fill="#133655" />
        <use
          v-for="i in 15"
          :key="i"
          href="#pine"
          :transform="'translate(' + (i * 8 - 7) + ' ' + (172 + 4 * i) + ') scale(' + (1.55 - i * 0.057) + ')'"
        />
        <rect y="235" width="320" height="165" fill="url(#posterSea)" />
        <path d="M320 214 277 223 232 238H320Z" fill="#133655" />
        <path
          v-for="n in 20"
          :key="n"
          :d="'M' + (240 - 21 * Math.cos(n * 0.7) - n) + ' ' + (234 + n * 3) + 'h' + (12 + 2 * n)"
          stroke="#ffe3a0"
          stroke-width="2.2"
          :opacity="glow * (1 - n / 24)"
        />
        <path d="M11 294H91M109 312H265M29 305H69M25 284H121M111 305H166" stroke="#70bfba" stroke-width="2" />
        <g>
          <path d="M57 267H186L218 260 200 282H80Z" fill="#152a45" />
          <path d="M60 267H184L217 261 211 268H66Z" fill="#f06f53" />
          <path d="M77 266V249H173L185 266Z" fill="#fff2d5" />
          <path d="M101 249V235H159L166 249Z" fill="#ffc57f" />
          <path d="M99 234H162M75 248H176" stroke="#172c48" stroke-width="3" />
          <rect v-for="i in 7" :key="i" :x="71 + i * 13" y="253" width="9" height="8" rx="1.5" fill="#296176" />
          <rect v-for="i in 4" :key="i" :x="96 + i * 13" y="238" width="9" height="7" rx="1" fill="#203247" />
          <path d="M119 233 114 220H127L132 233Z" fill="#e87052" />
          <path d="M157 234V202M147 214H167" stroke="#102842" stroke-width="2" />
          <path d="M157 202 135 207 157 211Z" fill="#f8725c" />
          <path d="M157 209 192 265" stroke="#132b49" stroke-width="1.2" />
          <path d="M81 284H212M112 289H172M130 294H203" stroke="#153c57" stroke-width="3" />
        </g>
        <text
          x="160"
          y="346"
          style="font-family: serif; font-size: 30px; font-weight: 700; letter-spacing: 1px; fill: #fff1ce"
        >
          {{ title }}
        </text>
        <path d="M69 372H137M183 372H251" stroke="#fbd39a" stroke-width="1.5" />
        <use href="#glint" x="160" y="372" />
        <rect
          width="320"
          height="400"
          fill="url(#posterGrid)"
          :opacity="0.5 * reveal(s, 0) * (1 - reveal(s, 2)) + 0.82 * show(8)"
        />
      </g>
      <rect width="320" height="400" stroke="#a5c7dc" stroke-width="1.8" :opacity="1 - page" />
    </g>

    <g v-if="s < 3" :opacity="1 - reveal(s, 2.1, 0.53)">
      <rect x="90" y="118.75" width="420" height="262.5" class="guide" :opacity="1 - reveal(s, 0)" />
      <path
        :d="'M' + art.x + ' ' + (art.y - 9) + 'v-12h' + art.w + 'v12'"
        stroke="var(--mint)"
        stroke-width="2.5"
      />
      <text :x="art.x + art.w / 2" :y="art.y - 44" class="mint">{{ s < 0.5 ? 8 : 16 }} cm</text>
      <path :d="'M' + (art.x - 8) + ' ' + art.y + 'h-13v' + art.h + 'h13'" stroke="var(--sun)" stroke-width="2.5" />
      <text :transform="'translate(' + (art.x - 44) + ' 250) rotate(-90)'" class="sun">
        {{ s < 1.5 ? 10 : 20 }} cm
      </text>
      <g :opacity="1 - reveal(s, 0, 0.48)">
        <path d="M318 250H496l-14 -10m14 10 -14 10" stroke="var(--mint)" stroke-width="3" />
        <text x="405" y="217" class="mint large">× 2</text>
        <text x="405" y="291">16 cm</text>
      </g>
      <g v-if="s > 0" :opacity="show(1)">
        <circle
          :cx="art.moonX"
          :cy="art.moonY"
          r="51"
          stroke="var(--sun)"
          stroke-width="2"
          stroke-dasharray="6 6"
        />
        <text x="300" y="439" class="sun">16 × 10 cm</text>
      </g>
      <text x="300" y="465" class="sun" :opacity="show(2)">16 × 20 cm</text>
    </g>
    <g v-if="s > 2 && s < 4" :opacity="show(3)">
      <path d="M50 77H308" stroke="var(--mint)" stroke-width="2" />
      <path
        v-for="i in 17"
        :key="i"
        :d="'M' + (44 + i * 15) + ' 77v' + (i % 4 === 1 ? -17 : -9)"
        stroke="var(--mint)"
        stroke-width="2"
      />
      <text x="179" y="37" class="mint">16 cm</text>
      <g v-for="(word, i) in lockLabels" :key="i" :transform="'translate(446 ' + (168 + i * 167) + ')'">
        <rect x="-108" y="-33" width="216" height="66" rx="10" fill="#17374c" stroke="#74c7f9" stroke-width="1.6" />
        <text class="large">{{ i ? 200 : 160 }} mm</text>
        <text y="-61" class="small">{{ word }}</text>
      </g>
      <path d="M446 200V224M446 276V302" stroke="#7fb3cd" stroke-width="2" />
      <path d="M434 244V235a12 12 0 1 1 24 0V244" stroke="var(--mint)" stroke-width="4" />
      <rect x="425" y="242" width="42" height="34" rx="5" fill="var(--mint)" />
      <circle cx="446" cy="257" r="5" fill="var(--ink)" />
      <path d="M446 256v10" stroke="var(--ink)" stroke-width="4" />
    </g>
    <g v-if="frame > 0" :opacity="frame">
      <path d="M146 54H454V446H146Z M188 96V404H412V96Z" fill="url(#posterFrame)" fill-rule="evenodd" />
      <path d="M151 58H449V442H151Z M183 91V409H417V91Z" stroke="#e9b085" stroke-width="1.6" />
      <path d="M146 54 188 96M454 54 412 96M146 446 188 404M454 446 412 404" stroke="#573629" stroke-width="1.8" />
    </g>
    <g v-if="s > 3 && s < 5" :opacity="show(4)">
      <text x="300" y="25" class="sun">22 cm</text>
      <text transform="translate(107 250)rotate(-90)" class="sun">28 cm</text>
      <path d="M146 42V27H243M357 27H454V42M130 54H107V194M107 306V446H130" stroke="var(--sun)" stroke-width="2" />
      <path d="M146 243V257M188 243V257M146 250H188" stroke="var(--pale)" stroke-width="3" />
      <text x="240" y="251" class="dark">3 cm</text>
      <path d="M291 54H309M291 96H309M300 54V96" stroke="var(--pale)" stroke-width="3" />
      <text x="300" y="130" class="dark">3 cm</text>
    </g>
    <g v-if="s > 4 && s < 8" :opacity="reveal(s, 4.27, 0.55) * (1 - reveal(s, 7.18, 0.56))">
      <rect x="188" y="96" width="224" height="308" stroke="#43311d" stroke-width="3" stroke-dasharray="6 6" />
      <path
        d="M146 96H454M146 404H454M188 54V446M412 54V446"
        stroke="#b4895b"
        stroke-width="1.5"
        stroke-dasharray="4 6"
      />
      <g :opacity="show(5)">
        <text x="300" y="76" class="dark">16 cm</text>
        <text transform="translate(431 250) rotate(90)" class="dark">22 cm</text>
        <path d="M188 376H412V404H188Z" fill="#65ccbd" fill-opacity=".74" />
        <text x="300" y="390" class="dark">2 cm</text>
        <text x="300" y="25" class="mint">16 × 22 cm</text>
      </g>
      <g :opacity="show(6)">
        <rect
          v-for="x in [176.8, 412]"
          :key="x"
          :x="x"
          y="96"
          width="11.2"
          height="308"
          fill="var(--rose)"
          opacity=".93"
        />
        <path d="M144 250H177l-12 -9m12 9 -12 9 M456 250H423l12 -9m-12 9 12 9" stroke="#cd534b" stroke-width="3" />
        <text v-for="x in [79, 521]" :key="x" :x="x" y="250" class="rose">{{ decimals(0.8) }} cm</text>
        <text x="300" y="25" class="rose">{{ decimals(17.6) }} × 22 cm</text>
      </g>
      <g :opacity="show(7)">
        <rect x="188" y="96" width="224" height="14" fill="#70cbba" />
        <rect x="188" y="390" width="224" height="14" fill="#70cbba" />
        <path d="M146 250H188M412 250H454M300 54V110M300 390V446" stroke="#194557" stroke-width="2.5" />
        <path d="M145 250H123M455 250H477M300 52V44M300 446V454" stroke="var(--mint)" stroke-width="2.5" />
        <text v-for="x in [82, 518]" :key="x" :x="x" y="250" class="mint">3 cm</text>
        <text v-for="y in [25, 475]" :key="y" :y="y" x="300" class="mint">4 cm</text>
      </g>
    </g>
    <g v-if="s > 7 && s < 10" :opacity="reveal(s, 7.44, 0.44) * (1 - reveal(s, 9.1, 0.47))">
      <path :d="'M' + art.x + ' ' + art.y + 'H' + art.moonX + 'V' + art.moonY" stroke="#183955" stroke-width="6" />
      <path
        :d="'M' + art.x + ' ' + art.y + 'H' + art.moonX + 'l-12 -8m12 8 -12 8'"
        stroke="var(--mint)"
        stroke-width="3.5"
      />
      <path
        :d="'M' + art.moonX + ' ' + art.y + 'V' + art.moonY + 'l-8 -12m8 12 8 -12'"
        stroke="#ed8856"
        stroke-width="3.5"
      />
      <circle :cx="art.x" :cy="art.y" r="6" fill="var(--mint)" stroke="var(--ink)" stroke-width="2" />
      <circle :cx="art.moonX" :cy="art.moonY" r="6" fill="#ef804b" stroke="var(--ink)" stroke-width="2" />
      <text :x="art.x + art.w * 0.375" :y="art.y - 24" :class="s < 8.5 ? 'mint' : 'dark'">
        {{ s < 8.5 ? 6 : 12 }} cm
      </text>
      <text :x="art.moonX + 38" :y="art.y + 0.15 * art.h" class="sun halo">{{ s < 8.5 ? 3 : 6 }}</text>
      <g :opacity="show(9)">
        <path d="M146 54H188V110" stroke="#285366" stroke-width="4" />
        <text x="164" y="30" class="mint">+3</text>
        <text x="165" y="85" class="dark">+4</text>
        <circle cx="146" cy="54" r="6" fill="var(--sun)" />
      </g>
      <text x="300" :y="s < 8.5 ? 456 : 475" class="sun large">{{ s < 8.5 ? '(6, 3)' : '(15, 10)' }}</text>
    </g>
    <g v-if="s > 9 && s < 11" :opacity="show(10)">
      <circle cx="178" cy="201" r="6" fill="var(--ink)" />
      <text x="134" y="99" class="mint">(6, 3)</text>
      <text x="134" y="398" class="sun">(15, 10)</text>
      <path d="M277 88H264V217H277M411 88H424V217H411M464 66H451V239H464M526 66H539V239H526" class="line" />
      <g
        v-for="(v, i) in [
          [2, 0, 3],
          [0, 2, 4],
        ]"
        :key="i"
      >
        <text
          v-for="(n, j) in v"
          :key="j"
          :x="298 + 46 * j"
          :y="120 + 65 * i"
          :class="i ? 'sun' : 'mint'"
          class="large"
        >
          {{ n }}
        </text>
      </g>
      <text v-for="(n, i) in [6, 3, 1]" :key="i" x="495" :y="99 + 53 * i" class="large">{{ n }}</text>
      <text x="413" y="312" class="mint">2×6 + 0×3 + 3×1 = 15</text>
      <text x="413" y="371" class="sun">0×6 + 2×3 + 4×1 = 10</text>
    </g>
    <g v-if="s > 10 && s < 12" :opacity="show(11)">
      <g v-for="([x, y, u, v, label], i) in locations" :key="i">
        <line :x1="x" :x2="u + (u < 300 ? 65 : -65)" :y1="y" :y2="v" stroke="#224860" stroke-width="2.5" />
        <circle
          :cx="x"
          :cy="y"
          r="7.5"
          stroke="var(--ink)"
          stroke-width="2.5"
          :fill="i === 4 ? 'var(--sun)' : 'var(--mint)'"
        />
        <text :x="u" :y="v" :class="i === 4 ? 'sun' : 'mint'">{{ label }}</text>
      </g>
    </g>
    <g :opacity="show(12)">
      <path d="M240 54 300 18 360 54" stroke="#be9573" stroke-width="2" />
      <circle cx="300" cy="18" r="6" fill="var(--sun)" />
      <text x="300" y="475" class="mint">160 × 200 mm</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

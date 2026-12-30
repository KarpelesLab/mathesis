<script setup lang="ts">
import { computed } from 'vue'
import { text as t, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'
const p = defineProps<BoardProps>()
const s = computed(() => position(p) + ({ pressure: 0, turns: 4, delay: 8 }[p.lesson] ?? 0))
const labels = {
  noise: t('Train', 'Train', '電車'),
  ear: t('At the ear', 'À l’oreille', '耳もと'),
  speaker: t('Speaker', 'Haut-parleur', 'スピーカー'),
  pressure: t('Pressure change', 'Variation de pression', '圧力の変化'),
  air: t('Air next to your ear', 'L’air près de l’oreille', '耳もとの空気'),
  hum: t('Steady hum', 'Bruit continu', 'うなり'),
  left: t('Remaining', 'Reste', '残り'),
  peak: t('Peak pressure change', 'Variation maximale', '圧力の最大変化'),
  ahead: t('Timed for the hum', 'Calé sur le bruit', 'うなりに合わせる'),
  turn: t('One turn', 'Un tour', '1 周'),
  phase: t('Half a turn', 'Un demi-tour', '半周'),
}
const tau = 2 * Math.PI
const sines = (x: number, y: number, width: number, height: number, cycles = 1, delay = 0, part = 1) =>
  Array.from({ length: 161 }, (_, i) => {
    const u = (part * i) / 160
    return x + width * u + ',' + (y - height * Math.sin(tau * (cycles * u - delay)))
  }).join(' ')
const pulse = (u: number) => {
  const bump = u - 0.72
  return 42 * Math.sin(93 * bump) * Math.exp(-bump * bump * 400)
}
const trace = (remaining: boolean) =>
  Array.from({ length: 241 }, (_, i) => {
    const u = i / 240
    return 77 + 462 * u + ',' + (406 - pulse(u) - (remaining ? 0 : 25 * Math.sin(tau * u * 3)))
  }).join(' ')
const staticHum = trace(false),
  clack = trace(true)
const city = Array.from({ length: 18 }, (_, i) => ({ x: 41 * i, h: 43 + ((i * 41) % 61) }))
const particles = Array.from({ length: 200 }, (_, i) => {
  const x = 74 + (i % 20) * 17.6
  return { x, y: 145 + Math.floor(i / 20) * 21 + Math.sin(i * 17) * 3, phase: (tau * (x - 241)) / 190 }
})
const wave = sines(65, 233, 470, 94, 2)
const wheelWave = sines(300, 243, 247, 105)
function arrow(x1: number, y1: number, x2: number, y2: number) {
  const angle = Math.atan2(y2 - y1, x2 - x1)
  const fin = (a: number) => [x2 - 13 * Math.cos(a), y2 - 13 * Math.sin(a)].join(',')
  return (
    'M' +
    x1 +
    ' ' +
    y1 +
    'L' +
    x2 +
    ' ' +
    y2 +
    'M' +
    fin(angle - 0.49) +
    'L' +
    x2 +
    ' ' +
    y2 +
    ' ' +
    fin(angle + 0.49)
  )
}
const d = computed(() => {
  const v = s.value,
    air = reveal(v, 0),
    chart = reveal(v, 1),
    cancel = reveal(v, 2),
    clock = reveal(v, 3),
    twin = reveal(v, 4),
    grid = reveal(v, 5),
    returnToZero = reveal(v, 6),
    delay = reveal(v, 7),
    miss = reveal(v, 8),
    fast = reveal(v, 9),
    train = reveal(v, 10)
  const time = p.reduced ? 1 : p.time
  const u = p.reduced ? 0.16 : (time / 5) % 1
  const a = tau * u
  const z = Math.sin(a),
    c = Math.cos(a)
  const pulseX = 65 + 235 * u
  const theta = Math.PI * (0.8 - 0.8 * fast)
  // The anti-noise lags the ideal opposite direction by 36° or 180°.
  const tipX = 295 + 145 * Math.cos(theta),
    tipY = 248 - 145 * Math.sin(theta)
  const phi = 1 + 4 * fast
  const residual = 2 * Math.cos(theta / 2)
  const waveSum = Array.from({ length: 201 }, (_, i) => {
    const t = i / 200
    return 65 + 470 * t + ',' + (395 - 27 * (Math.sin(tau * phi * t) - Math.sin(tau * phi * (t - 0.1))))
  }).join(' ')
  return {
    air,
    chart,
    cancel,
    clock,
    twin,
    grid,
    returnToZero,
    delay,
    miss,
    fast,
    train,
    time,
    u,
    z,
    c,
    pulseX,
    tipX,
    tipY,
    residual,
    waveSum,
  }
})
</script>
<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <linearGradient id="hp-sky" x1="0" x2="0" y1="0" y2="1">
        <stop stop-color="#235080" />
        <stop offset=".57" stop-color="#b287a7" />
        <stop offset="1" stop-color="#f1af85" />
      </linearGradient>
      <linearGradient id="hp-shell" x1="0" x2="1" y1="0" y2="1">
        <stop stop-color="#6b9bbf" />
        <stop offset=".6" stop-color="#25466b" />
        <stop offset="1" stop-color="#0c223b" />
      </linearGradient>
      <clipPath id="hp-window"><rect x="49" y="37" width="502" height="267" rx="48" /></clipPath>
    </defs>
    <g v-if="d.air < 1 || d.train" :opacity="1 - d.air + d.train">
      <rect x="36" y="27" width="528" height="297" rx="59" stroke="#425b73" stroke-width="4" fill="#192c43" />
      <g clip-path="url(#hp-window)">
        <rect x="49" y="37" width="502" height="267" fill="url(#hp-sky)" />
        <circle cx="160" cy="138" r="43" fill="#ffe2a3" />
        <path d="M48 156L94 166L130 157L192 149L228 160L288 130L370 175L492 117L562 158V307H48Z" fill="#76608b" />
        <path d="M48 185L105 168L190 187L276 154L376 196L521 152L562 188V307H48Z" fill="#544d72" />
        <g :transform="'translate(' + -((d.time * 15) % 123) + ' 0)'">
          <g v-for="(b, i) in city" :key="i" :transform="'translate(' + b.x + ' ' + (285 - b.h) + ')'">
            <rect width="38" :height="b.h" fill="#26344e" />
            <path d="M8 13h4m9 0h5M15 24h5m9 0h3M9 39h4" stroke="#ffc48a" stroke-width="4" />
          </g>
        </g>
        <rect x="33" y="250" width="540" height="54" fill="#112336" />
        <path
          v-for="i in 7"
          :key="i"
          :d="'M' + (121 * i - ((d.time * 141) % 121)) + ' 250v-9h69'"
          stroke="#14283e"
          stroke-width="6"
        />
        <path d="M36 262H562M36 287H562" stroke="#405369" stroke-width="3" />
        <path
          d="M518 306L474 253Q527 150 471 87Q426 37 353 66Q317 76 300 132L301 149L281 184Q277 191 296 197Q296 202 299 210Q298 216 305 219L312 236Q317 248 349 241L358 269L316 300Z"
          fill="#172941"
        />
        <path d="M306 113Q327 67 397 78Q474 93 473 182" fill="none" stroke="#0b1928" stroke-width="17" />
        <path d="M310 109Q337 67 399 75Q474 90 474 173" fill="none" stroke="url(#hp-shell)" stroke-width="10" />
        <path d="M390 75Q426 88 421 148" stroke="#3d6080" stroke-width="13" />
        <rect x="376" y="135" width="80" height="95" rx="39" fill="#0a1725" />
        <rect
          x="386"
          y="141"
          width="72"
          height="83"
          rx="35"
          fill="url(#hp-shell)"
          stroke="#80abcb"
          stroke-width="3"
        />
        <circle cx="422" cy="183" r="22" fill="#19354e" stroke="var(--mint)" stroke-width="2.7" />
        <path d="M410 183h5l3 -9l6 18l4 -9h6" stroke="var(--mint)" stroke-width="3" />
        <path d="M350 255Q424 235 475 256L540 320H271Z" fill="#304969" />
        <path d="M346 257Q396 268 470 253" stroke="#55728e" stroke-width="3" />
      </g>
      <g
        v-for="(x, i) in [245, 262, 279]"
        :key="i"
        :opacity="(0.65 + 0.3 * Math.sin(d.time * 3 - i)) * (1 - 0.7 * d.train)"
      >
        <path :d="'M' + x + ' 134q17 15 0 31'" stroke="var(--rose)" stroke-width="4" />
      </g>
      <text x="300" y="348" class="small">{{ d.train > 0.5 ? labels.ahead[lang] : labels.hum[lang] }}</text>
      <path d="M77 406H539" class="guide" />
      <polyline
        :points="d.train > 0.5 ? staticHum : sines(77, 406, 462, 28, 3)"
        stroke="var(--rose)"
        stroke-width="3.5"
        :opacity="1 - 0.65 * d.train"
      />
      <polyline :points="clack" stroke="var(--sun)" stroke-width="4" :opacity="d.train" />
      <path :d="'M' + (77 + 462 * d.u) + ' 363v85'" stroke="var(--pale)" stroke-width="2" stroke-opacity=".5" />
      <text x="300" y="468" :class="d.train > 0.5 ? 'sun' : 'rose'">
        {{ d.train > 0.5 ? labels.ear[lang] : '100 Hz' }}
      </text>
    </g>
    <g v-if="d.air && d.chart < 1" :opacity="d.air * (1 - d.chart)">
      <text x="300" y="56" class="mint">{{ labels.air[lang] }}</text>
      <rect x="44" y="116" width="395" height="252" rx="18" stroke="#47657f" stroke-width="2" fill="#172f47" />
      <rect
        x="209"
        y="117"
        width="64"
        height="250"
        rx="6"
        fill="var(--rose)"
        fill-opacity=".08"
        stroke="var(--rose)"
        stroke-dasharray="5 7"
        stroke-width="2"
      />
      <circle
        v-for="(particle, i) in particles"
        :key="i"
        :cx="particle.x + 15 * Math.cos(particle.phase + tau * d.u)"
        :cy="particle.y"
        r="3.8"
        :fill="Math.abs(particle.x - 241) < 32 ? 'var(--rose)' : 'var(--sky)'"
      />
      <path d="M273 116V91H484V116" stroke="var(--rose)" stroke-width="2" stroke-dasharray="5 6" />
      <rect x="474" y="116" width="30" height="252" rx="15" fill="#20405b" />
      <rect
        x="475"
        :y="242 - 116 * Math.max(d.z, 0)"
        :height="116 * Math.abs(d.z)"
        width="28"
        rx="3"
        class="rose"
      />
      <path d="M460 242H519" class="line" />
      <text v-for="k in [-1, 0, 1]" :key="k" x="545" :y="242 - 116 * k" class="small">{{ k > 0 ? '+1' : k }}</text>
      <text x="300" y="423" class="small">{{ labels.pressure[lang] }}</text>
      <text x="300" y="465" class="rose large">{{ d.z > 0 ? '+' : '' }}{{ d.z.toFixed(2) }}</text>
    </g>
    <g v-if="d.chart && d.clock < 1" :opacity="d.chart * (1 - d.clock)">
      <g
        v-for="(label, i) in [labels.noise, labels.speaker, labels.ear]"
        :key="i"
        :opacity="i ? d.cancel : 1"
        :transform="'translate(' + (i * 184 + 116) + ' 49)'"
      >
        <text :class="['rose', 'mint', 'sun'][i]">{{ label[lang] }}</text>
        <text y="40" :class="['rose', 'mint', 'sun'][i]">{{ [d.z, -d.z, 0][i].toFixed(2) }}</text>
      </g>
      <path d="M65 124V233H535" class="line" />
      <text v-for="k in [-1, 0, 1]" :key="k" x="40" :y="233 - k * 94" class="small">{{ k === 1 ? '+1' : k }}</text>
      <g v-for="i in 5" :key="i">
        <path :d="'M' + (65 + (i - 1) * 117.5) + ' 128V342'" class="guide" />
        <text :x="65 + (i - 1) * 117.5" y="365" class="small">{{ 5 * (i - 1) }}</text>
      </g>
      <polyline :points="wave" stroke="var(--rose)" stroke-width="4" />
      <g :opacity="d.cancel">
        <polyline :points="sines(65, 233, 470, -94, 2)" stroke="var(--mint)" stroke-width="4" />
        <path d="M65 233H535" stroke="var(--sun)" stroke-width="4" />
        <circle :cx="d.pulseX" :cy="233 + 94 * d.z" r="7" class="mint" />
      </g>
      <path :d="'M' + d.pulseX + ' 123V344'" stroke="var(--pale)" stroke-width="2" opacity=".7" />
      <circle :cx="d.pulseX" :cy="233 - 94 * d.z" r="7" class="rose" />
      <circle :cx="d.pulseX" cy="233" r="7" class="sun" :opacity="d.cancel" />
      <path d="M65 385v15h235v-15" stroke="#a0bcd0" stroke-width="2" />
      <text x="183" y="433" class="small">10 ms</text>
      <text x="432" y="433" class="sun">{{ d.cancel > 0.5 ? '0' : '100 Hz' }}</text>
    </g>
    <g v-if="d.clock && d.grid < 1" :opacity="d.clock * (1 - d.grid)">
      <text x="300" y="57" class="mint">{{ (d.twin > 0.5 ? labels.phase : labels.turn)[lang] }}</text>
      <circle cx="152" cy="243" r="105" stroke="#416480" stroke-width="3" />
      <path d="M44 243H552M152 123V363" class="guide" />
      <text x="152" y="109" class="small">90°</text>
      <text x="277" y="243" class="small halo">0°</text>
      <path d="M249 202Q235 165 199 149l14 -1m-14 1l6 13" stroke="var(--muted)" stroke-width="2" />
      <polyline :points="wheelWave" stroke="var(--rose)" stroke-width="3.5" opacity=".25" />
      <polyline :points="sines(300, 243, 247, 105, 1, 0, d.u)" stroke="var(--rose)" stroke-width="4" />
      <g v-for="k in [1, -1]" :key="k" :opacity="k === 1 ? 1 : d.twin">
        <polyline
          v-if="k === -1"
          :points="sines(300, 243, 247, -105)"
          stroke="var(--mint)"
          stroke-width="3.5"
          opacity=".25"
        />
        <polyline
          v-if="k === -1"
          :points="sines(300, 243, 247, -105, 1, 0, d.u)"
          stroke="var(--mint)"
          stroke-width="4"
        />
        <path
          :d="arrow(152, 243, 152 + k * 105 * d.c, 243 - k * 105 * d.z)"
          :stroke="k === 1 ? 'var(--rose)' : 'var(--mint)'"
          stroke-width="4.5"
        />
        <line
          :x1="152 + k * 105 * d.c"
          :x2="300 + 247 * d.u"
          :y1="243 - k * 105 * d.z"
          :y2="243 - k * 105 * d.z"
          class="guide"
        />
        <circle :cx="300 + 247 * d.u" :cy="243 - k * 105 * d.z" r="6" :class="k === 1 ? 'rose' : 'mint'" />
      </g>
      <path d="M300 119V360" class="line" />
      <circle cx="152" cy="243" r="4" fill="var(--pale)" />
      <text x="300" y="424" class="sun large">{{ d.twin > 0.5 ? '180°' : '360° ↔ 10 ms' }}</text>
    </g>
    <g v-if="d.grid && d.delay < 1" :opacity="d.grid * (1 - d.delay)">
      <text x="300" y="46" class="rose large">3 + 4i</text>
      <g v-for="i in 11" :key="i">
        <path
          :d="'M' + (300 + (i - 6) * 29) + ' 98V388M155 ' + (243 + (i - 6) * 29) + 'H445'"
          class="guide"
          stroke-opacity=".45"
        />
      </g>
      <path d="M300 88V398M145 243H455" class="line" />
      <circle cx="300" cy="243" r="145" stroke="#4a6b83" stroke-width="2.5" />
      <path d="M300 243H387V127" stroke="var(--pale)" stroke-width="2.5" stroke-dasharray="4 7" />
      <text x="344" y="268" class="halo">3</text>
      <text x="415" y="184" class="halo">4i</text>
      <text x="321" y="175" class="rose halo">5</text>
      <path
        :d="
          arrow(
            300 - 6 * d.returnToZero,
            243 - 5 * d.returnToZero,
            387 - 6 * d.returnToZero,
            127 - 5 * d.returnToZero,
          )
        "
        stroke="var(--rose)"
        stroke-width="4"
      />
      <path
        :d="
          arrow(
            300 + 94 * d.returnToZero,
            243 - 111 * d.returnToZero,
            213 + 94 * d.returnToZero,
            359 - 111 * d.returnToZero,
          )
        "
        stroke="var(--mint)"
        stroke-width="4"
      />
      <circle cx="300" cy="243" r="6" class="sun" />
      <text x="300" y="449" class="mint large">
        {{ d.returnToZero > 0.5 ? '(3 + 4i) + (−3 − 4i) = 0' : '−3 − 4i' }}
      </text>
    </g>
    <g v-if="d.delay && d.miss < 1" :opacity="d.delay * (1 - d.miss)">
      <text x="300" y="48" class="rose">100 Hz · 10 ms</text>
      <g v-for="k in 11" :key="k">
        <path :d="'M' + (65 + (k - 1) * 47) + ' 109V363'" class="guide" />
        <text :x="65 + (k - 1) * 47" y="389" class="small">{{ k - 1 }}</text>
      </g>
      <path d="M65 230H535" class="line" />
      <polyline :points="sines(65, 230, 470, 105)" stroke="var(--rose)" stroke-width="4" />
      <polyline
        :points="sines(65, 230, 470, -105)"
        stroke="var(--mint)"
        stroke-width="2.5"
        opacity=".6"
        stroke-dasharray="5 7"
      />
      <polyline :points="sines(65, 230, 470, -105, 1, 0.1 * d.delay)" stroke="var(--mint)" stroke-width="4" />
      <path d="M417.5 133V110H464.5V133M417.5 115H464.5l-8 -6m8 6l-8 6" stroke="var(--sun)" stroke-width="2.5" />
      <text x="441" y="86" class="sun">1 ms</text>
      <text x="300" y="452" class="large sun">1 / 10 × 360° = 36°</text>
    </g>
    <g v-if="d.miss && d.train < 1" :opacity="d.miss * (1 - d.train)">
      <text x="300" y="40" class="mint">{{ Math.round(100 + 400 * d.fast) }} Hz</text>
      <text x="300" y="83" class="small">{{ labels.peak[lang] }}</text>
      <path d="M150 248H440" class="guide" />
      <path :d="arrow(150, 248, 295, 248)" stroke="var(--rose)" stroke-width="5" />
      <path :d="arrow(295, 248, d.tipX, d.tipY)" stroke="var(--mint)" stroke-width="5" />
      <path :d="arrow(150, 248 + 18 * d.fast, d.tipX, d.tipY + 18 * d.fast)" stroke="var(--sun)" stroke-width="5" />
      <path
        :d="
          'M240 248A55 55 0 0 1 ' +
          (295 + 55 * Math.cos(Math.PI * (0.8 - 0.8 * d.fast))) +
          ' ' +
          (248 - 55 * Math.sin(Math.PI * (0.8 - 0.8 * d.fast)))
        "
        stroke="var(--pale)"
        stroke-width="2"
      />
      <text :x="195 + 100 * d.fast" :y="213 - 62 * d.fast" class="small halo">
        {{ Math.round(36 + 144 * d.fast) }}°
      </text>
      <circle cx="150" cy="248" r="5.5" class="sun" />
      <circle cx="295" cy="248" r="5.5" class="rose" />
      <text x="300" y="316" class="sun large">
        {{ labels.left[lang] }} {{ d.fast === 1 ? '=' : '≈' }} {{ Math.round(d.residual * 100) }}%
      </text>
      <path d="M65 395H535" class="guide" />
      <polyline
        :points="sines(65, 395, 470, 27, 1 + 4 * d.fast)"
        stroke="var(--rose)"
        stroke-width="3.5"
        stroke-dasharray="4 6"
      />
      <polyline :points="d.waveSum" stroke="var(--sun)" stroke-width="3.5" />
      <text x="65" y="468" class="small">0</text>
      <text x="513" y="468" class="small">10 ms</text>
    </g>
  </svg>
</template>
<style scoped src="./illustration.css"></style>

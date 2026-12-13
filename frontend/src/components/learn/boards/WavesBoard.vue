<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { text, type BoardProps } from '../../../courseTypes'
import { position, reveal } from './motion'

const p = defineProps<BoardProps>()
const offset = ref(0)
watch(
  () => p.time,
  (now, before) => {
    if (now < before) offset.value += before
  },
)
const phase = computed(() => 1.05 + (p.reduced ? 0 : (p.time + offset.value) * 1.32))
const stage = computed(() => position(p) + ({ sine: 0, frequency: 3, fourier: 6 }[p.lesson] ?? 0))
const state = computed(() => {
  const v = stage.value
  const wave = reveal(v, 1)
  const two = reveal(v, 2)
  const sound = reveal(v, 3)
  const sum = reveal(v, 5)
  const stretch = reveal(v, 7)
  const count = 1 + reveal(v, 5) + 3 * reveal(v, 6) + 12 * stretch
  const R = 149 - 79 * wave - 19 * two + 4 * sum
  const X = 300 - 184 * wave - 64 * sound
  const Y = 245 - 95 * two + 174 * sum
  return { wave, two, sound, sum, count, R, X, Y, stretch }
})
const tau = 2 * Math.PI
const t = (i: number) => phase.value - (i * tau) / 125
function height(a: number, n: number) {
  let h = 0
  const { count, stretch } = state.value
  for (let j = 0; j < n; j++) h += (Math.min(1, Math.max(0, count - j)) * Math.sin(a * (2 * j + 1))) / (2 * j + 1)
  return (1 + stretch * (4 / Math.PI - 1)) * h
}
const curves = computed(() => {
  const { wave, two, X, Y, R, sum, count } = state.value
  const n = Math.ceil(count)
  const paths = [[], [], ...Array.from({ length: Math.min(n, 6) }, () => [])] as string[][]
  for (let i = 0; i <= 250; i++) {
    const a = t(i),
      x = X + ((554 - X) * i) / 250
    paths[0].push(x + ',' + (Y - R * height(a, n)))
    paths[1].push(x + ',' + (Y + 190 - R * Math.sin(a * 2)))
    for (let j = 0; j < paths.length - 2; j++) {
      const k = j * 2 + 1
      const rx = 74 + i * 1.65 + j * 17
      paths[j + 2].push(rx + ',' + (243 - j * 32 - i * 0.17 - (39 * Math.sin(k * a)) / k))
    }
  }
  return paths.map((a) => a.join(' '))
})
const note = text('Listen', 'Écouter', '音を聴く')
const speed = text('Slow motion', 'Au ralenti', 'スロー再生')
const tone = computed(() => (p.lesson === 'frequency' && p.step === 2 ? 440 : 220))
let audio: AudioContext | undefined
let current: OscillatorNode | undefined
async function listen() {
  if (!window.AudioContext) return
  const ctx = (audio ??= new AudioContext())
  await ctx.resume()
  current?.stop()
  current = ctx.createOscillator()
  current.frequency.value = tone.value
  const harmonics = Math.round(state.value.count)
  const real = new Float32Array(harmonics * 2),
    imag = new Float32Array(harmonics * 2)
  for (let i = 1; i < imag.length; i += 2) imag[i] = 1 / i
  current.setPeriodicWave(ctx.createPeriodicWave(real, imag))
  const gain = ctx.createGain()
  const start = ctx.currentTime
  gain.gain.setValueAtTime(0, start)
  gain.gain.linearRampToValueAtTime(0.075, start + 0.06)
  gain.gain.linearRampToValueAtTime(0, start + 1.5)
  current.connect(gain).connect(ctx.destination)
  current.start()
  current.stop(start + 1.56)
}
onBeforeUnmount(() => void audio?.close())
</script>

<template>
  <svg viewBox="0 0 600 500">
    <defs>
      <radialGradient id="light">
        <stop stop-color="#fffceb" />
        <stop offset=".23" stop-color="#ffe0a2" stop-opacity=".95" />
        <stop offset="1" stop-color="#ffad58" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="sound">
        <stop stop-color="#ffce77" />
        <stop offset=".42" stop-color="#70e4ca" />
        <stop offset="1" stop-color="#7bcbff" />
      </linearGradient>
    </defs>
    <g
      v-for="n in 2"
      :key="n"
      :transform="'translate(' + state.X + ' ' + (state.Y + (n - 1) * 190) + ')'"
      :opacity="(n === 1 ? 1 : state.two) * (1 - state.sound)"
    >
      <g :transform="'rotate(' + (-phase * n * 180) / Math.PI + ')'">
        <circle :r="state.R + 8" stroke="#678ba3" stroke-opacity=".6" stroke-width="5" />
        <circle :r="state.R" stroke="#91b3c6" stroke-width="1.5" />
        <path
          v-for="i in 18"
          :key="i"
          :transform="'rotate(' + i * 20 + ')'"
          :d="'M0 0H' + state.R"
          stroke="#759bb3"
          opacity=".46"
        />
        <path :d="'M0 0H' + state.R" stroke="#f9c475" stroke-width="3" />
        <circle r="6" fill="#e3f3ff" />
        <circle :cx="state.R" r="26" fill="url(#light)" />
        <circle :cx="state.R" r="6" fill="#fff5cb" />
      </g>
      <g :opacity="reveal(stage, 0)">
        <path
          :d="'M0 0H' + state.R * Math.cos(phase * n) + 'V' + -state.R * Math.sin(phase * n) + 'H0Z'"
          fill="#6de4cf18"
        />
        <path :d="'M0 0 V' + -state.R * Math.sin(phase * n)" stroke="#79efd4" stroke-width="5" />
        <path
          :d="'M' + state.R * Math.cos(phase * n) + ' ' + -state.R * Math.sin(phase * n) + ' H0'"
          stroke="#f1df9d"
          stroke-dasharray="4 3"
        />
        <circle :cy="-state.R * Math.sin(phase * n)" r="5" fill="#79efd4" />
      </g>
    </g>
    <g v-if="stage > 1" :opacity="state.wave">
      <g v-for="n in 2" :key="n" :opacity="n === 1 ? 1 : state.two * (1 - state.sum)">
        <path :d="'M' + state.X + ' ' + (state.Y + (n - 1) * 190) + 'H558'" stroke="#9bbbc6" stroke-opacity=".5" />
        <polyline
          :points="curves[n - 1]"
          pathLength="1"
          :stroke-dasharray="state.wave + ' 1'"
          :stroke="n === 1 ? 'url(#sound)' : '#bdabff'"
          stroke-width="3.6"
        />
      </g>
      <g :opacity="state.sound * (1 - state.sum)">
        <g v-for="n in 2" :key="n" :transform="'translate(0 ' + (state.Y + (n - 1) * 190) + ')'">
          <text x="49" y="-72" :fill="n === 1 ? '#78e4d1' : '#cbbdff'">{{ 220 * n }} Hz</text>
          <g v-for="j in 3" :key="j">
            <circle
              v-for="i in 56"
              :key="i"
              :cx="43 + i * 9 + 11 * Math.sin(n * (phase - (i * tau) / 28))"
              :cy="57 + j * 8"
              r="2.25"
              :fill="n === 1 ? '#78e4d1' : '#cbbdff'"
            />
          </g>
        </g>
      </g>
    </g>
    <g v-if="stage > 5" :opacity="state.sum">
      <g v-for="(line, i) in curves.slice(2)" :key="i">
        <path :d="'M' + (74 + i * 17) + ' ' + (243 - i * 32) + 'l413 -42'" stroke="#b9dbe9" stroke-opacity=".36" />
        <polyline
          :points="line"
          :stroke="['#75e5cf', '#ffbc74', '#de91ac', '#c4a0ff', '#9bcbff', '#5ee5f4'][i]"
          :opacity="Math.min(1, state.count - i)"
          stroke-width="2.5"
        />
        <text :x="27 + i * 17" :y="250 - i * 32" fill="#c3d8e3">{{ i * 2 + 1 }}×</text>
      </g>
      <path d="M279 232v24m-8-7 8 8 8-8" stroke="#ffc671" stroke-width="2" />
    </g>
    <text v-if="stage < 1.9" x="300" y="453" text-anchor="middle" fill="#e6f1ff">
      {{
        stage < 0.7
          ? 'θ = ' + Math.floor(((phase * 180) / Math.PI) % 360) + '°'
          : 'sin θ = ' + Math.sin(phase).toFixed(2)
      }}
    </text>
    <text v-else x="45" y="465" fill="#98b4c8">{{ speed[lang] }}</text>
    <foreignObject v-if="lesson !== 'sine'" x="318" y="431" width="266" height="60">
      <div class="listen">
        <button @click="listen">♪ {{ note[lang] }} · {{ tone }} Hz</button>
      </div>
    </foreignObject>
  </svg>
</template>
<style scoped>
svg {
  fill: none;
  font: 18px var(--font-mono);
}
.listen {
  text-align: right;
  padding: 0.25rem 0.5rem;
}
button {
  background: #254156;
  border: 1px solid #3b647a;
  border-radius: 25px;
  font: 17px var(--font-sans);
  color: #fff2cf;
  padding: 0.56rem 1.15rem;
  cursor: pointer;
}
</style>

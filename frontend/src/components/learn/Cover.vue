<script setup lang="ts">
import { computed } from 'vue'
import { joints } from '../../drawing'
const props = defineProps<{ id: string }>()
const palette: Record<string, string[]> = {
  waves: ['#12253f', '#6fe5d6', '#9b7def'],
  complex: ['#162a39', '#ffe19d', '#fc886d'],
  drawing: ['#301f3e', '#ffb589', '#fe7896'],
  calculus: ['#1d2542', '#bdacff', '#70d4ff'],
  matrices: ['#122b3a', '#84e5dd', '#697fff'],
  linear: ['#122934', '#4db5c6', '#f9cd84'],
}
const colors = computed(() => palette[props.id])
const pt = (a: number, r: number) => [Math.cos(a) * r, -Math.sin(a) * r]
const gradient = computed(() => 'url(#art-' + props.id + ')')
const curve = (f: (x: number) => number) =>
  Array.from({ length: 201 }, (_, i) => [2 * i - 200, f(2 * i - 200)].join(',')).join(' ')
const height = (x: number) => -((x - 65) ** 2) / 165 + 52
const heart = computed(() =>
  Array.from({ length: 401 }, (_, n) => {
    const [x, y] = joints(n / 400)[8]
    return [x * 4.7, -y * 4.7 - 9].join(',')
  }).join(' '),
)
</script>

<template>
  <svg
    :class="'cover ' + id"
    viewBox="-200 -90 400 180"
    :style="{ background: colors[0] }"
    :stroke="gradient"
    fill="none"
    aria-hidden="true"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      <linearGradient :id="'art-' + id" x2="1" y2=".25" x1="0" y1="0">
        <stop :stop-color="colors[1]" />
        <stop offset="1" :stop-color="colors[2]" />
      </linearGradient>
    </defs>
    <g v-if="id === 'complex'" transform="translate(0 1)">
      <circle
        v-for="n in 21"
        :key="n"
        :cx="pt((n * 2 * Math.PI) / 21, 39)[0]"
        :cy="pt((n * 2 * Math.PI) / 21, 39)[1]"
        r="39"
        stroke-width=".8"
      />
      <circle r="78" opacity=".5" />
      <circle r="3" :fill="colors[1]" />
      <circle
        v-for="n in 7"
        :key="n"
        :cx="pt((n * 2 * Math.PI) / 7, 78)[0]"
        :cy="pt((n * 2 * Math.PI) / 7, 78)[1]"
        r="3.3"
        fill="#ffdea5"
      />
    </g>
    <g v-if="id === 'waves'">
      <polyline
        v-for="n of 34"
        :key="n"
        :points="
          curve(
            (x) =>
              Math.sin(x * 0.031 + n * 0.065) * (65 * Math.exp(-0.000042 * x * x)) + Math.sin(x * 0.016) * n * 0.78,
          )
        "
        stroke-width=".95"
        :opacity="0.28 + (0.7 * n) / 34"
      />
    </g>
    <g v-if="id === 'calculus'">
      <path
        v-for="n in 38"
        :key="n"
        :d="'M' + (n * 5 - 66) + ' 61 V' + height(n * 5 - 66)"
        stroke="#aeabff"
        stroke-width="3.2"
        :opacity="0.14 + n * 0.011"
      />
      <path d="M-180 61H180" stroke="#929dce" />
      <polyline :points="curve(height)" stroke-width="2.2" />
      <path d="M-130 -82.22L102 111.82" stroke="#ffda98" stroke-width="2" />
      <circle cx="-4" :cy="height(-4)" r="5.6" fill="#ffda98" stroke-width="0" />
    </g>
    <g v-if="id === 'linear'" transform="translate(0 3)">
      <g v-for="n in 6" :key="n" :transform="'translate(0 ' + (54 - n * 15) + ')'" :opacity="0.23 + n * 0.09">
        <path
          v-for="i in 6"
          :key="i"
          :d="
            'M' +
            ((i - 1) * 17 - 85) +
            ' ' +
            (i - 1) * 8 +
            ' l85 -40 M' +
            ((i - 1) * 17 - 85) +
            ' ' +
            (1 - i) * 8 +
            ' l85 40'
          "
          stroke-width=".9"
        />
        <g v-for="i in 6" :key="'d' + i">
          <circle
            v-for="j in 6"
            :key="j"
            :cx="(i + j - 7) * 17"
            :cy="(i - j) * 8"
            r="2.1"
            :fill="n > 3 ? '#ffda94' : '#53dbda'"
            stroke="none"
          />
        </g>
      </g>
    </g>
    <g v-if="id === 'matrices'" transform="matrix(1 0 -.83 1 0 0)">
      <path
        v-for="n in 31"
        :key="n"
        :d="'M-310 ' + (n - 16) * 21 + ' h620 M' + (n - 16) * 21 + ' -100 v200'"
        stroke="#619ec2"
        opacity=".4"
      />
      <circle v-for="n in 14" :key="n" cy="0" :r="n * 5.4" stroke-width="1.2" :opacity="0.23 + 0.055 * n" />
      <path d="M-77 0H77M0 -77V77" stroke="#ffddaa" stroke-width="2" />
    </g>
    <g v-if="id === 'drawing'">
      <polygon
        v-for="n in 13"
        :key="n"
        :points="heart"
        :transform="'scale(' + (0.37 + n * 0.048) + ')'"
        :opacity="n * 0.073"
      />
      <polygon :points="heart" stroke-width="2.5" />
    </g>
  </svg>
</template>
<style scoped>
.cover {
  width: 100%;
  aspect-ratio: 400/180;
  display: block;
}
</style>

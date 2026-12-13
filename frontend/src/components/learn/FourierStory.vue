<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { text } from '../../courses'
import type { Lang } from '../../i18n'
import { arms, expressions, heart, joints } from '../../drawing'
import { hrefFor } from '../../routes'
import { shareLink } from '../../share'
import type { Point } from '../../scene'

const props = defineProps<{ full: boolean }>()
const emit = defineEmits<{ insert: [expr: string]; sketch: [] }>()
const { locale, t } = useI18n({ useScope: 'global' })
const lang = computed(() => locale.value as Lang)
const counts = [1, 2, 4, 8]
const stories = [
  text(
    'One arm turns clockwise. Its length never changes, so the pen stays the same distance from the center. Drag the pen around the circle.',
    'Un bras tourne dans le sens horaire. Sa longueur reste constante, donc le stylo garde la même distance au centre. Faites glisser le stylo sur le cercle.',
    '一つの腕が時計回りに回転します。長さは変わらないので中心からペンまでの距離は一定。円に沿ってペンを動かしてみましょう。',
  ),
  text(
    'The second arm starts at the tip of the first. It turns three times while the long arm turns once. Its extra pushes flatten two sides and stretch the others.',
    'Le deuxième bras part du bout du premier. Il fait trois tours pendant que le grand bras en fait un. Ses poussées aplatissent deux côtés et allongent les autres.',
    '二つ目の腕は最初の腕の先端から伸び、長い腕が 1 周する間に 3 周します。二方向に縮み、別の二方向に伸びます。',
  ),
  text(
    'The next two arms spin at the same speed in opposite directions. Their sideways motions cancel. Their vertical motions add up, pulling the top down into a dip.',
    'Les deux bras suivants tournent à la même vitesse en sens opposés. Leurs mouvements horizontaux s’annulent et leurs mouvements verticaux s’ajoutent pour creuser le haut.',
    '次の二つは同じ速さで逆向きに回ります。横の動きは打ち消し合い、縦の動きが重なって上部にくぼみを作ります。',
  ),
  text(
    'Four shorter arms sharpen the tip. Adding rotations like these is a Fourier series. The reverse problem is just as useful. A fast Fourier transform (FFT) finds the spinning arms hidden in a list of points. Try it with your own drawing.',
    'Quatre petits bras affinent la pointe. Cette somme de rotations est une série de Fourier. À l’inverse, une transformée de Fourier rapide retrouve les bras cachés dans une liste de points. Essayez votre propre dessin.',
    '短い腕を四つ加えると先がとがります。このような回転の和がフーリエ級数です。逆に、点の列から腕を見つけるのが高速フーリエ変換。自分の絵でも試してみましょう。',
  ),
]
const names = [
  text('One fixed length', 'Une longueur fixe', '一定の長さ'),
  text('Three turns in one', 'Trois tours en un', '1 周の間に 3 周'),
  text('Opposite spins', 'Rotations opposées', '逆向きの回転'),
  text('The finishing touch', 'La touche finale', '最後の仕上げ'),
]
const draw = text('Draw your own', 'À vous de dessiner', '自分で描く')
const next = text('Add circles', 'Ajouter des cercles', '円を追加')
const speed = text('Turns per lap', 'Tours par cycle', '1 周あたりの回転数')
const params = new URLSearchParams(location.search)
const start = counts.indexOf(Number(params.get('arms')))
const part = ref(props.full ? Math.max(0, start) : 3)
const phase = ref(0.69)
const svg = ref<SVGSVGElement>()
const note = ref('')
const motion = ref(!matchMedia('(prefers-reduced-motion: reduce)').matches)
let cycle = 0
let last = 0
let toastTimer = 0
function tick(time: number) {
  if (last) phase.value = (phase.value + Math.min(75, time - last) / 11500) % 1
  last = time
  cycle = requestAnimationFrame(tick)
}
watch(
  motion,
  (active) => {
    if (active) {
      last = 0
      cycle = requestAnimationFrame(tick)
    } else cancelAnimationFrame(cycle)
  },
  { immediate: true },
)
watch(
  () => props.full,
  (full) => {
    part.value = full ? 0 : 3
  },
)
onBeforeUnmount(() => {
  cancelAnimationFrame(cycle)
  clearTimeout(toastTimer)
})

const count = computed(() => counts[part.value])
const chain = computed(() => joints(phase.value, count.value))
const tip = computed(() => chain.value[count.value])
const samples = 500
const traces = counts.map((n) => Array.from({ length: samples + 1 }, (_, i) => joints(i / samples, n)[n]))
function line(points: Point[]) {
  return points.map(([x, y]) => x.toFixed(3) + ',' + y.toFixed(3)).join(' ')
}
const paths = traces.map(line)
const trail = computed(() =>
  line([...traces[part.value].slice(0, Math.floor(phase.value * samples) + 1), tip.value]),
)

function scrub(e: PointerEvent) {
  const el = svg.value!
  if (e.type === 'pointerdown') el.setPointerCapture(e.pointerId)
  if (!el.hasPointerCapture(e.pointerId)) return
  motion.value = false
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(el.getScreenCTM()!.inverse())
  let best = Infinity
  traces[part.value].forEach(([x, y], i) => {
    const d = (p.x - x) ** 2 + (p.y + y) ** 2
    if (d < best) {
      best = d
      phase.value = i / samples
    }
  })
}
function openPad() {
  motion.value = false
  emit('sketch')
}
async function share() {
  const url = location.origin + hrefFor(heart.route) + '?arms=' + count.value
  const outcome = await shareLink(url, heart.title[lang.value])
  if (outcome !== 'cancelled') note.value = t('toast.' + outcome)
  clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => (note.value = ''), 2600)
}
</script>

<template>
  <article :class="['fourier-story', { full }]">
    <div v-if="full" class="top">
      <a href="#courses">← {{ t('learn.courses') }}</a>
      <span role="status">{{ note }}</span>
      <button class="share" @click="share">{{ t('nav.share') }} ↗</button>
    </div>
    <div class="composition">
      <section>
        <p class="kicker">{{ heart.topic[lang] }}</p>
        <h1>{{ heart.title[lang] }}</h1>
        <h2 v-if="full">{{ names[part][lang] }}</h2>
        <p class="lead">{{ full ? stories[part][lang] : heart.idea[lang] }}</p>
        <div class="links">
          <a v-if="!full" class="primary" :href="hrefFor(heart.route)">{{ t('learn.explore') }} →</a>
          <button v-else-if="part < 3" class="primary" @click="part++">{{ next[lang] }} →</button>
          <button v-else class="primary" @click="openPad">{{ draw[lang] }} →</button>
          <button v-if="part < 3 || !full" class="freehand" @click="openPad">{{ draw[lang] }} ↗</button>
        </div>
      </section>

      <figure>
        <svg
          ref="svg"
          viewBox="-28 -18 56 39"
          :aria-label="heart.title[lang]"
          role="img"
          @pointerdown="scrub"
          @pointermove="scrub"
        >
          <defs>
            <pattern id="paper" width="2" height="2" patternUnits="userSpaceOnUse">
              <circle r=".06" cx="1" cy="1" fill="#94dfcc55" />
            </pattern>
            <linearGradient id="ink" x1="0%" x2="100%" y1="100%" y2="0%">
              <stop stop-color="#ef8a91" />
              <stop offset=".5" stop-color="#ffb568" />
              <stop offset="1" stop-color="#fde4a1" />
            </linearGradient>
          </defs>
          <rect x="-28" y="-18" width="56" height="39" fill="url(#paper)" />
          <g transform="scale(1 -1)" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <polyline :points="paths[3]" stroke="#ffe1b34a" stroke-width=".18" stroke-dasharray=".16 .6" />
            <polyline :points="paths[part]" stroke="#eeb89c70" stroke-width=".23" />
            <polyline :points="trail" stroke="url(#ink)" stroke-width=".45" />
            <g v-for="([x, y], i) in chain.slice(0, -1)" :key="i">
              <circle
                :cx="x"
                :cy="y"
                :r="Math.abs(arms[i][1])"
                stroke="#6fded1"
                :stroke-opacity="i === 0 ? 0.46 : 0.77"
                stroke-width=".108"
              />
              <line
                :x1="x"
                :y1="y"
                :x2="chain[i + 1][0]"
                :y2="chain[i + 1][1]"
                stroke="#94f1dc"
                stroke-width=".18"
              />
              <circle :cx="x" :cy="y" :r="i === 0 ? 0.4 : 0.25" fill="#bff9ed" />
            </g>
            <circle :cx="tip[0]" :cy="tip[1]" r="1.32" fill="#ffbd6455" />
            <circle class="pen" :cx="tip[0]" :cy="tip[1]" r=".55" fill="#ffedb5" />
          </g>
        </svg>
        <div class="sequence">
          <button class="play" @click="motion = !motion" :aria-label="t(motion ? 'learn.pause' : 'learn.play')">
            {{ motion ? 'Ⅱ' : '▶' }}
          </button>
          <button
            v-for="(n, i) in counts"
            :key="n"
            class="phase"
            :aria-pressed="i === part"
            :aria-label="names[i][lang]"
            @click="part = i"
          >
            <svg viewBox="-20 -17 40 38">
              <polyline
                :points="paths[i]"
                transform="scale(1 -1)"
                fill="none"
                stroke="currentColor"
                stroke-width="1.9"
              />
            </svg>
            {{ n }}
          </button>
        </div>
      </figure>
    </div>
    <div v-if="full" class="formula">
      <div class="spins">
        {{ speed[lang] }}
        <span v-for="([turns], i) of arms.slice(0, count)" :key="i"
          >{{ turns < 0 ? '↻' : '↺' }} {{ Math.abs(turns) }}</span
        >
      </div>
      <button @click="emit('insert', expressions[part])">{{ t('learn.open') }} →</button>
      <a :href="hrefFor('#course/waves/fourier')">{{ t('learn.next') }} →</a>
    </div>
  </article>
</template>

<style scoped>
.fourier-story {
  padding: 2rem 0;
}
.full {
  min-height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.composition {
  display: grid;
  grid-template-columns: 39fr 56fr;
  gap: 5%;
  align-items: center;
}
.top,
.formula,
.links,
.spins,
.sequence,
.phase {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}
.top,
.formula {
  color: var(--chalk-dim);
  font-size: 0.94rem;
}
.top span,
.spins {
  margin-right: auto;
}
.formula {
  padding-top: 1.2rem;
  border-top: 1px solid var(--rule);
}
.formula button,
.freehand,
.top button {
  color: var(--amber);
}
.spins {
  gap: 0.55rem;
}
.spins span {
  color: #7de1cb;
  font: 0.9rem var(--font-mono);
}
a,
button {
  text-decoration: none;
  color: inherit;
  cursor: pointer;
  font: inherit;
  border: 0;
  background: none;
  padding: 0;
}
button:hover,
a:hover {
  color: var(--amber);
}
.kicker {
  font: 500 0.82rem var(--font-mono);
  color: #8ce2c7;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  margin: 0 0 1rem;
}
h1 {
  font: 600 clamp(2.7rem, 5.35vw, 4.9rem)/1 var(--font-serif);
  margin: 0;
  letter-spacing: -0.046em;
  text-wrap: balance;
}
.full h1 {
  font-size: clamp(2.8rem, 4.4vw, 5rem);
}
h2 {
  font: 500 1.7rem var(--font-serif);
  color: var(--amber);
  margin: 1.7rem 0 0.25rem;
}
.lead {
  font-size: clamp(1rem, 1.3vw, 1.18rem);
  line-height: 1.65;
  color: var(--chalk-dim);
  margin: 0.7rem 0 1.75rem;
  max-width: 43ch;
}
.links {
  font-size: 0.94rem;
}
.primary {
  background: var(--amber);
  padding: 0.85rem 1.35rem;
  border-radius: 0.6rem;
  color: var(--slate);
  font-weight: 600;
}
.primary:hover {
  background: #f7cb78;
  color: var(--slate);
}
figure {
  position: relative;
  margin: 0;
  border-radius: 1.1rem;
  background: radial-gradient(ellipse at 50% 45%, #16473d, transparent 77%), #10241f;
  overflow: hidden;
}
figure > svg {
  width: 100%;
  height: min(45vh, 405px);
  display: block;
  touch-action: none;
  cursor: crosshair;
}
.full figure > svg {
  height: min(59vh, 650px);
}
.sequence {
  gap: clamp(0.3rem, 1vw, 1.3rem);
  justify-content: center;
  padding: 0.6rem 0.35rem;
  background: #ffffff05;
  flex-wrap: nowrap;
}
.play {
  border-radius: 50%;
  width: 36px;
  height: 36px;
  background: var(--amber);
  color: var(--slate);
  font-weight: bold;
}
.play:hover {
  color: #000;
  background: var(--chalk);
}
.phase {
  gap: 0.55rem;
  flex-wrap: nowrap;
  padding: 0.28rem 0.85rem;
  border-radius: 8px;
  color: var(--chalk-dim);
  font: 500 1rem var(--font-mono);
  border: 1px solid transparent;
}
.phase svg {
  width: 32px;
}
.phase[aria-pressed='true'] {
  border-color: #efb35880;
  background: #ebb75717;
  color: var(--amber);
}
@media (max-width: 900px) {
  .phase {
    padding: 0.2rem 0.4rem;
    gap: 0.25rem;
  }
  .phase svg {
    width: 24px;
  }
}
@media (max-width: 740px) {
  .fourier-story {
    padding: 1.4rem 0;
  }
  .composition {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  .full .composition {
    margin: 1.5rem 0;
  }
  h1,
  .full h1 {
    font-size: clamp(2rem, 8vw, 3rem);
  }
  h2 {
    margin: 0.9rem 0 0;
    font-size: 1.25rem;
  }
  .lead {
    margin: 0.55rem 0 0.9rem;
    line-height: 1.45;
  }
  figure > svg,
  .full figure > svg {
    height: min(66vw, 360px);
  }
  .kicker {
    margin-bottom: 0.6rem;
  }
  .formula {
    font-size: 0.88rem;
  }
}
</style>

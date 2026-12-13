<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { text } from '../../courseTypes'
import type { Lang } from '../../i18n'
import type { Point } from '../../scene'

const emit = defineEmits<{ close: []; insert: [expr: string]; run: [expr: string] }>()
const { t, locale } = useI18n({ useScope: 'global' })
const lang = computed(() => locale.value as Lang)
const dialog = ref<HTMLDialogElement>()
const input = ref('')
const selected = ref(0)
const pad = ref<SVGSVGElement>()
const paths = ref<Point[]>([])
const draw = text(
  'Draw one continuous outline here. The last point connects back to the first.',
  'Dessinez un contour ici, sans lever le doigt. Le dernier point rejoint le premier.',
  'ここに一筆で輪郭を描いてください。終点は始点につながります。',
)
const edit = text('Edit in notebook', 'Modifier dans le carnet', 'ノートで編集')
const title = text('What would you like to explore?', 'Que voulez-vous explorer ?', '何を探究しますか？')
const ideas = [
  {
    name: text('Draw with circles', 'Dessiner avec des cercles', '円で絵を描く'),
    icon: '◌',
    hint: text(
      'Can circles trace a heart? Try the example or draw your own shape. Play the result and add frequencies to see the details appear.',
      'Des cercles peuvent-ils tracer un cœur ? Essayez cet exemple ou dessinez une forme. Lancez la lecture et ajoutez des fréquences pour voir apparaître les détails.',
      '円でハートを描けるでしょうか。例を試すか自分で形を描き、再生して周波数を増やし、細部が現れる様子を見ましょう。',
    ),
  },
  {
    name: text('A particle in a current', 'Une particule dans un courant', '流れの中の粒子'),
    icon: '↗',
    hint: text(
      'Tap a starting point. Does the particle loop, drift away or spiral toward the center? Change the drag a to reverse the flow.',
      'Touchez un point de départ. La particule tourne-t-elle en boucle, s’éloigne-t-elle ou se rapproche-t-elle du centre ? Modifiez le frottement a.',
      '出発点に触れてみましょう。粒子は周回、発散、中心へ収束のどれでしょうか。抵抗 a を変えてみましょう。',
    ),
    expr: 'Manipulate[VectorPlot[{-y-a*x,x-a*y},{x,-4,4},{y,-3,3}],{a,0.2,-1,1,0.05}]',
  },
  {
    name: text('Cross a saddle', 'Franchir un col', '鞍点を越える'),
    icon: '≋',
    hint: text(
      'Trace a route without climbing. Touch the pass between the two valleys and watch two loops merge.',
      'Suivez un chemin sans monter. Touchez le col entre les deux vallées et observez la fusion des deux boucles.',
      '高さを変えずに進む道を探します。谷の間の峠に触れ、二つの輪がつながる様子を見ましょう。',
    ),
    expr: 'ContourPlot[(x^2-1)^2 + 2*y^2,{x,-1.6,1.6},{y,-1,1}]',
  },
  {
    name: text('Two pendulums', 'Deux pendules', '2 つの振り子'),
    icon: '∞',
    hint: text(
      'Let two oscillations steer one pen. Which frequency ratios make the pen return to the start?',
      'Deux oscillations guident un stylo. Quels rapports de fréquences le ramènent au départ ?',
      '二つの振動がペンを動かします。どの周波数比で出発点に戻るでしょうか。',
    ),
    expr: 'Manipulate[ParametricPlot[{Sin[a*t],Sin[b*t+Pi/4]},{t,0,2*Pi}],{a,3,1,9,1},{b,2,1,9,1}]',
  },
  {
    name: text('Build a flower', 'Construire une fleur', '花をつくる'),
    icon: '✳',
    hint: text(
      'The radius grows and shrinks as you turn. Predict the number of petals for even and odd values of k.',
      'Le rayon change au fil du tour. Prévoyez le nombre de pétales pour les valeurs paires et impaires de k.',
      '回転につれて半径が変わります。k が偶数と奇数のときの花びらの数を予想しましょう。',
    ),
    expr: 'Manipulate[PolarPlot[Cos[k*t],{t,0,2*Pi}],{k,5,1,12,1}]',
  },
  {
    name: text('Shear a shape', 'Cisailler une forme', '図形をせん断する'),
    icon: '△',
    hint: text(
      'Slide the top edge without changing the area. Edit the vertices, arrows and labels to make your own diagram.',
      'Déplacez le haut sans modifier l’aire. Changez les sommets, les flèches et les légendes pour créer votre figure.',
      '面積を保ちながら上辺を動かします。頂点、矢印、ラベルを編集して独自の図を作れます。',
    ),
    expr: 'Manipulate[Graphics[{Polygon[{{0,0},{2,0},{2+a,2},{a,2}}],Arrow[{{0,0},{a,2}}],Point[{a,2}],Text["A",{a,2.3}]},{x,-3,5},{y,-1,3}],{a,1,-2,2,0.1}]',
  },
  {
    name: text('Ripple tank', 'Ondes à la surface', '水面の波'),
    icon: '◎',
    hint: text(
      'Rotate the surface and change the wavelength. Where do the ridges appear?',
      'Faites pivoter la surface et modifiez la longueur d’onde. Où apparaissent les crêtes ?',
      '曲面を回転して波長を変えます。波の山はどこに現れますか。',
    ),
    expr: 'Manipulate[Plot3D[Cos[k*Sqrt[x^2+y^2]]/(1+x^2+y^2),{x,-3,3},{y,-3,3}],{k,5,1,10,0.1}]',
  },
]
const heart = Array.from({ length: 96 }, (_, i): Point => {
  const a = (i * Math.PI) / 48
  return [
    160 + 105 * Math.sin(a) ** 3,
    80 - 6 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)),
  ]
})

function choose(i: number) {
  selected.value = i
  input.value = ideas[i].expr ?? ''
}
function pointer(e: PointerEvent) {
  const el = pad.value!
  if (e.type === 'pointerdown') {
    el.setPointerCapture(e.pointerId)
    paths.value = []
  }
  if (!el.hasPointerCapture(e.pointerId)) return
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(el.getScreenCTM()!.inverse())
  const last = paths.value[paths.value.length - 1]
  if (!last || Math.hypot(last[0] - p.x, last[1] - p.y) > 1) paths.value.push([p.x, p.y])
}
// Equal arc-length spacing prevents the speed of someone's hand changing
// the frequency content. Omit the last sample of the periodic signal.
function sketch() {
  const points = paths.value.length ? paths.value : heart
  if (points.length < 3) return ''
  const loop = [...points, points[0]],
    lengths = [0]
  for (let i = 1; i < loop.length; i++) {
    lengths.push(lengths[i - 1] + Math.hypot(loop[i][0] - loop[i - 1][0], loop[i][1] - loop[i - 1][1]))
  }
  let j = 1
  const samples = Array.from({ length: 96 }, (_, i) => {
    const distance = (i * lengths[lengths.length - 1]) / 96
    while (lengths[j] < distance) j++
    const t = (distance - lengths[j - 1]) / (lengths[j] - lengths[j - 1])
    const point = loop[j].map((x, k) => Math.round(t * x + (1 - t) * loop[j - 1][k]))
    return '{' + (point[0] - 160) + ',' + (100 - point[1]) + '}'
  })
  return 'FourierDrawing[{' + samples.join(',') + '}]'
}
const expr = computed(() => (selected.value === 0 ? sketch() : input.value.trim()))
onMounted(() => dialog.value?.showModal())
</script>

<template>
  <dialog ref="dialog" class="studio" @cancel.prevent="emit('close')" :aria-label="t('visual.open')">
    <header>
      <h2>{{ title[lang] }}</h2>
      <button @click="emit('close')" :aria-label="t('visual.close')">×</button>
    </header>
    <div class="choices">
      <nav>
        <button v-for="(idea, i) of ideas" :key="i" :aria-pressed="selected === i" @click="choose(i)">
          <span>{{ idea.icon }}</span
          >{{ idea.name[lang] }}
        </button>
      </nav>
      <section>
        <h3>{{ ideas[selected].name[lang] }}</h3>
        <p>{{ ideas[selected].hint[lang] }}</p>
        <template v-if="selected === 0">
          <svg
            ref="pad"
            viewBox="0 0 320 200"
            aria-label="FourierDrawing"
            @pointerdown="pointer"
            @pointermove="pointer"
          >
            <polyline
              :points="(paths.length ? paths : heart).join(' ')"
              stroke="#65dfc9"
              fill="none"
              stroke-width="2.4"
              stroke-linecap="round"
            />
          </svg>
          <small>{{ draw[lang] }}</small>
          <button class="reset" @click="paths = []">{{ t('learn.reset') }}</button>
        </template>
        <textarea v-else v-model="input" :aria-label="t('visual.open')" spellcheck="false" rows="6" />
      </section>
    </div>
    <footer>
      <button :disabled="!expr" @click="emit('insert', expr)">{{ edit[lang] }}</button>
      <button class="run" :disabled="!expr" @click="emit('run', expr)">{{ t('learn.run') }} →</button>
    </footer>
  </dialog>
</template>

<style scoped>
.studio {
  color: var(--chalk);
  background: var(--slate);
  border: 1px solid #3b5149;
  border-radius: 20px;
  width: min(830px, 96vw);
  max-height: 94dvh;
  padding: 1.7rem;
}
.studio::backdrop {
  background: #000a;
  backdrop-filter: blur(4px);
}
header,
footer {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}
header {
  justify-content: space-between;
}
header button {
  font-size: 1.6rem;
}
footer {
  justify-content: flex-end;
  margin-top: 1.4rem;
}
h2,
h3 {
  font: 600 2rem/1.15 var(--font-serif);
  margin: 0;
  letter-spacing: -0.025em;
}
h3 {
  font-size: 1.5rem;
  color: var(--amber);
}
p,
small {
  color: var(--chalk-dim);
  line-height: 1.55;
}
button:not(.run) {
  border: 0;
  background: none;
  color: var(--chalk);
  cursor: pointer;
}
button:hover:not(.run) {
  color: var(--amber);
}
button:disabled {
  opacity: 0.6;
}
.choices {
  display: grid;
  grid-template-columns: 32% minmax(0, 1fr);
  gap: 1.7rem;
  margin-top: 1.4rem;
}
nav {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
nav button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-align: left;
  font: 0.94rem var(--font-sans);
  padding: 0.7rem;
  border-radius: 9px;
}
nav span {
  color: #65dfc9;
  font-size: 1.3rem;
  width: 1.4rem;
}
nav button[aria-pressed='true'] {
  background: var(--slate-hi);
}
textarea,
svg {
  display: block;
  width: 100%;
  background: #132721;
  border: 1px solid #365249;
  border-radius: 12px;
  color: var(--chalk);
}
textarea {
  font: 0.94rem/1.5 var(--font-mono);
  padding: 0.7rem;
  resize: vertical;
}
svg {
  cursor: crosshair;
  touch-action: none;
  background-image: radial-gradient(#56716566 1px, transparent 1px);
  background-size: 18px 18px;
  margin: 0.8rem 0;
}
.reset {
  text-decoration: underline;
}
@media (max-width: 640px) {
  .studio {
    padding: 1rem;
  }
  .choices {
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
  }
  nav {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
  nav button {
    padding: 0.3rem;
    font-size: 0.8rem;
  }
  h2 {
    font-size: 1.45rem;
  }
}
</style>

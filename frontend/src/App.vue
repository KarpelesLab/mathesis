<script setup lang="ts">
import { computed, defineAsyncComponent, nextTick, onBeforeUnmount, onMounted, ref, shallowReactive, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { heart } from './drawing'
import { currentRoute, follow, navigate, presentations } from './routes'
import type { Lang } from './i18n'
import Courses from './components/learn/Courses.vue'
import type { View } from './scene'
import SolveBuilder from './components/SolveBuilder.vue'
import DocsPanel from './components/DocsPanel.vue'
import LangSwitch from './components/LangSwitch.vue'
import {
  cancelCurrent,
  CancelledError,
  engineVersion,
  evaluateInput,
  type EvalResult,
} from './engine'
import {
  notebookShareUrl,
  parseShareUrl,
  shareLink,
  singleShareUrl,
  type ShareOutcome,
} from './share'

// The course catalogue needs neither CodeMirror nor KaTeX. Load them
// independently when the notebook or its first typeset result is shown.
const Studio = defineAsyncComponent(() => import('./components/visual/Studio.vue'))
const Visual = defineAsyncComponent(() => import('./components/visual/Visual.vue'))
const Editor = defineAsyncComponent(() => import('./components/Editor.vue'))
const MathOutput = defineAsyncComponent(() => import('./components/MathOutput.vue'))
const Solutions = defineAsyncComponent(() => import('./components/Solutions.vue'))

interface Entry {
  n: number
  view: View
  input: string
  /** null while the computation is in flight. */
  result: EvalResult | null
  pending: boolean
  /** Set once a computation has been running long enough to warrant a notice. */
  slow?: boolean
}

/** How long a computation runs before we surface the "taking a while" notice. */
const SLOW_NOTICE_MS = 5000

const { t, locale } = useI18n({ useScope: 'global' })

// Graphics payloads can contain thousands of points. Replace results and views
// as a whole, without recursively proxying each point and formula.
const entries = shallowReactive<Entry[]>([])
const counter = ref(0)
const version = ref('')
const busy = ref(false)
// Keep the notebook mounted after the first visit so its draft and worker session live on.
const initialHash = location.hash
const shared = parseShareUrl()
const route = ref(currentRoute())
const query = ref(location.search)
const notebook = computed(() => route.value === '#notebook' || /^#(n|c)=/.test(route.value))
const openedNotebook = ref(notebook.value)
const reference = computed(() => route.value === '#docs' || route.value.startsWith('#docs/'))
const learning = computed(() => !notebook.value && !reference.value)

function changeRoute() {
  // Pasting another shared URL on this same document only changes the hash.
  // Replay it in a fresh worker, just as opening it in a new tab would.
  if (location.hash !== initialHash && /^#(n|c)=/.test(location.hash) && parseShareUrl()) {
    location.reload()
    return
  }
  route.value = currentRoute()
  query.value = location.search
}

function openLink(event: MouseEvent) {
  if (follow(event)) changeRoute()
}

watch([route, locale], () => {
  const item = presentations.find(p => '#' + p.path.slice(0, -1) === route.value)
  const title = (route.value === heart.route ? heart : item?.lesson ?? item?.course)?.title[locale.value as Lang] ?? t(notebook.value ? 'learn.notebook' : reference.value ? 'learn.reference' : 'learn.courses')
  document.title = title + ' · Mathesis'
}, { immediate: true })

watch(notebook, async (visible) => {
  if (!visible) return
  openedNotebook.value = true
  await nextTick()
  editor.value?.focus()
})
const showBuilder = ref(false)
const studio = ref(false)
const editor = ref<InstanceType<typeof Editor> | null>(null)
const scroller = ref<HTMLElement | null>(null)
const toast = ref('')

// Index into `entries` while browsing input history with the arrow keys;
// entries.length means "at the live prompt".
const historyPos = ref(0)

let toastTimer: ReturnType<typeof setTimeout> | undefined

const examples = [
  '2^128',
  '1/3 + 1/3 + 1/3',
  'Factor[360]',
  'N[Pi, 50]',
  'Plot[Sin[x], {x, 0, 2*Pi}]',
  '(1 + I)^2',
  'Sqrt[-4]',
  'Det[{{1, 2}, {3, 4}}]',
  'PowerMod[7, 100, 13]',
  'Fibonacci[100]',
  'Solve[x + y == 4 && x >= 0 && y >= 0, {x, y}]',
  'LatticeReduce[{{1, 1, 1}, {-1, 0, 2}, {3, 5, 6}}]',
  'ShortestVector[{{3, 1}, {2, 2}}]',
]

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', changeRoute)
  window.removeEventListener('popstate', changeRoute)
  clearTimeout(toastTimer)
})

onMounted(() => {
  window.addEventListener('hashchange', changeRoute)
  window.addEventListener('popstate', changeRoute)
})

// Only download and initialize the WASM engine when entering a notebook.
watch(openedNotebook, async (opened) => {
  if (!opened) return
  try {
    version.value = await engineVersion()
  } catch {
    version.value = ''
  }
  // Replay a shared computation/notebook if the URL carries one.
  if (shared?.single) {
    await run(shared.single, shared.views?.[0])
  } else if (shared?.notebook) {
    for (const [i, input] of shared.notebook.entries()) await run(input, shared.views?.[i])
  }
}, { immediate: true })

// A result whose plain text is this long or longer is not fed to KaTeX — the
// DOM/typesetting cost of a multi-thousand-digit number would itself freeze the
// page. We show it as truncated monospace text instead.
const HUGE_OUTPUT = 4000

async function scrollToBottom() {
  await nextTick()
  scroller.value?.scrollTo({ top: scroller.value.scrollHeight, behavior: 'smooth' })
}

async function run(input: string, view: View = {}) {
  if (busy.value) return
  busy.value = true

  // Show the input immediately as a pending cell, before we start computing,
  // so a long-running calculation is visible (and stoppable) as it runs.
  counter.value += 1
  const n = counter.value
  entries.push(shallowReactive<Entry>({ n, input, view, result: null, pending: true }))
  historyPos.value = entries.length
  await scrollToBottom()

  // Resolve the cell by its stable id, not its index — it may have been deleted
  // (or reordered) while the computation was in flight.
  const settle = (result: EvalResult) => {
    const cell = entries.find((e) => e.n === n)
    if (cell) {
      cell.result = result
      cell.pending = false
    }
  }

  // No wall-clock limit — a long computation runs until it finishes or the user
  // stops it. After a few seconds we surface a notice pointing at Stop.
  const slowTimer = setTimeout(() => {
    const cell = entries.find((e) => e.n === n)
    if (cell?.pending) cell.slow = true
  }, SLOW_NOTICE_MS)

  try {
    settle(await evaluateInput(input))
  } catch (e) {
    const error = e instanceof CancelledError ? 'computation cancelled' : `engine error: ${String(e)}`
    settle({ ok: false, error })
  } finally {
    clearTimeout(slowTimer)
    busy.value = false
    await scrollToBottom()
  }
}

function stop() {
  cancelCurrent()
}

function deleteCell(entry: Entry) {
  const i = entries.findIndex((e) => e.n === entry.n)
  if (i >= 0) entries.splice(i, 1)
}

function isHuge(r: EvalResult | null): boolean {
  return Boolean(r && r.ok && r.text && r.text.length >= HUGE_OUTPUT)
}

function preview(text: string): string {
  return text.length > 2000 ? `${text.slice(0, 2000)}…` : text
}

function browseHistory(dir: -1 | 1) {
  if (entries.length === 0) return
  let pos = historyPos.value + dir
  pos = Math.max(0, Math.min(entries.length, pos))
  historyPos.value = pos
  const text = pos === entries.length ? '' : entries[pos].input
  editor.value?.setText(text)
}

// A lesson can open the notebook before the editor has finished loading.
let pendingInput: string | undefined
function useExample(input: string) {
  if (editor.value) editor.value.setText(input)
  else pendingInput = input
}

watch(editor, (mounted) => {
  if (mounted && pendingInput !== undefined) {
    mounted.setText(pendingInput)
    pendingInput = undefined
  }
}, { flush: 'post' })

function flash(outcome: ShareOutcome) {
  const key: Record<ShareOutcome, string> = {
    shared: 'toast.shared',
    copied: 'toast.copied',
    cancelled: '',
    failed: 'toast.failed',
  }
  if (!key[outcome]) return
  toast.value = t(key[outcome])
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2400)
}

function insertExample(ex: string) {
  navigate('#notebook')
  changeRoute()
  useExample(ex)
}

function studioResult(expr: string, execute = false) {
  studio.value = false
  if (!execute) return insertExample(expr)
  if (!notebook.value) {
    navigate('#notebook')
    changeRoute()
  }
  if (busy.value) useExample(expr)
  else void run(expr)
}

function onBuilderInsert(expr: string) {
  useExample(expr)
  showBuilder.value = false
}

async function shareCell(entry: Entry) {
  const url = singleShareUrl(entry.input, entry.view)
  const preview = entry.result?.graphics ? t('visual.open') : entry.result?.ok ? `${entry.input} = ${entry.result.text}` : entry.input
  flash(await shareLink(url, 'Mathesis computation', preview))
}

async function shareNotebook() {
  if (entries.length === 0) return
  const url = notebookShareUrl(entries.map((e) => e.input), entries.map((e) => e.view))
  flash(await shareLink(url, 'Mathesis notebook', `A Mathesis notebook of ${entries.length} computation(s)`))
}
</script>

<template>
  <div class="app" :class="{learning}" @click="openLink">
    <header class="topbar">
      <a class="brand" href="#courses" :title="t('nav.home')">
        <svg viewBox="0 0 32 32" class="mark" aria-hidden="true">
          <circle cx="16" cy="7" r="4.8"/><circle cx="6" cy="24" r="4.8"/><circle cx="26" cy="24" r="4.8"/>
        </svg>
        <span class="wordmark">Mathesis</span>
      </a>
      <nav class="sections">
        <a href="#courses" :aria-current="learning ? 'page' : undefined">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6v14"/></svg>
          {{ t('learn.courses') }}
        </a>
        <a href="#notebook" :aria-current="notebook ? 'page' : undefined">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="m7 9 3 3-3 3m6 0h4"/></svg>
          {{ t('learn.notebook') }}
        </a>
        <a href="#docs" :aria-current="reference ? 'page' : undefined">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>
          {{ t('learn.reference') }}
        </a>
      </nav>
      <div class="actions">
        <LangSwitch />
        <a class="repo" href="https://github.com/KarpelesLab/mathesis" target="_blank" rel="noopener" :title="t('nav.source')">GitHub ↗</a>
      </div>
    </header>

    <Courses v-show="learning" :route="route" :search="query" @insert="insertExample" @sketch="studio = true"/>
    <DocsPanel v-if="reference" :route="route" @insert="insertExample"/>

    <div v-if="openedNotebook" v-show="notebook" class="notebook">
      <div class="tools">
        <a class="repo" href="#notebook" target="_blank" rel="noopener">{{ t('learn.fresh') }} ＋</a>
        <button class="repo visualize" :disabled="busy" @click="studio = true">{{ t('visual.open') }}</button>
        <button class="repo" @click="showBuilder = true">{{ t('builder.open') }}</button>
        <button
          class="share-nb"
          :disabled="entries.length === 0"
          :title="t('nav.share')"
          @click="shareNotebook"
        >
          <svg viewBox="0 0 24 24" class="ico" aria-hidden="true">
            <path
              d="M18 8a3 3 0 1 0-2.83-4H15a3 3 0 0 0 .12 3.36L8.9 10.7a3 3 0 1 0 0 2.6l6.22 3.34A3 3 0 1 0 18 16a3 3 0 0 0-1.9.68L9.88 13.3a3 3 0 0 0 0-2.6l6.22-3.38A3 3 0 0 0 18 8Z"
            />
          </svg>
          {{ t('nav.share') }}
        </button>
      </div>
    <main ref="scroller" class="scroll">
      <section v-if="entries.length === 0" class="hero">
        <p class="eyebrow">{{ t('hero.eyebrow') }}</p>
        <div class="hero-demo">
          <div class="hero-expr">2<sup>128</sup></div>
          <p class="hero-approx">
            <span class="approx-label">{{ t('hero.approx') }}</span>3.4028 × 10³⁸
          </p>
          <p class="hero-exact">
            <span class="tf">∴</span>
            <span class="hero-num">340282366920938463463374607431768211456</span>
          </p>
        </div>
        <p class="hero-cap">
          <i18n-t keypath="hero.caption">
            <template #enter><kbd>Enter</kbd></template>
          </i18n-t>
        </p>
        <div class="examples">
          <button v-for="ex in examples" :key="ex" class="chip" @click="useExample(ex)">
            {{ ex }}
          </button>
        </div>
      </section>

      <ol class="cells">
        <li v-for="entry in entries" :key="entry.n" class="cell">
          <div class="cell-actions">
            <button class="cell-btn" :title="t('nav.shareLine')" @click="shareCell(entry)">
              <svg viewBox="0 0 24 24" class="ico" aria-hidden="true">
                <path
                  d="M18 8a3 3 0 1 0-2.83-4H15a3 3 0 0 0 .12 3.36L8.9 10.7a3 3 0 1 0 0 2.6l6.22 3.34A3 3 0 1 0 18 16a3 3 0 0 0-1.9.68L9.88 13.3a3 3 0 0 0 0-2.6l6.22-3.38A3 3 0 0 0 18 8Z"
                />
              </svg>
            </button>
            <button class="cell-btn cell-delete" :title="t('nav.del')" @click="deleteCell(entry)">
              <svg viewBox="0 0 24 24" class="ico" aria-hidden="true">
                <path
                  d="M9 3a1 1 0 0 0-1 1v1H4v2h16V5h-4V4a1 1 0 0 0-1-1H9Zm-3 6 .87 11.14A2 2 0 0 0 8.86 22h6.28a2 2 0 0 0 1.99-1.86L18 9H6Z"
                />
              </svg>
            </button>
          </div>
          <div class="io in">
            <span class="gutter idx">{{ entry.n }}</span>
            <button class="source" :title="t('learn.reuse')" @click="useExample(entry.input)">
              {{ entry.input }}
            </button>
          </div>
          <div class="io out">
            <span class="gutter tf" :title="'Out[' + entry.n + ']'">∴</span>
            <div class="result">
              <span v-if="entry.pending" class="pending">
                <span class="dots" aria-label="computing"><i></i><i></i><i></i></span>
                <span v-if="entry.slow" class="slow-note">{{ t('composer.slow') }}</span>
                <button class="stop-inline" :title="t('composer.stop')" @click="stop">
                  {{ t('composer.stop') }}
                </button>
              </span>
              <template v-else-if="entry.result">
                <Visual v-if="entry.result.graphics" :data="entry.result.graphics" v-model="entry.view"
                  :visible="notebook" @share="shareCell(entry)" />
                <Solutions v-else-if="entry.result.solutions" :data="entry.result.solutions" />
                <div v-else-if="isHuge(entry.result)" class="huge">
                  <code>{{ preview(entry.result.text!) }}</code>
                  <span class="huge-note">{{ entry.result.text!.length.toLocaleString() }} characters — truncated for display</span>
                </div>
                <pre v-else-if="entry.result.plain" class="plain-out">{{ entry.result.text }}</pre>
                <template v-else>
                  <MathOutput
                    v-if="entry.result.ok && entry.result.tex"
                    :tex="entry.result.tex"
                  />
                  <div v-else class="error">{{ entry.result.error }}</div>
                  <div v-if="entry.result.approx" class="approx">≈ {{ entry.result.approx }}</div>
                  <div v-if="entry.result.note" class="result-note">
                    {{ t('notes.' + entry.result.note) }}
                  </div>
                </template>
              </template>
            </div>
          </div>
        </li>
      </ol>
    </main>

    <footer class="composer">
      <div class="composer-inner">
        <span class="gutter tf live" :title="'In[' + (counter + 1) + ']'">∴</span>
        <Editor
          ref="editor"
          :busy="busy"
          :placeholder="t('composer.placeholder')"
          @submit="run"
          @history="browseHistory"
          @open-builder="showBuilder = true"
        />
        <button class="run" :disabled="!busy && !editor" @click="busy ? stop() : editor?.submit()">
          {{ busy ? t('composer.stop') : t('learn.run') + ' ↵' }}
        </button>
      </div>
      <div class="shortcuts">
        <span><kbd>Shift + Enter</kbd> {{ t('learn.shortcut') }}</span>
        <a href="#docs">{{ t('learn.jump') }} →</a>
        <span v-if="version">{{ t('version') }} v{{ version }}</span>
      </div>
    </footer>
    </div>

    <transition name="toast">
      <div v-if="toast" class="toast">{{ toast }}</div>
    </transition>

    <Studio v-if="studio" @close="studio = false" @insert="studioResult" @run="studioResult($event,true)" />
    <SolveBuilder v-if="showBuilder" @insert="onBuilderInsert" @close="showBuilder = false" />

  </div>
</template>

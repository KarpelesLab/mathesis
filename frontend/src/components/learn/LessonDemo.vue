<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Lesson } from '../../courses'
import type { Lang } from '../../i18n'
import LessonGraph from './LessonGraph.vue'

const props = defineProps<{ lesson: Lesson }>()
const value = defineModel<number>({ required: true })
const { locale, t } = useI18n({ useScope: 'global' })
const lang = computed(() => locale.value as Lang)
const playing = ref(false)
let timer: number | undefined

function pause() {
  window.clearInterval(timer)
  playing.value = false
}

function play() {
  if (playing.value) return pause()
  playing.value = true
  timer = window.setInterval(() => {
    value.value = (value.value + 1) % 360
  }, 30)
}
onBeforeUnmount(pause)
defineExpose({ pause })
</script>

<template>
  <div class="lab">
    <div class="readout">
      <output for="parameter" aria-live="off">{{ lesson.readout(value) }}</output>
      <button :aria-label="t('learn.reset')" :title="t('learn.reset')" @click="pause(); value = lesson.initial">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4v6h6M4 10a8 8 0 1 1 .8 6"/></svg>
      </button>
    </div>
    <LessonGraph :id="lesson.id" :label="lesson.title[lang] + ' · ' + lesson.readout(value)" :value="value" @angle="pause(); value = $event"/>
    <div class="lab-controls">
      <button v-if="lesson.id === 'sine'" class="play" @click="play" :aria-label="t(playing ? 'learn.pause' : 'learn.play')">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path v-if="playing" d="M8 5v14M16 5v14" stroke-width="4"/>
          <path v-else d="M7 5v14l12-7Z" fill="currentColor"/>
        </svg>
      </button>
      <label for="parameter">{{ lesson.control[lang] }}</label>
      <input id="parameter" type="range" v-model.number="value" :min="lesson.min" :max="lesson.max"
        :step="lesson.step ?? 1" :aria-valuetext="value + (lesson.unit || '')" @pointerdown="pause" @keydown="pause"/>
      <output for="parameter" aria-live="off">{{ value }}{{ lesson.unit }}</output>
    </div>
  </div>
</template>

<style scoped>
.lab {
  min-width: 0;
  background: radial-gradient(ellipse at 50% 40%, #1b342c, transparent 78%), var(--slate-raised);
  border-radius: 18px;
  border: 1px solid #30463e;
  overflow: hidden;
}
.readout, .lab-controls { display: flex; align-items: center; gap: 1rem; padding: .85rem 1.4rem }
.readout { justify-content: space-between; color: var(--course); padding-bottom: 0 }
output { font: 500 1rem var(--font-mono); white-space: nowrap }
button {
  border: 0;
  border-radius: 50%;
  height: 36px;
  width: 36px;
  flex: none;
  display: grid;
  place-items: center;
  color: var(--chalk-dim);
  background: transparent;
  cursor: pointer;
}
button:hover { background: #ffffff14 }
button svg { width: 20px; stroke: currentColor; stroke-width: 2; fill: none; stroke-linejoin: round; stroke-linecap: round }
.play { color: var(--slate); background: var(--amber) }
.play:hover { background: var(--chalk) }
.lab-controls { color: var(--chalk-dim); font-size: .92rem; border-top: 1px solid #ffffff12 }
.lab-controls output { color: var(--amber); text-align: right; min-width: 4ch }
input { accent-color: var(--amber); flex: 1; min-width: 55px; height: 32px; cursor: pointer; margin: 0 }
@media (max-width: 560px) {
  .readout, .lab-controls { padding: .7rem .9rem; gap: .5rem; font-size: .84rem }
  .readout { padding-bottom: 0 }
  output { font-size: .85rem }
}
</style>

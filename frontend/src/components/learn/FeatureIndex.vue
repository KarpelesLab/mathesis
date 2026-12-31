<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { courses } from '../../courses'
import { text } from '../../courseTypes'
import { enginePaths, engineVersion } from '../../enginePaths'
import { hrefFor } from '../../routes'
import type { Lang } from '../../i18n'

const { t, locale } = useI18n({ useScope: 'global' })
const lang = computed(() => locale.value as Lang)
const name = ref('integral')
const path = computed(() => enginePaths[name.value])
const course = computed(() => courses.find((c) => c.id === path.value.course))
const further = text('Related courses', 'Cours associés', '関連講座')
const related = computed(() => path.value.related?.map((id) => courses.find((c) => c.id === id)!))
const title = text(
  'Find a course by puremp feature',
  'Trouver un cours par fonctionnalité de puremp',
  'puremp の機能から講座を探す',
)
const scopes = {
  math: text('Notebook', 'Carnet', 'ノート'),
  host: text('Build options', 'Options de compilation', 'ビルドオプション'),
  api: text('Existing API only', 'API existante uniquement', '既存 API のみ'),
}
const note = text(
  'This course explains the idea behind the build option. Notebook examples run in the browser with its own configuration.',
  'Ce cours explique le principe de cette option. Les exemples utilisent la configuration propre au navigateur.',
  'この講座はビルドオプションの考え方を解説します。ノートの例はブラウザー用の設定で動作します。',
)
const noCourse = text(
  'Included in the library. No guided course.',
  'Inclus dans la bibliothèque. Aucun cours guidé.',
  'ライブラリに含まれています。対応する講座はありません。',
)
const levels = ['beginner', 'intermediate', 'advanced']
const groups = Object.entries(scopes).map(([scope, label]) => ({
  label,
  features: Object.keys(enginePaths).filter((f) => enginePaths[f].scope === scope),
}))
</script>
<template>
  <details class="engine-index">
    <summary>
      {{ title[lang] }} <span>v{{ engineVersion }}</span>
    </summary>
    <div class="engine-pick">
      <select v-model="name" :aria-label="title[lang]">
        <optgroup v-for="group in groups" :key="group.label.en" :label="group.label[lang]">
          <option v-for="feature in group.features" :key="feature" :value="feature">{{ feature }}</option>
        </optgroup>
      </select>
      <a v-if="course" :href="hrefFor('#course/' + course.id)">{{ course.title[lang] }} ↗</a>
      <a class="reference" v-if="path.reference" :href="'#docs/' + path.reference">{{ path.reference }} →</a>
    </div>
    <p v-if="path.scope !== 'math'">{{ (course ? note : noCourse)[lang] }}</p>
    <div v-if="course" class="stages">
      <a
        v-for="(lesson, i) in course.lessons"
        :key="lesson.id"
        :href="hrefFor('#course/' + course.id + '/' + lesson.id)"
      >
        <small>{{ t('learn.' + levels[i]) }}</small>{{ lesson.title[lang] }}</a
      >
    </div>
    <nav v-if="related?.length" class="related" :aria-label="further[lang]">
      <span>{{ further[lang] }}</span>
      <a v-for="item in related" :key="item.id" :href="hrefFor('#course/' + item.id)">{{ item.title[lang] }} ↗</a>
    </nav>
  </details>
</template>
<style scoped>
details {
  margin: -1rem 0 2.25rem;
  color: var(--chalk-dim);
  font-size: 0.95rem;
}
summary {
  cursor: pointer;
  width: fit-content;
}
summary span,
small {
  font: 0.82rem var(--font-mono);
  color: var(--amber);
}
.engine-pick {
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
  margin: 1rem 0;
}
select {
  padding: 0.65rem 1rem;
  border: 1px solid #365066;
  border-radius: 0.5rem;
  background: #0f2030;
  color: #e9f5ff;
  font: 0.95rem var(--font-mono);
  max-width: 100%;
}
a {
  color: var(--chalk);
  text-decoration: none;
}
.engine-pick a,
a:hover,
summary:hover {
  color: #8be5db;
}
.engine-pick .reference {
  font: 0.9rem var(--font-mono);
  color: var(--amber);
}
.stages {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
  gap: 0.9rem;
  margin-top: 0.9rem;
}
.stages a {
  border-inline-start: 2px solid #486070;
  padding: 0.25rem 0.85rem;
}
.related {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  column-gap: 1.15rem;
  row-gap: 0.7rem;
  margin-top: 1.15rem;
  padding-top: 1rem;
  border-top: 1px solid var(--rule);
}
.related span {
  color: var(--amber);
}
small {
  display: block;
  margin-bottom: 0.45rem;
}
</style>

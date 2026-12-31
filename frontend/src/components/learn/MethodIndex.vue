<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { nativeGuide } from '../../nativeGuide'
import { text } from '../../courseTypes'
import type { Lang } from '../../i18n'

const { t, locale } = useI18n({ useScope: 'global' })
const lang = computed(() => locale.value as Lang)
const heading = text(
  'Find the maths behind a Rust method',
  'Les maths derrière une méthode Rust',
  'Rust のメソッドから数学を探す',
)
const hint = text('Search a task or method', 'Rechercher une tâche ou une méthode', '課題やメソッドを検索')
const note = text(
  'These lessons follow the puremp methods guide. Notebook calculations use smaller examples when a method is available only in Rust.',
  'Ces leçons suivent le guide des méthodes de puremp. Le carnet utilise des exemples réduits pour les méthodes disponibles uniquement en Rust.',
  'puremp のメソッドガイドに沿った講座です。Rust 専用メソッドの数学は小さな計算例で説明します。',
)
const search = ref('')
const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return nativeGuide.filter((item) =>
    [item.task, item.title[lang.value], item.course.title[lang.value], ...item.names].some((s) =>
      s.toLowerCase().includes(q),
    ),
  )
})
</script>
<template>
  <details class="method-index">
    <summary>
      {{ heading[lang] }} <span>{{ nativeGuide.length }}</span>
    </summary>
    <p>{{ note[lang] }}</p>
    <input type="search" :aria-label="hint[lang]" :placeholder="hint[lang] + ' · solve_ivp'" v-model="search" />
    <div class="guide scroll" v-if="filtered.length">
      <a v-for="item of filtered" :key="item.task" :href="item.href">
        <strong>{{ lang === 'en' ? item.task : item.course.title[lang] }}</strong>
        <code>{{ item.names.join(' · ') }}</code>
        <span>{{ item.title[lang] }} ↗</span>
      </a>
    </div>
    <p v-else>{{ t('learn.empty') }}</p>
  </details>
</template>
<style scoped>
.method-index {
  margin: -1.5rem 0 2.25rem;
  color: var(--chalk-dim);
  font-size: 0.95rem;
}
summary {
  cursor: pointer;
  width: fit-content;
}
summary span,
code {
  color: var(--amber);
  font: 0.82rem/1.5 var(--font-mono);
  overflow-wrap: anywhere;
}
summary:hover,
a:hover {
  color: #8be5db;
}
input {
  background: #0f2030;
  border: 1px solid #365066;
  color: var(--chalk);
  border-radius: 0.5rem;
  padding: 0.65rem 1rem;
  width: min(100%, 32rem);
  margin: 0 0 1rem;
}
.guide {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 285px), 1fr));
  gap: 1.25rem;
  max-height: 50dvh;
}
a {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  color: var(--chalk);
  text-decoration: none;
  border-inline-start: 2px solid #486070;
  padding: 0.25rem 0.85rem;
  min-width: 0;
}
a:hover {
  border-color: currentColor;
}
a span {
  font-size: 0.85rem;
  color: #8be5db;
}
</style>

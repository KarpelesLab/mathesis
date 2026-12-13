<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { CATEGORIES } from '../docs'
import type { Lang } from '../i18n'

const props = defineProps<{ route: string }>()
const emit = defineEmits<{ insert: [expression: string] }>()
const { t, tm, locale } = useI18n({ useScope: 'global' })

const query = ref('')
const search = ref<HTMLInputElement>()
const body = ref<HTMLElement>()
const lang = computed(() => locale.value as Lang)

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return CATEGORIES
  return CATEGORIES.map((c) => ({
    ...c,
    fns: c.fns.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.syntax.toLowerCase().includes(q) ||
        f.desc[lang.value].toLowerCase().includes(q),
    ),
  })).filter((c) => c.fns.length > 0)
})

const guide = computed(() => tm('guide') as unknown as { h: string; p: string }[])

// A real anchor for every function and category lets users bookmark or link
// directly into the reference, including when loaded from a collapsed search.
watch(() => props.route, async (route) => {
  query.value = ''
  await nextTick()
  if (route === '#docs') {
    search.value?.focus()
    body.value?.scrollTo(0, 0)
  } else {
    document.getElementById(route.slice(1))?.scrollIntoView()
  }
}, { immediate: true })
</script>

<template>
  <main class="docs">
    <div class="docs-search">
      <h2>{{ t('docs.title') }}</h2>
      <input ref="search" v-model="query" type="search" :placeholder="t('docs.search')" :aria-label="t('docs.search')" @input="body?.scrollTo(0,0)"/>
    </div>
    <div class="docs-grid">
      <nav :aria-label="t('docs.title')">
        <a href="#docs" @click="query = ''; body?.scrollTo(0,0)">{{ t('docs.guide') }}</a>
        <a v-for="cat in CATEGORIES" :key="cat.id" :href="'#docs/'+cat.id" @click="query = ''">{{ cat.title[lang] }}</a>
      </nav>
      <div ref="body" class="docs-body">
        <section v-if="!query" class="guide">
          <h3>{{ t('docs.guide') }}</h3>
          <div v-for="(g, i) in guide" :key="i" class="guide-item">
            <h4>{{ g.h }}</h4>
            <p>{{ g.p }}</p>
          </div>
        </section>

        <p v-if="filtered.length === 0" class="docs-empty">{{ t('docs.empty') }}</p>

        <section v-for="cat in filtered" :key="cat.id" class="docs-cat" :id="'docs/'+cat.id"
          :aria-current="route === '#docs/'+cat.id ? 'location' : undefined">
          <h3>{{ cat.title[lang] }}</h3>
          <div v-for="fn in cat.fns" :key="fn.name" :id="'docs/'+fn.name" class="fn"
            :aria-current="route === '#docs/'+fn.name ? 'location' : undefined">
            <a class="fn-syntax" :href="'#docs/'+fn.name">{{ fn.syntax }} <span aria-hidden="true">#</span></a>
            <p class="fn-desc">{{ fn.desc[lang] }}</p>
            <div class="fn-ex">
              <button
                v-for="ex in fn.examples"
                :key="ex"
                class="fn-chip"
                :title="t('learn.open')"
                @click="emit('insert', ex)"
              >
                {{ ex }}
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  </main>
</template>

import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import katex from 'katex'
import { courses } from './src/courses'
import { heart, drawingCourse } from './src/drawing'

const base = '/mathesis/'
const root = 'https://karpeleslab.github.io' + base

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// The static lesson should still explain the notation without JavaScript.
const equation = (tex?: string) =>
  tex ? katex.renderToString(tex, { output: 'mathml', displayMode: true, strict: false }) : ''

// GitHub Pages has no SPA rewrites. Emit real documents, including useful
// metadata for a lesson link before any client-side JavaScript runs.
function lessonPages(): Plugin {
  return {
    name: 'mathesis-lesson-pages',
    enforce: 'post',
    generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (index?.type !== 'asset' || typeof index.source !== 'string') this.error('Missing built index.html')
      const urls = [root]
      const pages = courses.flatMap((course) => [
        {
          path: 'course/' + course.id + '/',
          title: course.title,
          idea: course.subtitle,
          topic: course.title,
          lessons: course.lessons,
        },
        ...course.lessons.map((lesson) => ({
          path: 'course/' + course.id + '/' + lesson.id + '/',
          title: lesson.title,
          idea: lesson.steps[0].body,
          topic: course.title,
          lessons: [lesson],
        })),
      ])
      for (const lesson of [...pages, { ...heart, lessons: drawingCourse.lessons }]) {
        const path = lesson.path
        const url = root + path
        urls.push(url)
        const title = escape(lesson.title.en + ' · Mathesis')
        const description = escape(lesson.idea.en)
        const source = index.source
          .replace(/<title>.*?<\/title>/, () => '<title>' + title + '</title>')
          .replace(
            /((?:name|property)="(?:og:|twitter:)?(title|description)"\s+content=")[^"]*"/g,
            (_, prefix, key) => prefix + (key === 'title' ? title : description) + '"',
          )
          .split('"' + root + '"')
          .join('"' + url + '"')
          .replace(
            /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
            () =>
              '<script type="application/ld+json">' +
              JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'LearningResource',
                url,
                name: lesson.title.en,
                description: lesson.idea.en,
                teaches: lesson.topic.en,
                inLanguage: ['en', 'fr', 'ja'],
                isAccessibleForFree: true,
              }).replace(/</g, '\\u003c') +
              '</script>',
          )
          .replace(
            /<h1[^>]*>[\s\S]*?<\/ul>/,
            () =>
              '<h1>' +
              title +
              '</h1>' +
              lesson.lessons
                .map(
                  ({ title, steps, examples }) =>
                    '<h2>' +
                    escape(title.en) +
                    '</h2>' +
                    steps
                      .map(
                        ({ heading, body, formula, note }) =>
                          '<h3>' +
                          escape(heading.en) +
                          '</h3><p>' +
                          escape(body.en) +
                          '</p>' +
                          equation(formula) +
                          (note ? '<p>' + escape(note.en) + '</p>' : ''),
                      )
                      .join('') +
                    (examples ?? [])
                      .map(
                        (e) =>
                          '<h3>' +
                          escape(e.question.en) +
                          '</h3><p>' +
                          escape(e.explanation.en) +
                          '</p>' +
                          equation(e.formula) +
                          '<code>' +
                          escape(e.expression) +
                          '</code>',
                      )
                      .join(''),
                )
                .join(''),
          )
        this.emitFile({ type: 'asset', fileName: path + 'index.html', source })
      }
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source:
          '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          urls.map((url) => '  <url><loc>' + url + '</loc></url>').join('\n') +
          '\n</urlset>\n',
      })
    },
  }
}

export default defineConfig({ base, plugins: [vue(), lessonPages()] })

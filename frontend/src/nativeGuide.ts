import { courses } from './courses'
import { methodPaths } from './methodPaths'
import methods from './methods.json'
import { hrefFor } from './routes'

// Rust names identify the underlying mathematics. Each destination can
// use a smaller notebook analogue, including a worked question in a chapter.
export const nativeGuide = Object.entries(methods).map(([task, names]) => {
  const [path, query] = methodPaths[task].split('?')
  const [id, chapter] = path.split('/')
  const course = courses.find((c) => c.id === id)!
  const lesson = course.lessons.find((l) => l.id === chapter)!
  const example = query ? lesson.examples![Number(new URLSearchParams(query).get('example')) - 1] : undefined
  const title = example?.question ?? lesson.title
  const href = hrefFor('#course/' + path) + (query ? '?' + query : '')
  return { task, names, course, lesson, title, href }
})

import counting from './counting'
import functions from './functions'
import stats from './stats'
import exact from './exact'
import type { Course } from '../courseTypes'
import type { WorkedExample } from './types'
import arithmetic from './arithmetic'

export const examples: WorkedExample[] = [...counting, ...functions, ...stats, ...exact, ...arithmetic]

export function attachExamples(courses: Course[]) {
  for (const item of examples) {
    const chapter = courses.find((c) => c.id === item.course)?.lessons[item.chapter - 1]
    if (!chapter) throw Error('Missing chapter for ' + item.expression)
    const list = (chapter.examples ??= [])
    list.push(item)
  }
}

// Ignore names inside strings except for the operation selector of RealFunction.
export function operations(expression: string) {
  const names: string[] = []
  for (const token of expression.matchAll(/"[^"]*"|\bRealFunction\[\s*"([a-z0-9_]+)"|\b[A-Za-z]\w*/g)) {
    if (token[1]) names.push('RealFunction', token[1])
    else if (!token[0].startsWith('"')) names.push(token[0])
  }
  return names
}

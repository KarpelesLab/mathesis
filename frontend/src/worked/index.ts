import transforms from './transforms'
import structures from './structures'
import native from './native'
import numerics from './numerics'
import statmethods from './statmethods'
import nativeL from './nativeL'
import matrices from './matrices'
import { CATEGORIES } from '../docs'
import analytic from './analytic'
import counting from './counting'
import functions from './functions'
import stats from './stats'
import exact from './exact'
import type { Course } from '../courseTypes'
import type { WorkedExample } from './types'
import arithmetic from './arithmetic'

// Append new collections to preserve existing ?example= links.
export const examples: WorkedExample[] = [
  ...arithmetic,
  ...exact,
  ...functions,
  ...stats,
  ...counting,
  ...analytic,
  ...matrices,
  ...nativeL,
  ...statmethods,
  ...numerics,
  ...native,
  ...structures,
  ...transforms,
]

export function attachExamples(courses: Course[]) {
  for (const item of examples) {
    const chapter = courses.find((c) => c.id === item.course)?.lessons[item.chapter - 1]
    if (!chapter) throw Error('Missing chapter for ' + item.expression)
    const list = (chapter.examples ??= [])
    list.push(item)
  }
}

const constants = new Set(CATEGORIES.find((c) => c.id === 'constants')!.fns.map((f) => f.name))

// Match complete tokens. A variable named e or a string containing "Sin["
// must not earn credit for a function that the example never calls.
export function operations(expression: string) {
  const names: string[] = []
  for (const token of expression.matchAll(/"(?:\\.|[^"\\])*"|\bRealFunction\[\s*"([a-z0-9_]+)"|\b[A-Za-z]\w*/g)) {
    if (token[1]) names.push('RealFunction', token[1])
    else if (constants.has(token[0]) || expression[token.index + token[0].length] === '[') names.push(token[0])
  }
  return names
}

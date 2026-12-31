import { text as t, type Text } from '../courseTypes'
export { t }

export interface WorkedExample {
  course: string
  chapter: number
  expression: string
  question: Text
  explanation: Text
  formula?: string
}

// Chapter numbers start at one, as displayed in the reader.
export function worked(
  course: string,
  chapter: number,
  expression: string,
  question: Text,
  explanation: Text,
  formula?: string,
): WorkedExample {
  return { course, chapter, expression, question, explanation, formula }
}

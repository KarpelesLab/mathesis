import type { WorkedExample } from './worked/types'
import type { Lang } from './i18n'

export type Text = Record<Lang, string>
export const text = (en: string, fr: string, ja: string): Text => ({ en, fr, ja })

export interface Course {
  id: string
  title: Text
  subtitle: Text
  /** Beginner case studies link to the underlying concept courses. */
  applicationOf?: string[]
  lessons: Lesson[]
}

export interface Lesson {
  id: string
  title: Text
  references: string[]
  expression: string
  steps: Step[]
  examples?: WorkedExample[]
}

export interface Step {
  /** Run the board clock while this step is visible. */
  animated?: boolean
  heading: Text
  body: Text
  formula?: string
  note?: Text
}

export interface BoardProps {
  lesson: string
  step: number
  progress: number
  time: number
  lang: Lang
  reduced: boolean
}

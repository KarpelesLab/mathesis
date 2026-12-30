import type { Lang } from './i18n'

export interface FnDoc {
  name: string
  syntax: string
  examples: string[]
  desc: Record<Lang, string>
}
export interface Category {
  id: string
  title: Record<Lang, string>
  fns: FnDoc[]
}

export const t = (en: string, fr: string, ja: string): Record<Lang, string> => ({ en, fr, ja })

// Derive the lookup key from the signature so the reference, links and
// editor completions all use the same spelling.
export function entry(syntax: string, examples: string[], en: string, fr: string, ja: string): FnDoc {
  return { name: syntax.split('[', 1)[0], syntax, examples, desc: t(en, fr, ja) }
}

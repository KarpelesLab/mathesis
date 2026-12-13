import type { BoardProps } from '../../../courseTypes'

export const clamp = (x: number) => Math.max(0, Math.min(1, x))
export function ease(x: number) {
  const t = clamp(x)
  return t * t * (3 - 2 * t)
}
// As the next paragraph approaches the reading line, draw its geometry
// over what was there. Reach the destination before the paragraph's centre.
export function position(p: BoardProps) {
  return p.step - 1 + (p.reduced ? 1 : ease(p.progress / 0.44))
}
export function reveal(value: number, at: number, span = 1) {
  return ease((value - at) / span)
}

// Data emitted by the Rust evaluator. Functions are selected by a fixed
// vocabulary, and numeric leaves include the values of session constants.
export type Formula = number | string | [string, Formula, Formula?]
export type Point = [number, number]
export interface Axis {
  name: string
  min: number
  max: number
}
export interface Control extends Axis {
  initial: number
  step: number
}
export interface Scene {
  kind: 'scene'
  plot: 'Plot' | 'Plot3D' | 'ParametricPlot' | 'PolarPlot' | 'VectorPlot' | 'ContourPlot' | 'Graphics'
  axes: Axis[]
  controls: Control[]
  formulas: Formula[]
  shapes: { shape: 'Arrow' | 'Point' | 'Text' | 'Line' | 'Polygon' | 'Circle'; label: string; args: Formula[] }[]
}
export interface Drawing {
  kind: 'drawing'
  points: Point[]
  coeffs: Point[]
}

export interface View {
  parameters?: number[]
  probe?: Point
  camera?: [number, number, number]
  detail?: number
  phase?: number
}

export const palette = ['#f9c866', '#56e2cf', '#f48b93', '#a6b9ff', '#ade99a']
export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(v, min))
export const fmt = (v: number) => (Number.isFinite(v) ? String(Number(v.toPrecision(4))) : '—')
export const mix = (axis: Axis, t: number) => axis.min + (axis.max - axis.min) * t

type Sample = (x: number, y: number) => number
const unary: Record<string, (a: number) => number> = {
  Sin: Math.sin,
  Cos: Math.cos,
  Tan: Math.tan,
  ArcSin: Math.asin,
  ArcCos: Math.acos,
  ArcTan: Math.atan,
  Sinh: Math.sinh,
  Cosh: Math.cosh,
  Tanh: Math.tanh,
  Exp: Math.exp,
  Log: Math.log,
  Sqrt: Math.sqrt,
  Abs: Math.abs,
  Floor: Math.floor,
  Ceiling: Math.ceil,
  neg: (x) => -x,
}
const binary: Record<string, (a: number, b: number) => number> = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '*': (a, b) => a * b,
  '/': (a, b) => a / b,
  '^': Math.pow,
}

export function evaluator(scene: Scene, parameters: number[]) {
  function compile(tree: Formula): Sample {
    if (typeof tree === 'number') return () => tree
    if (typeof tree === 'string') {
      if (scene.axes[0].name === tree) return (x) => x
      if (scene.axes[1]?.name === tree) return (_, y) => y
      const i = scene.controls.findIndex((c) => c.name === tree)
      return () => parameters[i]
    }
    const [op, left, right] = tree
    const a = compile(left)
    if (right === undefined) {
      const f = unary[op]
      return (x, y) => f(a(x, y))
    }
    const b = compile(right)
    const f = binary[op]
    return (x, y) => f(a(x, y), b(x, y))
  }
  return compile
}

export function surface(scene: Scene, evaluate: Sample) {
  const [x, y] = scene.axes
  const z = Array.from({ length: 45 }, (_, j) =>
    Array.from({ length: 45 }, (_, i) => {
      const h = evaluate(mix(x, i / 44), mix(y, j / 44))
      return Number.isFinite(h) ? h : null
    }),
  )
  return { kind: 'plot3d' as const, xmin: x.min, xmax: x.max, ymin: y.min, ymax: y.max, z }
}

// Trace through a field in both directions. Use unit speed in display space
// so very fast parts of a trajectory still have a smooth line.
export function streamline(f: Sample[], p: Point, axes: Axis[]): Point[] {
  const [x, y] = axes
  const width = x.max - x.min,
    height = y.max - y.min
  const velocity = (a: number, b: number): Point => {
    const dx = f[0](a, b),
      dy = f[1](a, b)
    const length = Math.hypot(dx / width, dy / height)
    return length ? [dx / length, dy / length] : [0, 0]
  }
  function trace(h: number) {
    let [a, b] = p
    const points: Point[] = []
    for (let i = 0; i < 600; i++) {
      const [u, v] = velocity(a, b)
      const [du, dv] = velocity(a + (h * u) / 2, b + (h * v) / 2)
      a += h * du
      b += h * dv
      if (!(a >= x.min && a <= x.max && b >= y.min && b <= y.max) || (!du && !dv)) break
      points.push([a, b])
      if (i > 16 && Math.hypot((a - p[0]) / width, (b - p[1]) / height) < Math.abs(h) * 0.8) break
    }
    return points
  }
  return [...trace(-0.004).reverse(), p, ...trace(0.004)]
}

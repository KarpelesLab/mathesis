// Numerical sampling is deliberately confined to the display. Values returned
// by Fourier and other notebook computations keep their puremp precision.
import {
  evaluator,
  fmt,
  mix,
  palette,
  streamline,
  type Point,
  type Scene,
  type Drawing,
  type View,
} from '../../scene'

const tau = Math.PI * 2
const [amber, aqua, coral] = palette
const valid = ([x, y]: Point) => Number.isFinite(x) && Number.isFinite(y)
type Bounds = [number, number, number, number]
type Canvas = CanvasRenderingContext2D

function fit(points: Point[]): Bounds | null {
  let x0 = Infinity,
    x1 = -Infinity,
    y0 = Infinity,
    y1 = -Infinity
  for (const [x, y] of points) {
    if (!valid([x, y])) continue
    x0 = Math.min(x, x0)
    x1 = Math.max(x, x1)
    y0 = Math.min(y, y0)
    y1 = Math.max(y, y1)
  }
  if (!Number.isFinite(x0)) return null
  if (x0 === x1) {
    x0 -= 1
    x1 += 1
  }
  if (y0 === y1) {
    y0 -= 1
    y1 += 1
  }
  return [x0, x1, y0, y1]
}

function frame(c: Canvas, width: number, height: number, [x0, x1, y0, y1]: Bounds, equal = true) {
  const w = width - 84,
    h = height - 66
  let sx = w / (x1 - x0),
    sy = h / (y1 - y0)
  if (equal) sx = sy = Math.min(sx, sy)
  const ox = width / 2 + 10 - ((x1 + x0) / 2) * sx,
    oy = height / 2 - 6 + ((y1 + y0) / 2) * sy
  const screen = ([x, y]: Point): Point => [ox + x * sx, oy - y * sy]
  const world = ([x, y]: Point): Point => [(x - ox) / sx, (oy - y) / sy]
  function label(text: string, p: Point, color = '#b8cdc5') {
    c.fillStyle = color
    c.fillText(text, ...p)
  }
  function line(points: Point[], color: string, weight = 1.75, fill = false) {
    c.beginPath()
    let pen = false
    for (const p of points) {
      if (!valid(p)) {
        pen = false
        continue
      }
      if (pen) c.lineTo(...p)
      else c.moveTo(...p)
      pen = true
    }
    c.lineWidth = weight
    c.strokeStyle = color
    if (fill) {
      c.closePath()
      c.fillStyle = color + '35'
      c.fill()
    }
    c.stroke()
  }
  function dot(p: Point, color = amber, r = 5) {
    if (!valid(p)) return
    c.fillStyle = color
    c.beginPath()
    c.arc(...p, r, 0, tau)
    c.fill()
    c.strokeStyle = '#10211b'
    c.lineWidth = 1.5
    c.stroke()
  }
  function circle(p: Point, r: number, color: string) {
    if (!valid(p) || !Number.isFinite(r) || r < 0) return
    c.strokeStyle = color
    c.beginPath()
    c.ellipse(...p, r * sx, r * sy, 0, 0, tau)
    c.lineWidth = 1.3
    c.stroke()
  }
  function arrow(points: Point[], color: string, weight: number, head: number) {
    line(points, color, weight)
    const [u, v] = points[points.length - 2],
      [x, y] = points[points.length - 1]
    const a = Math.atan2(y - v, x - u)
    line(
      [
        [x - head * Math.cos(a - 0.52), y - head * Math.sin(a - 0.52)],
        [x, y],
        [x - head * Math.cos(a + 0.52), y - head * Math.sin(a + 0.52)],
      ],
      color,
      weight,
    )
  }
  function grid() {
    c.textAlign = 'center'
    for (let i = 0; i <= 4; i++) {
      const x = x0 + ((x1 - x0) * i) / 4,
        y = y0 + ((y1 - y0) * i) / 4
      const [px, py] = screen([x, y])
      const [l, b] = screen([x0, y0]),
        [r, t] = screen([x1, y1])
      line(
        [
          [px, t],
          [px, b],
        ],
        '#c4eede22',
        1,
      )
      line(
        [
          [l, py],
          [r, py],
        ],
        '#c4eede22',
        1,
      )
      if (i === 0 || i === 4 || r - l > 210) label(fmt(x), [px, b + 20])
      if (i === 0 || i === 4 || b - t > 110) label(fmt(y), [l - 26, py + 4])
    }
    if (x0 <= 0 && x1 >= 0) line([screen([0, y0]), screen([0, y1])], '#cfede466', 1)
    if (y0 <= 0 && y1 >= 0) line([screen([x0, 0]), screen([x1, 0])], '#cfede466', 1)
  }
  return { screen, world, label, line, dot, circle, arrow, grid }
}

type Frame = ReturnType<typeof frame>
export type Inspection = { text: string; pick?: (px: Point) => View }

function field(c: Canvas, g: Frame, scene: Scene, parameters: number[], view: View): Inspection {
  const [x, y] = scene.axes,
    f = scene.formulas.map(evaluator(scene, parameters))
  const p: Point = view.probe ?? [mix(x, 0.68), mix(y, 0.59)]
  let result = ''
  if (scene.plot === 'VectorPlot') {
    g.grid()
    const arrows: { p: Point; dx: number; dy: number; speed: number }[] = []
    let max = 0
    const [l, b] = g.screen([x.min, y.min]),
      [r, t] = g.screen([x.max, y.max])
    const nx = Math.max(4, Math.round((r - l) / 35)),
      ny = Math.max(4, Math.round((b - t) / 35))
    for (let i = 0; i <= nx; i++)
      for (let j = 0; j <= ny; j++) {
        const u = mix(x, i / nx),
          v = mix(y, j / ny)
        const dx = f[0](u, v),
          dy = f[1](u, v),
          speed = Math.hypot(dx, dy)
        if (!Number.isFinite(speed) || !speed) continue
        max = Math.max(max, speed)
        arrows.push({ p: g.screen([u, v]), dx, dy, speed })
      }
    for (const {
      p: [a, b],
      dx,
      dy,
      speed,
    } of arrows) {
      const k = Math.sqrt(speed / max),
        d = (4 + 8 * k) / speed
      g.arrow(
        [
          [a - dx * d, b + dy * d],
          [a + dx * d, b - dy * d],
        ],
        'rgba(96,222,203,' + (0.25 + 0.75 * k) + ')',
        1.6,
        5,
      )
    }
    g.line(streamline(f, p, scene.axes).map(g.screen), amber, 3)
    result = 'F = (' + f.map((fn) => fmt(fn(...p))).join(', ') + ')'
  } else {
    // A colour map and isolines from the same grid. Marching squares
    // interpolates edge crossings, including the saddle's ambiguous cases.
    const n = 100
    const z = Array.from({ length: n + 1 }, (_, j) =>
      Array.from({ length: n + 1 }, (_, i) => f[0](mix(x, i / n), mix(y, j / n))),
    )
    const limits = fit(z.flat().map((v) => [0, v]))
    if (!limits) return { text: '∅' }
    const [, , lo, hi] = limits
    const [left, bottom] = g.screen([x.min, y.min]),
      [right, top] = g.screen([x.max, y.max])
    const dx = (right - left) / n,
      dy = (bottom - top) / n
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const v = z[j][i]
        if (!Number.isFinite(v)) continue
        const t = (v - lo) / (hi - lo)
        c.fillStyle = 'hsl(' + (249 - 215 * t) + ' 49% ' + (19 + t * 33) + '%)'
        c.fillRect(left + i * dx, bottom - (j + 1) * dy, dx + 0.75, dy + 0.75)
      }
    g.grid()
    const level = f[0](...p)
    const levels = [...Array.from({ length: 11 }, (_, i) => lo + ((hi - lo) * (i + 1)) / 12), level]
    for (const [index, h] of levels.entries()) {
      if (!Number.isFinite(h)) continue
      c.beginPath()
      for (let j = 0; j < n; j++)
        for (let i = 0; i < n; i++) {
          const values = [z[j][i], z[j][i + 1], z[j + 1][i + 1], z[j + 1][i]]
          if (!values.every(Number.isFinite)) continue
          const edges: Point[] = []
          const corners = [
            [i, j],
            [i + 1, j],
            [i + 1, j + 1],
            [i, j + 1],
          ]
          for (let k = 0; k < 4; k++) {
            const next = (k + 1) % 4
            if (values[k] < h === values[next] < h) continue
            const t = (h - values[k]) / (values[next] - values[k])
            const [a, b] = corners[k],
              [u, v] = corners[next]
            edges.push([left + (a + (u - a) * t) * dx, bottom - (b + (v - b) * t) * dy])
          }
          if (edges.length === 4 && values[0] < h === values.reduce((a, b) => a + b) / 4 < h)
            edges.push(edges.shift()!)
          for (let k = 0; k < edges.length; k += 2) {
            c.moveTo(...edges[k])
            c.lineTo(...edges[k + 1])
          }
        }
      c.strokeStyle = index === 11 ? '#ffed91' : '#e8fbff88'
      c.lineWidth = index === 11 ? 3 : 1
      c.stroke()
    }
    result = 'z = ' + fmt(level)
  }
  g.dot(g.screen(p))
  return {
    text: '(' + p.map(fmt).join(', ') + ')   ' + result,
    pick: (pixel) => {
      const [u, v] = g.world(pixel)
      return { probe: [Math.max(x.min, Math.min(x.max, u)), Math.max(y.min, Math.min(y.max, v))] }
    },
  }
}

function sketch(g: Frame, scene: Scene, parameters: number[]): Inspection {
  const compile = evaluator(scene, parameters)
  g.grid()
  for (const [index, shape] of scene.shapes.entries()) {
    const values = shape.args.map((arg) => compile(arg)(0, 0))
    if (!values.every(Number.isFinite)) continue
    const color = palette[index % palette.length]
    const ps = Array.from({ length: Math.floor(values.length / 2) }, (_, i) =>
      g.screen([values[2 * i], values[2 * i + 1]]),
    )
    switch (shape.shape) {
      case 'Arrow':
        g.arrow(ps, color, 3, 12)
        break
      case 'Line':
        g.line(ps, color, 2.5)
        break
      case 'Polygon':
        g.line(ps, color, 2.5, true)
        break
      case 'Point':
        g.dot(ps[0], color, 6)
        break
      case 'Circle':
        g.circle(ps[0], values[2], color)
        break
      case 'Text':
        g.label(shape.label, ps[0], '#fff8db')
        break
    }
  }
  return { text: '' }
}

function curve(c: Canvas, w: number, h: number, scene: Scene, parameters: number[], phase: number): Inspection {
  const axis = scene.axes[0],
    f = scene.formulas.map(evaluator(scene, parameters))
  const count = 720
  const traces: Point[][] =
    scene.plot === 'Plot'
      ? f.map((fn) =>
          Array.from({ length: count + 1 }, (_, i) => {
            const x = mix(axis, i / count)
            return [x, fn(x, 0)] as Point
          }),
        )
      : [
          Array.from({ length: count + 1 }, (_, i) => {
            const t = mix(axis, i / count),
              x = f[0](t, 0)
            return scene.plot === 'PolarPlot' ? [x * Math.cos(t), x * Math.sin(t)] : [x, f[1](t, 0)]
          }),
        ]
  const bounds = fit(traces.flat())
  if (!bounds) return { text: '∅' }
  const g = frame(c, w, h, bounds, scene.plot !== 'Plot')
  g.grid()
  const index = Math.round(count * phase)
  const outputs: string[] = []
  for (const [i, points] of traces.entries()) {
    const pixels = points.map(g.screen)
    const color = palette[i % palette.length]
    g.line(pixels, color + '78', 2)
    g.line(pixels.slice(0, index + 1), color, 3)
    if (scene.plot === 'PolarPlot') g.line([g.screen([0, 0]), pixels[index]], aqua, 1.5)
    g.dot(pixels[index], color)
    outputs.push(scene.plot === 'Plot' ? fmt(points[index][1]) : '(' + points[index].map(fmt).join(', ') + ')')
  }
  return {
    text: axis.name + ' = ' + fmt(mix(axis, phase)) + '    →    ' + outputs.join('    '),
    pick: ([a, b]) => {
      let best = Infinity,
        selected = 0
      traces[0].forEach((p, i) => {
        const [u, v] = g.screen(p)
        const d = (u - a) ** 2 + (v - b) ** 2
        if (d < best) {
          best = d
          selected = i
        }
      })
      return { phase: selected / count }
    },
  }
}

// With frequency k represented by its signed alias, a component is a
// rotating arrow of constant length. At t=j/n all n arrows sum to point j.
export function epicycles(data: Drawing) {
  const n = data.coeffs.length
  const terms = data.coeffs.map(([x, y], i) => ({ x, y, k: i > n / 2 ? i - n : i, r: Math.hypot(x, y) }))
  const center = terms.shift()!
  return { center, terms: terms.sort((a, b) => b.r - a.r) }
}

export function reconstruction(data: Drawing, detail: number) {
  const { center, terms } = epicycles(data)
  const selected = terms.slice(0, detail)
  function at(t: number, step?: (a: Point, b: Point, r: number) => void): Point {
    let x = center.x,
      y = center.y
    for (const term of selected) {
      const a = tau * term.k * t,
        cos = Math.cos(a),
        sin = Math.sin(a)
      const u = x + term.x * cos - term.y * sin,
        v = y + term.x * sin + term.y * cos
      step?.([x, y], [u, v], term.r)
      x = u
      y = v
    }
    return [x, y]
  }
  // Include each original sample in the curve.
  const count = data.points.length * Math.ceil(512 / data.points.length)
  const points = Array.from({ length: count + 1 }, (_, i) => at(i / count))
  return { at, points, selected }
}

export function paint(
  c: Canvas,
  w: number,
  h: number,
  data: Scene | Drawing,
  parameters: number[],
  view: View,
  trace?: ReturnType<typeof reconstruction>,
): Inspection {
  c.clearRect(0, 0, w, h)
  c.lineCap = 'round'
  c.lineJoin = 'round'
  c.textAlign = 'center'
  c.font = '13px "IBM Plex Mono",monospace'
  const phase = view.phase ?? 0.35
  if (data.kind === 'drawing' && trace) {
    const g = frame(c, w, h, fit([...data.points, ...trace.points])!)
    c.setLineDash([4, 6])
    g.line([...data.points, data.points[0]].map(g.screen), '#b4dcce70', 1)
    c.setLineDash([])
    for (const p of data.points) g.dot(g.screen(p), '#bfd6ce', 2.8)
    g.line(trace.points.map(g.screen), aqua + '50', 2)
    g.line(trace.points.slice(0, Math.round(phase * (trace.points.length - 1)) + 1).map(g.screen), aqua, 3)
    const tip = trace.at(phase, (a, b, r) => {
      const p = g.screen(a),
        q = g.screen(b)
      if (Math.hypot(q[0] - p[0], q[1] - p[1]) < 0.6) return
      g.circle(p, r, '#ffcc7077')
      g.line([p, q], amber, 1.8)
      g.dot(p, amber, 3)
    })
    g.dot(g.screen(tip), coral, 6)
    return {
      text: 't = ' + fmt(phase) + '    →    (' + tip.map(fmt).join(', ') + ')',
      pick: ([x]) => ({ phase: Math.min(1, Math.max(0, x / w)) }),
    }
  }
  if (data.kind !== 'scene') return { text: '' }
  if (data.axes.length === 1) return curve(c, w, h, data, parameters, phase)
  const [x, y] = data.axes
  const g = frame(c, w, h, [x.min, x.max, y.min, y.max])
  if (data.plot === 'Graphics') return sketch(g, data, parameters)
  return field(c, g, data, parameters, view)
}

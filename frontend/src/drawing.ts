import { text } from './courses'
import type { Point } from './scene'

export const heart = {
  path: 'explore/fourier-drawing/',
  route: '#explore/fourier-drawing',
  title: text('Can circles draw a heart?', 'Des cercles peuvent-ils dessiner un cœur ?', '円でハートを描ける？'),
  idea: text(
    'Attach a pen to a chain of spinning arms. Change how many arms turn together and watch the pen find the outline.',
    'Accrochez un stylo à une chaîne de bras en rotation. Changez le nombre de bras qui tournent ensemble et observez le tracé.',
    '回転する腕をつないで、先端にペンを取り付けます。腕の数を変えて軌跡を見てみましょう。',
  ),
  challenge: text(
    'Which circles make the dip at the top?',
    'Quels cercles creusent le haut du cœur ?',
    '上のくぼみを作るのはどの円でしょうか。',
  ),
  topic: text('Fourier drawing', 'Dessin de Fourier', 'フーリエ描画'),
}

// The parametric heart x=16 sin³(t), y=13 cos(t)−5 cos(2t)−2 cos(3t)−cos(4t)
// has eight nonzero Fourier coefficients. Pair each signed rotation count
// with the imaginary part of its coefficient, largest radius first.
export const arms = [
  [-1, 12.5],
  [-3, -3],
  [-2, -2.5],
  [2, -2.5],
  [3, 1],
  [1, 0.5],
  [-4, -0.5],
  [4, -0.5],
]

export function joints(phase: number, count = arms.length): Point[] {
  const points: Point[] = [[0, 0]]
  let x = 0,
    y = 0
  for (let i = 0; i < count; i++) {
    const [frequency, r] = arms[i]
    const a = 2 * Math.PI * phase * frequency
    x -= r * Math.sin(a)
    y += r * Math.cos(a)
    points.push([x, y])
  }
  return points
}

export const expressions = [
  'ParametricPlot[{12.5*Sin[t],12.5*Cos[t]},{t,0,2*Pi}]',
  'ParametricPlot[{12.5*Sin[t]-3*Sin[3*t],12.5*Cos[t]-3*Cos[3*t]},{t,0,2*Pi}]',
  'ParametricPlot[{12.5*Sin[t]-3*Sin[3*t],12.5*Cos[t]-3*Cos[3*t]-5*Cos[2*t]},{t,0,2*Pi}]',
  'ParametricPlot[{16*Sin[t]^3,13*Cos[t]-5*Cos[2*t]-2*Cos[3*t]-Cos[4*t]},{t,0,2*Pi}]',
]

import { text, type Course } from './courseTypes'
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
    const [frequency, radius] = arms[i]
    const r = radius * Math.min(1, count - i)
    const a = 2 * Math.PI * phase * frequency
    x -= r * Math.sin(a)
    y += r * Math.cos(a)
    points.push([x, y])
  }
  return points
}

const stories = [
  text(
    'One arm turns clockwise. Its length never changes, so the pen stays the same distance from the center. Drag the pen around the circle.',
    'Un bras tourne dans le sens horaire. Sa longueur reste constante, donc le stylo garde la même distance au centre. Faites glisser le stylo sur le cercle.',
    '一つの腕が時計回りに回転します。長さは変わらないので中心からペンまでの距離は一定。円に沿ってペンを動かしてみましょう。',
  ),
  text(
    'To bend the circular trace, move the pen to the tip of a second arm. The second arm starts at the tip of the first. It turns three times while the long arm turns once. Its extra pushes flatten two sides and stretch the others.',
    'Pour déformer le cercle, plaçons le stylo au bout d’un deuxième bras. Le deuxième bras part du bout du premier. Il fait trois tours pendant que le grand bras en fait un. Ses poussées aplatissent deux côtés et allongent les autres.',
    '円の形を変えるため、ペンを 2 本目の腕の先に移します。二つ目の腕は最初の腕の先端から伸び、長い腕が 1 周する間に 3 周します。二方向に縮み、別の二方向に伸びます。',
  ),
  text(
    'The next two arms spin at the same speed in opposite directions. Their sideways motions cancel. Their vertical motions add up, pulling the top down into a dip.',
    'Les deux bras suivants tournent à la même vitesse en sens opposés. Leurs mouvements horizontaux s’annulent et leurs mouvements verticaux s’ajoutent pour creuser le haut.',
    '次の二つは同じ速さで逆向きに回ります。横の動きは打ち消し合い、縦の動きが重なって上部にくぼみを作ります。',
  ),
  text(
    'We have the dip at the top. The bottom still looks too round. Four shorter arms sharpen the tip. Adding rotations like these is a Fourier series. The reverse problem is just as useful. A fast Fourier transform (FFT) finds the spinning arms hidden in a list of points. Try it with your own drawing.',
    'Le creux est en place, mais le bas est encore trop rond. Quatre petits bras affinent la pointe. Cette somme de rotations est une série de Fourier. À l’inverse, une transformée de Fourier rapide retrouve les bras cachés dans une liste de points. Essayez votre propre dessin.',
    '上のくぼみはできました。下はまだ丸すぎます。短い腕を四つ加えると先がとがります。このような回転の和がフーリエ級数です。逆に、点の列から腕を見つけるのが高速フーリエ変換。自分の絵でも試してみましょう。',
  ),
]
const names = [
  text('One fixed length', 'Une longueur fixe', '一定の長さ'),
  text('Three turns in one', 'Trois tours en un', '1 周の間に 3 周'),
  text('Opposite spins', 'Rotations opposées', '逆向きの回転'),
  text('The finishing touch', 'La touche finale', '最後の仕上げ'),
]

export const drawingCourse: Course = {
  id: 'drawing',
  title: heart.topic,
  subtitle: heart.idea,
  lessons: [
    {
      id: 'drawing',
      title: heart.title,
      expression: 'ParametricPlot[{16*Sin[t]^3,13*Cos[t]-5*Cos[2*t]-2*Cos[3*t]-Cos[4*t]},{t,0,2*Pi}]',
      references: ['FourierDrawing', 'Fourier'],
      steps: names.map((heading, i) => ({ animated: true, heading, body: stories[i] })),
    },
  ],
}

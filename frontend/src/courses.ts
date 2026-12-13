import type { Lang } from './i18n'

type Text = Record<Lang, string>
const text = (en: string, fr: string, ja: string): Text => ({ en, fr, ja })

export interface Lesson {
  id: string
  title: Text
  references: string[]
  idea: Text
  challenge: Text
  hint: Text
  insight: Text
  control: Text
  min: number
  max: number
  initial: number
  step?: number
  unit?: string
  readout: (value: number) => string
  expression: (value: number) => string
  solved: (value: number) => boolean
}

interface Course {
  id: string
  title: Text
  lessons: Lesson[]
}

export const radians = (degrees: number) => (degrees * Math.PI) / 180

// A square wave is the sum of odd harmonics, each scaled by its reciprocal.
export function fourier(count: number, angle: number) {
  let sum = 0
  for (let k = 1; k < 2 * count; k += 2) sum += Math.sin(k * angle) / k
  return (4 / Math.PI) * sum
}

// Height at the midpoint of each of n equal intervals, times its width.
export function midpointArea(n: number) {
  let sum = 0
  for (let i = 0; i < n; i++) sum += ((i + 0.5) / n) ** 2
  return sum / n
}

export const courses: Course[] = [
  {
    id: 'waves',
    title: text('Waves & oscillations', 'Ondes et oscillations', '波と振動'),
    lessons: [
      {
        id: 'sine',
        references: ['Sin', 'Pi'],
        title: text('From circle to sine wave', 'Du cercle à la sinusoïde', '円から正弦波へ'),
        idea: text(
          'Imagine a light on the rim of a bicycle wheel. Its height above the axle traces a wave as the wheel turns. On a wheel of radius 1, that height is the sine of the angle.',
          'Imaginez une lampe sur la jante d’un vélo. Quand la roue tourne, sa hauteur par rapport à l’axe dessine une onde. Sur une roue de rayon 1, cette hauteur est le sinus de l’angle.',
          '自転車の車輪のふちにライトを付けましょう。車輪が回ると、軸から見たライトの高さは波を描きます。半径が 1 のとき、この高さが角度のサイン（正弦）です。',
        ),
        challenge: text('Find the angle where the light is one unit below the axle.', 'Trouvez l’angle où la lampe est une unité sous l’axe.', 'ライトが軸より 1 だけ下になる角度を探しましょう。'),
        hint: text('A half turn brings the light back to axle height. Go another quarter turn.', 'Après un demi-tour, la lampe revient à hauteur de l’axe. Avancez d’un quart de tour.', '半回転でライトは軸と同じ高さです。さらに 4 分の 1 回転させてみましょう。'),
        insight: text('At 270° the light is at the bottom. Its height is −1, the lowest value of sine.', 'À 270°, la lampe est en bas. Sa hauteur vaut −1, le minimum du sinus.', '270° でライトは真下に来ます。高さは −1 で、サインの最小値です。'),
        control: text('Angle', 'Angle', '角度'),
        min: 0, max: 360, initial: 135, unit: '°',
        readout: (a) => `sin(${a}°) ≈ ${Number(Math.sin(radians(a)).toFixed(3))}`,
        expression: (a) => `Sin[${a}*Pi/180]`,
        solved: (a) => a === 270,
      },
      {
        id: 'frequency',
        references: ['Plot', 'Sin'],
        title: text('Frequency & pitch', 'Fréquence et hauteur', '周波数と音の高さ'),
        idea: text(
          'A sound wave moves air back and forth. More cycles each second mean a higher pitch. Count the crests of the solid wave over the same time as one cycle of the dashed wave.',
          'Une onde sonore fait vibrer l’air. Plus il y a de cycles par seconde, plus le son est aigu. Comptez les sommets de la courbe pleine pendant un cycle de la courbe en pointillés.',
          '音は空気を振動させます。1 秒間に振動する回数が多いほど、高い音になります。破線が 1 周期の間に、実線の山がいくつあるか数えましょう。',
        ),
        challenge: text('Each octave doubles the frequency. Go up two octaves from the dashed wave.', 'Chaque octave double la fréquence. Montez de deux octaves par rapport à la courbe en pointillés.', '1 オクターブ上がるごとに周波数は 2 倍になります。破線から 2 オクターブ上げましょう。'),
        hint: text('Double the number of crests, then double it again.', 'Doublez le nombre de sommets, puis doublez-le encore.', '山の数を 2 倍にし、さらに 2 倍にしましょう。'),
        insight: text('Four cycles fit into one. Doubling twice multiplies the frequency by four.', 'Quatre cycles tiennent en un seul. Deux doublements multiplient la fréquence par quatre.', '1 周期の間に 4 周期が入ります。2 倍を 2 回繰り返すと周波数は 4 倍になります。'),
        control: text('Frequency ratio', 'Rapport des fréquences', '周波数の比'),
        min: 1, max: 8, initial: 2, unit: '×',
        readout: (n) => `y = sin(${n}x)`,
        expression: (n) => `Plot[{Sin[x], Sin[${n}*x]}, {x, 0, 2*Pi}]`,
        solved: (n) => n === 4,
      },
      {
        id: 'fourier',
        references: ['Plot', 'Sin', 'Pi'],
        title: text('Fourier series', 'Séries de Fourier', 'フーリエ級数'),
        idea: text(
          'Can smooth waves make sharp corners? Start with a sine wave. Add waves at 3, 5, 7 times its frequency, dividing each height by the same number. Together they approach the dashed square wave, with small ripples near each jump.',
          'Des ondes lisses peuvent-elles former des angles ? Au sinus de départ, ajoutez des ondes de fréquence 3, 5, 7 fois plus grande, en divisant chaque hauteur par le même nombre. La somme se rapproche du signal carré en pointillés, avec des ondulations près des sauts.',
          '滑らかな波で角を作れるでしょうか。基本の正弦波に、周波数を 3、5、7 倍とした波を高さを同じ数で割って足します。合計は破線の矩形波に近づきますが、段差の近くに波打ちが残ります。',
        ),
        challenge: text('At 90°, get the height within 0.05 of the target 1.', 'À 90°, approchez la hauteur 1 à moins de 0,05 près.', '90° での高さと目標の 1 との差を 0.05 未満にしましょう。'),
        hint: text('Add more waves. Watch the dot alternate above and below the target.', 'Ajoutez des ondes. Le point passe tour à tour au-dessus et au-dessous de la cible.', '波の数を増やすと、点は目標の上と下を交互に行き来します。'),
        insight: text('At 90° the added waves mostly cancel. Near a jump the overshoot persists even as the ripples get narrower.', 'À 90°, les ondes ajoutées se compensent presque. Près d’un saut, le dépassement persiste même quand les ondulations se resserrent.', '90° では追加した波がほぼ打ち消し合います。段差では波打ちの幅が狭まっても、はみ出しが残ります。'),
        control: text('Waves added', 'Nombre d’ondes', '重ねる波の数'),
        min: 1, max: 12, initial: 3,
        readout: (n) => `y(90°) ≈ ${fourier(n, Math.PI / 2).toFixed(3)}`,
        expression: (n) => {
          const terms = Array.from({ length: n }, (_, i) => `Sin[${2 * i + 1}*x]/${2 * i + 1}`)
          return `Plot[4/Pi*(${terms.join(' + ')}), {x, 0, 2*Pi}]`
        },
        solved: (n) => Math.abs(fourier(n, Math.PI / 2) - 1) < 0.05,
      },
    ],
  },
  {
    id: 'calculus',
    title: text('Calculus', 'Analyse', '微積分'),
    lessons: [
      {
        id: 'slope',
        references: ['Plot'],
        title: text('Reading a slope', 'Lire une pente', '直線の傾き'),
        idea: text(
          'A cyclist travels at a steady speed. Time runs to the right and distance goes up. The slope of the line tells you how far the cyclist goes each second.',
          'Un cycliste roule à vitesse constante. Le temps se lit vers la droite et la distance vers le haut. La pente de la droite donne la distance parcourue chaque seconde.',
          '自転車が一定の速さで走ります。横軸が時間、縦軸が距離です。直線の傾きは 1 秒ごとに進む距離を表します。',
        ),
        challenge: text('Cover 12 metres in 3 seconds.', 'Parcourez 12 mètres en 3 secondes.', '3 秒間で 12 メートル進みましょう。'),
        hint: text('Divide the distance by the time to find the speed.', 'Divisez la distance par le temps pour obtenir la vitesse.', '距離を時間で割ると速さが分かります。'),
        insight: text('The line rises 4 metres each second. Its slope is the speed, 4 m/s.', 'La droite monte de 4 mètres par seconde. Sa pente donne la vitesse, 4 m/s.', '1 秒ごとに 4 メートル進みます。傾きは速さ、つまり 4 m/s です。'),
        control: text('Speed', 'Vitesse', '速さ'),
        min: 0, max: 6, initial: 3, unit: ' m/s',
        readout: (v) => `3 s × ${v} m/s = ${3 * v} m`,
        expression: (v) => `Plot[${v}*x, {x, 0, 3}]`,
        solved: (v) => v === 4,
      },
      {
        id: 'derivative',
        references: ['Plot', 'D'],
        title: text('The derivative', 'La dérivée', '微分'),
        idea: text(
          'Imagine a skateboard on a curved ramp, y = x². The straight line shows how the board tilts at your chosen point. This local slope is called the derivative. Here it equals 2x.',
          'Imaginez un skateboard sur une rampe courbe, y = x². La droite montre l’inclinaison de la planche au point choisi. Cette pente locale s’appelle la dérivée. Ici, elle vaut 2x.',
          '曲線 y = x² の斜面にスケートボードを置きます。直線は選んだ点での板の傾きです。各点での傾きを表す関数を導関数といい、ここでは 2x です。',
        ),
        challenge: text('Find the point where the slope is −3.', 'Trouvez le point où la pente vaut −3.', '傾きが −3 になる点を探しましょう。'),
        hint: text('Look on the downhill side, to the left of zero. The slope is twice x.', 'Regardez la descente à gauche de zéro. La pente vaut deux fois x.', '0 の左側の下り坂に注目しましょう。傾きは x の 2 倍です。'),
        insight: text('At x = −1.5 the tangent drops 3 units for each unit to the right.', 'En x = −1,5, la tangente descend de 3 unités quand on avance de 1 vers la droite.', 'x = −1.5 での接線は、右に 1 進むと 3 下がります。'),
        control: text('Position x', 'Position x', '位置 x'),
        min: -2, max: 2, initial: 1, step: 0.1,
        readout: (x) => `f′(${x}) = ${2 * x}`,
        expression: (x) => `Plot[{x^2, (${2 * x})*x - ${Number((x * x).toFixed(2))}}, {x, -2, 2}]`,
        solved: (x) => x === -1.5,
      },
      {
        id: 'integral',
        references: ['Power', 'N'],
        title: text('Area & integration', 'Aire et intégrale', '面積と積分'),
        idea: text(
          'Estimate the area under y = x² from 0 to 1. Each rectangle meets the curve at its middle. Add their areas, then make them thinner. The value the sum approaches is the integral.',
          'Estimez l’aire sous y = x² de 0 à 1. Chaque rectangle touche la courbe au milieu de son bord supérieur. Additionnez les aires, puis affinez les rectangles. La limite de la somme est l’intégrale.',
          '0 から 1 までの曲線 y = x² の下の面積を見積もりましょう。各長方形の上辺の真ん中が曲線に接します。面積の合計は、幅を細くすると積分の値に近づきます。',
        ),
        challenge: text('Get within 0.001 of the exact area, ⅓.', 'Approchez l’aire exacte, ⅓, à moins de 0,001 près.', '正確な面積 ⅓ との差を 0.001 未満にしましょう。'),
        hint: text('Use more rectangles until the estimate is above 0.33233…', 'Ajoutez des rectangles pour dépasser 0,33233…', '長方形を増やして、合計が 0.33233… を超えるようにしましょう。'),
        insight: text('Thinner rectangles leave smaller gaps. Doubling their number here divides the error by four.', 'Des rectangles plus fins laissent moins de vides. Ici, doubler leur nombre divise l’erreur par quatre.', '幅が細くなるほど隙間が小さくなります。ここでは長方形の数を 2 倍にすると誤差は 4 分の 1 になります。'),
        control: text('Rectangles', 'Rectangles', '長方形の数'),
        min: 1, max: 30, initial: 4,
        readout: (n) => `∫₀¹ x² dx ≈ ${midpointArea(n).toFixed(5)}`,
        expression: (n) => `(${Array.from({ length: n }, (_, i) => `${2 * i + 1}^2`).join(' + ')}) / (4*${n}^3)`,
        solved: (n) => Math.abs(midpointArea(n) - 1 / 3) < 0.001,
      },
    ],
  },
  {
    id: 'linear',
    title: text('Linear algebra', 'Algèbre linéaire', '線形代数'),
    lessons: [
      {
        id: 'vectors',
        references: ['Dot'],
        title: text('Adding vectors', 'Addition de vecteurs', 'ベクトルの和'),
        idea: text(
          'A vector is a move. Walk 3 steps right and 1 up along A. From there, follow B to the left or right and 2 steps up. The dashed arrow shows one move that reaches the same place.',
          'Un vecteur est un déplacement. Suivez A de 3 pas à droite et 1 en haut. Puis suivez B vers la gauche ou la droite et de 2 pas en haut. La flèche en pointillés donne le trajet direct.',
          'ベクトルは移動を表します。A で右に 3 歩、上に 1 歩進み、そこから B で左右に動いてさらに上に 2 歩進みます。破線の矢印は同じ場所への直行ルートです。',
        ),
        challenge: text('End directly above the starting point.', 'Arrivez juste à la verticale du départ.', '出発点の真上に着くようにしましょう。'),
        hint: text('Cancel the 3 steps to the right with the same number to the left.', 'Compensez les 3 pas à droite par autant de pas à gauche.', '右への 3 歩を同じ歩数だけ左へ進んで打ち消しましょう。'),
        insight: text('The horizontal moves cancel. Only 1 + 2 = 3 steps up remain.', 'Les déplacements horizontaux se compensent. Il reste 1 + 2 = 3 pas vers le haut.', '横方向の移動が打ち消し合い、上に 1 + 2 = 3 歩だけ残ります。'),
        control: text('Horizontal steps in B', 'Pas horizontaux de B', 'B の横方向の歩数'),
        min: -5, max: 3, initial: 2,
        readout: (x) => `A + B = (${3 + x}, 3)`,
        expression: (x) => `{3 + (${x}), 1 + 2}`,
        solved: (x) => x === -3,
      },
      {
        id: 'determinant',
        references: ['Det'],
        title: text('The determinant', 'Le déterminant', '行列式'),
        idea: text(
          'Stretch a unit square into a slanted shape. Its base is 3 and its height is the vertical part of B. The determinant gives signed area. Its sign flips when the shape turns upside down.',
          'Étirez un carré unité en une forme inclinée. Sa base vaut 3 et sa hauteur est la composante verticale de B. Le déterminant donne l’aire orientée. Son signe change quand la figure se retourne.',
          '一辺 1 の正方形を斜めに引き伸ばします。底辺は 3、高さは B の縦成分です。行列式は符号付きの面積を表し、図形が裏返ると符号が変わります。',
        ),
        challenge: text('Turn the shape upside down and give it an area of 6.', 'Retournez la figure pour obtenir une aire de 6.', '図形を裏返して面積を 6 にしましょう。'),
        hint: text('Use a negative height. The base times the signed height should be −6.', 'Choisissez une hauteur négative. La base multipliée par la hauteur signée doit donner −6.', '高さを負にしましょう。底辺と符号付きの高さの積を −6 にします。'),
        insight: text('The determinant is −6. The shape covers 6 squares, with the opposite orientation.', 'Le déterminant vaut −6. La figure couvre 6 carrés avec une orientation inversée.', '行列式は −6 です。図形は正方形 6 個分で、向きが反転しています。'),
        control: text('Signed height', 'Hauteur signée', '符号付きの高さ'),
        min: -3, max: 3, initial: 2, step: 0.5,
        readout: (y) => `det = 3 × (${y}) = ${3 * y}`,
        expression: (y) => `Det[{{3, 1}, {0, ${y * 2}/2}}]`,
        solved: (y) => y === -2,
      },
      {
        id: 'lattice',
        references: ['ShortestVector', 'LatticeReduce'],
        title: text('Shortest lattice vector', 'Vecteur le plus court', '格子の最短ベクトル'),
        idea: text(
          'Every dot comes from taking whole steps along A = (3, 1) and B = (2, 2), forwards or backwards. These dots form a lattice. Start with A, then add copies of B. Can two long moves combine into a short one?',
          'Chaque point se rejoint par des pas entiers selon A = (3, 1) et B = (2, 2), en avant ou en arrière. Ces points forment un réseau. Partez de A et ajoutez des copies de B. Deux grands déplacements peuvent-ils en donner un petit ?',
          'A = (3, 1) と B = (2, 2) の方向に整数歩だけ前後すると、図の点に着きます。これらの点が格子です。A に B の整数倍を足してみましょう。長い移動を 2 つ組み合わせて短い移動を作れるでしょうか。',
        ),
        challenge: text('Find a nonzero vector shorter than 2 units. Compare with ShortestVector in the notebook.', 'Trouvez un vecteur non nul de longueur inférieure à 2. Comparez avec ShortestVector dans le carnet.', '長さが 2 未満の零でないベクトルを探し、ノートの ShortestVector と比べましょう。'),
        hint: text('Try walking backwards along B to cancel part of A.', 'Reculez le long de B pour compenser une partie de A.', 'B に沿って後ろへ進み、A の一部を打ち消してみましょう。'),
        insight: text('A − B = (1, −1) has length √2. Both coordinates always have the same parity, so no unit step is possible. The opposite vector is just as short.', 'A − B = (1, −1) a pour longueur √2. Les deux coordonnées ont toujours la même parité, donc aucun pas de longueur 1 n’est possible. Le vecteur opposé est aussi court.', 'A − B = (1, −1) の長さは √2 です。両座標は常に偶数同士か奇数同士なので長さ 1 にはなりません。逆向きのベクトルも同じ長さです。'),
        control: text('Steps along B', 'Pas selon B', 'B 方向の歩数'),
        min: -3, max: 2, initial: 1,
        readout: (k) => `‖(${3 + 2 * k}, ${1 + 2 * k})‖ = √${(3 + 2 * k) ** 2 + (1 + 2 * k) ** 2}`,
        expression: () => 'ShortestVector[{{3, 1}, {2, 2}}]',
        solved: (k) => k === -1,
      },
    ],
  },
]

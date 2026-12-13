import type { Lang } from './i18n'

type Text = Record<Lang, string>
export const text = (en: string, fr: string, ja: string): Text => ({ en, fr, ja })

export interface Lesson {
  id: string
  diagram?: 'matrix' | 'complex' | 'julia'
  playMs?: number
  title: Text
  question: Text
  gesture: Text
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

// The unit circle under a shear (x, y) -> (x + ky, y) has perpendicular
// principal axes. Their lengths are reciprocal because area is unchanged.
export function shearStretch(k: number) {
  return (Math.hypot(2, k) + Math.abs(k)) / 2
}

export function eigenArrows(angle: number) {
  const x = Math.cos(radians(angle))
  const y = Math.sin(radians(angle))
  return { x, y, u: 2*x + y, v: x + 2*y }
}

export const turns = ['2 + i', '−1 + 2i', '−2 − i', '1 − 2i', '2 + i']
export const compact = (n: number) => Number(n.toFixed(3))

export const courses: Course[] = [
  {
    id: 'waves',
    title: text('Waves & oscillations', 'Ondes et oscillations', '波と振動'),
    lessons: [
      {
        id: 'sine',
        question: text('Can a wheel draw a wave?', 'Une roue peut-elle dessiner une onde ?', '車輪で波を描ける？'),
        gesture: text('Drag the light around the wheel.', 'Faites glisser la lampe sur la roue.', 'ライトをドラッグして車輪を回します。'),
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
        min: 0, max: 360, initial: 135, unit: '°', playMs: 30,
        readout: (a) => `sin(${a}°) ≈ ${Number(Math.sin(radians(a)).toFixed(3))}`,
        expression: (a) => `Sin[${a}*Pi/180]`,
        solved: (a) => a === 270,
      },
      {
        id: 'frequency',
        question: text('What does an octave look like?', 'À quoi ressemble une octave ?', '1 オクターブの形は？'),
        gesture: text('Play the notes. Count the crests.', 'Jouez les notes et comptez les sommets.', '音を鳴らして山の数を数えます。'),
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
        question: text('Can waves make a square?', 'Des ondes peuvent-elles former un carré ?', '波から四角い形を作れる？'),
        gesture: text('Choose how many tones to mix.', 'Choisissez le nombre de sons à mélanger.', '重ねる音の数を選びます。'),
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
        question: text('How fast is the cyclist?', 'À quelle vitesse roule le cycliste ?', '自転車の速さは？'),
        gesture: text('Drag the endpoint to set your pace.', 'Déplacez le point final pour régler votre allure.', '終点を動かして速さを決めます。'),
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
        question: text('How steep is this ramp?', 'Quelle est la pente de la rampe ?', 'この坂はどれだけ急？'),
        gesture: text('Drag the board along the curve.', 'Déplacez la planche le long de la courbe.', '曲線に沿って板を動かします。'),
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
        question: text('How much fits under a curve?', 'Quelle aire sous la courbe ?', '曲線の下の面積は？'),
        gesture: text('Split the strips and watch the gaps shrink.', 'Divisez les bandes pour réduire les écarts.', '長方形を細かくして隙間を見ます。'),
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
        question: text('Can two moves take you straight up?', 'Comment finir juste au-dessus du départ ?', '横の移動を打ち消せる？'),
        gesture: text('Drag the end of the second arrow.', 'Déplacez la pointe de la seconde flèche.', '2 本目の矢印の先を動かします。'),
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
        question: text('Can an area be negative?', 'Une aire peut-elle être négative ?', '面積がマイナスになる？'),
        gesture: text('Pull the top edge through the baseline.', 'Tirez le haut de la figure sous sa base.', '上辺を底辺より下に引きます。'),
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
        question: text('Which move gets closest to home?', 'Quel pas vous rapproche du départ ?', '原点に最も近づくには？'),
        gesture: text('Pick a highlighted dot to change your path.', 'Choisissez un point coloré pour changer de trajet.', '色の付いた点を選んで経路を変えます。'),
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
  {
    id: 'matrices',
    title: text('Matrix transformations', 'Transformations', '行列による変換'),
    lessons: [
      {
        id: 'shear', diagram: 'matrix',
        title: text('Shearing a square', 'Cisaillement du carré', '正方形のせん断'),
        question: text('Can a square lean without growing?', 'Un carré peut-il pencher sans grandir ?', '面積を変えずに傾けられる？'),
        gesture: text('Slide the golden edge left or right.', 'Faites glisser le bord doré à gauche ou à droite.', '金色の辺を左右に動かします。'),
        references: ['Det', 'Dot'],
        idea: text(
          'Imagine sliding a stack of cards without lifting them. Each layer moves sideways by k times its height. This is a shear. Watch the top of the square move while the base and height stay the same.',
          'Faites glisser un paquet de cartes sans les soulever. Chaque couche se décale de k fois sa hauteur. Ce mouvement s’appelle un cisaillement. Le haut du carré se décale, mais sa base et sa hauteur restent fixes.',
          '重ねたカードを、持ち上げずに横へずらします。各層を高さの k 倍だけ動かす変換を「せん断」と呼びます。正方形の上辺が動いても、底辺と高さは変わりません。',
        ),
        challenge: text('Shift the top edge 3 units to the right. What happens to the area?', 'Décalez le bord supérieur de 3 unités vers la droite. Que devient l’aire ?', '上辺を右に 3 ずらしましょう。面積はどうなりますか。'),
        hint: text('The top is 2 units high. Its shift is 2 × k.', 'Le haut est à 2 unités de hauteur. Son décalage vaut 2 × k.', '上辺の高さは 2 なので、ずれる距離は 2 × k です。'),
        insight: text('The area stays 2 × 2 = 4. The determinant of the shear matrix is 1, so it preserves the area of every shape.', 'L’aire reste égale à 2 × 2 = 4. Le déterminant du cisaillement vaut 1. Il conserve donc l’aire de toute figure.', '面積は 2 × 2 = 4 のままです。せん断行列の行列式は 1 なので、どんな図形の面積も保ちます。'),
        control: text('Shear k', 'Décalage k', 'せん断 k'),
        min: -2, max: 2, initial: 0.7, step: 0.1, playMs: 130,
        readout: k => `(x, y) → (x ${k < 0 ? '−' : '+'} ${Math.abs(k)}y, y)`,
        expression: k => `Det[{{1, ${Math.round(10*k)}/10}, {0, 1}}]`,
        solved: k => k === 1.5,
      },
      {
        id: 'eigenvectors', diagram: 'matrix',
        title: text('Finding eigenvectors', 'Vecteurs propres', '固有ベクトルを探す'),
        question: text('Which arrows keep their direction?', 'Quelles flèches gardent leur direction ?', '向きが変わらない矢印は？'),
        gesture: text('Turn the gold arrow and compare its image.', 'Tournez la flèche dorée et observez son image.', '金色の矢印を回して変換後と比べます。'),
        references: ['SymmetricEigensystem', 'Eigenvalues', 'Dot'],
        idea: text(
          'Aim the short arrow in any direction. A matrix moves its tip from the circle to the ellipse. Usually the arrow turns. If it stays on the same line, you’ve found an eigenvector. Its scale factor is the eigenvalue.',
          'Orientez la petite flèche. Une matrice envoie sa pointe du cercle vers l’ellipse. En général, la flèche tourne. Si elle reste sur la même droite, c’est un vecteur propre. Son facteur de multiplication est la valeur propre.',
          '短い矢印の向きを変えてみましょう。行列は矢印の先を円から楕円へ移します。多くの場合は向きも変わります。変換しても同一直線上にある矢印が固有ベクトルで、その倍率が固有値です。',
        ),
        challenge: text('Make both arrows point the same way, with one three times as long.', 'Alignez les deux flèches dans le même sens, l’une trois fois plus longue que l’autre.', '矢印が同じ向きで、変換後の長さが 3 倍になる角度を探しましょう。'),
        hint: text('Aim halfway between the positive x and y axes.', 'Visez à mi-chemin entre les axes x et y positifs.', 'x 軸の正の方向と y 軸の正の方向の真ん中に向けてみましょう。'),
        insight: text('At 45° the two coordinates are equal. Each becomes three times as large. At 135° the matrix leaves the arrow unchanged, giving a second eigenvalue of 1.', 'À 45°, les deux coordonnées sont égales et triplent. À 135°, la flèche ne change pas. La seconde valeur propre vaut donc 1.', '45° では二つの座標が等しく、どちらも 3 倍になります。135° では矢印は変化しません。もう一つの固有値は 1 です。'),
        control: text('Direction', 'Direction', '方向'),
        min: 0, max: 180, initial: 5, unit: '°', step: 5, playMs: 180,
        readout: a => {
          const {u,v} = eigenArrows(a)
          return `Mv ≈ (${compact(u)}, ${compact(v)})`
        },
        expression: () => 'SymmetricEigensystem[{{2, 1}, {1, 2}}]',
        solved: a => a === 45,
      },
      {
        id: 'svd', diagram: 'matrix',
        title: text('Singular values', 'Valeurs singulières', '特異値と楕円'),
        question: text('Where does a circle stretch most?', 'Où le cercle s’étire-t-il le plus ?', '円はどの方向に最も伸びる？'),
        gesture: text('Pull the blue tip to reshape the ellipse.', 'Tirez la pointe bleue pour déformer l’ellipse.', '青い点を動かして楕円を変形します。'),
        references: ['SingularValueDecomposition', 'Det'],
        idea: text(
          'Shear a circle into an ellipse. The longest and shortest radii show how much the matrix stretches and squeezes. These lengths are its singular values. Follow the matching colors to see which directions turn into the ellipse’s axes.',
          'Cisaillez un cercle pour obtenir une ellipse. Les rayons le plus long et le plus court montrent l’étirement et la compression. Leurs longueurs sont les valeurs singulières. Suivez les couleurs pour repérer les directions qui deviennent les axes de l’ellipse.',
          '円をずらして楕円に変えます。最も長い半径と最も短い半径が、行列による伸び縮みを示します。その長さが特異値です。色をたどり、どの方向が楕円の軸になるか見てみましょう。',
        ),
        challenge: text('Double the longest radius. How short does the other one become?', 'Doublez le plus grand rayon. Que devient le plus petit ?', '最も長い半径を 2 倍にしましょう。もう一方はどれだけ短くなりますか。'),
        hint: text('Increase k until the first value reaches 2. The two lengths multiply to 1.', 'Augmentez k jusqu’à ce que la première valeur atteigne 2. Le produit des longueurs vaut 1.', '一つ目の値が 2 になるまで k を増やしましょう。二つの長さの積は 1 です。'),
        insight: text('The other radius halves. This explains why area stays fixed. Singular value decomposition (SVD) breaks the whole motion into a change of axes, a stretch along each axis and a final turn.', 'L’autre rayon est divisé par deux, ce qui explique la conservation de l’aire. La décomposition en valeurs singulières (SVD) sépare le mouvement en changement d’axes, étirement sur chaque axe et rotation finale.', 'もう一方は半分になり、面積が変わらない理由が分かります。特異値分解（SVD）では、この変換を軸の取り直し、各軸方向の伸縮、最後の回転に分けます。'),
        control: text('Shear k', 'Décalage k', 'せん断 k'),
        min: 0, max: 2.5, initial: 0.8, step: 0.1, playMs: 180,
        readout: k => `σ₁ ≈ ${compact(shearStretch(k))}   σ₂ ≈ ${compact(1/shearStretch(k))}`,
        expression: k => `SingularValueDecomposition[{{1, ${Math.round(k*10)}/10}, {0, 1}}]`,
        solved: k => k === 1.5,
      },
    ],
  },
  {
    id: 'complex',
    title: text('Complex numbers', 'Nombres complexes', '複素数'),
    lessons: [
      {
        id: 'rotation', diagram: 'complex',
        title: text('A quarter turn with i', 'Un quart de tour avec i', 'i で 90° 回す'),
        question: text('What does multiplying by i do?', 'Que fait une multiplication par i ?', 'i を掛けるとどうなる？'),
        gesture: text('Choose a point or multiply by i again.', 'Choisissez un point ou multipliez encore par i.', '点を選ぶか、もう一度 i を掛けます。'),
        references: ['I', 'Re', 'Im', 'Arg'],
        idea: text(
          'Read 2 + i like a map. Move 2 steps right along the real axis and 1 up along the imaginary axis. Multiplying by i turns the arrow a quarter turn counterclockwise without changing its length.',
          'Lisez 2 + i comme un plan. Faites 2 pas vers la droite sur l’axe réel, puis 1 vers le haut sur l’axe imaginaire. Multiplier par i fait tourner la flèche d’un quart de tour dans le sens inverse des aiguilles d’une montre, sans changer sa longueur.',
          '2 + i を地図のように読みます。実軸に沿って右に 2 歩、虚軸に沿って上に 1 歩進みます。i を掛けると、長さを変えずに矢印が反時計回りに 90° 回ります。',
        ),
        challenge: text('Land on 1 − 2i, one step right and two down.', 'Atteignez 1 − 2i, un pas à droite et deux vers le bas.', '右に 1、下に 2 の点 1 − 2i に着地しましょう。'),
        hint: text('Two turns reverse the arrow. Try one more.', 'Deux quarts de tour inversent la flèche. Essayez-en un de plus.', '2 回で矢印は逆向きになります。もう 1 回回してみましょう。'),
        insight: text('Three quarter turns left equal one quarter turn right. A fourth multiplication returns you to the start because i⁴ = 1.', 'Trois quarts de tour à gauche équivalent à un quart de tour à droite. Une quatrième multiplication vous ramène au départ car i⁴ = 1.', '左に 3 回回すと右に 1 回回したのと同じです。i⁴ = 1 なので、4 回目で出発点に戻ります。'),
        control: text('Turns of 90°', 'Quarts de tour', '90° の回転数'),
        min: 0, max: 4, initial: 1, playMs: 1250,
        readout: n => `(2 + i)i${'⁰¹²³⁴'[n]} = ${turns[n]}`,
        expression: n => `(2 + I)*I^${n}`,
        solved: n => n === 3,
      },
      {
        id: 'roots', diagram: 'complex',
        title: text('Roots of unity', 'Racines de l’unité', '1 の累乗根'),
        question: text('How many paths lead back to 1?', 'Combien de chemins reviennent à 1 ?', '1 に戻る道はいくつある？'),
        gesture: text('Choose a number of sides to divide the circle.', 'Choisissez le nombre de côtés pour diviser le cercle.', '辺の数を選んで円を分割します。'),
        references: ['Cos', 'Sin', 'Power', 'I'],
        idea: text(
          'Divide a full turn into n equal steps. Each dot is a complex number on the unit circle. Raising it to the power n multiplies its angle by n, taking it back to 1 after a whole number of turns. These dots are the nth roots of unity.',
          'Divisez un tour en n pas égaux. Chaque point est un nombre complexe du cercle unité. L’élever à la puissance n multiplie son angle par n et le ramène à 1 après un nombre entier de tours. Ce sont les racines n-ièmes de l’unité.',
          '円を n 等分します。各点は単位円上の複素数です。n 乗すると角度が n 倍になり、ちょうど整数回転して 1 に戻ります。これらの点を 1 の n 乗根と呼びます。',
        ),
        challenge: text('Arrange the roots so each step turns exactly 45°.', 'Disposez les racines pour que chaque pas fasse exactement 45°.', '1 歩ごとにちょうど 45° 回るように点を並べましょう。'),
        hint: text('How many steps of 45° fit in a full 360° turn?', 'Combien de pas de 45° faut-il pour faire 360° ?', '360° の中に 45° はいくつ入るでしょうか。'),
        insight: text('Eight steps draw a regular octagon. The first step lands at (1 + i)/√2. Multiplying by this number eight times completes the turn.', 'Huit pas dessinent un octogone régulier. Le premier mène à (1 + i)/√2. Huit multiplications par ce nombre font un tour complet.', '8 歩で正八角形を描きます。最初の 1 歩は (1 + i)/√2 です。この数を 8 回掛けると 1 周します。'),
        control: text('Roots n', 'Racines n', '点の数 n'),
        min: 2, max: 12, initial: 5, playMs: 900,
        readout: n => `360° / ${n} ≈ ${compact(360/n)}°`,
        expression: n => `Cos[2*Pi/${n}] + I*Sin[2*Pi/${n}]`,
        solved: n => n === 8,
      },
      {
        id: 'julia', diagram: 'julia',
        title: text('Julia sets', 'Ensembles de Julia', 'ジュリア集合'),
        question: text('Which points escape to infinity?', 'Quels points partent à l’infini ?', '無限に遠ざかる点はどれ？'),
        gesture: text('Tap the fractal to follow another point.', 'Touchez la fractale pour suivre un autre point.', '図をタップして別の点を追跡します。'),
        references: ['Power', 'Abs', 'I'],
        idea: text(
          'Start at any point z on the complex plane. Square it, add c and repeat. Each pixel tests one starting point. Dark points stay within radius 2 for 60 steps. Brighter points took longer to escape. The boundary of the points that never escape is the Julia set.',
          'Partez d’un point z du plan complexe. Élevez-le au carré, ajoutez c et recommencez. Chaque pixel teste un départ. Les points sombres restent dans le disque de rayon 2 pendant 60 étapes. Les plus clairs mettent plus de temps à en sortir. La frontière des points qui restent à jamais est l’ensemble de Julia.',
          '複素平面上の点 z を 2 乗し、c を足す操作を繰り返します。各画素が出発点です。暗い点は 60 回後も半径 2 以内にあり、明るい点ほど外に出るまでに時間がかかりました。永遠に外に出ない点の集まりの境界がジュリア集合です。',
        ),
        challenge: text('Watch the sequence starting from 0. Find c so it leaves 0, then returns in two steps.', 'Observez la suite qui part de 0. Trouvez c pour qu’elle quitte 0 et y revienne en deux étapes.', '0 から出発する数列を見て、1 回目で 0 を離れ、2 回目で 0 に戻る c を探しましょう。'),
        hint: text('The first step gives c and the second gives c² + c. Try a negative number whose square is its opposite.', 'Le premier pas donne c et le second c² + c. Essayez un nombre négatif dont le carré est son opposé.', '1 回目は c、2 回目は c² + c です。2 乗すると符号が逆になる負の数を試しましょう。'),
        insight: text('At c = −1, the sequence cycles between 0 and −1 forever. A nearby point can take many steps to settle into this cycle or escape. The picture estimates the boundary with a finite test.', 'Pour c = −1, la suite alterne entre 0 et −1. Un autre point peut mettre longtemps à rejoindre ce cycle ou à s’échapper. L’image estime la frontière avec un nombre fini de tests.', 'c = −1 のとき 0 と −1 を交互に繰り返します。別の点がこの周期に近づいたり、外に出たりするまでには時間がかかることがあります。図は有限回の計算で境界を近似しています。'),
        control: text('Offset c', 'Constante c', '定数 c'),
        min: -2, max: 0.5, initial: -1.25, step: 0.05, playMs: 260,
        readout: c => `z → z² ${c < 0 ? '−' : '+'} ${Math.abs(c)}`,
        expression: c => {
          const offset = `(${Math.round(c*20)}/20)`
          return `{0, ${offset}, ${offset}^2 + ${offset}}`
        },
        solved: c => c === -1,
      },
    ],
  },
]

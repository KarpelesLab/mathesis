import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'matrixfunctions',
  title: t(
    'Can a machine make half a stretch?',
    'Comment faire la moitié d’un étirement ?',
    '引き伸ばす操作を半分にできる？',
  ),
  subtitle: t(
    'Resize a drawing, spin it smoothly and measure how a tiny skew travels through two passes.',
    'Changez la taille d’un dessin, faites-le tourner et suivez une légère déformation pendant deux passages.',
    '絵を伸ばし、滑らかに回し、わずかな傾きが 2 回の操作でどう広がるかを追います。',
  ),
  lessons: [
    {
      id: 'stretch',
      title: t('Two trips through a printer', 'Deux passages à l’imprimante', '印刷を 2 回繰り返す'),
      references: ['Dot', 'Sqrt', 'Log'],
      expression: '{Dot[{{2,0},{0,3}},{{2,0},{0,3}}],Sqrt[4],Sqrt[9],N[Log[9]/2,12]}',
      steps: [
        {
          heading: t('The printer has two settings', 'Deux réglages indépendants', '縦横で異なる倍率'),
          body: t(
            'A little sailboat fits on paper two units wide and one tall. The printer doubles every horizontal distance and triples every vertical one. A matrix records where a step right and a step up land. Each direction stays on its own axis, so two entries are zero.',
            'Un voilier tient sur un papier de deux unités sur une. L’imprimante double les distances horizontales et triple les verticales. Une matrice indique où arrive un pas vers la droite puis un pas vers le haut. Chaque direction garde son axe, d’où les deux zéros.',
            '幅 2、高さ 1 の紙に船を描きました。印刷すると横は 2 倍、縦は 3 倍。行列には右へ 1 歩と上へ 1 歩がそれぞれどこへ移るかを記録します。方向が混ざらないので 0 が二つ入ります。',
          ),
          formula: 'A=\\begin{pmatrix}2&0\\\\0&3\\end{pmatrix},\\quad (x,y)\\mapsto(2x,3y)',
          animated: true,
        },
        {
          heading: t('Print the print', 'Réimprimer la copie', '印刷した紙をもう一度'),
          body: t(
            'Send the result through again. Across the page we multiply by 2 twice. Up the page we multiply by 3 twice. The final paper is eight units wide and nine tall. Squaring a matrix means applying its action twice.',
            'Repassez la copie. On multiplie deux fois par 2 en largeur et deux fois par 3 en hauteur. La page mesure maintenant huit unités sur neuf. Élever une matrice au carré, c’est répéter son action.',
            'もう一度印刷します。横は 2 倍を 2 回、縦は 3 倍を 2 回。紙の幅は 8、高さは 9 になります。行列の二乗は、同じ操作を 2 回することです。',
          ),
          formula: 'A^2=\\begin{pmatrix}4&0\\\\0&9\\end{pmatrix}=B',
        },
        {
          heading: t('Find the halfway copy', 'Retrouver l’étape à mi-chemin', '途中の紙を復元する'),
          body: t(
            'Given only the final scale factors 4 and 9, look for two identical passes. Their positive factors must be 2 and 3. A matrix square root solves that puzzle. A logarithm lets us divide the journey into any number of equal stages because it turns multiplication into addition.',
            'Avec les seuls facteurs finaux 4 et 9, cherchons deux passages identiques. Leurs facteurs positifs sont 2 et 3. C’est la racine carrée de la matrice. Le logarithme transforme les produits en sommes et permet donc de fractionner le trajet en autant d’étapes égales que voulu.',
            '最後の倍率 4 と 9 だけから同じ 2 回の操作を探すと、正の倍率は 2 と 3 です。これが行列の平方根です。対数は掛け算を足し算に変えるので、同じ伸び率のまま好きな段数に分けられます。',
          ),
          formula: 'B^t=\\mathrm{diag}(e^{t\\log4},e^{t\\log9})',
          animated: true,
          note: t(
            'For this positive diagonal matrix, each axis has its own rate. Native puremp offers matrix_powi for integer powers and matrix_pow, matrix_sqrt and matrix_log for the corresponding principal values here.',
            'Pour cette matrice diagonale positive, chaque axe a son rythme. Dans puremp, matrix_powi calcule les puissances entières et matrix_pow, matrix_sqrt et matrix_log donnent ici les valeurs principales correspondantes.',
            'この正の対角行列では軸ごとに伸び率を選べます。puremp には整数乗の matrix_powi と、ここで使う主値を求める matrix_pow、matrix_sqrt、matrix_log があります。',
          ),
        },
      ],
    },
    {
      id: 'turn',
      title: t('How does a turn start?', 'Comment amorcer une rotation ?', 'どうやって回り始める？'),
      references: ['Dot', 'Sin', 'Cos'],
      expression: '{Dot[{{0,-1},{1,0}},{{0,-1},{1,0}}],Cos[Pi/3],Sin[Pi/3]}',
      steps: [
        {
          heading: t('A push to the side', 'Une poussée de côté', '横向きの力'),
          body: t(
            'To move around a circle, point your velocity across your radius. At the rightmost point you move up. At the top you move left. The same rule works everywhere. Call this quarter turn J.',
            'Pour longer un cercle, dirigez la vitesse perpendiculairement au rayon. À droite on monte, au sommet on part à gauche. La même règle vaut partout. Appelons J ce quart de tour.',
            '円周を進む速度は半径に垂直です。右端では上向き、上端では左向きになります。どこでも使えるこの 90 度の回転を J と呼びます。',
          ),
          formula: 'J\\binom{x}{y}=\\binom{-y}{x}',
        },
        {
          heading: t('Where do four turns lead?', 'Où mènent quatre quarts de tour ?', '4 回続けると？'),
          body: t(
            'Apply J to the rightward arrow. It points up, left, down, then right again. Two turns reverse any arrow. This is why every second power of J contributes a change of sign.',
            'Appliquons J à la flèche vers la droite. Elle pointe en haut, à gauche, en bas puis à droite. Deux tours de ce type renversent toute flèche. Le signe change donc toutes les deux puissances de J.',
            '右向きの矢印に J を繰り返すと、上、左、下、右と回ります。2 回でどの矢印も逆を向きます。だから J の累乗では 2 段ごとに符号が変わります。',
          ),
          formula: 'J^2=-I,\\qquad J^4=I',
          animated: true,
        },
        {
          heading: t('Fill the gaps between turns', 'Entre deux quarts de tour', '回転の間を埋める'),
          body: t(
            'Take a very short time step h. Add h times the sideways velocity to your position, then update the velocity. In the limit of tiny steps, after time t the motion is the matrix exponential. Its even powers give cosine and its odd powers give sine times J.',
            'Pendant un temps très court h, ajoutons h fois la vitesse latérale à la position puis réévaluons la vitesse. À la limite des petits pas, le mouvement au temps t est l’exponentielle de matrice. Les puissances paires donnent le cosinus et les impaires le sinus multiplié par J.',
            '短い時間 h だけ進むには、位置に横向きの速度の h 倍を足し、速度を更新します。刻みを限りなく小さくしたときの時刻 t の動きが行列指数関数です。偶数乗が余弦、奇数乗が正弦に J を掛けた項になります。',
          ),
          formula: 'e^{tJ}=I\\cos t+J\\sin t',
          animated: true,
          note: t(
            'Expand I + tJ + (tJ)²/2! + … and use J² = −I. Native matrix_exp acts on the whole matrix. Exponentiating its individual entries would even turn the zeros of a zero matrix into ones.',
            'Développez I + tJ + (tJ)²/2! + … avec J² = −I. La fonction native matrix_exp traite la matrice entière. Appliquée case par case, l’exponentielle changerait même tous les zéros de la matrice nulle en uns.',
            'I + tJ + (tJ)²/2! + … を展開し、J² = −I を使います。puremp の matrix_exp は行列全体に作用します。成分ごとに指数関数を取ると零行列でさえ全成分が 1 になります。',
          ),
        },
      ],
    },
    {
      id: 'skew',
      title: t('A printer slightly out of line', 'Une imprimante un peu de travers', '印刷のわずかなずれ'),
      references: ['Dot'],
      expression:
        '{Dot[{{2,0},{0,3}},{{0,1},{0,0}}],Dot[{{0,1},{0,0}},{{2,0},{0,3}}],Dot[{{2,1/10},{0,3}},{{2,1/10},{0,3}}]}',
      steps: [
        {
          heading: t('First pass slips', 'Le premier passage dévie', '1 回目だけずれる'),
          body: t(
            'Return to our printer. The top of a vertical line one unit high slips right by h during the first pass. The clean second pass doubles that horizontal slip. The final top is 2h to the right of its target.',
            'Revenons à l’imprimante. Au premier passage, le haut d’un trait vertical d’une unité glisse de h vers la droite. Le second passage, bien réglé, double le décalage horizontal. Le sommet finit à 2h de la cible.',
            '印刷に戻りましょう。高さ 1 の縦線の上端が 1 回目に右へ h ずれます。2 回目が正しくても横のずれは 2 倍になります。最後の上端は目標より右へ 2h ずれています。',
          ),
          formula: 'E(x,y)=(y,0),\\qquad AE=2E',
        },
        {
          heading: t('Second pass slips', 'Le second passage dévie', '2 回目だけずれる'),
          body: t(
            'Swap the order. A clean first pass makes the line three times taller. The same defect shifts each point by h times its incoming height. Now the top moves 3h. Multiplication in reverse order gives a different result.',
            'Inversons l’ordre. Le premier passage correct triple la hauteur du trait. Le même défaut décale chaque point de h fois sa hauteur d’entrée. Le sommet se déplace de 3h. Inverser l’ordre du produit change le résultat.',
            '順番を入れ替えます。正常な 1 回目で高さが 3 倍。ずれは印刷前の高さの h 倍なので、今度は上端が 3h 動きます。掛ける順番で答えが変わります。',
          ),
          formula: 'EA=3E\\ne AE',
        },
        {
          heading: t('Measure the combined effect', 'Mesurer l’effet cumulé', '二つの影響を合わせる'),
          body: t(
            'A real defect repeats on both passes. With h = 0.1 the top shifts 0.2 + 0.3 = 0.5. The first-order response to a tiny change in a chosen direction is a Fréchet derivative. Here it predicts the shift exactly because a purely horizontal slip has no height to slip again.',
            'Le défaut revient aux deux passages. Pour h = 0,1 le haut se décale de 0,2 + 0,3 = 0,5. La réponse au premier ordre à une petite variation dirigée est donnée par la dérivée de Fréchet. Elle est exacte ici car le décalage horizontal a une hauteur nulle.',
            '同じ不具合が 2 回起きます。h = 0.1 なら上端のずれは 0.2 + 0.3 = 0.5。ある方向への小さな変化の一次の効果を表すのがフレシェ微分です。横へのずれ自体に高さはないため、ここでは予測がぴったり合います。',
          ),
          formula: '\\mathrm D(A^2)[E]=AE+EA=5E',
          animated: true,
          note: t(
            'For general E the square also contains h²E². Here E² vanishes. The native matrix_frechet function reads the derivative from the upper right block of a larger matrix function.',
            'En général le carré contient aussi h²E². Ici E² est nul. La fonction native matrix_frechet lit la dérivée dans le bloc supérieur droit d’une fonction de matrice plus grande.',
            '一般には h²E² の項もあります。今回は E² が 0 です。puremp の matrix_frechet は大きな行列に関数を適用して右上のブロックから微分を読み取ります。',
          ),
        },
      ],
    },
  ],
} satisfies Course

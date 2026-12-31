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
            'At t = ½ we take half the log of 9, giving log 3. Exponentiating returns 3. Native puremp offers matrix_powi for integer powers and matrix_pow, matrix_sqrt and matrix_log for the principal values here.',
            'À t = ½, la moitié du logarithme de 9 vaut log 3. L’exponentielle redonne 3. Dans puremp, matrix_powi calcule les puissances entières et matrix_pow, matrix_sqrt et matrix_log les valeurs principales ici.',
            't = ½ なら 9 の対数の半分は log 3。指数関数で 3 に戻ります。puremp では整数乗は matrix_powi、ここでの主値は matrix_pow、matrix_sqrt、matrix_log で求めます。',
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
            'An exponential can fill the gaps between stretches. Can it fill the gaps between turns too? Picture a point moving counterclockwise at unit speed on a unit circle. At the rightmost point its velocity points up, at the top it points left. A quarter turn J sends each position arrow to its velocity.',
            'Une exponentielle relie les étapes d’un étirement. Peut-elle aussi relier les rotations ? Imaginons un point avançant d’une unité par seconde sur le cercle unité, en sens inverse des aiguilles d’une montre. À droite sa vitesse pointe vers le haut, au sommet vers la gauche. Le quart de tour J transforme la position en vitesse.',
            '指数関数で引き伸ばしの途中を埋められました。回転の途中も埋められるでしょうか。半径 1 の円を速さ 1 で反時計回りに動く点を考えます。右端での速度は上向き、上端では左向き。位置の矢印を 90 度回転する J で速度の向きと大きさが決まります。',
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
            'Move for a tiny time h along the tangent. Starting at position v, take the step hJv and then recompute the velocity. Each update applies I + hJ. Repeating ever smaller steps over a fixed time t gives the matrix exponential in the limit. Its even powers supply cosine and its odd powers supply sine times J.',
            'Avançons pendant un temps très court h le long de la tangente. Depuis v, ajoutons hJv puis recalculons la vitesse. Chaque pas applique I + hJ. Sur une durée t fixée, des pas de plus en plus fins donnent à la limite l’exponentielle de matrice. Les puissances paires donnent le cosinus, les impaires le sinus multiplié par J.',
            '位置 v から接線に沿って短い時間 h だけ進みます。hJv を足し、速度を更新します。毎回の操作は I + hJ です。全体の時間 t を固定して刻みを限りなく細かくすると、極限が行列指数関数です。偶数乗が余弦、奇数乗が正弦に J を掛けた項を与えます。',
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
            'Repeating tiny turns produced a visible motion. How does a tiny printing defect accumulate? Return to A, which doubles widths and triples heights. The defect shifts each point right by h times its incoming height. If a line one unit high slips only on the first pass, the second pass doubles the slip from h to 2h.',
            'Des rotations infimes répétées ont produit un mouvement visible. Comment un petit défaut d’impression s’accumule-t-il ? A double la largeur et triple la hauteur. Le défaut décale chaque point de h fois sa hauteur d’entrée vers la droite. Pour un trait de hauteur un décalé au premier passage, le second double le décalage de h à 2h.',
            '小さな回転の繰り返しで目に見える動きが生まれました。印刷のわずかなずれはどう積み重なるでしょう。A は幅を 2 倍、高さを 3 倍にします。不具合で右へずれる量は印刷前の高さの h 倍。高さ 1 の縦線が 1 回目だけずれると、次の印刷でずれは h から 2h に倍増します。',
          ),
          note: t(
            'Read AE from right to left. E gives the horizontal change per unit of h and A stretches that change on the second pass.',
            'Lisons AE de droite à gauche. E donne la variation horizontale par unité de h et A étire cette variation au deuxième passage.',
            'AE は右から左へ読みます。E が h 当たりの横ずれを表し、A が 2 回目でそのずれを伸ばします。',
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
            'Expand (A + hE)² in order. The two terms linear in h are hAE and hEA. The extra term h²E² vanishes here. Native matrix_frechet recovers the derivative from the upper right block of a larger matrix function.',
            'Développons (A + hE)² en respectant l’ordre. Les termes de degré un en h sont hAE et hEA. Le terme h²E² s’annule ici. La fonction matrix_frechet extrait la dérivée du bloc supérieur droit d’une fonction de matrice plus grande.',
            '(A + hE)² を順番に注意して展開すると h の 1 次の項は hAE と hEA。残る h²E² はここでは 0 です。matrix_frechet は大きな行列に関数を適用した右上のブロックから微分を求めます。',
          ),
        },
      ],
    },
  ],
} satisfies Course

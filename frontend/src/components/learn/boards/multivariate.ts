import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'multivariate',
  title: t('Polynomial systems', 'Systèmes polynomiaux', '多変数の連立方程式'),
  subtitle: t(
    'Ten meters of fence, six square meters of garden. Can we find every shape that fits?',
    'Dix mètres de clôture et six mètres carrés de jardin. Quelles formes sont possibles ?',
    '10 m の柵で面積 6 平方メートルの庭を作るには、どんな形があるでしょうか。',
  ),
  lessons: [
    {
      id: 'constraints',
      title: t('One garden, two rules', 'Un jardin, deux règles', '一つの庭、二つの条件'),
      references: ['PolynomialSubstitute', 'Expand', 'PolynomialIdentityQ'],
      expression: 'PolynomialSubstitute[x*y-6,x,5-y]',
      steps: [
        {
          heading: t('Bend a fence', 'Plier la clôture', '柵を曲げる'),
          body: t(
            'Use all ten meters to enclose a rectangle. Each side has a partner across from it. Put aside half the fence for one width x and one height y. As you lengthen one, the other must shorten by exactly as much.',
            'Utilisons les dix mètres pour entourer un rectangle. Chaque côté a son égal en face. Réservons la moitié de la clôture pour une largeur x et une hauteur y. Si l’une s’allonge, l’autre doit raccourcir d’autant.',
            '10 m をすべて使って長方形を囲みます。向かい合う辺の長さは同じです。柵の半分を横 x と縦 y に使います。片方を長くした分だけもう片方を短くします。',
          ),
          formula: '2x+2y=10\\quad\\Rightarrow\\quad x+y=5',
          animated: true,
        },
        {
          animated: true,
          heading: t('Turn a corner into a point', 'Transformer un coin en point', '角を点として見る'),
          body: t(
            'Pin the bottom left corner in place. Track the upper right corner. Its horizontal and vertical coordinates are exactly the side lengths. The corner traces a straight line. Every interior point on that segment describes a possible garden.',
            'Fixons le coin inférieur gauche et suivons le coin supérieur droit. Ses coordonnées sont les longueurs des côtés. Le coin suit une droite. Chaque point intérieur du segment décrit un jardin possible.',
            '左下の角を固定して右上の角を追います。角の横と縦の座標がそのまま辺の長さになります。角の軌跡は直線で、線分の両端を除くどの点も庭の候補です。',
          ),
          formula: 'y=5-x',
        },
        {
          heading: t('Ask for six square meters', 'Exiger six mètres carrés', '面積を 6 平方メートルにする'),
          body: t(
            'A second rule sets the area. For each width, divide six by that width to find the height. This draws the gold curve. A corner must lie on both paths. Two little crossings give us two possible orientations.',
            'Une deuxième règle fixe l’aire. Pour chaque largeur, divisons six par cette largeur pour obtenir la hauteur. Voici la courbe dorée. Le coin doit appartenir aux deux tracés. Les deux intersections donnent deux orientations possibles.',
            'もう一つの条件は面積です。横の長さで 6 を割ると必要な縦の長さになります。これが金色の曲線です。角は両方の線上になければなりません。二つの交点が庭の二つの向きを表しています。',
          ),
          formula: 'xy=6\\quad\\Rightarrow\\quad y=6/x',
          note: t(
            'Read one crossing as a pair of numbers. At width 2 the fence gives height 5 − 2 and the area gives height 6 ÷ 2. Both say 3.',
            'Une intersection donne deux nombres. À la largeur 2 la clôture impose la hauteur 5 − 2 et l’aire impose 6 ÷ 2. Toutes deux donnent 3.',
            '交点一つが数の組です。幅 2 なら柵から決まる高さは 5 − 2、面積からは 6 ÷ 2。どちらも 3 です。',
          ),
        },
      ],
    },
    {
      id: 'elimination',
      title: t('Remove a variable', 'Éliminer une variable', '変数を一つ消す'),
      references: ['PolynomialSubstitute', 'RealRootIntervals'],
      expression: '{PolynomialSubstitute[x*y-6,x,5-y],RealRootIntervals[{6,-5,1}]}',
      steps: [
        {
          heading: t('One dial is enough', 'Un seul réglage suffit', '一つ決めれば十分'),
          body: t(
            'Can we find the two crossings without measuring a drawing? For a garden with perimeter ten, choosing the height y fixes the width at 5 − y. Put that expression in place of x in the area xy. One unknown is left.',
            'Peut-on retrouver les deux intersections sans les mesurer sur le dessin ? Pour un potager de périmètre dix, choisir la hauteur y fixe la largeur à 5 − y. Remplaçons x par cette expression dans l’aire xy. Il ne reste qu’une inconnue.',
            '図を測らずに二つの交点を求められるでしょうか。周囲が 10 の花壇で高さ y を選ぶと幅は 5 − y。面積 xy の x をこの式で置き換えると未知数は一つです。',
          ),
          formula: 'A(y)=(5-y)y',
        },
        {
          heading: t('Read all the heights', 'Lire toutes les hauteurs', 'すべての高さを読む'),
          body: t(
            'Put the chosen height along a new horizontal axis. Plot the corresponding area vertically. It peaks when the sides are equal. A horizontal line at six cuts this arch twice, once before and once after the peak.',
            'Sur un nouvel axe horizontal, portons la hauteur choisie. En vertical, indiquons l’aire correspondante. Le sommet apparaît quand les côtés sont égaux. La droite horizontale à six coupe cet arc de chaque côté du sommet.',
            '新しい横軸に選んだ縦の長さを、縦軸にはそのときの面積を取ります。両辺が同じ長さのときに頂点になります。面積 6 の水平線が頂点の前後で 1 回ずつ弧を横切ります。',
          ),
          formula: 'y^2-5y+6=0',
          note: t(
            'The notebook subtracts six from the area. The displayed equation changes every sign so the squared term is positive. Both have the same zeros.',
            'Le carnet retire six à l’aire. Dans l’équation affichée on change tous les signes pour avoir un carré positif. Les deux expressions s’annulent aux mêmes points.',
            'ノートでは面積から 6 を引きます。表示した式は 2 次の係数を正にするため全体の符号を変えています。零点は同じです。',
          ),
        },
        {
          heading: t('Recover the width', 'Retrouver la largeur', '横の長さを戻す'),
          body: t(
            'Factor the equation. Since a product is zero only if a factor is zero, the heights are exactly 2 and 3. Feed each back into the fence rule. Two orientations, one rectangle up to rotation. There are no other heights hiding between the samples.',
            'Factorisons. Pour qu’un produit soit nul, un facteur doit être nul. Les hauteurs sont donc exactement 2 et 3. Revenons à la règle de la clôture pour chacune. Les deux jardins sont identiques à une rotation près. Aucune autre hauteur ne se cache entre les mesures.',
            '因数分解します。積が 0 なら因数のどちらかが 0 なので、縦の長さは 2 と 3 だけです。それぞれを柵の式に戻します。二つの庭は回転すれば重なります。測定点の間に別の解が隠れることもありません。',
          ),
          formula: '(y-2)(y-3)=0,\\quad x=5-y',
        },
      ],
    },
    {
      id: 'basis',
      title: t('Build a Gröbner basis', 'Construire une base de Gröbner', 'グレブナー基底を作る'),
      references: ['GroebnerBasis', 'PolynomialReduce'],
      expression: '{GroebnerBasis[{x+y-5,x*y-6},{x,y}],PolynomialReduce[x^2+y^2-13,{x+y-5,y^2-5*y+6},{x,y}]}',
      steps: [
        {
          heading: t('Line up matching terms', 'Aligner les termes semblables', '同じ項をそろえる'),
          body: t(
            'Substitution removed x. We can achieve the same cancellation by lining up terms. Write the fence and area rules as x + y − 5 = 0 and xy − 6 = 0. Multiply the first by y to produce the same xy as in the second. Subtract to leave just y and its powers.',
            'La substitution a éliminé x. On y arrive aussi en alignant les termes. Écrivons les règles de clôture et d’aire sous la forme x + y − 5 = 0 et xy − 6 = 0. Multiplions la première par y pour faire apparaître le même xy. Par soustraction on ne garde qu’un polynôme en y.',
            '代入で x を消しましたが、項をそろえてもできます。柵と面積の条件を x + y − 5 = 0 と xy − 6 = 0 と書きます。最初の式に y を掛けると同じ xy が現れ、引けば y の多項式だけが残ります。',
          ),
          formula: 'y(x+y-5)-(xy-6)=y^2-5y+6',
          note: t(
            'To choose which terms to cancel first, compare powers of x, then powers of y in a tie. This dictionary-like rule is called lexicographic order.',
            'Pour choisir les termes à éliminer, comparons les exposants de x, puis ceux de y en cas d’égalité. C’est l’ordre lexicographique, comme dans un dictionnaire.',
            '消去の順を決めるにはまず x の指数を比べ、同じなら y の指数を比べます。辞書の並びに似たこの決め方を辞書式順序と呼びます。',
          ),
        },
        {
          heading: t('Keep a better pair', 'Garder une meilleure paire', '扱いやすい組に変える'),
          body: t(
            'Keep the fence rule and the equation in y. Use the first to replace x and the second to replace y². Their leading terms share no variable, so the two rules always agree on the final remainder. Such a set of equations is a Gröbner basis. Here every remainder is a constant plus a multiple of y.',
            'Gardons la règle de clôture et l’équation en y. La première remplace x et la seconde remplace y². Leurs termes dominants n’ont aucune variable commune. Les deux règles donnent donc toujours le même reste final. Cet ensemble est une base de Gröbner. Ici le reste est une constante plus un multiple de y.',
            '柵の条件と y の式を残します。一方は x、もう一方は y² の置換に使います。先頭の項に共通の変数がないので、どちらから始めても最後の余りは一致します。これがグレブナー基底です。ここでは余りは定数と y の定数倍の和になります。',
          ),
          formula: 'x\\mapsto5-y,\\qquad y^2\\mapsto5y-6',
        },
        {
          heading: t(
            'Prove a new fact in one pass',
            'Prouver une propriété d’un seul coup',
            '新しい性質をまとめて証明する',
          ),
          body: t(
            'How long a path runs across the diagonal? Its squared length is x² + y². Replace x, then replace y². All variable terms cancel, leaving 13. Reducing the squared length minus 13 gives zero, a certificate valid for every solution of our two rules.',
            'Quelle longueur pour le chemin en diagonale ? Son carré vaut x² + y². Remplaçons x puis y². Tous les termes variables disparaissent et il reste 13. Réduire le carré de la longueur moins 13 donne zéro, une preuve valable pour toutes les solutions.',
            '対角線を通る小道の長さはどうでしょう。長さの 2 乗は x² + y² です。x を置き換えてから y² も置き換えると変数がすべて消えて 13 が残ります。長さの 2 乗から 13 を引いた式の余りが 0 になり、すべての解について証明できます。',
          ),
          formula: 'x^2+y^2=25-10y+2y^2=13',
        },
      ],
    },
  ],
} satisfies Course

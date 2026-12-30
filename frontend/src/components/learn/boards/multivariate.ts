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
            'Choose the height y. The fence rule determines the width as 5 − y. Substitute that expression into the area. The result depends on the height alone. We have eliminated x.',
            'Choisissons la hauteur y. La clôture impose alors une largeur de 5 − y. Remplaçons la largeur dans le produit. L’aire ne dépend plus que de la hauteur. Nous avons éliminé x.',
            '縦の長さ y を選べば、柵の条件から横は 5 − y に決まります。これを面積の式に代入すると、縦の長さだけの式になります。変数 x を消去できました。',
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
            'Write both rules with zero on the right. Rank terms by the exponent of x first, breaking ties with y. This is lexicographic order. The leading terms are x and xy. Multiply the first row by y, then subtract the second. The two copies of xy cancel.',
            'Écrivons les deux règles avec zéro à droite. Classons les termes par exposant de x, puis de y en cas d’égalité. C’est l’ordre lexicographique. Les termes dominants sont x et xy. Multiplions la première ligne par y et retirons la seconde. Les deux xy s’annulent.',
            '両方の条件を右辺 0 の式にします。x の指数を先に、同じなら y の指数を比べる辞書式順序を使います。先頭の項は x と xy です。第 1 式を y 倍して第 2 式を引くと、二つの xy が消えます。',
          ),
          formula: 'y(x+y-5)-(xy-6)=y^2-5y+6',
        },
        {
          heading: t('Keep a better pair', 'Garder une meilleure paire', '扱いやすい組に変える'),
          body: t(
            'Keep the fence equation and the new quadratic. We can reverse the subtraction to recover the old area equation. Their leading terms x and y² share no variable, so this pair is already a Gröbner basis. Its replacement rules reduce any polynomial to a unique remainder of the form a + by.',
            'Gardons l’équation de la clôture et le nouveau trinôme. La soustraction est réversible et redonne l’équation de l’aire. Les termes dominants x et y² n’ont aucune variable commune. Cette paire forme donc une base de Gröbner. Ses règles ramènent tout polynôme à un reste unique de forme a + by.',
            '柵の式と新しい二次式を残します。引き算を逆にすれば元の面積の式が戻ります。先頭の項 x と y² は共通の変数を持たないので、この組は既にグレブナー基底です。この規則でどんな多項式も a + by の形の一意の余りに簡約できます。',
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

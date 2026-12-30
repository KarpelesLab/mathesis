import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'numberfields',
  title: t('A diagonal as a new unit', 'Une diagonale comme nouvelle unité', '対角線を単位にする'),
  subtitle: t(
    'Keep a square’s diagonal exact and turn multiplication into a map of the plane.',
    'Gardez la diagonale d’un carré exacte et transformez le produit en une application du plan.',
    '正方形の対角線を正確に扱い、掛け算を平面の変換として眺めます。',
  ),
  lessons: [
    {
      id: 'diagonal',
      title: t('Measure without rounding', 'Mesurer sans arrondir', '丸めずに測る'),
      references: ['NumberField', 'FieldCoordinates'],
      expression: '{NumberField[{-2,0,1}]^2,FieldCoordinates[3+2*NumberField[{-2,0,1}]]}',
      steps: [
        {
          heading: t('Two kinds of rulers', 'Deux sortes de règles', '二種類のものさし'),
          body: t(
            'Take a square of side one. Its diagonal crosses one unit right and one up. Pythagoras tells us that a square built on this diagonal has area two.',
            'Prenez un carré de côté un. Sa diagonale avance d’une unité vers la droite et d’une vers le haut. Par Pythagore, le carré construit sur cette diagonale a une aire de deux.',
            '一辺が 1 の正方形の対角線は右と上へ 1 ずつ進みます。三平方の定理より、対角線を一辺にした正方形の面積は 2 です。',
          ),
          formula: 'd^2=1^2+1^2=2',
        },
        {
          heading: t('Keep a spare ruler', 'Garder une seconde règle', '二本目はそのまま'),
          body: t(
            'We cannot write the diagonal as a ratio of whole numbers. Keep its length d as a second unit. Rotate it down to compare both rulers on a line.',
            'La diagonale ne s’écrit pas comme rapport de deux entiers. Gardons sa longueur d comme seconde unité. Rabattons-la pour comparer les deux règles sur une droite.',
            '対角線の長さは整数の比で表せません。長さ d のまま二本目のものさしにし、回転させて辺と比べます。',
          ),
          formula: 'd=\\sqrt 2',
          animated: true,
        },
        {
          heading: t('Pack a length in a pair', 'Deux nombres pour une longueur', '長さを数の組に'),
          body: t(
            'Lay three short rulers and two diagonals end to end. The pair (3, 2) records the exact total. With rational counts, even half a diagonal fits.',
            'Alignez trois côtés et deux diagonales. Le couple (3, 2) enregistre le total exact. Des coefficients rationnels permettent même une demi-diagonale.',
            '辺を 3 本、対角線を 2 本つなげます。組 (3, 2) で長さを正確に記録できます。有理数を使えば対角線の半分も表せます。',
          ),
          formula: '(a,b)\\longleftrightarrow a+b\\sqrt2',
        },
      ],
    },
    {
      id: 'products',
      title: t('Why two slots suffice', 'Pourquoi deux cases suffisent', '二つの枠で十分な理由'),
      references: ['FieldCoordinates', 'FieldMinimalPolynomial'],
      expression: '{FieldCoordinates[(1+NumberField[{-2,0,1}])^2],FieldMinimalPolynomial[1+NumberField[{-2,0,1}]]}',
      steps: [
        {
          heading: t('Cut a larger square', 'Découper un grand carré', '大きな正方形を切る'),
          body: t(
            'Build a side from one short ruler and one diagonal. Cut in both directions at the join. Each of the four areas is a product we can read off.',
            'Formez un côté avec une règle courte et une diagonale. Coupez dans les deux sens à la jonction. On lit un produit dans chacune des quatre aires.',
            '辺 1 本と対角線 1 本をつないで正方形を作ります。継ぎ目で縦横に切ると、四つの面積がそれぞれ積を表します。',
          ),
          formula: '(1+d)^2=1+d+d+d^2',
        },
        {
          heading: t('Fold the new power away', 'Réduire la nouvelle puissance', '新しいべきは要らない'),
          body: t(
            'The large corner looks like a third kind of piece. Its area is exactly two. Reading the four tiles now gives three units and two diagonals.',
            'Le grand coin semble d’une troisième sorte. Son aire vaut exactement deux. Les quatre carreaux donnent donc trois unités et deux diagonales.',
            '大きい角は新しい種類のようですが、面積はちょうど 2。四つ合わせると 3 と対角線 2 本分です。',
          ),
          formula: '(1+d)^2=3+2d',
        },
        {
          heading: t('A rule that always works', 'Une règle générale', 'いつでも使える規則'),
          body: t(
            'Replace both rulers by any rational multiples. Every product still lands in the same two slots because every d² becomes 2. This is multiplication in a number field.',
            'Remplacez chaque longueur par un multiple rationnel. Tout produit tient encore dans deux cases puisque chaque d² vaut 2. C’est le produit dans un corps de nombres.',
            'それぞれの長さを有理数倍しても、d² を 2 に置き換えれば積は必ず二つの枠に収まります。これが数体の中の掛け算です。',
          ),
          formula: '(a+bd)(c+ed)=(ac+2be)+(ae+bc)d',
        },
      ],
    },
    {
      id: 'norm',
      title: t('What does the norm measure?', 'Que mesure la norme ?', 'ノルムが測るもの'),
      references: ['FieldMatrix', 'FieldNorm', 'FieldTrace', 'FieldEmbeddings'],
      expression:
        '{FieldMatrix[1+NumberField[{-2,0,1}]],FieldNorm[1+NumberField[{-2,0,1}]],FieldTrace[1+NumberField[{-2,0,1}]]}',
      steps: [
        {
          heading: t('Coordinates become a grid', 'Les coordonnées du quadrillage', '組を方眼に置く'),
          body: t(
            'Draw the first slot horizontally and the second vertically. The two rulers become basis arrows. Track where multiplication by 1 + d sends their tips.',
            'Portez la première case à l’horizontale et la seconde à la verticale. Les règles deviennent deux vecteurs de base. Suivons leurs images par multiplication par 1 + d.',
            '一つ目の枠を横、二つ目を縦に取ります。二本のものさしが基底ベクトルになります。1 + d を掛けたときの矢印の先を追いましょう。',
          ),
          formula: '1\\mapsto(1,1),\\qquad d\\mapsto(2,1)',
        },
        {
          heading: t('Watch the orientation flip', 'L’orientation s’inverse', '向きが裏返る'),
          body: t(
            'The green arrow ends at (1, 1) and the gold at (2, 1). Their parallelogram keeps area one, but the order reverses. The signed area, or determinant, is the field norm.',
            'La flèche verte arrive en (1, 1) et la dorée en (2, 1). Le parallélogramme garde une aire de un mais l’ordre s’inverse. L’aire signée, le déterminant, est la norme.',
            '緑の矢印は (1, 1)、金色は (2, 1) に届きます。平行四辺形の面積は 1 のまま、向きが逆になります。この符号付き面積、つまり行列式が体のノルムです。',
          ),
          formula: '\\det\\begin{pmatrix}1&2\\\\1&1\\end{pmatrix}=-1',
          animated: true,
        },
        {
          heading: t('A second view of the same number', 'Une autre vue du même nombre', 'もう一つの見方'),
          body: t(
            'The equation for d also accepts −√2. Evaluate 1 + d with both choices. Their product is the same signed area. Their sum is 2, the trace of the matrix.',
            'L’équation de d accepte aussi −√2. Évaluez 1 + d pour les deux choix. Le produit donne la même aire signée. La somme vaut 2, la trace de la matrice.',
            'd の方程式には −√2 という解もあります。両方で 1 + d を計算すると、積は同じ符号付き面積になり、和は行列のトレース 2 になります。',
          ),
          formula: '(1+\\sqrt2)(1-\\sqrt2)=-1',
        },
      ],
    },
  ],
} satisfies Course

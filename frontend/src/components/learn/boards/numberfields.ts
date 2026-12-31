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
            'Could d be a fraction m/n in lowest terms? Then m² = 2n² makes m even. Write m = 2k and cancel two to get n² = 2k². Both numbers would be even, contradicting lowest terms. Keep the diagonal as a second ruler and rotate it onto the line.',
            'Et si d était une fraction irréductible m/n ? Alors m² = 2n² impose que m soit pair. En posant m = 2k et en simplifiant par deux, on obtient n² = 2k². Les deux nombres seraient pairs, ce qui contredit l’irréductibilité. Gardons la diagonale comme seconde règle et rabattons-la sur la droite.',
            'd がもう約分できない分数 m/n だとすると、m² = 2n² から m は偶数です。m = 2k と置いて 2 で割ると n² = 2k²。両方とも偶数ならまだ約分できて矛盾します。対角線を 2 本目の物差しとして直線上に倒しましょう。',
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
            'Two slots record a length, one for units and one for diagonals d = √2. Will two still be enough when we multiply? Try a square with side 1 + d. Cut it both ways at the join and read each tile as width times height.',
            'Deux cases suffisent pour une longueur, une pour les unités et une pour les diagonales d = √2. Suffiront-elles encore pour un produit ? Essayons un carré de côté 1 + d. Coupons-le dans les deux sens à la jonction. L’aire de chaque morceau est le produit de ses côtés.',
            '単位の本数と対角線 d = √2 の本数の二つで長さを表せました。掛け算をしても二つで足りるでしょうか。一辺 1 + d の正方形を、つなぎ目で縦横に切ります。各タイルの面積は横と縦の積です。',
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
          note: t(
            'A field also allows division by any nonzero element. Multiply 1 + d by d − 1. The result d² − 1 is exactly one, so d − 1 is its reciprocal.',
            'Dans un corps, on peut aussi diviser par tout élément non nul. Multipliez 1 + d par d − 1. On obtient d² − 1, soit un. Ainsi d − 1 est son inverse.',
            '体では 0 以外のどの数でも割れます。たとえば 1 + d に d − 1 を掛けると d² − 1 = 1 なので、d − 1 が逆数です。',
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
            'Multiplying by 1 + d changes the two numbers in the pair a + bd. To see both changes at once, plot a across and b up. The two rulers 1 and d start at (1,0) and (0,1). Follow their tips as we multiply, remembering that d² = 2.',
            'Multiplier par 1 + d change les deux coefficients de a + bd. Pour voir les deux effets, plaçons a à l’horizontale et b à la verticale. Les règles 1 et d partent de (1,0) et (0,1). Suivons leurs pointes lors de la multiplication, avec d² = 2.',
            '1 + d を掛けると a + bd の二つの係数が変わります。両方の変化を見るため、a を横、b を縦に取ります。物差し 1 と d の先端は初め (1,0) と (0,1)。d² = 2 を使って、掛けた後の行き先を追いましょう。',
          ),
          formula: '1\\mapsto(1,1),\\qquad d\\mapsto(2,1)',
        },
        {
          heading: t('Watch the orientation flip', 'L’orientation s’inverse', '向きが裏返る'),
          body: t(
            'The original arrows enclose a unit square. The new arrows (1,1) and (2,1) enclose a parallelogram of area one. The turn from green to gold has changed from counterclockwise to clockwise, giving a minus sign. This signed area factor is the determinant of the multiplication matrix, called the field norm of 1 + d.',
            'Les flèches de départ bordent un carré d’aire un. Leurs images (1,1) et (2,1) bordent un parallélogramme de même aire. Pour passer du vert au doré on tourne désormais dans le sens des aiguilles d’une montre, d’où le signe moins. Ce facteur d’aire signé est le déterminant de la multiplication, appelé norme de 1 + d.',
            '元の矢印が作る正方形も、新しい矢印 (1,1) と (2,1) が作る平行四辺形も面積は 1 です。緑から金へ回る向きが反時計回りから時計回りに変わるので、符号は負。この符号付き面積の倍率が掛け算の行列式で、1 + d のノルムと呼びます。',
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

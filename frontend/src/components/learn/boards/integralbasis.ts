import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'integralbasis',
  title: t('When a half belongs to the grid', 'Quand un demi entre dans la grille', '半分が格子に入るとき'),
  subtitle: t(
    'A golden rectangle reveals missing points in a number field. Count them by comparing two areas.',
    'Un rectangle d’or révèle des points oubliés dans un corps de nombres. Comptez-les en comparant deux aires.',
    '黄金長方形から数体の格子に隠れた点を見つけ、二つの面積から数えます。',
  ),
  lessons: [
    {
      id: 'gold',
      title: t('A rectangle that repeats', 'Un rectangle qui se répète', '繰り返す長方形'),
      references: ['AlgebraicIntegerQ', 'FieldCharacteristicPolynomial', 'FieldMinimalPolynomial'],
      expression:
        '{AlgebraicIntegerQ[(1+NumberField[{-5,0,1}])/2],AlgebraicIntegerQ[NumberField[{-5,0,1},{1/2,0}]],FieldCharacteristicPolynomial[(1+NumberField[{-5,0,1}])/2]}',
      steps: [
        {
          heading: t('Remove one square', 'Retirer un carré', '正方形を一つ取る'),
          body: t(
            'Cut a unit square from a rectangle of height one. Choose its width so the remaining rectangle has the original proportions after a quarter-turn. Call the width φ, the golden ratio.',
            'Découpons un carré unité dans un rectangle de hauteur un. Choisissons sa largeur pour que le reste retrouve les mêmes proportions après un quart de tour. Appelons cette largeur φ, le nombre d’or.',
            '高さ 1 の長方形から一辺 1 の正方形を取ります。残りを 90 度回すと元と同じ形になるように幅を選びます。この幅が黄金比 φ です。',
          ),
          formula: '\\frac{\\varphi}{1}=\\frac1{\\varphi-1}',
        },
        {
          heading: t('A rule with whole coefficients', 'Une règle à coefficients entiers', '整数係数の規則'),
          body: t(
            'Multiplying through gives a quadratic equation. Its leading coefficient is one. A root of any such monic polynomial with integer coefficients is an algebraic integer.',
            'En multipliant, on obtient une équation du second degré. Le coefficient dominant vaut un. Toute racine d’un tel polynôme unitaire à coefficients entiers est un entier algébrique.',
            '両辺を払うと最高次の係数が 1 の二次方程式です。このように最高次係数が 1 で全係数が整数の多項式の根を代数的整数といいます。',
          ),
          formula: '\\varphi^2-\\varphi-1=0',
        },
        {
          heading: t('A surprising half', 'Un demi surprenant', '意外な半分'),
          body: t(
            'The positive root is half of one plus the square root of five. Both coefficients are halves. Yet the preceding equation proves this number integral. Half alone fails because the only rational algebraic integers are ordinary integers.',
            'La racine positive vaut la moitié de un plus racine de cinq. Ses deux coefficients sont des demis. L’équation précédente prouve pourtant son intégralité. Un demi seul échoue car les seuls entiers algébriques rationnels sont les entiers ordinaires.',
            '正の根は 1 と 5 の平方根の和の半分。係数は二つとも半分ですが、前の式から代数的整数です。一方、有理数の中の代数的整数は普通の整数だけなので 1/2 は違います。',
          ),
          note: t(
            'For a direct check, put ½ into any monic polynomial of degree n with integer coefficients. Multiply by 2ⁿ. The leading term gives 1 and every other term is even. The sum cannot be zero.',
            'Pour le vérifier, remplaçons x par ½ dans un polynôme unitaire de degré n à coefficients entiers et multiplions par 2ⁿ. Le premier terme donne 1, tous les autres sont pairs. La somme ne peut être nulle.',
            '整数係数で最高次の係数が 1 の n 次式に ½ を入れ、2ⁿ を掛けます。最高次の項は 1、ほかの項はすべて偶数。和が 0 になることはありません。',
          ),
          formula: '\\varphi=\\frac{1+\\sqrt5}{2}',
        },
      ],
    },
    {
      id: 'basis',
      title: t('Fill the missing points', 'Ajouter les points manquants', '足りない点を埋める'),
      references: ['IntegralBasis', 'FieldIndex', 'FieldCoordinates'],
      expression: '{IntegralBasis[{-5,0,1}],FieldIndex[{-5,0,1}],FieldCoordinates[(1+NumberField[{-5,0,1}])/2]}',
      steps: [
        {
          heading: t('Use two directions', 'Deux directions', '二方向を使う'),
          body: t(
            'The golden ratio φ = (1 + √5)/2 is an algebraic integer even though both coefficients are halves. Where does it sit among the other numbers? Write θ = √5. For each a + bθ plot a across and b up. Start with whole steps along both axes, so 1 and θ mark two corners of one cell.',
            'Le nombre d’or φ = (1 + √5)/2 est un entier algébrique malgré ses deux coefficients égaux à un demi. Où se place-t-il parmi les autres nombres ? Posons θ = √5. Pour a + bθ, plaçons a à l’horizontale et b à la verticale. Commençons par des pas entiers sur les deux axes. Les points 1 et θ bordent alors la même case.',
            '黄金比 φ = (1 + √5)/2 は二つの係数が半分ずつでも代数的整数です。ほかの数の中でどこに位置するでしょう。θ = √5 と書き、a + bθ を横 a、縦 b の点で表します。まず両軸を 1 ずつ進むと、1 と θ は同じマスの二つの頂点になります。',
          ),
          formula: 'a+b\\theta\\longleftrightarrow(a,b)',
        },
        {
          heading: t('Add the centres', 'Ajouter les centres', '中心を加える'),
          body: t(
            'The point for φ sits at the centre of a cell. Add φ to each old point. Every cell gets a centre. Add φ again and both coordinates advance by a whole step in total, returning to the old grid.',
            'Le point φ est au centre d’une maille. Ajoutons φ à chaque ancien point. Chaque maille gagne un centre. Encore φ et les deux coordonnées ont avancé d’une unité au total. On retrouve la grille initiale.',
            'φ はマスの中心です。元の各点に φ を足すとすべてのマスに中心が加わります。もう一度足すと両方向に計 1 歩進み、元の格子に戻ります。',
          ),
          formula: '2\\varphi=1+\\theta',
        },
        {
          heading: t('Read the basis columns', 'Lire les colonnes de la base', '基底の列を読む'),
          body: t(
            'Read the first column as φ, half a step in both directions, and the second as θ, one step up. We can rebuild a horizontal step as 2φ − θ. These two directions are an integral basis because whole combinations give all algebraic integers in this field. Counting corners and centres as two types gives an index of two.',
            'La première colonne représente φ, un demi-pas dans chaque direction. La seconde vaut θ, un pas vers le haut. On retrouve un pas horizontal par 2φ − θ. Ces deux directions forment une base entière car leurs combinaisons entières donnent tous les entiers algébriques du corps. Les deux types de points, sommets et centres, donnent un indice de deux.',
            '第 1 列の φ は両方向に半歩、第 2 列の θ は上に 1 歩です。横の 1 歩は 2φ − θ で作れます。この二つを整数倍して足すとこの体の代数的整数がすべて得られるため、整基底と呼びます。点の種類は頂点と中心の二つなので、指数は 2 です。',
          ),
          note: t(
            'In the notebook, read each column of IntegralBasis from top to bottom. FieldIndex counts how many copies of the original grid fit in the new one.',
            'Dans le carnet, lisez chaque colonne de IntegralBasis de haut en bas. FieldIndex compte les copies décalées du réseau initial qui composent le nouveau.',
            'ノートでは IntegralBasis の各列を上から下に読みます。FieldIndex は元の格子をいくつずらして重ねると新しい格子になるかを表します。',
          ),
          formula: '\\begin{pmatrix}1/2&0\\\\1/2&1\\end{pmatrix}',
        },
      ],
    },
    {
      id: 'area',
      title: t('Measure the change', 'Mesurer le changement', '変化を測る'),
      references: ['FieldSignature', 'FieldEmbeddings', 'PolynomialDiscriminant', 'FieldDiscriminant'],
      expression:
        '{FieldSignature[{-5,0,1}],FieldEmbeddings[NumberField[{-5,0,1}]],PolynomialDiscriminant[{-5,0,1}],FieldDiscriminant[{-5,0,1}]}',
      steps: [
        {
          heading: t('Use the two real roots', 'Les deux racines réelles', '二つの実根を使う'),
          body: t(
            'Adding the centres doubles the number of points per cell. How does that change area? First redraw the grid using the two solutions of θ² = 5. Evaluate each a + bθ once with √5 and once with −√5. These two readings, called embeddings, give the new coordinates. Two real readings and no complex pairs give signature (2,0).',
            'Ajouter les centres double la densité des points. Comment l’aire change-t-elle ? Redessinons la grille avec les deux solutions de θ² = 5. Évaluons chaque a + bθ avec √5 puis avec −√5. Ces deux lectures, appelées plongements, donnent les nouvelles coordonnées. Les deux sont réelles, sans paire complexe, d’où la signature (2,0).',
            '中心を加えると点の密度が倍になります。面積はどう変わるでしょう。まず θ² = 5 の二つの解で格子を描き直します。a + bθ に √5 と −√5 をそれぞれ代入した値を新しい座標にします。これらの写像を埋め込みと呼びます。実埋め込み二つ、非実の共役対なしで、符号は (2,0) です。',
          ),
          formula: 'a+b\\theta\\mapsto(a+b\\sqrt5,a-b\\sqrt5)',
        },
        {
          heading: t('An area squared', 'Une aire au carré', '面積の二乗'),
          body: t(
            'In these coordinates one becomes (1,1) and θ becomes a pair of opposite square roots. The old cell has area twice the square root of five by the determinant. Squaring gives the defining polynomial’s discriminant.',
            'Un devient (1,1) et θ donne deux racines opposées. Le déterminant donne une aire de deux racines de cinq pour l’ancienne maille. Son carré est le discriminant du polynôme de départ.',
            '1 は (1,1)、θ は正負の平方根の組になります。行列式から元のマスの面積は 2√5。その二乗が定義多項式の判別式です。',
          ),
          formula: '(2\\sqrt5)^2=20',
        },
        {
          heading: t(
            'Halve the area, quarter the square',
            'Demi-aire, quart du carré',
            '面積は半分、二乗は 4 分の 1',
          ),
          body: t(
            'Adding centres halves the area of a basic cell. Its square is the field discriminant, five. The old discriminant is the new one times the square of the index.',
            'Ajouter les centres divise l’aire d’une maille de base par deux. Son carré donne le discriminant du corps, cinq. L’ancien discriminant vaut le nouveau multiplié par le carré de l’indice.',
            '中心を加えると基本領域の面積は半分。その二乗 5 が体の判別式です。元の判別式は体の判別式に指数の二乗を掛けた値になります。',
          ),
          formula: '20=2^2\\cdot5',
        },
      ],
    },
  ],
} satisfies Course

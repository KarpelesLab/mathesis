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
            'Write θ for the positive square root of five. Draw a + bθ as a point with horizontal coordinate a and vertical coordinate b. Whole steps in the two directions give the first grid.',
            'Notons θ la racine positive de cinq. Représentons a + bθ par le point d’abscisse a et d’ordonnée b. Les pas entiers dans les deux directions donnent la première grille.',
            '5 の正の平方根を θ とし、a + bθ を横 a、縦 b の点で描きます。両方向に整数歩進んで得られるのが最初の格子です。',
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
            'IntegralBasis returns columns for φ and θ. Their whole combinations give every algebraic integer in this field. The old horizontal step is twice φ minus θ. There are two kinds of point relative to the old grid, corners and centres. This count is the index.',
            'IntegralBasis donne en colonnes φ et θ. Leurs combinaisons entières engendrent tous les entiers algébriques du corps. Le pas horizontal vaut deux φ moins θ. Par rapport à l’ancienne grille, on distingue sommets et centres. Cet indice vaut deux.',
            'IntegralBasis の列は φ と θ です。整数倍の和でこの体の代数的整数すべてが得られます。元の横の一歩は 2φ − θ。元の格子から見ると頂点と中心の 2 種類で、これを指数 2 といいます。',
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
            'The equation for θ permits two real choices, positive and negative. These give two ways to read each number, called embeddings. Use those two readings as new coordinates. The signature counts two real embeddings and zero complex pairs.',
            'L’équation de θ admet deux choix réels, positif et négatif. Ils donnent deux lectures de chaque nombre, les plongements. Prenons ces lectures comme coordonnées. La signature compte deux plongements réels et zéro paire complexe.',
            'θ の式には正負二つの実根があります。各数をこの二通りで読む方法が埋め込みです。二つの値を新しい座標にします。符号数は実埋め込み 2 個、複素共役の組 0 個です。',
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

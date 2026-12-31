import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'eisenstein',
  title: t('Eisenstein series', 'Séries d’Eisenstein', 'アイゼンシュタイン級数'),
  subtitle: t(
    'How does a pile of cubes become a building block for modular forms?',
    'Comment un ensemble de cubes devient-il une brique des formes modulaires ?',
    '立方体の集まりがどうやってモジュラー形式の材料になるのでしょうか。',
  ),
  lessons: [
    {
      id: 'divisors',
      title: t('Build a cube for every divisor', 'Un cube pour chaque diviseur', '約数ごとに立方体を作る'),
      references: ['DivisorSigma', 'DivisorSigmaSum'],
      expression: '{DivisorSigma[3,6],DivisorSigmaSum[3,6]}',
      steps: [
        {
          heading: t('Measure a strip', 'Mesurer une bande', '帯を測る'),
          body: t(
            'A strip is six units long. A tile of length two covers it three times without a gap. Try every whole length. Only one, two, three and six fit exactly. Those are the divisors of six.',
            'Une bande mesure six unités. Trois carreaux de longueur deux la couvrent parfaitement. Essayons toutes les longueurs entières. Seules les longueurs un, deux, trois et six conviennent. Ce sont les diviseurs de six.',
            '長さ 6 の帯に長さ 2 のタイルが 3 枚ぴったり並びます。整数の長さをすべて試すと 1、2、3、6 だけがぴったり。これが 6 の約数です。',
          ),
        },
        {
          heading: t('Turn lengths into volumes', 'Transformer les longueurs en volumes', '長さを体積に変える'),
          body: t(
            'Build a cube on each successful length. The largest holds 216 unit cubes. The other three together contribute 36 more. We have taken a divisor sum with exponent three.',
            'Construisons un cube par longueur retenue. Le plus grand contient 216 cubes unités. Les trois autres en apportent encore 36. C’est une somme de diviseurs à la puissance trois.',
            '使える長さを一辺とする立方体を作ります。最大のものは単位立方体 216 個分。残り三つでさらに 36 個分。約数の 3 乗の和です。',
          ),
          formula: '\\sigma_3(6)=1+8+27+216=252',
        },
        {
          heading: t('Keep a ledger', 'Tenir un registre', '順に記録する'),
          body: t(
            'Repeat for strips of lengths one through six. The list starts 1, 9, 28, 73, 126, 252. A column gives one divisor sum. Adding all six columns gives the running total, 489.',
            'Recommençons pour les longueurs de un à six. La liste commence par 1, 9, 28, 73, 126, 252. Chaque colonne donne une somme de diviseurs. Leur total cumulé vaut 489.',
            '長さ 1 から 6 の帯でも繰り返すと、1、9、28、73、126、252 です。各列が一つの約数和です。6 列を足すと累計は 489 です。',
          ),
          formula: '\\sum_{n=1}^6\\sigma_3(n)=489',
          note: t(
            'For the column at four, only 1, 2 and 4 fit. Their cubes sum to 1 + 8 + 64 = 73.',
            'Dans la colonne de quatre, seuls 1, 2 et 4 conviennent. Leurs cubes donnent 1 + 8 + 64 = 73.',
            '4 の列では 1、2、4 だけがぴったりです。立方数の和は 1 + 8 + 64 = 73 です。',
          ),
        },
      ],
    },
    {
      id: 'series',
      title: t('Pack the ledger into a series', 'Ranger le registre dans une série', '記録を級数に詰める'),
      references: ['QExpansion', 'EulerCoefficients'],
      expression: '{QExpansion["Eisenstein",6,4],EulerCoefficients[{1,-9,8},3]}',
      steps: [
        {
          heading: t('A place for every length', 'Une place pour chaque longueur', '長さごとに置き場を作る'),
          body: t(
            'Keep track of the cube totals by giving the column for length n a label qⁿ. A tile of length two fits at 2, 4, 6 and every later even length. Its row is 8q² + 8q⁴ + 8q⁶ + … . Each row is geometric. Adding down the columns gives the divisor sums again.',
            'Suivons les volumes en donnant à la colonne de longueur n l’étiquette qⁿ. Un carreau de longueur deux convient en 2, 4, 6 et à chaque longueur paire suivante. Sa ligne est 8q² + 8q⁴ + 8q⁶ + … . Chaque ligne est géométrique. Additionner par colonne redonne les sommes de diviseurs.',
            '立方体の体積を記録するため、長さ n の列に qⁿ という印をつけます。長さ 2 のタイルは 2、4、6 と偶数の長さに合い、行は 8q² + 8q⁴ + 8q⁶ + … と続きます。各行は等比級数で、列ごとに足すと約数和に戻ります。',
          ),
          formula: '\\sum_{n\\ge1}\\sigma_3(n)q^n=\\sum_{d\\ge1}\\frac{d^3q^d}{1-q^d}',
        },
        {
          heading: t('Why the number 240?', 'Pourquoi 240 ?', 'なぜ 240 倍？'),
          body: t(
            'To make a modular form, the constant term has to fit the same symmetry as the other terms. For the weight-four Eisenstein series, keeping the coefficient of q at one requires a constant of 1/240. Multiply the whole series by 240 to start at one. The 9 at q² becomes 2160.',
            'Dans une forme modulaire, la constante doit respecter la même symétrie que les autres termes. Pour la série d’Eisenstein de poids quatre, fixer à un le coefficient de q impose une constante de 1/240. Multiplions toute la série par 240 pour commencer par un. Le 9 de q² devient 2160.',
            'モジュラー形式では定数項も他の項と同じ対称性を満たす必要があります。重さ 4 のアイゼンシュタイン級数で q の係数を 1 とすると定数項は 1/240。全体を 240 倍すれば定数項が 1 になり、q² の 9 は 2160 になります。',
          ),
          formula: 'E_4(q)=1+240q+2160q^2+\\cdots',
        },
        {
          heading: t('Zoom into powers of two', 'Isoler les puissances de deux', '2 のべきだけを取り出す'),
          body: t(
            'Return to the unscaled ledger. At lengths 1, 2, 4, 8 the cube sizes grow by a factor of eight. Summing them gives 1, 9, 73, 585. A local Euler factor records this subsequence with one power of X per doubling.',
            'Revenons au premier registre. Pour les longueurs 1, 2, 4, 8 les volumes sont multipliés par huit. Les sommes donnent 1, 9, 73, 585. Un facteur eulérien local enregistre cette suite avec une puissance de X par doublement.',
            '倍率を戻した記録で長さ 1、2、4、8 を見ると立方体の体積は 8 倍ずつです。和は 1、9、73、585。2 倍の回数を X の指数にして局所オイラー因子に記録できます。',
          ),
          formula: '\\frac1{(1-X)(1-8X)}=\\frac1{1-9X+8X^2}',
        },
      ],
    },
    {
      id: 'forms',
      title: t('Match two different weights', 'Mettre deux poids à égalité', '異なる重さをそろえる'),
      references: ['QExpansion', 'RamanujanTau'],
      expression: '{QExpansion["Eisenstein",2,4],QExpansion["Eisenstein",2,6],QExpansion["J",2],RamanujanTau[2]}',
      steps: [
        {
          heading: t('Reach twelve in two ways', 'Atteindre douze de deux façons', '二通りの 12 の作り方'),
          body: t(
            'Our cube sums built E₄. Replacing cubes by fifth powers and changing the scale gives E₆. The subscripts are their weights, the exponents in a symmetry rule. Products add those exponents. Three copies of E₄ and two of E₆ therefore have matching weight twelve.',
            'Les sommes de cubes ont donné E₄. En passant aux puissances cinq et en ajustant l’échelle, on obtient E₆. Les indices sont leurs poids, les exposants d’une règle de symétrie. Un produit additionne ces exposants. Trois E₄ et deux E₆ donnent ainsi le même poids douze.',
            '立方数の和で E₄ ができました。5 乗に替えて倍率を調整すると E₆ になります。添字は重さ、つまり対称性の規則に出る指数です。積では指数が足されるので、E₄ 三つと E₆ 二つはどちらも重さ 12 です。',
          ),
          formula: '3\\times4=2\\times6=12',
        },
        {
          heading: t('Make the constant disappear', 'Faire disparaître la constante', '定数項を消す'),
          body: t(
            'Subtract the products. Both start at one, so the difference vanishes at q = 0. The coefficient of q is 720 minus negative 1008. In weight twelve and level one every such cusp form is a multiple of Δ. That first coefficient fixes the multiple.',
            'Soustrayons les produits. Tous deux commencent par un, donc la différence s’annule en q = 0. Le coefficient de q vaut 720 moins −1008. En poids douze et niveau un, toute telle forme parabolique est multiple de Δ. Le premier coefficient donne le facteur.',
            '二つの積を引きます。どちらも定数項が 1 なので q = 0 で消えます。1 次係数は 720 から −1008 を引いた値です。レベル 1 で重さ 12 の尖点形式は Δ の定数倍なので、この係数で倍率が決まります。',
          ),
          formula: 'E_4^3-E_6^2=1728\\Delta',
          note: t(
            'For the q term choose it from just one copy. Three choices give 3 × 240 = 720. Two choices give 2 × (−504) = −1008.',
            'Pour obtenir q, il faut le choisir dans une seule copie. Trois choix donnent 3 × 240 = 720 et deux choix donnent 2 × (−504) = −1008.',
            'q の項は一つの因子だけから取ります。3 通りなら 3 × 240 = 720、2 通りなら 2 × (−504) = −1008 です。',
          ),
        },
        {
          heading: t('Cancel the weight', 'Annuler le poids', '重さを打ち消す'),
          body: t(
            'Divide E₄ cubed by Δ. Equal weights cancel, giving the invariant j. Since Δ starts with q, the series starts one place earlier, at q⁻¹. The constant 744 comes from 720 plus the 24 needed to undo the second term of Δ.',
            'Divisons E₄ au cube par Δ. Les poids égaux s’annulent, donnant l’invariant j. Comme Δ commence par q, la série débute en q⁻¹. La constante 744 vient de 720 et des 24 nécessaires pour inverser le deuxième terme de Δ.',
            'E₄ の 3 乗を Δ で割ると等しい重さが消え、不変量 j ができます。Δ は q から始まるので商は q⁻¹ からです。定数項 744 は 720 に、Δ の 2 番目の項を打ち消す 24 を加えたものです。',
          ),
          formula: 'j(q)=\\frac{E_4^3}{\\Delta}=q^{-1}+744+\\cdots',
          note: t(
            'The notebook’s list for j starts at power −1. Its first entry belongs to 1/q and its second is the constant.',
            'La liste du carnet pour j commence à la puissance −1. La première entrée accompagne 1/q et la deuxième est la constante.',
            'ノートの j の列は −1 乗からです。最初の項は 1/q の係数で、次が定数項です。',
          ),
        },
      ],
    },
  ],
} satisfies Course

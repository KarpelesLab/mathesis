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
            'Attach qⁿ to the entry for length n. A divisor d contributes its cube at every multiple of d. Read one row across for a geometric series, or add down a column to recover a divisor sum.',
            'Attachons qⁿ à la longueur n. Le diviseur d apporte son cube à chaque multiple de d. Une ligne donne une série géométrique, une colonne redonne une somme de diviseurs.',
            '長さ n の値に qⁿ をつけます。約数 d は d の倍数の列すべてに 3 乗を足します。横に読むと等比級数、縦に足すと約数和です。',
          ),
          formula: '\\sum_{n\\ge1}\\sigma_3(n)q^n=\\sum_{d\\ge1}\\frac{d^3q^d}{1-q^d}',
        },
        {
          heading: t('Why the number 240?', 'Pourquoi 240 ?', 'なぜ 240 倍？'),
          body: t(
            'Choose the weight-four Eisenstein series normalized to start at one. This convention multiplies our positive-index entries by 240. Thus 9 becomes 2160. A second convention keeps the first coefficient at one and divides the constant by 240.',
            'Prenons la série d’Eisenstein de poids quatre normalisée par un terme constant égal à un. Cette convention multiplie nos entrées d’indices positifs par 240. Ainsi 9 devient 2160. Une autre convention garde le premier coefficient égal à un et divise la constante par 240.',
            '重さ 4 のアイゼンシュタイン級数で定数項を 1 とする規約では、正の次数の係数を 240 倍します。9 は 2160 です。別の規約では 1 次係数を 1 に保ち、定数項を 240 で割ります。',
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
            'E₄ and E₆ transform with powers four and six under modular changes of coordinates. Multiplying forms adds their weights. Three copies of E₄ and two of E₆ therefore give two forms of weight twelve.',
            'E₄ et E₆ se transforment avec les puissances quatre et six lors des changements modulaires de coordonnées. Multiplier les formes additionne leurs poids. Trois E₄ ou deux E₆ donnent donc le poids douze.',
            'E₄ と E₆ はモジュラー変換でそれぞれ 4 乗と 6 乗の係数がつきます。積では重さが足されます。E₄ を三つ掛けても、E₆ を二つ掛けても重さは 12 です。',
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
        },
        {
          heading: t('Cancel the weight', 'Annuler le poids', '重さを打ち消す'),
          body: t(
            'Divide E₄ cubed by Δ. Equal weights cancel, giving the invariant j. Since Δ starts with q, the series starts one place earlier, at q⁻¹. The constant 744 comes from 720 plus the 24 needed to undo the second term of Δ.',
            'Divisons E₄ au cube par Δ. Les poids égaux s’annulent, donnant l’invariant j. Comme Δ commence par q, la série débute en q⁻¹. La constante 744 vient de 720 et des 24 nécessaires pour inverser le deuxième terme de Δ.',
            'E₄ の 3 乗を Δ で割ると等しい重さが消え、不変量 j ができます。Δ は q から始まるので商は q⁻¹ からです。定数項 744 は 720 に、Δ の 2 番目の項を打ち消す 24 を加えたものです。',
          ),
          formula: 'j(q)=\\frac{E_4^3}{\\Delta}=q^{-1}+744+\\cdots',
        },
      ],
    },
  ],
} satisfies Course

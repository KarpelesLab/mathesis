import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'lfunctions',
  title: t('Dirichlet series and L-functions', 'Séries de Dirichlet et fonctions L', 'ディリクレ級数と L 関数'),
  subtitle: t(
    'What do little squares have to do with the divisors of six?',
    'Quel rapport entre de petits carrés et les diviseurs de six ?',
    '小さな正方形が 6 の約数とどうつながるのでしょうか。',
  ),
  lessons: [
    {
      id: 'series',
      title: t('A row of shrinking squares', 'Une rangée de carrés de plus en plus petits', '小さくなる正方形の列'),
      references: ['DirichletSum'],
      expression: 'DirichletSum[{1,1,1,1},2]',
      steps: [
        {
          heading: t('Halve a side', 'Diviser le côté par deux', '一辺を半分にする'),
          body: t(
            'Place a square of side one on the board. Draw a second square with half the side. Four copies of the small square would fill the first. That is why its area is a quarter.',
            'Posons un carré de côté un, puis un second de côté moitié. Il faudrait quatre copies du petit pour remplir le premier. Son aire vaut donc un quart.',
            '一辺 1 の正方形を置きます。次は一辺を半分にします。小さい方を 4 枚並べると最初の正方形が埋まります。だから面積は 4 分の 1 です。',
          ),
          formula: '1^2+\\left(\\tfrac12\\right)^2=1+\\tfrac14',
        },
        {
          heading: t('Give every number a square', 'Un carré pour chaque nombre', 'どの数にも正方形を用意する'),
          body: t(
            'For number n use side 1/n. The first four areas sum to about 1.424. A Dirichlet series gives each term a coefficient, the number of copies here, and lets us choose the exponent. We use one copy each and exponent two.',
            'Au numéro n, prenons un côté de 1/n. Les quatre premières aires totalisent environ 1,424. Une série de Dirichlet associe à chaque terme un coefficient, ici le nombre de copies, et laisse choisir l’exposant. Prenons une copie et l’exposant deux.',
            '番号 n に対して一辺を 1/n とします。初めの 4 枚の面積は合計約 1.424。ディリクレ級数では各項に係数をつけ、指数も選べます。ここでは係数を枚数と考えてすべて 1、指数は 2 とします。',
          ),
          formula: '\\sum_{n=1}^4\\frac{1}{n^2}=\\frac{205}{144}',
        },
        {
          heading: t('Fit the rest under a curve', 'Glisser la suite sous une courbe', '残りを曲線の下に収める'),
          body: t(
            'Reshape each square into a rectangle one unit wide, keeping its area. From the fifth onward, each fits under the falling curve 1/x² immediately to the left of its number. The area under that curve from four onward is 1/4. Even infinitely many remaining squares fit within that budget.',
            'Changeons chaque carré en rectangle de largeur un et de même aire. Dès le cinquième, chacun tient sous la courbe décroissante 1/x² juste à gauche de son numéro. L’aire sous cette courbe à partir de quatre vaut 1/4. Même une infinité de carrés tient dans cette limite.',
            '各正方形を面積が同じ幅 1 の長方形に変えます。5 番目からは、番号のすぐ左に置けば右下がりの曲線 1/x² の下に収まります。4 から先の曲線の下の面積は 1/4。残りの正方形が無限にあってもこの範囲に収まります。',
          ),
          formula: '\\sum_{n>4}\\frac1{n^2}\\le\\int_4^\\infty\\frac{dx}{x^2}=\\frac14',
        },
      ],
    },
    {
      id: 'products',
      title: t('Multiplication counts divisors', 'Multiplier pour compter les diviseurs', '掛け算で約数を数える'),
      references: ['DirichletConvolve'],
      expression: 'DirichletConvolve[{1,1,1,1,1,1},{1,1,1,1,1,1}]',
      steps: [
        {
          heading: t('Multiply two rows', 'Multiplier deux rangées', '二つの列を掛ける'),
          body: t(
            'Multiply this sum of reciprocal squares by itself. Each term from one copy meets every term from the other. In row 2 and column 3 the product is the area belonging to number 6. Write just that number in each cell.',
            'Multiplions cette somme d’inverses de carrés par elle-même. Chaque terme rencontre tous ceux de l’autre copie. Ligne 2, colonne 3, le produit donne l’aire du numéro 6. Écrivons seulement le numéro dans chaque case.',
            '平方の逆数の和をそれ自身と掛けます。一方の各項をもう一方の全項に掛けます。2 行 3 列では 6 番の面積が得られます。表の各マスには番号だけを書き込みます。',
          ),
          formula: '\\frac1{2^2}\\frac1{3^2}=\\frac1{6^2}',
        },
        {
          heading: t('Find every six', 'Trouver tous les six', '6 をすべて見つける'),
          body: t(
            'Four ordered pairs give six. Choose the first number and the other must be six divided by it. So counting these cells is exactly counting the positive divisors of six. A larger table could never give us another six.',
            'Quatre couples ordonnés donnent six. Le premier nombre choisi, le deuxième doit être six divisé par ce nombre. Compter ces cases revient à compter les diviseurs positifs de six. Même un tableau plus grand n’ajouterait aucun six.',
            '積が 6 の順序付きの組は四つです。最初の数を決めれば、相手は 6 をその数で割ったものです。だからマスの数は 6 の正の約数の個数と同じです。表を広げても 6 はもう現れません。',
          ),
          formula: '6=1\\cdot6=2\\cdot3=3\\cdot2=6\\cdot1',
        },
        {
          heading: t('Collect equal terms', 'Regrouper les termes égaux', '同じ項を集める'),
          body: t(
            'Stack together the cells with the same number. Their counts are the new coefficients. If the two original rows have weights a and b, each cell contributes the product of its weights. This rule for combining coefficients is Dirichlet convolution.',
            'Empilons les cases de même numéro. Les hauteurs donnent les nouveaux coefficients. Si les deux rangées initiales ont des poids a et b, chaque case apporte le produit de ses poids. C’est la convolution de Dirichlet.',
            '同じ番号のマスを重ねます。枚数が新しい係数です。元の二つの列の重みを a、b とすると、各マスの重みは両者の積です。こうして係数を組み合わせるのがディリクレ畳み込みです。',
          ),
          formula: '(a*b)_n=\\sum_{d\\mid n}a_d b_{n/d}',
        },
      ],
    },
    {
      id: 'characters',
      title: t('A pattern that respects products', 'Un motif qui respecte les produits', '積を保つパターン'),
      references: ['QuadraticCharacter', 'DirichletSum', 'DirichletL'],
      expression: '{QuadraticCharacter[-4,8],DirichletSum[{1,0,-1,0,1,0,-1},2],DirichletL[-4,2]}',
      steps: [
        {
          heading: t('Repeat four instructions', 'Répéter quatre consignes', '四つの指示を繰り返す'),
          body: t(
            'Keep the first square, skip the second, subtract the third, skip the fourth. Repeat. Each number receives a weight χ determined by its remainder on division by four. The even numbers all receive zero.',
            'Gardons le premier carré, sautons le deuxième, soustrayons le troisième et sautons le quatrième. Recommençons. Chaque nombre reçoit un poids χ selon son reste dans la division par quatre. Les nombres pairs reçoivent zéro.',
            '1 番は足し、2 番は飛ばし、3 番は引き、4 番は飛ばします。これを繰り返します。4 で割った余りに応じて各番号に重み χ がつきます。偶数はすべて 0 です。',
          ),
          formula: '\\chi(1),\\chi(2),\\chi(3),\\chi(4)=1,0,-1,0',
        },
        {
          heading: t('Why the signs multiply', 'Pourquoi les signes se multiplient', '符号が掛け合わさる理由'),
          body: t(
            'Odd numbers are one above or one below a multiple of four. Multiplying two from the minus group gives a number in the plus group, as 3 times 3 gives 9. Any even factor makes the product even. This periodic, multiplicative rule is a Dirichlet character.',
            'Les impairs sont un au-dessus ou un au-dessous d’un multiple de quatre. Deux nombres du groupe moins donnent un produit du groupe plus, comme 3 fois 3 qui donne 9. Un facteur pair rend le produit pair. Cette règle périodique et multiplicative est un caractère de Dirichlet.',
            '奇数は 4 の倍数より 1 大きいか 1 小さい数です。負の組どうしを掛けると正の組になります。例えば 3 × 3 は 9 です。片方でも偶数なら積も偶数です。このような周期的で積を保つ規則をディリクレ指標と呼びます。',
          ),
          formula: '\\chi(mn)=\\chi(m)\\chi(n)',
        },
        {
          heading: t('Close in from both sides', 'Approcher des deux côtés', '両側から近づく'),
          body: t(
            'Use those weights in our series. This gives a Dirichlet L-function, here evaluated at two. The nonzero terms alternate and shrink. Each consecutive pair of partial sums brackets the answer, called Catalan’s constant. The notebook uses −4 as the discriminant naming this character.',
            'Appliquons ces poids à la série. On obtient une fonction L de Dirichlet, évaluée ici en deux. Les termes non nuls alternent et diminuent en valeur absolue. Deux sommes partielles successives encadrent la réponse, la constante de Catalan. Le carnet désigne ce caractère par son discriminant −4.',
            'この重みを級数に使うとディリクレ L 関数になり、ここでは 2 での値を求めます。0 でない項は符号が交互に変わり、絶対値は小さくなります。隣り合う二つの部分和が答えのカタラン定数を挟みます。ノートでは判別式 −4 でこの指標を指定します。',
          ),
          formula: 'L(2,\\chi)=1-\\frac19+\\frac1{25}-\\cdots\\approx0.915966',
        },
      ],
    },
  ],
} satisfies Course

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
            'For each whole number n from 1 onwards, draw a square of side 1/n. The first four areas total about 1.424. A sum that continues like this is a series. In a Dirichlet series the term for n is a weight divided by n raised to a chosen power. Here every weight is one and the power is two.',
            'Pour chaque entier n à partir de 1, traçons un carré de côté 1/n. Les quatre premières aires totalisent environ 1,424. Une somme qui se poursuit ainsi est une série. Dans une série de Dirichlet, on divise un poids par n élevé à une puissance choisie. Ici chaque poids vaut un et la puissance vaut deux.',
            '1 から順に整数 n ごとに一辺 1/n の正方形を描きます。最初の 4 枚の面積の合計は約 1.424。こうして無限に足していく和を級数といいます。ディリクレ級数の第 n 項は、重みを n の決められた累乗で割ったものです。ここではどの重みも 1 で、指数は 2 です。',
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
          note: t(
            'A second proof uses only fractions. For n ≥ 5, 1/n² is smaller than 1/(n−1) − 1/n. Add those differences and the inner terms cancel, leaving at most 1/4.',
            'Une autre preuve ne demande que des fractions. Pour n ≥ 5, 1/n² est inférieur à 1/(n−1) − 1/n. Additionnez ces différences. Les termes intermédiaires s’annulent, laissant au plus 1/4.',
            '分数だけでも確かめられます。n ≥ 5 なら 1/n² は 1/(n−1) − 1/n より小さくなります。この差を足すと途中の項が消え、合計は 1/4 以下です。',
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
            'The areas 1, 1/4, 1/9, … add up to a finite total. What happens if we square that total? Lay out two copies of the list along the edges of a table. In row 2 and column 3 the product is 1/36, the area for number 6. Label each cell with the number that produced its area.',
            'Les aires 1, 1/4, 1/9, … donnent un total fini. Que se passe-t-il quand on élève ce total au carré ? Plaçons deux copies de la liste sur les bords d’un tableau. Ligne 2, colonne 3, le produit vaut 1/36, l’aire du numéro 6. Inscrivons dans chaque case le numéro correspondant à son aire.',
            '面積 1、1/4、1/9、… の合計は有限です。この合計を二乗するとどうなるでしょう。表の縦と横に同じ列を並べます。2 行 3 列の積は 1/36 で、6 番の正方形の面積です。各マスには面積に対応する番号を書きましょう。',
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
            'The multiplication table combined the weights attached to two numbers. Can we choose weights so that multiplying them gives the weight of the product? Try a repeating rule on the squares. Keep the first, skip the second, subtract the third, skip the fourth. Write the weight of n as χ(n), read “chi of n”.',
            'Dans le tableau, on a multiplié les poids de deux nombres. Peut-on les choisir pour que le résultat soit le poids du produit ? Essayons une règle qui se répète sur les carrés. Gardons le premier, sautons le deuxième, soustrayons le troisième, sautons le quatrième. Notons le poids de n par χ(n), qui se lit « khi de n ».',
            '掛け算表では二つの数の重みを掛けました。数どうしを掛けた後に重みを読むのと同じ結果になる規則を作れるでしょうか。正方形を一つ目は足し、二つ目は飛ばし、三つ目は引き、四つ目は飛ばす。これを繰り返します。n 番の重みを χ(n) と書き、χ はカイと読みます。',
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

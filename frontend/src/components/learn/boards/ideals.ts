import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'ideals',
  title: t('Which points are multiples?', 'Quels points sont des multiples ?', 'どの点が倍数になる？'),
  subtitle: t(
    'Colour an integer grid and see a set of multiples that needs two generators, even though its square needs only one.',
    'Coloriez une grille entière et découvrez un idéal qui exige deux générateurs alors que son carré se contente d’un seul.',
    '整数の格子に色を塗り、生成元が二つ必要なのに二乗すると一つで済むイデアルを探ります。',
  ),
  lessons: [
    {
      id: 'multiples',
      title: t('Multiples on a grid', 'Des multiples dans une grille', '格子の倍数'),
      references: ['PrincipalIdeal', 'IdealNorm', 'FieldNorm'],
      expression:
        '{PrincipalIdeal[1+NumberField[{5,0,1}]],IdealNorm[PrincipalIdeal[1+NumberField[{5,0,1}]]],FieldNorm[1+NumberField[{5,0,1}]]}',
      steps: [
        {
          heading: t('A second direction', 'Une deuxième direction', 'もう一つの方向'),
          body: t(
            'On a grid write one step right as 1 and one step up as θ. The point (a, b) is a + bθ. Give these directions a multiplication rule, θ² = −5. Multiplication by θ now sends the rightward step up and the upward step five places left. Integer grid points stay on the grid.',
            'Sur une grille, écrivons 1 pour un pas à droite et θ pour un pas en haut. Le point (a, b) est a + bθ. Fixons la règle θ² = −5. Multiplier par θ envoie le pas à droite vers le haut et celui vers le haut cinq cases à gauche. Les coordonnées restent entières.',
            '格子で右に 1 歩を 1、上に 1 歩を θ と書きます。点 (a, b) は a + bθ です。掛け算の規則を θ² = −5 とします。θ を掛けると右の 1 歩は上に、上の 1 歩は左に 5 歩に変わります。整数の格子点は格子上に残ります。',
          ),
          formula: '\\theta(a+b\\theta)=-5b+a\\theta',
          note: t(
            'This is the ring of integers of the field built from √−5. A ring allows addition, subtraction and multiplication without leaving the set.',
            'C’est l’anneau des entiers du corps construit avec √−5. Dans un anneau, additionner, soustraire et multiplier garde le résultat dans l’ensemble.',
            'これは √−5 から作った体の整数環です。環では足し算、引き算、掛け算の結果も同じ集合に入ります。',
          ),
        },
        {
          heading: t('Multiply every point', 'Multiplier chaque point', '全点を掛け算する'),
          body: t(
            'Multiply every point by 1 + θ. The two basic steps become (1,1) and (−5,1). All their integer combinations form a principal ideal, the multiples of one generator. PrincipalIdeal may display a different basis for this same set.',
            'Multiplions chaque point par 1 + θ. Les pas de base deviennent (1,1) et (−5,1). Leurs combinaisons entières forment un idéal principal, les multiples d’un seul générateur. PrincipalIdeal peut afficher une autre base du même ensemble.',
            '全点を 1 + θ 倍すると基本の二歩が (1,1) と (−5,1) になります。その整数倍の和は一つの生成元の倍数全体、つまり単項イデアルです。PrincipalIdeal は同じ集合を別の基底で表示することもあります。',
          ),
          formula: '(1+\\theta)(a+b\\theta)=(a-5b)+(a+b)\\theta',
        },
        {
          heading: t('Count the colours', 'Compter les couleurs', '色を数える'),
          body: t(
            'The new coordinates differ by a multiple of six. Conversely the two steps also give (6,0) by subtraction. So every point with that property is reached. Colouring by the difference modulo six reveals six classes. This index is the ideal norm.',
            'Les nouvelles coordonnées diffèrent d’un multiple de six. Par soustraction des deux pas on obtient aussi (6,0). Tous ces points sont donc atteints. La différence modulo six donne six couleurs. Cet indice est la norme de l’idéal.',
            '新しい座標の差は 6 の倍数です。二歩の差から (6,0) も作れるので、条件を満たすすべての点に届きます。差を 6 で割った余りで色分けすると 6 種類。この指数がイデアルのノルムです。',
          ),
          formula: 'N((1+\\theta))=\\lvert N(1+\\theta)\\rvert=6',
          note: t(
            'Take (8, 2) as a test. Two copies of (1, 1) take you to (2, 2). Add (6, 0) once to arrive at the target.',
            'Essayons (8, 2). Deux pas (1, 1) mènent à (2, 2). Ajoutons une fois (6, 0) pour arriver au but.',
            '(8, 2) を試します。(1, 1) を 2 回で (2, 2) に行き、(6, 0) を 1 回足せば着きます。',
          ),
        },
      ],
    },
    {
      id: 'ramification',
      title: t('A repeated factor', 'Un facteur répété', '同じ因子が二つ'),
      references: ['PrimeIdealFactors', 'IdealNorm', 'PrincipalIdeal'],
      expression:
        '{PrimeIdealFactors[{5,0,1},2],IdealNorm[PrincipalIdeal[NumberField[{5,0,1},{2,0}]]+PrincipalIdeal[1+NumberField[{5,0,1}]]]}',
      steps: [
        {
          heading: t('Start with even coordinates', 'Commencer par les coordonnées paires', '偶数座標から始める'),
          body: t(
            'The multiples of 1 + θ split our grid into six colours. What if the starting number is 2? Both coordinates of a multiple of 2 are even. An arbitrary grid point can be even or odd in each coordinate. The four combinations give four colours and an ideal norm of four.',
            'Les multiples de 1 + θ partageaient la grille en six couleurs. Et si le nombre de départ était 2 ? Les deux coordonnées d’un multiple de 2 sont paires. Pour un point quelconque chacune peut être paire ou impaire. Ces quatre combinaisons donnent quatre couleurs et une norme d’idéal égale à quatre.',
            '1 + θ の倍数では格子が 6 色に分かれました。出発点が 2 ならどうでしょう。2 の倍数は両方の座標が偶数です。任意の点では各座標が偶数か奇数。四つの組み合わせが 4 色に対応しイデアルのノルムは 4 です。',
          ),
          formula: 'N((2))=4',
        },
        {
          heading: t('Add the diagonal', 'Ajouter la diagonale', '対角方向を足す'),
          body: t(
            'Include all multiples of 1 + θ as well and allow sums. The resulting ideal P has points with matching parity. Its two remainder classes behave like zero and one modulo two, so P is prime. Its norm is two.',
            'Ajoutons les multiples de 1 + θ et leurs sommes. L’idéal P obtenu contient les points de même parité. Les deux classes de restes se comportent comme zéro et un modulo deux. P est donc premier et de norme deux.',
            '1 + θ の倍数とその和も許すと、両座標の偶奇が等しいイデアル P になります。剰余の二つの類は 2 を法とする 0 と 1 と同じように計算できるので P は素イデアルで、ノルムは 2 です。',
          ),
          formula: 'P=(2,1+\\theta)',
          note: t(
            'Adding (1, 1) connects the even-even points to the odd-odd points. Only two classes remain, matching parity and opposite parity.',
            'Ajouter (1, 1) relie les points pairs-pairs aux impairs-impairs. Il reste deux classes, mêmes parités et parités opposées.',
            '(1, 1) を足すと両方偶数の点と両方奇数の点がつながります。残るのは偶奇が同じ組と異なる組の 2 種類です。',
          ),
        },
        {
          heading: t('Square the checkerboard', 'Le carré du damier', '市松模様を二乗する'),
          body: t(
            'Products of points in P have even coordinates. Sums of products also recover two by the identity below. Thus P squared is exactly the ideal (2). PrimeIdealFactors reports exponent two, residue degree one and norm two. This repetition is ramification.',
            'Les produits dans P ont deux coordonnées paires. L’identité ci-dessous retrouve deux par des sommes et différences de produits. Donc le carré de P est (2). PrimeIdealFactors donne exposant deux, degré résiduel un et norme deux. Cette répétition est une ramification.',
            'P の元同士の積は両座標が偶数です。下の式で積の和と差から 2 も作れるので P の二乗は (2)。PrimeIdealFactors は指数 2、剰余次数 1、ノルム 2 を返します。この重複が分岐です。',
          ),
          formula: '2=2(1+\\theta)-(1+\\theta)^2-4',
          note: t(
            'Squaring an ideal means taking all finite sums of products of two of its elements. In the identity, even the term −4 is such a product, 2 times −2.',
            'Élever un idéal au carré revient à prendre toutes les sommes finies de produits de deux de ses éléments. Même −4 est un tel produit, 2 fois −2.',
            'イデアルの平方とは、中の元を二つずつ掛けた積を有限個足したもの全体です。式の −4 も 2 と −2 の積です。',
          ),
        },
      ],
    },
    {
      id: 'classes',
      title: t('Can one number do the job?', 'Un seul nombre suffit-il ?', '一つの数で作れる？'),
      references: ['ClassNumber', 'ClassGroup'],
      expression: '{ClassNumber[{5,0,1}],ClassGroup[{5,0,1}]}',
      steps: [
        {
          heading: t('Try a single generator', 'Essayer un générateur', '生成元一つを試す'),
          body: t(
            'The checkerboard P contains points whose two coordinates are both even or both odd. We built it with 2 and 1 + θ, where θ² = −5. Can one generator do the job? Multiplying by a + bθ gives the two steps (a, b) and (−5b, a). Their parallelogram would have to cover exactly two unit squares in area.',
            'Le damier P contient les points dont les coordonnées sont toutes deux paires ou toutes deux impaires. On l’a construit avec 2 et 1 + θ, où θ² = −5. Un seul générateur suffirait-il ? Multiplier par a + bθ donne les pas (a, b) et (−5b, a). Leur parallélogramme devrait avoir l’aire de deux carrés unités.',
            '市松模様 P は座標が両方偶数か両方奇数の点です。θ² = −5 として 2 と 1 + θ で作りました。生成元一つでも作れるでしょうか。a + bθ を掛けたときの 2 歩は (a, b) と (−5b, a)。平行四辺形の面積は単位正方形二つ分でなければなりません。',
          ),
          formula: 'a^2+5b^2=2',
        },
        {
          heading: t('Run out of candidates', 'Épuiser les possibilités', '候補がなくなる'),
          body: t(
            'A nonzero b contributes at least five. If b is zero, we would need an integer square equal to two. Both routes fail. P is a nonprincipal ideal.',
            'Un b non nul apporte au moins cinq. Avec b nul, il faudrait un carré entier égal à deux. Les deux voies échouent. L’idéal P est non principal.',
            'b が 0 以外ならそれだけで 5 以上。b が 0 なら整数の二乗が 2 でなければなりません。どちらも不可能なので P は単項イデアルではありません。',
          ),
          formula: '1^2<2<2^2',
        },
        {
          heading: t('Two classes', 'Deux classes', '二つの類'),
          body: t(
            'Group nonzero ideals together when one is obtained from the other by multiplying by a nonzero field element. Principal ideals form the identity class. P lies outside it, but squaring P returns to it. ClassNumber confirms only two classes. ClassGroup records a cyclic group of order two.',
            'Regroupons les idéaux non nuls qui se déduisent l’un de l’autre par multiplication par un élément non nul du corps. Les idéaux principaux forment la classe neutre. P est hors de cette classe mais son carré y revient. ClassNumber confirme deux classes et ClassGroup un groupe cyclique d’ordre deux.',
            '非零イデアル同士が体の非零元の倍数なら同じ類にします。単項イデアルは単位類です。P は別の類ですが、二乗すれば単位類に戻ります。ClassNumber は全 2 類、ClassGroup は位数 2 の巡回群であることを示します。',
          ),
          formula: '[P]^2=[(2)]=1',
        },
      ],
    },
  ],
} satisfies Course

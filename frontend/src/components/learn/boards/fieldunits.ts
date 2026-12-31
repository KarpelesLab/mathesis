import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'fieldunits',
  title: t('Multiplication that can be undone', 'Multiplier et revenir en arrière', '元に戻せる掛け算'),
  subtitle: t(
    'Turn a grid, stretch it without losing points and measure the rhythm of a quadratic field’s units.',
    'Tournez une grille, étirez-la sans perdre de points et mesurez le rythme des unités d’un corps quadratique.',
    '格子を回し、点を失わずに伸ばして、二次体の単数が並ぶ間隔を測ります。',
  ),
  lessons: [
    {
      id: 'turn',
      title: t('Four reversible turns', 'Quatre rotations réversibles', '元に戻せる四つの回転'),
      references: ['UnitGroup', 'FieldSignature'],
      expression: '{FieldSignature[{1,0,1}],UnitGroup[{1,0,1}]}',
      steps: [
        {
          heading: t('Can we get back to one?', 'Peut-on revenir à un ?', '1 に戻れる？'),
          body: t(
            'Among ordinary integers, multiplying by two misses all odd numbers. Undoing it would need one half. Multiplying by minus one can be undone with minus one. An element whose inverse also belongs to the ring is called a unit.',
            'Dans les entiers usuels, multiplier par deux manque les impairs. Pour revenir il faudrait un demi. Multiplier par moins un se défait avec moins un. Un élément dont l’inverse appartient aussi à l’anneau est une unité.',
            '普通の整数を 2 倍すると奇数に届きません。元に戻すには 1/2 が必要です。−1 倍は −1 倍で戻せます。逆数も同じ環にある元を単数と呼びます。',
          ),
          formula: '(-1)(-1)=1',
        },
        {
          heading: t('Turn the square grid', 'Tourner le quadrillage', '格子を回す'),
          body: t(
            'Allow points a + bi with both coordinates integers. Multiplication by i turns the grid a quarter-turn. Every point still has an integer address. Three more turns take it home.',
            'Admettons les points a + bi de coordonnées entières. Multiplier par i fait tourner la grille d’un quart de tour. Toutes les coordonnées restent entières. Trois autres tours ramènent chaque point au départ.',
            '両座標が整数の点 a + bi を考えます。i 倍は格子を 90 度回し、各点の座標は整数のままです。あと 3 回で元の位置に戻ります。',
          ),
          formula: 'i^4=1',
        },
        {
          heading: t('Exactly four options', 'Quatre possibilités seulement', '四つしかない理由'),
          body: t(
            'Squared distances from zero multiply under complex multiplication. A unit and its inverse have positive integer squared distances whose product is one. Thus each must lie exactly one step from zero. The four points cycle under multiplication by i or −i.',
            'Les carrés des distances à zéro se multiplient avec les nombres complexes. Pour une unité et son inverse, leur produit vaut un. Ce sont des entiers positifs, donc les deux valent un. Les quatre points se parcourent en multipliant par i ou −i.',
            '複素数の積では原点からの距離の二乗も掛け合わされます。単数と逆数の距離の二乗は正の整数で積が 1。両方とも 1 です。この 4 点は i 倍でも −i 倍でも巡れます。',
          ),
          formula: 'a^2+b^2=1',
        },
      ],
    },
    {
      id: 'stretch',
      title: t('A reversible stretch', 'Un étirement réversible', '元に戻せる伸縮'),
      references: ['FundamentalUnit', 'FieldCoordinates', 'FieldNorm'],
      expression:
        '{FundamentalUnit[{-5,0,1}],FieldNorm[FundamentalUnit[{-5,0,1}]],FieldCoordinates[1/FundamentalUnit[{-5,0,1}]]}',
      steps: [
        {
          heading: t('Try the golden ratio', 'Essayer le nombre d’or', '黄金比を試す'),
          body: t(
            'Move to the algebraic integers built from the square root of five. The golden ratio φ satisfies φ² = φ + 1. Subtract φ to get an inverse using only subtraction. So φ is a unit.',
            'Passons aux entiers algébriques du corps de racine de cinq. Le nombre d’or φ vérifie φ² = φ + 1. En retranchant φ on obtient son inverse par simple soustraction. C’est une unité.',
            '5 の平方根から作る体の代数的整数を考えます。黄金比 φ は φ² = φ + 1 を満たします。φ を引けば、引き算だけで逆数が作れます。よって φ は単数です。',
          ),
          formula: '\\varphi(\\varphi-1)=1',
        },
        {
          heading: t('Two readings at once', 'Deux lectures simultanées', '二つの値を同時に読む'),
          body: t(
            'Read φ with the positive and negative square roots. Multiplication by φ stretches the first coordinate by about 1.618. It flips the second and shrinks it by about 0.618. The product of the signed factors is the norm, minus one. Area stays unchanged.',
            'Lisons φ avec les deux signes de la racine. Multiplier par φ étire la première coordonnée par environ 1,618 et inverse la seconde en la réduisant par un facteur voisin de 0,618. Le produit signé, la norme, vaut moins un. L’aire reste inchangée.',
            '平方根の正負の両方で φ を読みます。φ 倍は横を約 1.618 倍、縦を反転して約 0.618 倍にします。符号を含む倍率の積、つまりノルムは −1 で面積は変わりません。',
          ),
          formula: '\\frac{1+\\sqrt5}{2}\\frac{1-\\sqrt5}{2}=-1',
        },
        {
          heading: t('A single generating step', 'Un seul pas générateur', '基本の一歩'),
          body: t(
            'Repeated multiplication and division by φ give infinitely many units. FundamentalUnit returns φ because every unit here is one of these powers, possibly with a minus sign. The sign gives a second branch.',
            'Multiplions et divisons par φ pour obtenir une infinité d’unités. FundamentalUnit donne φ car toute unité de ce corps est une de ces puissances, au signe près. Le signe donne une deuxième branche.',
            'φ 倍と φ での割り算を繰り返すと無限に単数ができます。ここではすべての単数が符号を除いて φ のべきなので、FundamentalUnit は φ を返します。符号で二つの枝に分かれます。',
          ),
          formula: 'u=\\pm\\varphi^k,\\quad k\\in\\mathbb Z',
        },
      ],
    },
    {
      id: 'regulator',
      title: t('Measure the spacing', 'Mesurer le pas', '間隔を測る'),
      references: ['Regulator', 'UnitGroup', 'Log'],
      expression: '{UnitGroup[{-5,0,1}],Regulator[{-5,0,1}],Log[(1+Sqrt[5])/2]}',
      steps: [
        {
          heading: t('Multiplication spreads the marks', 'Des repères qui s’écartent', '掛け算で広がる目盛り'),
          body: t(
            'Mark the positive powers and their reciprocals on an ordinary ruler. The ratio from one mark to the next is constant. Their gaps widen toward the right and shrink toward zero.',
            'Plaçons les puissances positives et leurs inverses sur une règle ordinaire. Le rapport entre voisins est constant. Les écarts grandissent à droite et diminuent vers zéro.',
            '正のべきとその逆数を普通の物差しに記します。隣り合う点の比は一定ですが、右に行くほど間隔が広がり、0 に向かうほど狭くなります。',
          ),
          formula: '\\varphi^{k+1}/\\varphi^k=\\varphi',
        },
        {
          heading: t('Make each jump equal', 'Égaliser les sauts', '一歩をそろえる'),
          body: t(
            'A logarithm turns multiplication into addition. On a natural logarithm scale, one sits at zero. Every multiplication by φ advances by exactly the same amount, even for marks to the left.',
            'Le logarithme transforme une multiplication en addition. Sur l’échelle du logarithme naturel, un est à zéro. Multiplier par φ avance toujours du même pas, même à gauche.',
            '対数は掛け算を足し算に変えます。自然対数の目盛りでは 1 が 0。負の側でも φ 倍するたび同じ距離だけ進みます。',
          ),
          formula: '\\log(\\varphi^k)=k\\log\\varphi',
        },
        {
          heading: t('A ruler for units', 'Une règle pour les unités', '単数の物差し'),
          body: t(
            'In a real quadratic field this basic logarithmic spacing is the regulator. UnitGroup reports one independent infinite direction and two finite sign choices. Taking absolute values removes the sign and leaves a single ladder of marks.',
            'Dans un corps quadratique réel, ce pas logarithmique de base est le régulateur. UnitGroup donne une direction infinie indépendante et deux choix de signe. La valeur absolue retire le signe et conserve une seule échelle.',
            '実二次体ではこの基本の対数間隔がレギュレーターです。UnitGroup は無限に進める方向が一つ、有限の符号の選択が二つと示します。絶対値を取ると符号が消え、目盛りは一直線に並びます。',
          ),
          formula: 'R=\\log\\varphi\\approx0.48121',
        },
      ],
    },
  ],
} satisfies Course

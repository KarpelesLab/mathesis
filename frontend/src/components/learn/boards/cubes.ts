import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'cubes',
  title: t('Can nine be two cubes?', 'Neuf peut-il être la somme de deux cubes ?', '9を2つの立方数で作れる？'),
  subtitle: t(
    'Build nine blocks, trade their dimensions for a point and see which points keep generating others.',
    'Assemblez neuf blocs, transformez les dimensions en un point puis voyez quels points en engendrent d’autres.',
    '9個のブロックを組み、寸法を点に変え、新しい点を生む仕組みを見ます。',
  ),
  lessons: [
    {
      id: 'blocks',
      title: t('Count the blocks', 'Compter les blocs', 'ブロックを数える'),
      references: ['SumOfTwoCubes'],
      expression: 'SumOfTwoCubes[9]',
      steps: [
        {
          heading: t('Start with eight', 'Partir de huit', '8個から始める'),
          body: t(
            'Stack two layers of four blocks. The big cube has edge two. One more block stands alone as a cube of edge one.',
            'Empilez deux couches de quatre blocs. Le grand cube a pour côté deux. Un dernier bloc forme un cube de côté un.',
            '4個ずつ2段積むと一辺2の立方体です。もう1個は一辺1の立方体になります。',
          ),
        },
        {
          heading: t('Add the volumes', 'Additionner les volumes', '体積を足す'),
          body: t(
            'An edge doubles in three directions. That is why two contributes eight blocks. Swapping the cubes leaves the same total.',
            'Une arête double dans trois directions. Le côté deux donne donc huit blocs. Échanger les cubes conserve le total.',
            '辺は3方向で2倍になるので8個分です。立方体を入れ替えても合計は同じです。',
          ),
          formula: '1^3+2^3=9',
        },
        {
          heading: t('Allow pieces of a unit', 'Autoriser les fractions', '分数まで広げる'),
          body: t(
            'Keep the equation even when we leave physical blocks behind. Let a and b stand for the two edge lengths. Now allow signed fractions as coordinates. Each pair giving nine is a point on a curve. A search can find a pair, but a finite search that comes up empty leaves the question open.',
            'Gardons l’équation même quand on quitte les cubes matériels. Les lettres a et b représentent les deux longueurs d’arête. Acceptons les fractions signées comme coordonnées. Chaque paire donnant neuf est un point d’une courbe. Une recherche limitée peut trouver une paire. Un échec ne permet pas de conclure.',
            '実物のブロックを離れても式は使えます。二つの辺の長さを a、b と書きます。符号付き分数を座標にすると、和が9になる組は曲線上の点です。有限の探索で見つからなくても、存在しないとは言えません。',
          ),
          formula: 'a^3+b^3=9',
        },
      ],
    },
    {
      id: 'trade',
      title: t('Trade two edges for a point', 'Changer les arêtes en un point', '辺の長さを点に変える'),
      references: ['CubesToPoint', 'PointToCubes'],
      expression: '{CubesToPoint[9,{1,2}],PointToCubes[9,{36,-108}]}',
      steps: [
        {
          heading: t('Keep the sum', 'Garder la somme', '和を保つ'),
          body: t(
            'Give each solution a new address (X, Y). We want the swapped pair to be its mirror image, so X should stay the same when we swap a and b. The two edges add to three. Put that sum in the denominator of a new horizontal coordinate. Both orders land at 36.',
            'Donnons à chaque solution de nouvelles coordonnées (X, Y). On veut que l’échange de a et b donne le point miroir. X doit donc rester fixe. Les deux arêtes totalisent trois. Placez cette somme au dénominateur d’une nouvelle abscisse. Les deux ordres donnent 36.',
            '解に新しい座標 (X, Y) を付けます。a と b を入れ替えると鏡像になるように、X は変わらないものにします。2辺の和は3です。それを新しい横座標の分母に置くとどちらの順でも36になります。',
          ),
          formula: 'X=\\frac{12\\cdot9}{a+b}',
        },
        {
          heading: t('Remember which came first', 'Retenir l’ordre', '順序を記録する'),
          body: t(
            'Their difference tells us which edge came first. The pair (1,2) lands below the axis at −108. Swap the edges and only the sign changes.',
            'Leur différence indique l’ordre. La paire (1,2) arrive sous l’axe à −108. Inversez les arêtes, seul le signe change.',
            '差は順序を記録します。(1,2) は軸の下の−108に来ます。逆にすると符号だけが変わります。',
          ),
          note: t(
            'We can undo the change. The sum is 108/X and the difference is Y/(3X). Add these and divide by two to recover a. Subtract and halve to get b.',
            'On peut revenir en arrière. La somme vaut 108/X et la différence Y/(3X). Leur demi-somme redonne a et leur demi-différence redonne b.',
            '元にも戻せます。和は 108/X、差は Y/(3X) です。この二つを足して 2 で割れば a、引いて 2 で割れば b が戻ります。',
          ),
          formula: 'Y=3X(a-b)',
        },
        {
          heading: t('A new equation', 'Une nouvelle équation', '新しい方程式'),
          body: t(
            'Replace a+b and a−b in the cube sum. The two points now sit on an elliptic curve. Reverse the substitutions to recover the edges. This lets us use the chord construction from the geometry of curves.',
            'Remplacez la somme et la différence dans la somme des cubes. Les deux points sont sur une courbe elliptique. Inversez le changement pour retrouver les arêtes. La construction par cordes devient disponible.',
            '和と差を元の式に入れると2点は楕円曲線上に来ます。置き換えを逆にすれば辺に戻せます。これで弦を使った作図ができます。',
          ),
          note: t(
            'For (36, −108), both sides equal 11,664. The point with Y = 108 passes the same check because squaring removes the sign.',
            'Pour (36, −108), les deux membres valent 11 664. Le point avec Y = 108 convient aussi, car le carré efface le signe.',
            '(36, −108) では両辺が 11,664 です。2 乗すると符号が消えるので Y = 108 の点も成り立ちます。',
          ),
          formula: 'Y^2=X^3-432\\cdot9^2',
        },
      ],
    },
    {
      id: 'rank',
      title: t(
        'Can one point make infinitely many?',
        'Un point peut-il en engendrer une infinité ?',
        '1点から無限に点を作れる？',
      ),
      references: ['ECTorsionQ', 'ECRank', 'ECDescent'],
      expression: '{ECTorsionQ[-2,0,{0,0}],ECTorsionQ[-2,0,{2,2}],ECRank[-2,0]}',
      steps: [
        {
          heading: t('A point that comes back', 'Un point qui revient', '元に戻る点'),
          body: t(
            'To see how points add, use a simpler example, y² = x³ − 2x. Draw a line through two points and reflect its third intersection across the horizontal axis. For a repeated point use the tangent. At (0, 0) that tangent is vertical, so the sum is the point at infinity, the zero of this addition.',
            'Pour voir comment additionner des points, prenons l’exemple plus simple y² = x³ − 2x. Traçons la droite par deux points et réfléchissons la troisième intersection par rapport à l’axe horizontal. Pour un point répété, prenons la tangente. En (0, 0), elle est verticale. La somme est le point à l’infini, le zéro de cette addition.',
            '点の足し算を見るため、簡単な別の例 y² = x³ − 2x を使います。2 点を通る直線を引き、第 3 の交点を横軸で反転します。同じ点を足すときは接線を使います。(0, 0) での接線は垂直なので、和はこの足し算のゼロにあたる無限遠点です。',
          ),
          note: t(
            'A point that returns to zero after finitely many additions is called a torsion point. The origin takes just two copies.',
            'Un point dont un multiple entier positif donne zéro est dit de torsion. Deux copies de l’origine suffisent.',
            '何回か足すとゼロに戻る点はねじれ点と呼ばれます。原点なら 2 回分で戻ります。',
          ),
          formula: 'y^2=x^3-2x',
        },
        {
          heading: t('An endless supply', 'Une source inépuisable', '尽きない点'),
          body: t(
            'The point (2,2) passes the equation test. Its tangent gives a new point after reflection. The torsion test returns false here. Repeated sums of this point are all distinct.',
            'Le point (2,2) vérifie l’équation. Sa tangente donne un nouveau point après réflexion. Le test de torsion donne faux. Les multiples de ce point sont tous distincts.',
            '点 (2,2) は式を満たします。接線を引いて反転すると新しい点です。ねじれ判定は偽なので、この点の倍点はすべて異なります。',
          ),
          formula: '2P=(9/4,-21/8)',
        },
        {
          heading: t('Count independent directions', 'Compter les directions indépendantes', '独立な方向を数える'),
          body: t(
            'Rank counts independent directions that can generate infinitely many points. For this second curve one suffices, up to torsion. A method called descent compares it with a related curve to get an upper bound. The point P gives a lower bound of one. Here both bounds are one.',
            'Le rang compte les directions indépendantes qui peuvent engendrer une infinité de points. Pour cette seconde courbe, une seule suffit à la torsion près. Une méthode appelée descente compare deux courbes pour obtenir une borne supérieure. Le point P fournit une borne inférieure de un. Ici les deux bornes valent un.',
            '階数は無限に点を生む独立な方向の数です。この 2 番目の曲線では、ねじれを除けば一つで十分です。降下法は関連する曲線と比較して上限を求めます。点 P があるので下限は 1。ここでは上限も 1 です。',
          ),
          note: t(
            'Back on a³ + b³ = 9, the tangent at (1, 2) is a + 4b = 9. Its other intersection gives a new answer. Check it directly, (−17/7)³ + (20/7)³ = (8000 − 4913)/343 = 9.',
            'Revenons à a³ + b³ = 9. La tangente en (1, 2) a pour équation a + 4b = 9. Son autre intersection donne une nouvelle réponse. Vérifions-la directement avec (−17/7)³ + (20/7)³ = (8000 − 4913)/343 = 9.',
            'a³ + b³ = 9 に戻ります。(1, 2) における接線は a + 4b = 9 です。もう一つの交点が新しい答えをくれます。実際に (−17/7)³ + (20/7)³ = (8000 − 4913)/343 = 9 と確かめられます。',
          ),
          formula: '\\mathrm{rank}=1',
        },
      ],
    },
  ],
} satisfies Course

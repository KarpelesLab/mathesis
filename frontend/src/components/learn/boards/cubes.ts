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
            'Now allow signed fractions as coordinates. Each pair giving nine is a point on a curve. A search can find a pair, but a finite search that comes up empty leaves the question open.',
            'Acceptons les fractions signées comme coordonnées. Chaque paire donnant neuf est un point d’une courbe. Une recherche limitée peut trouver une paire. Un échec ne permet pas de conclure.',
            '符号付き分数を座標にすると、和が9になる組は曲線上の点です。有限の探索で見つからなくても、存在しないとは言えません。',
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
            'The two edges add to three. Put that sum in the denominator of a new horizontal coordinate. Both orders land at 36.',
            'Les deux arêtes totalisent trois. Placez cette somme au dénominateur d’une nouvelle abscisse. Les deux ordres donnent 36.',
            '2辺の和は3です。それを新しい横座標の分母に置くとどちらの順でも36になります。',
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
          formula: 'Y=3X(a-b)',
        },
        {
          heading: t('A new equation', 'Une nouvelle équation', '新しい方程式'),
          body: t(
            'Replace a+b and a−b in the cube sum. The two points now sit on an elliptic curve. Reverse the substitutions to recover the edges. This lets us use the chord construction from the geometry of curves.',
            'Remplacez la somme et la différence dans la somme des cubes. Les deux points sont sur une courbe elliptique. Inversez le changement pour retrouver les arêtes. La construction par cordes devient disponible.',
            '和と差を元の式に入れると2点は楕円曲線上に来ます。置き換えを逆にすれば辺に戻せます。これで弦を使った作図ができます。',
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
            'Switch to the curve shown here. The origin is its own reflection. Adding it to itself gives the identity at infinity. A point returning to the identity after finitely many additions is called torsion.',
            'Passons à cette courbe. L’origine est son propre reflet. La doubler donne le neutre à l’infini. Un point qui atteint le neutre en un nombre fini d’additions est de torsion.',
            'ここから別の曲線です。原点は反転しても同じで、2倍すると無限遠の単位元になります。有限回の加算で単位元に戻る点をねじれ点といいます。',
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
            'Rank counts independent infinite directions of addition. Here one suffices, up to torsion. Descent compares the curve with a related curve to bound that count. Matching lower and upper bounds settle it.',
            'Le rang compte les directions infinies indépendantes. Ici une suffit, à la torsion près. La descente compare la courbe à une courbe liée pour encadrer ce nombre. Deux bornes égales le fixent.',
            '階数は独立に無限に進める方向の数です。ここではねじれを除き1方向で足ります。降下法は関係する曲線と比べて上下から挟み、両端が一致すれば確定します。',
          ),
          formula: '\\mathrm{rank}=1',
        },
      ],
    },
  ],
} satisfies Course

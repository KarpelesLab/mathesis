import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'roots',
  title: t('Polynomial roots', 'Les racines d’un polynôme', '多項式の根'),
  subtitle: t(
    'When two crossings collide, where do they go?',
    'Quand deux intersections se rejoignent, où vont-elles ?',
    '二つの交点が衝突したら、どこへ行くのでしょうか。',
  ),
  lessons: [
    {
      id: 'crossings',
      title: t('Count the zeros', 'Compter les zéros', '零点を数える'),
      references: ['RealRootIntervals', 'CoefficientList'],
      expression: 'RealRootIntervals[{1,-1,-1,1},10]',
      steps: [
        {
          heading: t('A height of zero', 'À hauteur zéro', '高さがゼロになる点'),
          body: t(
            'Read the horizontal position as a number x. Draw its square, then lower the whole curve by one. The two places where the height is zero are called roots. Each makes one of the two factors vanish.',
            'La position horizontale donne un nombre x. Traçons son carré et descendons la courbe d’une unité. Les deux endroits où la hauteur est nulle s’appellent les racines. Chacun annule un des deux facteurs.',
            '横の位置が数 x を表します。2 乗した高さを描き、曲線全体を 1 下げます。高さがゼロになる 2 か所を根と呼びます。どちらも二つの因数のうち一つをゼロにします。',
          ),
          formula: 'x^2-1=(x+1)(x-1)',
          note: t(
            'A factor is a piece of a product. At x = −1 the piece x + 1 is zero, so the whole product is zero.',
            'Un facteur est un élément d’un produit. En x = −1 le facteur x + 1 vaut zéro et le produit entier s’annule.',
            '因数は掛け算を作る一つ一つの式です。x = −1 で x + 1 が 0 になるため積全体が 0 です。',
          ),
        },
        {
          heading: t('Add a third factor', 'Ajouter un troisième facteur', '三つ目の因数を加える'),
          body: t(
            'Multiply every height by x. At the origin we now multiply by zero. The old zeros stay put, since zero times anything is still zero. On the left of the origin the multiplier is negative, so the curve flips over.',
            'Multiplions chaque hauteur par x. À l’origine, on multiplie maintenant par zéro. Les anciens zéros restent en place puisque zéro multiplié par un nombre donne toujours zéro. À gauche de l’origine le facteur négatif retourne la courbe.',
            '各点の高さに x を掛けます。原点では 0 を掛けるので、新たな根ができます。以前の根では 0 に何を掛けても 0 のままです。原点の左側では負の数を掛けるので曲線が上下に反転します。',
          ),
          formula: 'x(x+1)(x-1)',
        },
        {
          heading: t('Touch without crossing', 'Toucher sans traverser', '横切らなくても根になる'),
          body: t(
            'Change the new factor from x to x − 1. The middle zero travels right and lands on the other one. The curve just touches the axis there. Two copies of the same factor give a root of multiplicity two. A search for changes of sign alone would miss it.',
            'Remplaçons le nouveau facteur x par x − 1. Le zéro central se déplace vers la droite et rejoint son voisin. La courbe touche l’axe sans le traverser. Le facteur répété donne une racine de multiplicité deux. Chercher seulement les changements de signe la manquerait.',
            '新しい因数を x から x − 1 に変えます。中央の根が右へ移動し、隣の根と重なります。そこで曲線は軸に接するだけです。同じ因数が二つあるので重複度は 2。符号の変化だけを探すと見落とします。',
          ),
          formula: '(x+1)(x-1)^2=x^3-x^2-x+1',
          note: t(
            'Read the notebook rows as left end, right end and multiplicity. Here the equal ends locate a root exactly.',
            'Chaque ligne du carnet donne la borne gauche, la borne droite et la multiplicité. Ici les bornes coïncident, donc la position est exacte.',
            'ノートの各行は左端、右端、重複度の順です。ここでは両端が一致し、根の位置が正確に分かります。',
          ),
        },
      ],
    },
    {
      id: 'plane',
      title: t('Where do roots go?', 'Où vont les racines ?', '根はどこへ行く？'),
      references: ['PolynomialRoots'],
      expression: '{PolynomialRoots[{-1,0,1}],PolynomialRoots[{1,0,1}]}',
      steps: [
        {
          heading: t('Lift the parabola', 'Remonter la parabole', '放物線を持ち上げる'),
          body: t(
            'Two roots can meet when a factor moves. What if we move the whole curve instead? Start with x² − 1 and lift it one unit. Its two roots meet at zero. Lift it again and every real input gives a positive height. Where did the roots go?',
            'Deux racines peuvent se rejoindre quand un facteur change. Que devient ce phénomène si l’on déplace toute la courbe ? Montons x² − 1 d’une unité. Les racines se rejoignent en zéro. Encore une unité et toutes les hauteurs deviennent positives. Où sont passées les racines ?',
            '因数を動かすと二つの根が重なります。曲線全体を動かしたらどうでしょう。x² − 1 を 1 だけ上げると二つの根が 0 で重なります。もう 1 上げると実数のどこでも高さは正。根はどこへ行ったのでしょう。',
          ),
          formula: 'x^2+1>0\\quad(x\\in\\mathbb R)',
        },
        {
          heading: t(
            'Draw inputs in two directions',
            'Dessiner les entrées dans deux directions',
            '入力を二つの方向で表す',
          ),
          body: t(
            'Erase the height graph. Keep the real input line. Use the vertical direction for multiples of a new number i whose square is −1. We now plot possible inputs z. Moving one step up or one step down gives a number whose square cancels the added one.',
            'Effaçons la courbe et gardons la droite réelle. L’axe vertical porte maintenant les multiples d’un nouveau nombre i de carré −1. On représente les entrées possibles z. Un pas vers le haut ou vers le bas donne un nombre dont le carré annule le un ajouté.',
            '高さのグラフを消して、実数の入力を表す横軸を残します。縦の方向は 2 乗すると −1 になる新しい数 i の倍数です。ここに入力 z を描きます。上下どちらへ 1 歩進んでも、2 乗すれば足した 1 を打ち消せます。',
          ),
          formula: 'i^2=(-i)^2=-1',
          note: t(
            'A dot one step up now means the input i. Its output under z² + 1 is zero.',
            'Un point une unité plus haut représente maintenant l’entrée i. Sa valeur par z² + 1 est zéro.',
            '上へ 1 進んだ点は今度は入力 i を表します。z² + 1 に入れた結果は 0 です。',
          ),
        },
        {
          heading: t('Follow the whole journey', 'Suivre tout le trajet', '移動の全体を見る'),
          body: t(
            'Replay the lift as a change of the constant c from −1 to 1. For negative c, the two roots approach zero along the real line. At zero they meet. For positive c they separate vertically, mirrored across the real line like every nonreal pair for a polynomial with real coefficients.',
            'Rejouons la montée en faisant varier la constante c de −1 à 1. Pour c négatif, les racines rejoignent zéro par l’axe réel. En zéro elles se rencontrent. Pour c positif, elles s’écartent verticalement, symétriques par rapport à l’axe réel comme toute paire conjuguée d’un polynôme à coefficients réels.',
            '定数 c を −1 から 1 へ変え、先ほどの移動を再現します。c が負なら二つの根は実軸上を 0 に近づきます。0 で重なり、正になると上下に離れます。実数係数の多項式の非実根はこのように実軸について対称な組で現れます。',
          ),
          formula: 'z^2+c=0,\\quad z=\\pm\\sqrt{-c}',
          animated: true,
        },
      ],
    },
    {
      id: 'disks',
      title: t('How close is close enough?', 'Quelle précision garantir ?', 'どこまで近いと保証できる？'),
      references: ['ComplexRootDisks', 'PolynomialRoots'],
      expression: '{PolynomialRoots[{2,0,1}],ComplexRootDisks[{2,0,1},10]}',
      steps: [
        {
          heading: t('An answer with a remainder', 'Une réponse avec un reste', '代入したときのずれ'),
          body: t(
            'For z² + 1 the roots are exactly one step above and below zero. Change 1 to 2 and their distance becomes √2. A calculator might place the upper root at 1.41i. Substitution leaves 0.0119, called the residual. How far is the dot itself from the exact root?',
            'Pour z² + 1 les racines se situent à une unité au-dessus et au-dessous de zéro. Remplaçons 1 par 2 et leur distance à zéro devient √2. Une calculatrice pourrait placer la racine du haut à 1,41i. En remplaçant, il reste 0,0119, le résidu. À quelle distance le point est-il de la vraie racine ?',
            'z² + 1 の根は 0 の真上と真下に 1 ずつ離れています。1 を 2 に変えると距離は √2。計算で上の根を 1.41i と置くと、代入して残る 0.0119 を残差と呼びます。点そのものは真の根からどれほど離れているでしょう。',
          ),
          formula: '(1.41i)^2+2=0.0119',
        },
        {
          heading: t('Zoom in and prove a distance', 'Agrandir et prouver une distance', '拡大して距離を保証する'),
          body: t(
            'Compare squares using exact hundredths. The square root lies strictly between 1.41 and 1.42. On the imaginary axis the upper root is therefore within 0.01 of 1.41i. Draw a disk of that radius. Now we have a guarantee in the input plane.',
            'Comparons les carrés de centièmes exacts. La racine de deux est strictement entre 1,41 et 1,42. Sur l’axe imaginaire, la racine du haut est donc à moins de 0,01 de 1,41i. Traçons un disque de ce rayon. La garantie porte sur le plan des entrées.',
            '正確な 100 分の 1 単位で 2 乗を比べます。√2 は 1.41 と 1.42 の間です。したがって虚軸上の上の根は 1.41i から距離 0.01 未満。その半径の円板を描けば、入力の平面で距離を保証できます。',
          ),
          formula: '1.41^2<2<1.42^2',
        },
        {
          heading: t('Account for every root', 'Retrouver toutes les racines', '根をすべて確認する'),
          body: t(
            'Reflect the disk for the second root. They cannot overlap. Two separate disks each contain one root and degree two leaves no room for a third. A certified solver reports a center, a radius and a multiplicity for each disk. Its choice of disks can be tighter than ours.',
            'Par symétrie on obtient le disque de la deuxième racine. Ils sont disjoints. Chacun contient une racine et le degré deux exclut une troisième. Un solveur certifié fournit un centre, un rayon et une multiplicité par disque. Ses disques peuvent être plus petits que les nôtres.',
            '円板を実軸で反転するともう一つの根の円板になります。二つは重なりません。それぞれに根が一つあり、2 次式に三つ目の根はありません。保証付き計算では各円板の中心、半径、重複度が得られます。手計算より小さな円板が得られることもあります。',
          ),
          formula: '1+1=2=\\deg(z^2+2)',
        },
      ],
    },
  ],
} satisfies Course

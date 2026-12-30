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
            'Remove the extra factor. Lift the original parabola one unit. Its two roots meet at zero. Lift it one more unit and every real input gives a positive height. Did both roots disappear?',
            'Retirons le facteur ajouté. Remontons la parabole initiale d’une unité. Ses deux racines se rencontrent en zéro. Encore une unité et la hauteur est positive pour toute entrée réelle. Les deux racines ont-elles disparu ?',
            '追加した因数を外します。元の放物線を 1 持ち上げると二つの根は 0 で出会います。さらに 1 持ち上げると、どんな実数を入れても高さは正です。二つの根は消えたのでしょうか。',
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
            'Increase the constant to 2. The roots move to ±i times the square root of two. A numerical solver returns approximations. Try 1.41i. Substitution leaves a residual of 0.0119. It measures the error in the equation. We want the distance to the true root.',
            'Portons la constante à 2. Les racines se placent en ±i fois la racine de deux. Un solveur numérique fournit des approximations. Essayons 1,41i. La substitution laisse un résidu de 0,0119. Il mesure l’erreur dans l’équation. Ce qui nous intéresse est la distance à la vraie racine.',
            '定数を 2 にすると根は ±i√2 に移ります。数値計算で得るのは近似値です。試しに 1.41i を代入すると残差は 0.0119。これは方程式のずれです。知りたいのは真の根までの距離です。',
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

import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'modes',
  title: t('Two carts and three springs', 'Deux chariots et trois ressorts', '2 台の台車と 3 本のばね'),
  subtitle: t(
    'A tangled motion turns out to be two simple rhythms playing together.',
    'Deux rythmes simples suffisent à expliquer un mouvement compliqué.',
    '複雑に見える動きが二つの簡単なリズムに分かれます。',
  ),
  lessons: [
    {
      id: 'springs',
      title: t('Who pulls whom?', 'Qui tire sur quoi ?', 'どちらに引かれる？'),
      references: ['Dot', 'FromSparseEntries'],
      expression: '{FromSparseEntries[2,2,{{1,1,2},{1,2,-1},{2,1,-1},{2,2,2}}],Dot[{{2,-1},{-1,2}},{{1},{0}}]}',
      steps: [
        {
          heading: t('At rest', 'Au repos', '静止した状態'),
          body: t(
            'Fasten identical carts between two walls using three identical springs. The dotted lines mark the resting positions. Displacements are measured from these lines, positive to the right.',
            'Relions deux chariots identiques entre deux murs avec trois ressorts identiques. Les pointillés marquent le repos. Les déplacements sont positifs vers la droite.',
            '壁の間に同じ台車 2 台を同じばね 3 本でつなぎます。点線が静止位置です。そこから右へのずれを正とします。',
          ),
        },
        {
          heading: t('Move just one cart', 'Déplacer un seul chariot', '片方だけ動かす'),
          body: t(
            'Hold the gold cart still. Push the green cart one unit right. Its outer spring stretches while the middle spring compresses. Both push or pull it left. The middle spring pushes the gold cart right.',
            'Bloquons le chariot doré. Déplaçons le vert d’une unité à droite. Son ressort extérieur s’étire et celui du milieu se comprime. Les deux le ramènent vers la gauche. Le ressort central pousse le doré à droite.',
            '金の台車を固定して緑を右へ 1 動かすと、外側のばねは伸び、中央は縮みます。両方が緑を左に戻そうとし、中央のばねは金を右に押します。',
          ),
          formula: '(F_1,F_2)=(-2,1)',
        },
        {
          heading: t('From pulls to a matrix', 'Des forces à la matrice', '力を行列にする'),
          body: t(
            'Give each spring stiffness one. The stiffness matrix K records the force needed to hold either displacement. Each cart touches two springs, giving the diagonal two. The shared spring links the two carts. Release them and the forces reverse.',
            'Chaque ressort a une raideur de un. La matrice de raideur K décrit les forces nécessaires pour maintenir les déplacements. Deux ressorts par chariot donnent deux sur la diagonale. Le ressort commun relie les deux. Au lâcher, les forces s’inversent.',
            'ばね定数を 1 とします。剛性行列 K はずれを保つための力を表します。各台車に 2 本ずつつながるので対角は 2。中央のばねが両者を結びます。離すと逆向きの力が働きます。',
          ),
          note: t(
            'The first column (2,−1) is the force your hands apply to hold the green cart one unit right and the gold cart in place. The springs exert the opposite force (−2,1). Swapping the carts gives the second column.',
            'La colonne (2,−1) donne la force des mains pour maintenir le chariot vert une unité à droite et le doré en place. Les ressorts exercent la force opposée (−2,1). Échanger les rôles donne la seconde colonne.',
            '第 1 列 (2,−1) は緑を右へ 1、金を元の位置に保つ手の力です。ばねは逆向きに (−2,1) の力を及ぼします。台車の役割を入れ替えると第 2 列になります。',
          ),
          formula: 'F=-Kx,\\qquad K=\\begin{pmatrix}2&-1\\\\-1&2\\end{pmatrix}',
        },
      ],
    },
    {
      id: 'rhythm',
      title: t('Two pure rhythms', 'Deux rythmes purs', '二つの基本振動'),
      references: ['Eigenvalues', 'SymmetricEigensystem'],
      expression: '{Eigenvalues[{{2,-1},{-1,2}}],SymmetricEigensystem[{{2,-1},{-1,2}}]}',
      steps: [
        {
          heading: t('Travel together', 'Voyager ensemble', '一緒に動く'),
          body: t(
            'Moving one cart changes the force on both through the shared spring. Can we make that spring stay the same length? Move both carts equally and release them together. Only the outer springs act. The stiffness matrix K keeps the pattern (1,1), with multiplier, or eigenvalue, one.',
            'Déplacer un chariot modifie les deux forces par le ressort commun. Peut-on garder sa longueur fixe ? Décalons les chariots de la même distance et lâchons-les ensemble. Seuls les ressorts extérieurs agissent. La matrice de raideur K conserve le motif (1,1) avec un facteur, ou valeur propre, de un.',
            '片方の台車を動かすと中央のばねを通して両方の力が変わります。このばねの長さを一定にするにはどうしましょう。両方を同じだけ動かして一緒に放すと、外側のばねだけが働きます。剛性行列 K で形 (1,1) が保たれ、倍率つまり固有値は 1 です。',
          ),
          formula: 'K(1,1)^{\\mathsf T}=(1,1)^{\\mathsf T}',
          animated: true,
        },
        {
          heading: t('Move in opposition', 'En sens opposés', '逆に動く'),
          body: t(
            'Move the carts equally toward each other. Now the central spring compresses twice as much as either outside spring stretches. Each restoring force triples. The same opposite pattern returns faster.',
            'Rapprochons les chariots de la même distance. Le ressort central se comprime deux fois plus que chaque ressort extérieur ne s’étire. La force de rappel triple et le mouvement opposé revient plus vite.',
            '2 台を同じだけ内側へ。中央のばねは外側の伸びの 2 倍縮みます。復元力は 3 倍になり、逆向きの動きが早く繰り返されます。',
          ),
          formula: 'K(1,-1)^{\\mathsf T}=3(1,-1)^{\\mathsf T}',
          animated: true,
        },
        {
          heading: t('Why the square root?', 'Pourquoi la racine carrée ?', 'なぜ平方根？'),
          body: t(
            'For unit mass the acceleration equals the force. Differentiating a cosine wave twice multiplies it by minus the frequency squared. So the second angular frequency is √3 times the first. Eigenvectors give shapes while eigenvalues give squared frequencies.',
            'À masse unité, l’accélération égale la force. Dériver deux fois un cosinus le multiplie par l’opposé du carré de sa pulsation. La seconde pulsation vaut donc √3 fois la première. Les vecteurs propres donnent les formes, les valeurs propres les pulsations au carré.',
            '質量 1 なら加速度は力と等しく、余弦波を 2 回微分すると角振動数の二乗に負号を付けた倍数になります。二つ目の角振動数は √3 倍。固有ベクトルは形を、固有値は角振動数の二乗を表します。',
          ),
          note: t(
            'For a displacement pattern v with Kv = λv, the spring force is −λ times the displacement. A wave cos(ωt) has acceleration −ω² cos(ωt). Matching those factors gives the angular frequency ω.',
            'Pour une forme v telle que Kv = λv, la force vaut −λ fois le déplacement. Une onde cos(ωt) a pour accélération −ω² cos(ωt). L’égalité des facteurs donne la pulsation ω.',
            'Kv = λv を満たす形 v ではばねの力は変位の −λ 倍です。cos(ωt) の加速度は −ω² cos(ωt)。倍率を合わせると角振動数 ω が決まります。',
          ),
          formula: "x''=-\\omega^2 x,\\quad\\omega^2=\\lambda",
          animated: true,
        },
      ],
    },
    {
      id: 'mix',
      title: t('Release one cart', 'Lâcher un chariot', '片方だけずらして離す'),
      references: ['LinearSolve', 'Cos', 'Plot'],
      expression: 'Plot[{(Cos[t]+Cos[Sqrt[3]*t])/2,(Cos[t]-Cos[Sqrt[3]*t])/2},{t,0,12}]',
      steps: [
        {
          heading: t('Split the starting push', 'Décomposer le départ', '初期位置を分解する'),
          body: t(
            'The two pure rhythms move the carts together (1,1) or in opposition (1,−1). How can we start with only the green cart shifted one unit? Add half of each pattern. The halves reinforce on the green cart and cancel on the gold one.',
            'Les deux rythmes purs déplacent les chariots ensemble (1,1) ou en opposition (1,−1). Comment décaler seulement le chariot vert d’une unité ? Ajoutons la moitié de chaque motif. Les moitiés se renforcent sur le vert et s’annulent sur le doré.',
            '二つの基本振動では台車が一緒に (1,1)、または逆向きに (1,−1) 動きます。緑だけを 1 ずらした初期状態を作るにはどうしましょう。両方の形を半分ずつ足すと緑で強め合い、金で打ち消し合います。',
          ),
          formula: '(1,0)=\\tfrac12(1,1)+\\tfrac12(1,-1)',
        },
        {
          heading: t('Let each rhythm run', 'Laisser chaque rythme évoluer', '各振動を進める'),
          body: t(
            'Release both from zero velocity. One half oscillates at the slower rate, the other at the faster rate. Add their positions at each instant. This works because every spring responds linearly to displacement.',
            'Lâchons les deux sans vitesse initiale. Une moitié oscille lentement, l’autre rapidement. Additionnons leurs positions à tout instant. C’est possible car chaque ressort répond linéairement au déplacement.',
            '両方を初速 0 で離します。半分は遅く、半分は速く振動します。各時刻の位置を足せるのは、ばねの力がずれに比例するからです。',
          ),
          formula: 'x_1(t)=\\tfrac12(\\cos t+\\cos(\\sqrt3t))',
          animated: true,
        },
        {
          heading: t('The quiet cart wakes up', 'Le chariot immobile s’anime', '静かだった台車も動く'),
          body: t(
            'The cancellation on the gold cart lasts only an instant. When the waves drift apart its movement grows. What looked like one complex dance is the sum of two independent modes.',
            'Les deux ondes cessent vite de se compenser sur le chariot doré. Quand elles se décalent, il bouge davantage. Cette danse compliquée est la somme de deux modes indépendants.',
            '金の台車での打ち消しは一瞬です。波がずれると動き始めます。複雑に見えた運動は独立した二つの振動の和です。',
          ),
          note: t(
            'At t = 0 both cosines equal 1. A little later the faster one has fallen farther, so the difference is positive and the gold cart moves right.',
            'À t = 0 les deux cosinus valent 1. Un instant après, le plus rapide a davantage diminué. La différence devient positive et le chariot doré part à droite.',
            't = 0 では両方の余弦が 1 です。少し後には速い方が大きく下がるので差が正になり、金色の台車は右へ動きます。',
          ),
          formula: 'x_2(t)=\\tfrac12(\\cos t-\\cos(\\sqrt3t))',
          animated: true,
        },
      ],
    },
  ],
} satisfies Course

import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'quadratic',
  title: t('Squares on a complex grid', 'Carrés sur la grille complexe', '複素数の格子と平方数'),
  subtitle: t(
    'Why do eight dots on a circle turn into just two objects to count?',
    'Pourquoi huit points sur un cercle ne donnent-ils que deux objets à compter ?',
    '円周上の 8 点が、数え方を変えると二つになるのはなぜでしょうか。',
  ),
  lessons: [
    {
      id: 'rings',
      title: t('A circle reads an equation', 'Une équation sur un cercle', '円で方程式を読む'),
      references: ['QExpansion'],
      expression: 'QExpansion["Theta",10,2]',
      steps: [
        {
          heading: t('Walk two, turn, walk one', 'Deux pas, un virage, un pas', '2 歩進み、曲がって 1 歩'),
          body: t(
            'Start at the middle of a square grid. Move two steps right and one up. The straight path back is the long side of a right triangle. Its length squared is five.',
            'Au centre du quadrillage, avançons de deux pas vers la droite et un vers le haut. Le retour direct suit l’hypoténuse d’un triangle rectangle. Le carré de sa longueur vaut cinq.',
            '方眼の中心から右へ 2 歩、上へ 1 歩。まっすぐ帰る道は直角三角形の斜辺です。長さの 2 乗は 5 です。',
          ),
          formula: '2^2+1^2=5',
        },
        {
          heading: t('Sweep a circle', 'Balayer un cercle', '円を描いて探す'),
          body: t(
            'Keep that distance fixed and turn. The circle passes through eight grid points. Change the signs of the two coordinates, then swap their roles. Each point gives a different ordered way to write five as two squares.',
            'Gardons la même distance et tournons. Le cercle passe par huit points. Changeons les signes des coordonnées puis échangeons leurs rôles. Chaque point donne une écriture ordonnée différente de cinq en deux carrés.',
            '距離を保って回すと円は 8 個の格子点を通ります。二つの座標の符号を変えたり、順番を入れ替えたりします。各点が 5 を二つの平方数の和にする順序つきの異なる組です。',
          ),
          formula: '(\\pm2,\\pm1),\\quad(\\pm1,\\pm2)',
          animated: true,
        },
        {
          heading: t('Store a whole grid in a series', 'Une série pour toute la grille', '格子全体を級数にする'),
          body: t(
            'Give each point a label q raised to its squared distance. Collect equal labels. This theta series has coefficient eight at q⁵. There is one point at zero, four at one and none at three. The notebook lists them from zero upward.',
            'Donnons à chaque point l’étiquette q élevée au carré de sa distance. Regroupons les étiquettes identiques. Cette série thêta a un coefficient huit en q⁵. On trouve un point en zéro, quatre en un et aucun en trois. Le carnet commence à zéro.',
            '各点に距離の 2 乗を指数とした q のべきをつけ、同じものを集めます。このテータ級数の q⁵ の係数は 8。0 には 1 点、1 には 4 点、3 には点がありません。ノートでは 0 から順に並びます。',
          ),
          formula: '\\Theta(q)=1+4q+4q^2+4q^4+8q^5+\\cdots',
          note: t(
            'The letter q acts as a label holder. In 8q⁵, the upper 5 names the circle and the 8 in front counts its points.',
            'La lettre q sert à ranger les étiquettes. Dans 8q⁵, le 5 du haut identifie le cercle et le 8 devant compte ses points.',
            'q は目印です。8q⁵ なら右上の 5 が円を指定し、前の 8 が点の数です。',
          ),
        },
      ],
    },
    {
      id: 'rotations',
      title: t('Turn a point into a grid', 'Un point engendre une grille', '点から新しい格子へ'),
      references: ['QuadraticZetaCoefficients', 'QExpansion'],
      expression: '{QExpansion["Theta",5,2],QuadraticZetaCoefficients[-4,5]}',
      steps: [
        {
          heading: t('Name the step', 'Nommer le pas', '一歩に名前をつける'),
          body: t(
            'Of the eight grid points at squared distance five, choose (2, 1). Write a step right as 1 and a step up as i, so the point becomes 2 + i. Multiplying by i turns the rightward step up and the upward step left since i² = −1. Numbers with these integer coordinates are Gaussian integers.',
            'Parmi les huit points à distance au carré cinq, choisissons (2, 1). Un pas à droite vaut 1 et un pas vers le haut i, d’où 2 + i. Multiplier par i tourne la droite vers le haut et le haut vers la gauche car i² = −1. Ces nombres à coordonnées entières sont les entiers de Gauss.',
            '距離の平方が 5 の 8 点から (2, 1) を選びます。右へ 1 歩を 1、上へ 1 歩を i と書くと 2 + i です。i² = −1 なので i を掛けると右は上へ、上は左へ回ります。こうして整数の座標で表せる数がガウス整数です。',
          ),
          formula: 'i(2+i)=-1+2i',
        },
        {
          heading: t('Tile a slanted square', 'Paver avec un carré incliné', '傾いた正方形で敷き詰める'),
          body: t(
            'Use the two perpendicular steps as sides of a new square. Its area is five. Walk any integer number of these steps, forward or backward. The resulting grid consists of every Gaussian multiple of 2 + i. This set is a principal ideal.',
            'Ces deux pas perpendiculaires forment les côtés d’un carré d’aire cinq. Répétons-les un nombre entier de fois, en avant ou en arrière. La grille obtenue contient tous les multiples gaussiens de 2 + i. Cet ensemble est un idéal principal.',
            '直交する二つの歩みを辺にして面積 5 の正方形を作ります。前後に整数回ずつ進むと、2 + i のガウス整数倍をすべて集めた格子になります。この集合を単項イデアルといいます。',
          ),
          formula: '(2+i)(a+bi)=(2a-b)+(a+2b)i',
          note: t(
            'Principal means one starting number generates the entire set by multiplication. Here that generator is 2 + i.',
            '« Principal » signifie qu’un seul nombre de départ engendre tout l’ensemble par multiplication. Ici ce générateur est 2 + i.',
            '単項とは、一つの数にいろいろな数を掛ければ全体を作れるという意味です。ここでの生成元は 2 + i です。',
          ),
        },
        {
          heading: t('Separate the two tilts', 'Séparer les deux inclinaisons', '傾きで二つに分ける'),
          body: t(
            'Starting with any quarter turn of the same step reproduces the same grid. Reflecting the step changes the tilt. Our eight points split into two groups of four. Each group generates one ideal of norm five, the area of its square.',
            'Partir d’un autre quart de tour du même pas redonne la même grille. Le reflet change son inclinaison. Nos huit points forment deux groupes de quatre. Chaque groupe engendre un idéal de norme cinq, l’aire de son carré.',
            '同じ歩みを何回 90 度回しても同じ格子ができます。鏡に映すと傾きが変わります。8 点は 4 点ずつの二組に分かれ、それぞれが正方形の面積に等しいノルム 5 のイデアルを一つ作ります。',
          ),
          formula: '8/4=2',
        },
      ],
    },
    {
      id: 'ideals',
      title: t('Count without drawing circles', 'Compter sans tracer de cercles', '円を描かずに数える'),
      references: ['QuadraticCharacter', 'DirichletConvolve', 'QuadraticZeta', 'DirichletL'],
      expression:
        '{DirichletConvolve[{1,1,1,1,1,1,1,1,1,1},QuadraticCharacter[-4,10]],QuadraticZeta[-4,2],RealFunction["zeta",{2}]*DirichletL[-4,2]}',
      steps: [
        {
          heading: t('A repeating sign rule', 'Une règle périodique de signes', '繰り返す符号の規則'),
          body: t(
            'Eight points gave two tilted grids of area five. Can we count those grids for any positive area n? The Gaussian integers come with the number −4, their discriminant. It selects a repeating rule called a character χ. Starting at one, read +1, 0, −1, 0 and repeat. Add the entries at divisors of n to count the ideals.',
            'Huit points donnaient deux grilles de maille d’aire cinq. Comment les compter pour toute aire entière positive n ? Aux entiers de Gauss est associé le nombre −4, leur discriminant. Il fixe une règle périodique appelée caractère χ. Dès l’indice un, répétons +1, 0, −1, 0. La somme aux diviseurs de n compte les idéaux.',
            '8 点から一マスの面積が 5 の格子が二つできました。面積が正の整数 n のときも数えられるでしょうか。ガウス整数には判別式 −4 が付随し、指標 χ という周期的な規則を決めます。1 番目から +1、0、−1、0 を繰り返し、n の約数の位置を足せばイデアルの数です。',
          ),
          formula: 'a(n)=\\sum_{d\\mid n}\\chi(d)',
        },
        {
          heading: t('A circle with no points', 'Un cercle vide', '格子点がない円'),
          body: t(
            'For five both divisors contribute +1. For three the contributions cancel. This predicts two ideals at five and none at three. Multiplying by four recovers the point counts because every nonzero ideal here is principal and has four generators.',
            'Pour cinq les deux diviseurs donnent +1. Pour trois leurs contributions s’annulent. On prévoit deux idéaux en cinq et aucun en trois. Multiplions par quatre pour retrouver les points, car tout idéal non nul ici est principal et a quatre générateurs.',
            '5 の約数は両方とも +1、3 では打ち消し合います。したがって 5 では二つ、3 では 0 です。ここでは 0 でないイデアルはすべて単項で生成元が四つなので、4 倍すると格子点の数に戻ります。',
          ),
          formula: 'a(5)=1+1,\\quad a(3)=1-1',
        },
        {
          heading: t('Multiply two series', 'Multiplier deux séries', '二つの級数を掛ける'),
          body: t(
            'Weight the counts by reciprocal squares. This gives the Dedekind zeta value for the field of Gaussian rationals at two. The divisor sum is exactly what happens when we multiply ordinary zeta by the character’s L-function. The notebook computes both sides independently.',
            'Pondérons les nombres obtenus par les inverses des carrés. C’est la valeur en deux de la fonction zêta de Dedekind du corps des rationnels de Gauss. La somme sur les diviseurs vient du produit de zêta par la fonction L du caractère. Le carnet calcule chaque côté séparément.',
            '個数に 2 乗の逆数の重みをつけて足すと、ガウス有理数体のデデキントゼータ関数の 2 での値になります。約数の和は通常のゼータ関数と指標の L 関数を掛けてできる係数です。ノートで両辺を別々に計算します。',
          ),
          formula: '\\zeta_{\\mathbb Q(i)}(2)=\\zeta(2)L(2,\\chi)\\approx1.5067',
          note: t(
            'One series gives 1/m² and the other gives χ(d)/d². A product contributes to 1/n² exactly when md = n. Those d are precisely the divisors we counted.',
            'Une série donne 1/m², l’autre χ(d)/d². Le produit contribue au terme en 1/n² quand md = n. Ces d sont exactement les diviseurs considérés.',
            '一方の級数の項は 1/m²、もう一方は χ(d)/d²。積が 1/n² の項に寄与する条件は md = n。該当する d が先ほどの約数です。',
          ),
        },
      ],
    },
  ],
} satisfies Course

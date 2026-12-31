import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'spectra',
  title: t(
    'Which waves fit inside the frame?',
    'Quelles ondes tiennent dans le cadre ?',
    '枠の中にどんな波が入る？',
  ),
  subtitle: t(
    'Start with four readings. Change the boundary and watch a looping signal turn into a vibrating square.',
    'Partons de quatre mesures. Changeons les bords pour passer d’un signal périodique à une membrane carrée.',
    '四つの測定値から始め、境界の決め方を変えながら繰り返す信号から振動する正方形へ進みます。',
  ),
  lessons: [
    {
      id: 'pairs',
      title: t(
        'Why keep just half a spectrum?',
        'Pourquoi garder la moitié du spectre ?',
        'スペクトルの半分だけでよい理由',
      ),
      references: ['Fourier', 'InverseFourier'],
      expression: '{Fourier[{2,3,2,1}],InverseFourier[{8,-2*I,0,2*I}]}',
      steps: [
        {
          heading: t('Four stops in a cycle', 'Quatre arrêts dans un cycle', '一周期に 4 回測る'),
          body: t(
            'A float rises and falls in a wave tank. Four equally spaced readings give 2, 3, 2 and 1 before the pattern repeats. The water level averages 2. Subtract that baseline to see a rise of one and a fall of one.',
            'Un flotteur monte et descend dans un bassin à vagues. Quatre mesures régulièrement espacées donnent 2, 3, 2 et 1 puis le motif reprend. Le niveau moyen vaut 2. Soustrayons cette base pour voir une montée et une descente d’une unité.',
            '波の水槽で浮きが上下します。一定間隔で 4 回測ると 2、3、2、1 となり、その後は繰り返します。平均の水位は 2。基準を引くと 1 だけ上がり、1 だけ下がる動きが見えます。',
          ),
          formula: '(2,3,2,1)=2+(0,1,0,-1)',
          animated: true,
        },
        {
          heading: t('Two arrows, one wave', 'Deux flèches, une onde', '2 本の矢印で一つの波'),
          body: t(
            'A Fourier coefficient measures how strongly the readings line up with a turning arrow. For one turn, use weights 1, −i, −1 and i. Multiply by the readings and add. The sideways parts cancel and the result points down. Reversing the turn gives its mirror image, pointing up.',
            'Un coefficient de Fourier mesure l’accord avec une flèche qui tourne. Pour un tour, prenons les poids 1, −i, −1 et i. Multiplions-les par les mesures et additionnons. Les parties horizontales s’annulent, la flèche pointe vers le bas. Le tour inverse donne son reflet vers le haut.',
            'フーリエ係数は回る矢印と測定値がどれほど合うかを表します。1 回転の重みは 1、−i、−1、i。測定値を掛けて足すと左右が消え、下向きになります。回転を逆にすると鏡に映したように上を向きます。',
          ),
          formula: 'X_1=2-3i-2+i=-2i,\\quad X_3=2i',
        },
        {
          heading: t('Watch the vertical parts cancel', 'Voir les hauteurs s’annuler', '上下の成分が消える'),
          body: t(
            'To rebuild the signal, turn the two arrows in opposite directions. Their vertical parts always cancel and their horizontal parts add. Include the constant 8, the sum of the four readings, and divide by four. Only one of the mirror partners needs to be stored.',
            'Pour reconstruire le signal, faisons tourner les deux flèches en sens opposés. Les hauteurs s’annulent et les composantes horizontales s’ajoutent. Ajoutons la constante 8, somme des quatre mesures, puis divisons par quatre. Il suffit de stocker l’un des deux reflets.',
            '元に戻すには二つの矢印を反対方向に回します。上下の成分は常に消え、左右の成分が足されます。4 回の合計の定数 8 を加え、4 で割ります。鏡像の片方だけを保存すれば十分です。',
          ),
          formula: 'X_{n-k}=\\overline{X_k},\\qquad x_j=2+\\sin(2\\pi j/4)',
          animated: true,
          note: t(
            'For real readings, native rfft stores indices zero through ⌊n/2⌋. The sum and, for even n, the alternating Nyquist coefficient are real. Keep n for irfft because both four and five readings yield three stored values.',
            'Pour des mesures réelles, rfft garde les indices de zéro à ⌊n/2⌋. La somme et, pour n pair, le coefficient alterné de Nyquist sont réels. Gardons n pour irfft car quatre et cinq mesures donnent toutes deux trois valeurs stockées.',
            '実数入力では rfft が 0 から ⌊n/2⌋ までを保存します。合計と、偶数長の場合の交互に符号を変えるナイキスト係数は実数です。4 点でも 5 点でも保存は 3 個なので、irfft 用に元の n も残します。',
          ),
        },
      ],
    },
    {
      id: 'edges',
      title: t('Where are the boundaries?', 'Où sont les limites ?', '境界はどこ？'),
      references: ['Sin', 'Cos'],
      expression:
        '{3*Cos[Pi/4]+Cos[3*Pi/4]+Cos[5*Pi/4]+3*Cos[7*Pi/4],Sin[Pi/2]-Sin[3*Pi/2],Sin[Pi/2]-Sin[3*Pi/2]+Sin[5*Pi/2]-Sin[7*Pi/2]}',
      steps: [
        {
          heading: t('A mirror at each edge', 'Un miroir à chaque bord', '両端に鏡を置く'),
          body: t(
            'Suppose the wave reflects evenly across each wall. Its height can be nonzero there, with a flat tangent. Measure at the centres of four equal cells. The heights 3,1,1,3 match a baseline of 2 plus a cosine crest at each wall.',
            'Supposons une réflexion symétrique sur chaque paroi. La hauteur peut y être non nulle, avec une tangente horizontale. Mesurons au centre de quatre cases égales. Les hauteurs 3,1,1,3 correspondent à un niveau 2 et à une crête de cosinus sur chaque paroi.',
            '両壁で波を鏡のように折り返します。壁での高さは 0 でなくてもよく、接線が水平です。区間を 4 等分した中心で測ると 3、1、1、3。基準 2 に壁で山となる余弦波を足した形です。',
          ),
          formula: 'x_j=(j+\\tfrac12)/4,\\quad f(x)=2+\\sqrt2\\cos(2\\pi x)',
          animated: true,
          note: t(
            'Native dct is the type-II cosine transform. Its unscaled coefficient at k = 2 is 2√2. The inverse idct scales this coefficient by 2/4 and the constant coefficient 8 by 1/4.',
            'La fonction dct utilise les cosinus de type II. Le coefficient brut en k = 2 vaut 2√2. L’inverse idct le multiplie par 2/4 et multiplie le terme constant 8 par 1/4.',
            'dct は II 型離散余弦変換です。k = 2 の係数は 2√2。逆変換 idct はこれを 2/4 倍、定数の係数 8 を 1/4 倍します。',
          ),
        },
        {
          heading: t('Pin a string at both ends', 'Fixer les deux bouts d’une corde', '両端で弦を固定する'),
          body: t(
            'Now both ends must stay at height zero. Place three probes between them at ¼, ½ and ¾. A sine wave gives 1,0,−1. Multiply these readings by the same sine pattern and add to get 2. This match measures the strength of the wave.',
            'Les deux bouts doivent maintenant rester à zéro. Plaçons trois capteurs entre eux en ¼, ½ et ¾. Une sinusoïde donne 1,0,−1. Multiplions ces mesures par le même motif et additionnons pour obtenir 2. Cet accord mesure la force de l’onde.',
            '今度は両端の高さを 0 に固定します。その間の ¼、½、¾ にセンサーを置くと正弦波で 1、0、−1。測定値と同じ正弦波の値を掛けて足すと 2 です。この一致の強さが波の成分を表します。',
          ),
          formula: 'x_j=\\frac{j+1}{n+1},\\qquad f(x)=\\sin(2\\pi x)',
          animated: true,
          note: t(
            'The type-I sine transform dst_i omits the fixed boundary values. The inverse idst_i multiplies the sine sum by 2/(n+1). Here the second mode has two half-waves.',
            'La transformée en sinus de type I dst_i omet les bords fixés. L’inverse idst_i multiplie la somme par 2/(n+1). Le deuxième mode présente ici deux demi-ondes.',
            'I 型離散正弦変換 dst_i は固定した端の値を入力から除きます。逆変換 idst_i は和に 2/(n+1) を掛けます。この第 2 モードは半波が二つです。',
          ),
        },
        {
          heading: t('Move the probes halfway', 'Décaler les sondes d’un demi-pas', '観測点を半歩ずらす'),
          body: t(
            'Keep the ends fixed but put a probe at the centre of each of four cells. The fastest sine pattern on this grid alternates 1,−1,1,−1. Each reading catches a peak or a trough. The matching coefficient is 4 because each product is 1.',
            'Gardons les bouts fixes mais plaçons une sonde au milieu de chacune des quatre cases. Le motif sinusoïdal le plus rapide de cette grille alterne 1,−1,1,−1. Chaque mesure tombe sur un sommet ou un creux. Le coefficient vaut 4 car chaque produit vaut 1.',
            '両端を固定したまま、4 区間の中央に観測点を置きます。この格子で最も速い正弦波は 1、−1、1、−1 と交互です。すべて山か谷で測るので、一致する成分の積は毎回 1、合計の係数は 4 です。',
          ),
          formula: 'x_j=(j+\\tfrac12)/4,\\qquad f(x)=\\sin(4\\pi x)',
          animated: true,
          note: t(
            'The midpoint transform dst_ii shares DctPlan with the cosine transform. Its inverse idst_ii weights the final alternating mode by 1/n and the others by 2/n.',
            'La fonction dst_ii partage DctPlan avec les cosinus. L’inverse idst_ii multiplie le dernier mode alterné par 1/n et les autres par 2/n.',
            '中点を使う dst_ii は余弦変換と DctPlan を共有します。逆変換 idst_ii では最後の交互モードに 1/n、それ以外に 2/n を掛けます。',
          ),
        },
      ],
    },
    {
      id: 'surface',
      title: t('From a line to a square', 'D’une ligne à un carré', '線から正方形へ'),
      references: ['Mean', 'Dot'],
      expression:
        '{Mean[{5,3,3,5,3,1,1,3,3,1,1,3,5,3,3,5}],Dot[{{1},{0},{-1}},{{1,0,-1}}],Dot[{{1},{-1},{1},{-1}},{{1,-1,1,-1}}]}',
      steps: [
        {
          heading: t('Blur a small image', 'Flouter une petite image', '小さな画像をぼかす'),
          body: t(
            'Put sixteen brightness values into a square. Apply the cosine transform across rows and then down columns. The first coefficient in both directions is the sum, 48. Keep just this one and invert. Every pixel becomes the mean, 3. Restore the other coefficients to bring back the pattern.',
            'Plaçons seize luminosités en carré. Appliquons les cosinus sur les lignes puis les colonnes. Le premier coefficient dans les deux directions est la somme, 48. Gardons seulement celui-ci et inversons. Chaque pixel prend la moyenne 3. Rétablir les autres coefficients restitue le motif.',
            '明るさ 16 個を正方形に並べ、行と列に順に余弦変換を使います。両方向で最初の係数は合計の 48。これだけを残して逆変換すると、すべての画素が平均の 3 になります。他の係数を戻すと模様も復元します。',
          ),
          formula: '\\bar f=C_{0,0}/(4\\cdot4)=3',
          animated: true,
          note: t(
            'The native pair dct2 and idct2 works on rectangular grids. The notebook checks the mean and builds the next two wave patterns with outer products.',
            'Le couple dct2 et idct2 traite les grilles rectangulaires. Le carnet vérifie la moyenne puis construit les deux motifs suivants par produits extérieurs.',
            'dct2 と idct2 は長方形の格子を扱います。ノートは平均を確かめ、次の二つの波模様を列ベクトルと行ベクトルの積で作ります。',
          ),
        },
        {
          heading: t('A membrane with fixed edges', 'Une membrane aux bords fixes', '周囲を固定した膜'),
          body: t(
            'Stretch the string into a square membrane. Multiply the three interior readings along one axis by the same three along the other. Where either string has zero height, a whole line stays still. The four moving patches meet at a quiet cross.',
            'Élargissons la corde en membrane carrée. Multiplions les trois mesures intérieures d’un axe par les trois de l’autre. Là où l’une s’annule, toute une ligne reste immobile. Les quatre zones mobiles se rejoignent sur une croix fixe.',
            '弦を正方形の膜に広げます。一方の軸の内部 3 点ともう一方の内部 3 点の値を掛けます。どちらかが 0 になる場所では線全体が静止します。動く 4 区画の境目には静かな十字ができます。',
          ),
          formula: 'f(x,y)=\\sin(2\\pi x)\\sin(2\\pi y)',
          animated: true,
          note: t(
            'Native dst_i2 and idst_i2 use interior samples along both axes. On a 3 × 3 interior grid the inverse scales the double sine sum by 4/(4 × 4).',
            'Les fonctions dst_i2 et idst_i2 utilisent les points intérieurs sur les deux axes. Sur une grille intérieure de 3 × 3, l’inverse multiplie la double somme par 4/(4 × 4).',
            'dst_i2 と idst_i2 は両軸の内部点を使います。内部が 3 × 3 の場合は逆変換で二重和に 4/(4 × 4) を掛けます。',
          ),
        },
        {
          heading: t('Sixteen patches in counter-motion', 'Seize zones en opposition', '逆向きに動く 16 区画'),
          body: t(
            'Switch to the four midpoint probes on each axis. The product makes a checkerboard of signs. When one patch lifts, its neighbours sink. With all sixteen products contributing 1, a single coefficient of 16 carries the whole pattern at maximum displacement.',
            'Passons aux quatre milieux sur chaque axe. Les produits dessinent un damier de signes. Quand une case monte, ses voisines descendent. Les seize produits valent 1, donc un seul coefficient de 16 décrit tout le motif au déplacement maximal.',
            '両軸に 4 個ずつ中点を置きます。積の符号は市松模様になり、ある区画が上がると隣は下がります。最大変位の時には積が 16 個とも 1 になり、係数 16 一つで全体を表せます。',
          ),
          formula: 'f(x,y)=\\sin(4\\pi x)\\sin(4\\pi y)',
          animated: true,
          note: t(
            'Native dst_ii2 and idst_ii2 apply the midpoint convention twice. For the highest mode on both axes the inverse factor is 1/4 × 1/4. Choosing the grid is part of choosing the model.',
            'Les fonctions dst_ii2 et idst_ii2 appliquent deux fois la convention des milieux. Pour le mode maximal sur les deux axes, le facteur inverse vaut 1/4 × 1/4. Choisir la grille fait partie du modèle.',
            'dst_ii2 と idst_ii2 は中点の規則を 2 回使います。両軸で最高モードなら逆変換は 1/4 × 1/4 倍です。どこで測るかもモデルの一部です。',
          ),
        },
      ],
    },
  ],
} satisfies Course

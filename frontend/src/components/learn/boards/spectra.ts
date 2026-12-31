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
          note: t(
            'Use i for an arrow pointing straight up. Clockwise quarter turns from the right give right, down, left and up. Each reading stretches the arrow for its turn.',
            'La flèche i pointe vers le haut. À partir de la droite, des quarts de tour horaires donnent droite, bas, gauche et haut. Chaque mesure allonge la flèche du tour correspondant.',
            'i は真上を向く矢印です。右から時計回りに 90 度ずつ回すと右、下、左、上の順になります。各測定値に応じてそのときの矢印を伸ばします。',
          ),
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
            'The four-beat Fourier model joined the last beat to the first. A tank has walls. Suppose the wave mirrors evenly across each wall, with a level tangent there. Measure at the centres of four equal cells. Heights 3, 1, 1, 3 fit a baseline of 2 plus a cosine with a crest at each wall.',
            'Le modèle de Fourier sur quatre temps reliait le dernier au premier. Un bassin a des parois. Supposons une réflexion symétrique de l’onde à chaque paroi, avec une tangente horizontale. Mesurons au centre de quatre cases égales. Les hauteurs 3, 1, 1, 3 suivent une base de 2 plus un cosinus avec une crête à chaque paroi.',
            '4 拍のフーリエモデルでは最後と最初をつなぎました。水槽には壁があります。波が各壁で左右対称に映り、そこで接線が水平になる場合を考えます。4 等分した区間の中心で測ると 3、1、1、3。基準の高さ 2 に両壁で山になる余弦波を足した形です。',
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
            'A row of readings gave us one set of wave strengths. For a square of sixteen brightness values, repeat the cosine transform across each row and then down each column. The coefficient for zero waves in both directions is the sum, 48. Keep only this one and invert. Every pixel becomes the mean, 3.',
            'Une ligne de mesures donnait les amplitudes des ondes. Pour un carré de seize intensités, répétons la transformée en cosinus sur chaque ligne puis sur chaque colonne. Le coefficient de fréquence nulle dans les deux directions est la somme, 48. Gardons-le seul et inversons. Chaque pixel prend la moyenne, 3.',
            '一列の測定値から波の強さが分かりました。明るさを並べた 16 マスの正方形では、各行に余弦変換を行い、次に各列で繰り返します。両方向とも周波数 0 の係数は総和 48。これだけ残して逆変換すると全画素が平均の 3 になります。',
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
            'For a square membrane held still at all four edges, use sine waves. Take the interior heights 1, 0, −1 along each axis. Multiply the horizontal and vertical readings at each crossing. A zero in either direction gives a whole still line. The four moving patches meet at a quiet cross.',
            'Pour une membrane carrée fixée aux quatre bords, prenons des sinus. Les hauteurs intérieures sont 1, 0, −1 sur chaque axe. À chaque croisement multiplions les mesures horizontale et verticale. Un zéro dans l’une des directions immobilise une ligne entière. Les quatre zones mobiles se rejoignent sur une croix immobile.',
            '四辺を固定した正方形の膜では正弦波を使います。各軸の内側 3 点の高さを 1、0、−1 とし、交点ごとに縦と横の値を掛けます。どちらかが 0 なら線全体が静止します。四つの動く領域が静かな十字で接します。',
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

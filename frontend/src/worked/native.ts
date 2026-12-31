import { worked, t } from './types'
export default [
  worked(
    'fractions',
    3,
    '{1/(1/10),1/(1/100),1/(-1/100)}',
    t('Which way is infinity?', 'De quel côté est l’infini ?', '無限大はどちら？'),
    t(
      'Shrink the denominator toward zero. From the right, reciprocals grow positive. From the left they grow negative. The Rust type InfRational represents both infinities and marks indeterminate arithmetic such as ∞−∞ as NaN. In the notebook we approach zero from each side.',
      'Rapprochez le dénominateur de zéro. Les inverses grandissent vers le positif à droite et le négatif à gauche. Le type Rust InfRational représente les deux infinis et marque les indéterminations comme ∞−∞ par NaN. Le carnet approche zéro des deux côtés.',
      '分母を0に近づけると、右からは正、左からは負の方向に逆数が大きくなります。Rust の InfRational は両方の無限大を持ち、∞−∞ のような不定の計算を NaN とします。ノートでは両側から近づきます。',
    ),
  ),
  worked(
    'binary',
    3,
    '{RealFunction["exp",{1},32],RealFunction["exp",{1},64]}',
    t('How many digits can we trust?', 'Combien de chiffres sont fiables ?', 'どこまでの桁を信じられる？'),
    t(
      'Compare e rounded to 32 and 64 significant binary digits. The displayed strings part company near the tenth significant decimal digit. Native FixedFloat carries a fixed precision and rounding mode through a chain of calculations. The notebook sets the precision per call.',
      'Comparez e arrondi à 32 et 64 chiffres binaires significatifs. Les affichages divergent vers le dixième chiffre décimal significatif. FixedFloat garde précision et mode d’arrondi au fil du calcul. Le carnet choisit la précision par appel.',
      'e を有効桁数32ビットと64ビットで丸めると、十進で約10桁目から異なります。Rust の FixedFloat は精度と丸め方を一連の計算で維持します。ノートでは呼び出しごとに精度を指定します。',
    ),
  ),
  worked(
    'padic',
    3,
    '{PadicDigits[3,7,4],PadicDigits[10,7,4],Mod[3^2,7],Mod[10^2,49]}',
    t('Can √2 have a last digit?', 'Une dernière décimale pour √2 en base 7 ?', '√2 に一の位はある？'),
    t(
      'In base seven, 3² ends in 2. Keep that last digit and write 10 = 3 + 7. Now 10² agrees with 2 modulo 49, fixing a second digit. Lifting a root this way explains how Padic::sqrt can represent a square root one digit at a time.',
      'En base sept, 3² se termine par 2. Gardez ce chiffre et posez 10 = 3 + 7. Son carré donne 2 modulo 49, soit un chiffre de plus. Ce relèvement explique comment Padic::sqrt peut représenter une racine chiffre après chiffre.',
      '7進で3の二乗の末尾は2です。末尾を保って 10 = 3 + 7 とすると二乗は49で割って2余り、2桁目も決まります。Padic::sqrt が根を1桁ずつ表せる理由です。',
    ),
  ),
  worked(
    'roots',
    1,
    '{RealRootIntervals[{-2,0,1},6],PolynomialRoots[{-2,0,1}]}',
    t(
      'How do we know we caught every crossing?',
      'Comment compter tous les passages ?',
      '交点を取りこぼしていない？',
    ),
    t(
      'For x²−2 a Sturm sequence is x²−2, 2x, 2. At −2 the signs change twice. At 2 they never change. Subtract to count exactly two real roots in the interval. The two enclosing intervals back up the decimal estimates.',
      'Pour x²−2 une suite de Sturm est x²−2, 2x, 2. En −2 les signes changent deux fois, en 2 jamais. La différence compte exactement deux racines dans cet intervalle. Les encadrements confirment les estimations décimales.',
      'x²−2 のシュトルム列は x²−2、2x、2。−2では符号変化が2回、2では0回です。その差から区間内の実根はちょうど2つと分かり、区間が小数近似を裏付けます。',
    ),
  ),
  worked(
    'roots',
    3,
    '{PolynomialRoots[{1+I,2},80],ComplexRootDisks[{-1,-2*I,1},16]}',
    t('Why can a disk have radius zero?', 'Pourquoi un disque de rayon nul ?', '半径ゼロの円板になるのはなぜ？'),
    t(
      'Complex coefficients allow a lone root off the real axis, as in the first line. The next polynomial is exactly (x−i)². Its certified disk is centred at i, has radius zero and counts twice. Native isolate_gaussian_roots handles exact real and imaginary parts.',
      'Des coefficients complexes autorisent une racine isolée hors de l’axe réel, comme dans le premier exemple. Le second polynôme vaut exactement (x−i)². Le disque certifié, centré en i, a un rayon nul et compte double. isolate_gaussian_roots traite les parties réelles et imaginaires exactes.',
      '複素係数では最初のように実軸外に単独の根も持てます。次は正確に (x−i)²。保証円板は中心 i、半径0で重複度2です。isolate_gaussian_roots は実部と虚部を正確に扱います。',
    ),
  ),

  worked(
    'numerics',
    3,
    '{IntervalBounds[x^2-2,{x,1,2}],IntervalBounds[2*x,{x,1,2}],3/2-1/8,3/2-1/16}',
    t('Can a tangent enclose a root?', 'Une tangente peut-elle encadrer une racine ?', '接線で根を挟める？'),
    t(
      'On [1,2] the slope ranges from 2 to 4. At 1.5 the value is ¼. A root must lie between 1.5−⅛ and 1.5−1/16 by the mean value theorem. This is the step behind Interval::newton_root. When slopes include zero, bisection can still use opposite endpoint signs.',
      'Sur [1,2] la pente varie de 2 à 4. En 1,5 la valeur est ¼. Le théorème des accroissements finis place la racine entre 1,5−⅛ et 1,5−1/16. C’est le principe de Interval::newton_root. Si la pente peut s’annuler, la dichotomie peut utiliser les signes opposés aux bornes.',
      '[1,2] で傾きは2から4。1.5で値は¼です。平均値の定理で根は1.5−⅛ と1.5−1/16 の間です。これが Interval::newton_root の考えです。傾きに0が含まれても両端が異符号なら二分法が使えます。',
    ),
  ),
  worked(
    'integral',
    3,
    '{CertifiedIntegral[x^2,{x,0,1},6],SimpsonIntegral[x^2,{x,0,1},6],GaussIntegral[x^2,{x,0,1},6]}',
    t('Why is one enclosure much tighter?', 'Pourquoi un encadrement plus serré ?', '同じ精度で幅が違う理由は？'),
    t(
      'All three pairs contain ⅓. The first method bounds the height over each strip. Simpson and three-point Gauss also exploit bounds on the fourth and sixth derivatives. Both derivatives vanish here. Only rounding the exact answer outwards remains.',
      'Les trois couples encadrent ⅓. Le premier borne la hauteur sur chaque bande. Simpson et Gauss à trois points exploitent aussi les dérivées quatrième et sixième. Toutes deux s’annulent ici. Seul reste l’arrondi vers l’extérieur.',
      'どの組も⅓を挟みます。最初は各帯の高さを囲み、シンプソン法と3点ガウス法は4階、6階導関数も使います。今回は両方ゼロなので外向き丸めだけが残ります。',
    ),
  ),
  worked(
    'series',
    2,
    '{TaylorCoefficients[Exp[x],{x,0,4}],TaylorCoefficients[Sin[x],{x,0,5}]}',
    t(
      'Can we solve an equation one coefficient at a time?',
      'Résoudre une équation coefficient par coefficient ?',
      '係数を1つずつ求めて微分方程式を解く？',
    ),
    t(
      'In y′=y with y(0)=1 the next coefficient is the previous one divided by its new index. For y″=−y start with 0,1, skip ahead by two and reverse the sign each time. These recurrences explain the native Taylor solvers for first- and second-order linear equations.',
      'Dans y′=y avec y(0)=1 chaque coefficient est le précédent divisé par son nouvel indice. Pour y″=−y partez de 0,1, avancez de deux et changez le signe. Ces récurrences expliquent les solveurs Taylor d’ordres un et deux.',
      'y′=y、y(0)=1 なら次の係数は前の係数を新しい次数で割ります。y″=−y では0,1から2つずつ進み符号を反転します。これがネイティブの1階と2階の線形方程式用 Taylor 解法の考え方です。',
    ),
    'a_{n+2}=-\\frac{a_n}{(n+2)(n+1)}',
  ),
  worked(
    'series',
    3,
    '{TaylorCoefficients[Sqrt[1+x],{x,0,3}],Expand[(1+x/2-x^2/8+x^3/16)^2]}',
    t(
      'How does an implicit rule give a series?',
      'Comment développer une règle implicite ?',
      '陰関数から級数を得るには？',
    ),
    t(
      'Specify the branch through y=1 by y²=1+x. Matching x gives 2a=1. Matching x² gives 2b+a²=0. Square the resulting approximation to check cancellation up to order three. Native solve_implicit uses this idea at a simple root.',
      'Fixez la branche de y²=1+x passant par y=1. Le terme en x donne 2a=1 puis celui en x² donne 2b+a²=0. Élevez l’approximation au carré pour vérifier les annulations jusqu’à l’ordre trois. solve_implicit exploite ce principe pour une racine simple.',
      'y²=1+x の y=1 を通る枝です。x の係数から 2a=1、x² から 2b+a²=0。近似を二乗して3次まで相殺を確かめます。solve_implicit は単根でこの考えを使います。',
    ),
  ),

  worked(
    'algebra',
    2,
    '{ListConvolve[{1,2},{1,3}],Expand[(1+2*x)*(1+3*x)]}',
    t(
      'Why does a polynomial product look like a filter?',
      'Pourquoi un produit ressemble-t-il à un filtre ?',
      '多項式の積がフィルターと似るのはなぜ？',
    ),
    t(
      'The two ways to make a single x contribute 2 and 3. Grouping terms of equal degree gives 1,5,6. The convolution of the coefficient lists collects precisely these groups. Poly::mul_fft uses transforms for this multiplication.',
      'Les deux façons d’obtenir x apportent 2 et 3. Regrouper par degré donne 1,5,6. La convolution des coefficients rassemble exactement ces groupes. Poly::mul_fft utilise les transformées pour cette multiplication.',
      'x を作る2通りの寄与は2と3です。同じ次数をまとめると1、5、6。係数列の畳み込みも同じ組を集めます。Poly::mul_fft は変換を使ってこの積を求めます。',
    ),
  ),
  worked(
    'convolution',
    3,
    '{ListConvolve[{2,4,0},{1/2,1/2}],ListConvolve[{4,0,2},{1/2,1/2}]}',
    t(
      'What stays the same across two recordings?',
      'Que peut-on réutiliser entre deux enregistrements ?',
      '2つの記録で何を使い回せる？',
    ),
    t(
      'The two-sample average smooths both recordings. See the middle values 3 and 2 in the first, 2 and 1 in the second. For many same-size inputs, RealConvolutionPlan can reuse the transformed filter and working space. The notebook shows each convolution separately.',
      'La moyenne sur deux valeurs lisse les enregistrements. Au centre on lit 3 et 2 puis 2 et 1. Pour des entrées de même taille RealConvolutionPlan réutilise le filtre transformé et l’espace de calcul. Le carnet montre les convolutions séparément.',
      '2点平均でならすと中央の値は最初が3と2、次が2と1です。長さが同じ記録が多数あるとき RealConvolutionPlan は変換済みフィルターと作業領域を再利用します。ノートでは別々に計算します。',
    ),
  ),
  worked(
    'interpolation',
    3,
    '{Cos[0],Cos[Pi/4],Cos[Pi/2],Cos[3*Pi/4],Cos[Pi]}',
    t(
      'Can two instruments share one grid?',
      'Deux instruments sur une même grille ?',
      '2つのセンサーに同じ格子を使える？',
    ),
    t(
      'The five equally spaced angles give five uneven sample positions. The two endpoints make this the Lobatto grid. If a second instrument reads the same positions, ChebyshevPlan::lobatto reuses the geometry. Only the measured values change.',
      'Cinq angles régulièrement espacés donnent cinq positions inégales. Les extrémités sont incluses, c’est la grille de Lobatto. Si un second instrument utilise les mêmes positions, ChebyshevPlan::lobatto réutilise cette géométrie. Seules les valeurs changent.',
      '等間隔の5つの角から不等間隔の5点が得られます。両端を含むロバット格子です。別の計器も同じ位置で読むなら ChebyshevPlan::lobatto が配置を再利用し、測定値だけが変わります。',
    ),
  ),
  worked(
    'projection',
    1,
    '{Transpose[{{1,2},{3,4}}],Dot[{{1,2},{3,4}},{{1},{1}}],Dot[{{1,3},{2,4}},{{1},{1}}]}',
    t(
      'Are we totalling days or shops?',
      'Additionner les jours ou les boutiques ?',
      '日ごとの合計？ 店ごとの合計？',
    ),
    t(
      'Each row is a shop and each column a day. Multiplying by a column of ones totals each shop, giving 3 and 7. Transpose first to total days, giving 4 and 6. Matrix::transpose_in_place changes which dimension runs along a row.',
      'Une ligne par boutique, une colonne par jour. Multipliez par une colonne de uns pour les totaux par boutique, 3 et 7. Transposez d’abord pour les totaux par jour, 4 et 6. Matrix::transpose_in_place échange les axes.',
      '行が店、列が日です。1を並べた列を掛けると店ごとの合計3と7。先に転置すると日ごとの合計4と6です。Matrix::transpose_in_place は軸を入れ替えます。',
    ),
  ),
  worked(
    'exact',
    2,
    '{RealRootIntervals[{-2,0,1},5],RealRootIntervals[{-8,0,4},5]}',
    t(
      'Can two equations describe the same length?',
      'Deux équations pour une même longueur ?',
      '違う方程式で同じ長さを表せる？',
    ),
    t(
      'A positive solution of x²=2 also solves 4x²=8. Dividing out the common factor proves the two lengths agree. Overlap of decimal intervals alone would be inconclusive. Algebraic numbers use a defining polynomial and an isolated root to keep such distinctions exact.',
      'La solution positive de x²=2 vérifie aussi 4x²=8. Diviser par le facteur commun prouve l’égalité. Un simple recouvrement d’intervalles décimaux serait insuffisant. Un nombre algébrique associe un polynôme et une racine isolée pour garder cette précision.',
      'x²=2 の正の解は4x²=8も満たします。共通因子で割れば一致の証明になり、小数の区間が重なるだけでは不十分です。代数的数は定義多項式と分離した根で区別を正確に保ちます。',
    ),
  ),

  worked(
    'interpolation',
    2,
    '{(2-0)/(1-0),(4-2)/(3-1),LinearSolve[{{6}},{-6}]}',
    t('What if a camera missed a frame?', 'Et si la caméra sautait une image ?', 'カメラが1枚撮り逃したら？'),
    t(
      'Heights 0,2,4 at seconds 0,1,3 look evenly spaced. Divide by the actual gaps to get speeds 2 and 1. A natural cubic spline has zero second derivatives at the ends. Matching the middle slopes gives second derivative M = −1. CubicSpline uses the unequal gaps in this step.',
      'Les hauteurs 0,2,4 aux instants 0,1,3 semblent régulières. Les vraies durées donnent des vitesses 2 et 1. Une spline cubique naturelle a des dérivées secondes nulles aux extrémités. Raccorder les pentes centrales donne M = −1. CubicSpline tient compte des écarts inégaux.',
      '時刻0、1、3秒で高さ0、2、4。実際の間隔で割ると速さは2と1です。自然3次スプラインは両端で2階微分が0。中央の傾きを合わせると2階微分 M は−1です。CubicSpline は不等間隔を考慮します。',
    ),
    '2(1+2)M=6(1-2)',
  ),
  worked(
    'factorizations',
    3,
    '{Inverse[{{2,1},{1,2}}],Dot[{{2,1},{1,2}},{{33/100},{33/100}}]}',
    t(
      'How wrong could a rounded answer be?',
      'Quelle erreur peut cacher un arrondi ?',
      '丸めた答えはどれだけずれる？',
    ),
    t(
      'Target (1,1). The guess (0.33,0.33) gives (0.99,0.99), missing by 0.01 each. Multiply that residual by the inverse to get the error. Each inverse row has absolute sum 1, so neither coordinate can miss by more than 0.01. This exact bound illustrates the error check behind solve_refined.',
      'Pour atteindre (1,1), l’essai (0,33 et 0,33) donne deux fois 0,99. Chaque résidu vaut 0,01. Multipliez par l’inverse pour retrouver l’erreur. Chaque ligne de l’inverse a une somme absolue de 1. L’erreur par coordonnée est donc au plus 0,01. Cette borne illustre le contrôle de solve_refined.',
      '目標 (1,1) に対し (0.33,0.33) から得るのは (0.99,0.99)。各残差は0.01です。誤差は残差に逆行列を掛けたものです。逆行列の各行の絶対値和は1なので各誤差は0.01以下です。solve_refined の誤差検査を正確な数で示します。',
    ),
    'x-\\hat x=A^{-1}(b-A\\hat x)',
  ),
  worked(
    'spectra',
    3,
    '{Fourier[{1,2}],Fourier[{3,4}],Fourier[{3,7}],Fourier[{-1,-1}]}',
    t(
      'Can we transform a four-pixel photo by hand?',
      'Transformer une image de quatre pixels à la main ?',
      '4画素の画像を手で変換できる？',
    ),
    t(
      'For two pixels, Fourier returns sum and difference. Work across the rows 1,2 and 3,4. Then transform the resulting columns 3,7 and −1,−1. Put the last two outputs back as columns. The top left holds the total brightness 10. This is the row and column idea behind fft2.',
      'À deux pixels, Fourier donne somme et différence. Transformez les lignes 1,2 et 3,4 puis les colonnes obtenues 3,7 et −1,−1. Remettez les deux dernières réponses en colonnes. En haut à gauche se trouve la luminosité totale 10. C’est le principe de fft2.',
      '2画素のフーリエ変換は和と差です。行 (1,2) と (3,4) を変換し、得た列 (3,7) と (−1,−1) を変換します。最後の2つの答えを列として戻すと左上に総輝度10。これが fft2 の行と列の考え方です。',
    ),
    '\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\to\\begin{pmatrix}10&-2\\\\-4&0\\end{pmatrix}',
  ),

  worked(
    'series',
    3,
    '{TaylorCoefficients[Sqrt[1+x],{x,0,3}],Expand[(1+x/3-x^2/9)^3]}',
    t('Which side grows faster?', 'Quel côté grandit le plus vite ?', 'どちらの辺が速く伸びる？'),
    t(
      'Increase the area of a unit square and the volume of a unit cube by the same small fraction. Their edges initially grow by half and a third of that fraction. Cube the second approximation to see the quadratic term cancel. Native Taylor::pow_ratio and rootn build these fractional powers.',
      'Augmentez l’aire du carré unité et le volume du cube unité d’une même petite fraction. Les côtés gagnent d’abord la moitié et le tiers de cette fraction. Au cube, la seconde approximation perd son terme quadratique. Taylor::pow_ratio et rootn construisent ces puissances.',
      '単位正方形の面積と単位立方体の体積を同じ小さな割合だけ増やすと、辺は最初その半分と3分の1だけ伸びます。後者の近似を3乗すると2次の項が消えます。Taylor::pow_ratio と rootn はこの分数乗を求めます。',
    ),
  ),
]

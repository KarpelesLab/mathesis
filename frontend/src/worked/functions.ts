import { worked, t } from './types'
export default [
  worked(
    'catenary',
    2,
    '{RealFunction["sinh",{1}],RealFunction["cosh",{1}],RealFunction["tanh",{1}],RealFunction["asinh",{1}],RealFunction["acosh",{2}],RealFunction["atanh",{1/2}]}',
    t('What does the hyperbola measure?', 'Que mesure l’hyperbole ?', '双曲線が測る量は？'),
    t(
      'Plot horizontal cosh and vertical sinh together. Their squared difference is always 1. The slope from the origin is tanh. The last three values recover the parameter from a height of 1, a width of 2 and a slope of ½ respectively.',
      'Placez cosh en abscisse et sinh en ordonnée. La différence de leurs carrés vaut 1. La pente depuis l’origine vaut tanh. Les trois inverses retrouvent le paramètre pour une hauteur de 1, une largeur de 2 et une pente de ½.',
      '横に cosh、縦に sinh を取ると二乗の差は1、原点からの傾きは tanh。後半は高さ1、幅2、傾き½からそれぞれ変数を逆算します。',
    ),
    '\\cosh^2x-\\sinh^2x=1',
  ),
  worked(
    'catenary',
    3,
    '{RealFunction["coshm1",{1/100}],RealFunction["sinhc",{1/100}],RealFunction["tanhc",{1/100}],RealFunction["asinhc",{1/100}]}',
    t('What survives at the bottom?', 'Que reste-t-il au creux ?', '底の近くで何が残る？'),
    t(
      'The rise above the lowest point is cosh(x)−1, about 0.00005 here. Divide sinh, tanh and inverse sinh by x to compare each to a straight line. All three ratios approach one as x shrinks.',
      'La hausse depuis le minimum vaut cosh(x)−1, environ 0,00005 ici. Divisez sinh, tanh et l’inverse de sinh par x pour comparer chaque courbe à la droite. Les trois rapports tendent vers un.',
      '最低点からの高さ cosh(x)−1 は約0.00005です。sinh、tanh、逆 sinh をそれぞれ x で割り直線と比べると、x が小さいほどどの比も1に近づきます。',
    ),
  ),
  worked(
    'diffraction',
    2,
    '{RealFunction["sinc",{1}],RealFunction["sincpi",{1}],RealFunction["si",{1}]}',
    t(
      'Why do two sinc buttons disagree?',
      'Pourquoi deux sinus cardinaux différents ?',
      'sinc の答えが違う理由は？',
    ),
    t(
      'One divides sin(1 radian) by 1. The other measures in units of π, so it reaches the first zero. Si adds up the signed area under the radian version from zero to one, about 0.946.',
      'L’un divise sin(1 radian) par 1. L’autre compte en unités de π et atteint le premier zéro. Si cumule l’aire signée sous la première courbe entre zéro et un, environ 0,946.',
      '片方は1ラジアンの正弦を1で割り、もう片方はπ単位なので最初のゼロになります。Si はラジアン版の0から1までの符号付き面積で約0.946です。',
    ),
    '\\mathrm{Si}(x)=\\int_0^x\\frac{\\sin t}t\\,dt',
  ),
  worked(
    'diffraction',
    2,
    '{RealFunction["ci",{1}],RealFunction["cin",{1}],EulerGamma,RealFunction["euler_gamma",{}]}',
    t('Where did the missing cosine go?', 'Où est passé le cosinus manquant ?', '余弦の不足分はどこへ？'),
    t(
      'Cin accumulates the shortfall 1−cos(t) with weight 1/t. Splitting off that 1 leaves a logarithm in Ci. At x = 1 the log vanishes, so adding Ci and Cin recovers Euler’s constant, about 0.577.',
      'Cin cumule le déficit 1−cos(t) avec le poids 1/t. Séparer le 1 fait apparaître un logarithme dans Ci. En x = 1 il s’annule. La somme redonne la constante d’Euler, environ 0,577.',
      'Cin は 1−cos(t) に 1/t の重みを付けて積分します。1の部分を分けると Ci に対数が現れ、x=1 では消えるので和がオイラー定数約0.577になります。',
    ),
    '\\mathrm{Ci}(x)+\\mathrm{Cin}(x)=\\gamma+\\ln x',
  ),
  worked(
    'catenary',
    2,
    '{RealFunction["shi",{1}],RealFunction["chi",{1}],RealFunction["ei",{1}],RealFunction["e1",{1}]}',
    t(
      'Can we separate growing and fading waves?',
      'Séparer croissance et décroissance ?',
      '増加と減衰を分けるには？',
    ),
    t(
      'Shi accumulates sinh(t)/t. Chi combines the corresponding cosh correction with a logarithm and Euler’s constant. Add them to recover the exponential integral Ei at 1. Subtract Chi from Shi for the decaying tail E₁.',
      'Shi cumule sinh(t)/t. Chi combine la correction de cosh avec un logarithme et la constante d’Euler. Leur somme donne l’intégrale exponentielle Ei en 1. Retrancher Chi de Shi donne la queue décroissante E₁.',
      'Shi は sinh(t)/t の積分です。Chi は cosh の補正に対数とオイラー定数を加えます。和が1での指数積分 Ei、Shi から Chi を引くと減衰する裾 E₁ です。',
    ),
    'E_1(x)=\\int_x^\\infty e^{-t}\\frac{dt}{t}',
  ),
  worked(
    'cancellation',
    1,
    '{RealFunction["exp2m1",{1/100}],RealFunction["exp10m1",{1/100}],RealFunction["exprel",{1/100}]}',
    t('One percent of a doubling period?', 'Un centième du temps de doublement ?', '倍増時間の1%なら？'),
    t(
      'One hundredth of a doubling gives a gain of about 0.696%. The same share of a tenfold period gives 2.33%. For natural growth exprel divides the gain by the time step so we can compare it with the initial growth rate of one.',
      'Un centième du temps de doublement donne 0,696 % de gain, contre 2,33 % pour une multiplication par dix. En base e, exprel divise le gain par le pas pour comparer au taux initial de un.',
      '倍増時間の1%なら増加は約0.696%、10倍になる時間の1%なら約2.33%です。自然指数では exprel が増分を時間で割り、最初の増加率1と比べられます。',
    ),
  ),

  worked(
    'cancellation',
    2,
    '{RealFunction["log2p1",{1/100}],RealFunction["log10p1",{1/100}],RealFunction["log2",{2}],RealFunction["log10",{10}],Log10[1000]}',
    t('How do the units change a logarithm?', 'Quelles unités pour un logarithme ?', '対数の単位を変えるには？'),
    t(
      'On a doubling scale 2 counts as one step. On a decimal scale 10 counts as one and 1000 counts as three. The first two calls measure a 1% rise as fractions of these two steps.',
      'Sur l’échelle des doublements, 2 vaut un pas. En base dix, 10 vaut un pas et 1000 en vaut trois. Les deux premiers calculs mesurent une hausse de 1 % en fractions de ces pas.',
      '倍を単位にすると2が1段。10倍を単位にすると10が1段で1000は3段です。最初の2つは1%の上昇をそれぞれ何段分かで表します。',
    ),
  ),
  worked(
    'cancellation',
    2,
    '{RealFunction["cosm1",{1/1000}],RealFunction["cospi_m1",{1/1000}]}',
    t(
      'How far does a wheel retreat from its rightmost point?',
      'De combien la roue recule-t-elle ?',
      '車輪の右端はどれだけ後退する？',
    ),
    t(
      'From the rightmost point on a unit wheel, a turn of 0.001 radians changes the horizontal position by about −0.0000005. Measuring the turn in half turns makes the change about π² times larger. Both operations retain the small difference.',
      'Depuis le point le plus à droite du cercle unité, 0,001 radian change l’abscisse d’environ −0,0000005. En demi-tours, la variation est environ π² fois plus grande. Les deux opérations préservent le petit écart.',
      '単位円の右端から0.001ラジアン回すと横の変化は約−0.0000005。半回転単位では約π²倍です。どちらも微小な差を直接保ちます。',
    ),
  ),
  worked(
    'dynamics',
    2,
    '{RealFunction["exp2",{3}],RealFunction["exp10",{3}],RealFunction["ln",{2}],Ln2,RealFunction["ln2",{}],RealFunction["e",{}]}',
    t('How long until the colony doubles?', 'Quand la colonie double-t-elle ?', '何時間で倍になる？'),
    t(
      'Three doublings produce eight cells from one. Three tenfold increases would give a thousand. If size follows exp(t) with base e ≈ 2.718, the first doubling occurs when t is the natural log of two, about 0.693.',
      'Trois doublements donnent huit cellules à partir d’une. Trois facteurs dix en donneraient mille. Sous la loi exp(t) de base e ≈ 2,718, le premier doublement arrive au logarithme naturel de deux, environ 0,693.',
      '1個の細胞が3回倍になると8個、3回10倍なら1000個。底 e ≈ 2.718 の exp(t) に従うと初めて倍になるのは2の自然対数、約0.693です。',
    ),
  ),
  worked(
    'binary',
    3,
    '{RealFunction["fma",{3,4,-11}],RealFunction["midpoint",{20,32}],RealFunction["lerp",{20,32,1/4}]}',
    t('Where is the quarter mark?', 'Où se situe le premier quart ?', '4分の1の位置は？'),
    t(
      'A fused multiply-add rounds the combined product and sum once. Here 3×4−11 leaves one. To interpolate from 20 to 32, add a fraction of the 12-unit gap to 20. The midpoint is 26 and the first quarter is 23.',
      'Une multiplication-addition fusionnée arrondit le résultat une fois. Ici 3×4−11 donne un. De 20 à 32, ajoutez une fraction de l’écart de 12 à 20. Le milieu est 26 et le premier quart 23.',
      '融合積和は積と和をまとめて1回丸めます。3×4−11 は1です。20から32までの補間では差12の一部を20に足します。中点は26、4分の1は23です。',
    ),
    'a+t(b-a)',
  ),
  worked(
    'numbers',
    3,
    '{RealFunction["fmod",{7,4}],RealFunction["remainder",{7,4}],RealFunction["abs",{-1}]}',
    t('Is seven three past or one short?', 'Sept dépasse de trois ou manque d’un ?', '7は3多い？ 1足りない？'),
    t(
      'Counting complete groups of four leaves three. Going to the nearest multiple instead gives eight, so the signed remainder is −1. Its absolute value measures the distance to eight.',
      'Avec des paquets entiers de quatre, il reste trois. Le multiple le plus proche est huit, donc le reste signé vaut −1. Sa valeur absolue est la distance à huit.',
      '4個ずつまとめると3個残ります。いちばん近い倍数8に対する余りは−1で、絶対値が8までの距離です。',
    ),
    '7=4+3=2\\cdot4-1',
  ),
  worked(
    'exact',
    1,
    '{RealFunction["cbrt",{27}],RealFunction["rootn",{81,4}],RealFunction["pow",{3,2}],RealFunction["powi",{3,4}],RealFunction["pow_ratio",{27,2,3}]}',
    t(
      'How big is one face of a 27 litre cube?',
      'Quelle est l’aire d’une face d’un cube de 27 litres ?',
      '27リットルの立方体の一面の広さは？',
    ),
    t(
      'In decimetres, the cube root gives side 3. Squaring gives face area 9, just like raising the volume to 2/3. As a check on the exponent rule, the fourth root of 81 and the fourth power of 3 undo each other.',
      'En décimètres, la racine cubique donne le côté 3. Son carré donne l’aire 9, comme la puissance 2/3 du volume. De même, la racine quatrième de 81 et la puissance quatre de 3 s’inversent.',
      '単位をデシメートルにすると立方根で辺は3。二乗で面積9となり、体積の2/3乗と一致します。同様に81の4乗根と3の4乗は逆の操作です。',
    ),
  ),
  worked(
    'geometry',
    2,
    '{RealFunction["sqrt",{25}],RealFunction["recip_sqrt",{25}],RealFunction["agm",{4,9}]}',
    t(
      'How do we turn a length into a scale?',
      'Comment passer d’une longueur à une échelle ?',
      '長さを倍率にするには？',
    ),
    t(
      'A 3 by 4 diagonal measures 5. Scale both sides by the reciprocal square root of 25 to get a unit diagonal. For two scales 4 and 9, repeatedly replacing them by their arithmetic and geometric means brings both to a shared scale near 6.2475.',
      'Une diagonale de côtés 3 et 4 mesure 5. Multipliez les côtés par l’inverse de la racine de 25 pour une diagonale unité. Pour 4 et 9, itérer les moyennes arithmétique et géométrique donne une échelle commune proche de 6,2475.',
      '3と4の対角線は5。両辺に25の平方根の逆数を掛けると対角線が1になります。4と9を算術平均と幾何平均で繰り返し置き換えると、約6.2475にそろいます。',
    ),
  ),

  worked(
    'constants',
    1,
    '{RealFunction["pi",{}],RealFunction["tau",{}],RealFunction["inv_pi",{}],N[InvPi],RealFunction["sqrt_pi",{}]}',
    t('Can we read a diameter from a tape?', 'Retrouver le diamètre avec un ruban ?', '巻尺から直径を知るには？'),
    t(
      'Wrap the tape around a pipe. Circumference divided by diameter gives π, divided by radius gives τ. Multiply a circumference of one metre by 1/π for a diameter near 0.318 m. A square with the area of a unit disk has side √π.',
      'Entourez un tuyau. Le tour divisé par le diamètre donne π et par le rayon donne τ. Pour un tour de 1 m, multipliez par 1/π pour obtenir environ 0,318 m. Un carré de même aire que le disque unité a pour côté √π.',
      '管の円周を直径で割るとπ、半径で割るとτ。円周1mに1/πを掛けると直径は約0.318m。単位円と等面積の正方形の辺は√πです。',
    ),
  ),
  worked(
    'constants',
    3,
    '{RealFunction["pi_machin",{}],RealFunction["pi_chudnovsky",{}],PiHexDigits[12],PiHexBlock[4,8]}',
    t(
      'How can we compare two recipes for π?',
      'Comment comparer deux recettes de π ?',
      'πを求める2つの方法を比べるには？',
    ),
    t(
      'Machin adds small angles. Chudnovsky uses a rapidly converging series for 1/π. Both give the same displayed digits. Switch to base sixteen and skip four fractional digits. The next eight are 6a8885a3, a short cross-check of the indexing.',
      'Machin additionne de petits angles. Chudnovsky utilise une série rapide pour 1/π. Les chiffres affichés coïncident. En base seize, sautez quatre chiffres après la virgule. Les huit suivants sont 6a8885a3, de quoi vérifier le décalage.',
      'マチンは小さな角を足し、チュドノフスキーは1/πの収束の速い級数を使います。表示桁は一致します。16進で小数部を4桁飛ばすと次の8桁は6a8885a3で、位置を確認できます。',
    ),
  ),
  worked(
    'continued',
    2,
    '{N[GoldenRatio],RealFunction["golden_ratio",{}],N[Khinchin],RealFunction["khinchin",{}]}',
    t('What if every tile count is one?', 'Et si chaque quotient vaut un ?', '商がすべて1なら？'),
    t(
      'A continued fraction of ones repeats after the first step. Its value solves x=1+1/x, the golden ratio. Its digits have geometric mean 1. For almost every real number, the geometric mean of successive positive digits instead tends to Khinchin’s constant near 2.685.',
      'Une fraction continue de uns se répète après un pas. Elle vérifie x=1+1/x et donne le nombre d’or. La moyenne géométrique des quotients vaut 1. Pour presque tout réel elle tend vers la constante de Khintchine, proche de 2,685.',
      '連分数の商がすべて1なら1段先も同じなので x=1+1/x を満たす黄金比です。商の幾何平均は1ですが、ほとんどすべての実数では正の商の幾何平均はヒンチン定数約2.685に近づきます。',
    ),
  ),
  worked(
    'lfunctions',
    1,
    '{N[Apery],RealFunction["apery",{}],Zeta[3],N[Catalan],RealFunction["catalan",{}],RealFunction["polylog",{2,1/2}]}',
    t('How do we quiet the tail of a sum?', 'Comment atténuer la fin d’une somme ?', '和の後半を小さくするには？'),
    t(
      'Sum reciprocal cubes for Apéry’s constant ζ(3). Alternate signs on reciprocal odd squares for Catalan’s constant. The dilogarithm at ½ takes every reciprocal square and halves the weight again at each step, converging to about 0.582.',
      'Sommez les inverses des cubes pour la constante d’Apéry ζ(3). Alternez les signes sur les carrés impairs inversés pour celle de Catalan. Le dilogarithme en ½ divise encore le poids par deux à chaque carré inversé et tend vers 0,582.',
      '立方数の逆数和がアペリー定数 ζ(3)。奇数の平方の逆数を交互に足し引きするとカタラン定数。二重対数の½での値は平方の逆数に毎回半減する重みを掛けた和で約0.582です。',
    ),
    '\\operatorname{Li}_2(1/2)=\\sum_{k\\ge1}\\frac{2^{-k}}{k^2}',
  ),
  worked(
    'special',
    1,
    '{1^1*2^2*3^3*4^4,N[Glaisher],RealFunction["glaisher",{}]}',
    t(
      'What if each factor repeats its own number of times?',
      'Et si chaque facteur se répétait autant de fois que sa valeur ?',
      '数を自分の数だけ掛けると？',
    ),
    t(
      'Write one 1, two 2s, three 3s and four 4s. Their product is 27648. For large n the hyperfactorial grows so fast that a ratio is easier to track. Divide by the scale below and the ratio approaches the Glaisher–Kinkelin constant, near 1.2824.',
      'Écrivez un 1, deux 2, trois 3 et quatre 4. Leur produit vaut 27648. Cette hyperfactorielle croît très vite. Divisez par l’échelle ci-dessous et le rapport tend vers la constante de Glaisher–Kinkelin, proche de 1,2824.',
      '1を1個、2を2個、3を3個、4を4個掛けると27648。超階乗は急増しますが、下の式で割った比はグレイシャー・キンケリン定数約1.2824に近づきます。',
    ),
    'n^{n^2/2+n/2+1/12}e^{-n^2/4}',
  ),

  worked(
    'bessel',
    1,
    '{BesselJ[0,1],BesselY[0,1],BesselI[0,1],BesselK[0,1]}',
    t('What changes if a drum has a hole?', 'Et si le tambour était percé ?', '膜の中央に穴があったら？'),
    t(
      'J and Y are two possible radial wave profiles. At a solid centre Y diverges, so we keep J. On an annulus both are allowed. Reverse the sign of the wave term and the corresponding pair I and K grows and decays instead of oscillating.',
      'J et Y sont deux profils d’onde radiale. Au centre plein Y diverge, donc on garde J. Sur un anneau les deux conviennent. Changez le signe du terme d’onde et les profils I et K croissent ou décroissent sans osciller.',
      'J と Y は円形の波の2つの形です。中心で Y は発散するので J を使います。輪なら両方使えます。波の項の符号を変えると I と K が振動せず増減します。',
    ),
  ),
  worked(
    'special',
    2,
    '{LogGamma[5],RealFunction["ln_gamma",{5}],PolyGamma[1],RealFunction["digamma",{1}],RealFunction["polygamma",{1,1}]}',
    t('How quickly do factorials grow?', 'À quelle vitesse croît la factorielle ?', '階乗の成長率は？'),
    t(
      'At 5 the gamma function gives 4! = 24, so its log is about 3.178. The derivative of log gamma is digamma. At 1 its value is −γ. One more derivative gives the trigamma value π²/6 there.',
      'En 5, gamma vaut 4! = 24, son logarithme vaut donc environ 3,178. La dérivée du logarithme est digamma. En 1 elle vaut −γ. Une dérivée de plus donne trigamma, qui vaut π²/6 en ce point.',
      '5でガンマ関数は4! = 24なので対数は約3.178。対数の導関数がディガンマで、1では−γです。さらに微分したトリガンマは1でπ²/6です。',
    ),
  ),
  worked(
    'special',
    3,
    '{Erf[1],Erfc[1],RealFunction["erf",{1}],RealFunction["erfc",{1}],RealFunction["erfcx",{1}]}',
    t(
      'How much of a soft spot fits in the sensor?',
      'Quelle part de la tache atteint le capteur ?',
      '光のにじみはどれだけセンサーに入る？',
    ),
    t(
      'For a line of light with brightness proportional to exp(−x²), the interval from −1 to 1 catches 84.27%. The complementary error function counts the two tails directly. Scaling by exp(x²) gives erfcx, useful when the tails are tiny.',
      'Pour un trait de lumière de profil exp(−x²), la zone de −1 à 1 reçoit 84,27 %. La fonction complémentaire mesure directement les deux queues. Le facteur exp(x²) donne erfcx, utile pour les petites queues.',
      '強度が exp(−x²) に比例する光の線は−1から1に84.27%入ります。相補誤差関数は両側の裾を直接測ります。exp(x²) 倍の erfcx は小さな裾に便利です。',
    ),
  ),
  worked(
    'special',
    3,
    '{RealFunction["erf_inv",{9/10}],RealFunction["erfc_inv",{1/10}]}',
    t('How wide should the sensor be?', 'Quelle largeur pour le capteur ?', 'センサーの必要な幅は？'),
    t(
      'Catching 90% in the middle means losing 10% in the tails. Inverting either area gives the same half-width of about 1.163. Double it for the full sensor width.',
      'Capter 90 % au centre revient à perdre 10 % aux extrémités. Les deux inversions donnent la même demi-largeur, environ 1,163. Doublez-la pour la largeur totale.',
      '中央に90%入れば両端で失うのは10%です。どちらの逆関数でも半幅は約1.163。2倍がセンサーの全幅です。',
    ),
  ),
  worked(
    'special',
    3,
    '{RealFunction["erfi",{1}],RealFunction["dawson",{1}]}',
    t(
      'Can a growing integral stay manageable?',
      'Peut-on maîtriser une intégrale croissante ?',
      '急増する積分を扱うには？',
    ),
    t(
      'Reverse the sign in the Gaussian exponent. The area under exp(t²) grows quickly. Erfi multiplies it by 2/√π. Dawson’s function scales the same area down by the endpoint height. At one it gives about 0.538.',
      'Inversez le signe de l’exposant gaussien. L’aire sous exp(t²) croît vite. Erfi la multiplie par 2/√π. La fonction de Dawson divise cette même aire par la hauteur finale. En un elle vaut environ 0,538.',
      'ガウス関数の指数の符号を変えると exp(t²) の面積は急増します。erfi はそれを2/√π倍します。ドーソン関数は同じ面積を終点の高さで割り、1で約0.538です。',
    ),
    'D(x)=e^{-x^2}\\int_0^x e^{t^2}dt',
  ),
  worked(
    'arrivals',
    2,
    '{RealFunction["lower_incomplete_gamma",{3,1}],RealFunction["upper_incomplete_gamma",{3,1}],RealFunction["gamma_p",{3,1}],RealFunction["gamma_q",{3,1}]}',
    t(
      'Will the third call arrive within an hour?',
      'Le troisième appel arrivera-t-il avant une heure ?',
      '3件目は1時間以内に来る？',
    ),
    t(
      'At one call per hour in a Poisson process, split the waiting-time curve at one. The two incomplete gamma areas sum to Γ(3)=2. Divide by two for probabilities. About 8.03% arrive by then and 91.97% later.',
      'À un appel par heure dans un processus de Poisson, coupez la courbe d’attente à un. Les aires gamma incomplètes totalisent Γ(3)=2. Divisez par deux pour les probabilités. Environ 8,03 % avant et 91,97 % après.',
      '1時間平均1件のポアソン過程で待ち時間の曲線を1で区切ります。不完全ガンマの2領域の和は Γ(3)=2。2で割ると1時間以内は約8.03%、それより後は約91.97%です。',
    ),
  ),

  worked(
    'arrivals',
    2,
    '{RealFunction["gamma_p_inv",{2,1/2}],RealFunction["gamma_q_inv",{2,1/2}]}',
    t(
      'When do half the second calls arrive?',
      'Quand la moitié des seconds appels sont-ils arrivés ?',
      '2件目の待ち時間の中央値は？',
    ),
    t(
      'At unit rate, invert the area for two arrivals. Half of all waits take less than 1.678 time units. Asking for half the waits to take longer gives the same median.',
      'À taux unitaire, inversez l’aire pour deux arrivées. La moitié des attentes durent moins de 1,678 unité. Exiger que la moitié dure plus donne la même médiane.',
      '単位時間平均1件で2件目までの面積を逆算します。半分は約1.678より短く、半分はそれより長いので両方の逆関数が同じ中央値を返します。',
    ),
  ),
  worked(
    'fitting',
    3,
    '{Beta[2,3],RealFunction["incomplete_beta",{2,3,1/2}],RealFunction["regularized_beta",{2,3,1/2}],RealFunction["regularized_beta_complement",{2,3,1/2}]}',
    t(
      'How likely is a rate below half?',
      'Quelle chance pour un taux inférieur à la moitié ?',
      '割合が半分以下の確率は？',
    ),
    t(
      'After one success and two failures with a uniform prior, the weight at rate x is proportional to x(1−x)². The total area is 1/12. Divide the area up to ½ by that total. The lower part holds 11/16 of the probability and the rest holds 5/16.',
      'Après un succès et deux échecs avec un a priori uniforme, le poids du taux x est proportionnel à x(1−x)². L’aire totale vaut 1/12. Divisez l’aire jusqu’à ½ par ce total. La partie basse contient 11/16 de la probabilité, le reste 5/16.',
      '一様事前分布で成功1回、失敗2回なら割合 x の重みは x(1−x)² に比例します。全体の面積1/12で½までの面積を割ると下側が11/16、残りは5/16です。',
    ),
  ),
  worked(
    'fitting',
    3,
    '{RealFunction["regularized_beta_inv",{2,3,11/16}],RealFunction["regularized_beta_complement_inv",{2,3,5/16}]}',
    t('Can an area tell us the cutoff?', 'Une aire peut-elle donner le seuil ?', '面積から境界を逆算できる？'),
    t(
      'Slide a vertical cut through a Beta(2,3) curve. Stop with 11/16 of the area on the left, or 5/16 on the right. Both inverse functions put the line at ½. For a median, replace both probabilities with ½.',
      'Déplacez une coupure dans une loi bêta(2,3). Laissez 11/16 de l’aire à gauche ou 5/16 à droite. Les deux inverses placent le trait à ½. Pour la médiane, donnez ½ aux deux fonctions.',
      'ベータ(2,3) の面積を左11/16、または右5/16になるように切ります。逆関数はどちらも½を返します。中央値なら両方の確率を½に変えます。',
    ),
  ),
  worked(
    'dynamics',
    3,
    '{RealFunction["airy_ai",{-2}],RealFunction["airy_bi",{-2}],RealFunction["airy_ai",{2}],RealFunction["airy_bi",{2}]}',
    t(
      'When does a wave stop oscillating?',
      'Quand une onde cesse-t-elle d’osciller ?',
      '波が振動しなくなる場所は？',
    ),
    t(
      'Left of zero the curvature points back toward the axis and solutions oscillate. Right of zero it points away. Ai fades and Bi grows. Compare their values at 2, about 0.035 and 3.30.',
      'À gauche de zéro la courbure ramène vers l’axe et les solutions oscillent. À droite elle éloigne de l’axe. Ai décroît et Bi augmente. En 2 elles valent environ 0,035 et 3,30.',
      '0の左では曲がり方が軸に向かうので解は振動します。右では軸から離れる向きで、Ai は減衰し Bi は成長します。2での値は約0.035と3.30です。',
    ),
    "y''(x)=x\\,y(x)",
  ),
]

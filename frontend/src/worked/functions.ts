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
    '{RealFunction["exp2",{3}],RealFunction["exp10",{3}],RealFunction["ln",{2}],Ln2,RealFunction["ln2",{}]}',
    t('How long until the colony doubles?', 'Quand la colonie double-t-elle ?', '何時間で倍になる？'),
    t(
      'Three doublings produce eight cells from one. Three tenfold increases would give a thousand. If size follows exp(t), the first doubling occurs when t is the natural log of two, about 0.693.',
      'Trois doublements donnent huit cellules à partir d’une. Trois facteurs dix en donneraient mille. Sous la loi exp(t), le premier doublement arrive au logarithme naturel de deux, environ 0,693.',
      '1個の細胞が3回倍になると8個、3回10倍なら1000個。exp(t) に従うと初めて倍になるのは2の自然対数、約0.693です。',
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
]

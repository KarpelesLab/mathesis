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
]

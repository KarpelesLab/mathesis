import { entry, t, type Category } from './docsEntry'

export const moreConstants = [
  entry(
    'Tau',
    ['Tau', 'Tau / Pi'],
    'One full turn in radians, 2π.',
    'Un tour complet en radians, 2π.',
    '一回転のラジアン数、2π。',
  ),
  entry('SqrtPi', ['N[SqrtPi,30]'], 'Square root of π.', 'Racine carrée de π.', 'π の平方根。'),
  entry('InvPi', ['N[InvPi,30]'], 'Reciprocal of π.', 'Inverse de π.', 'π の逆数。'),
  entry(
    'GoldenRatio',
    ['N[GoldenRatio,30]'],
    'Positive solution of x² = x + 1.',
    'Solution positive de x² = x + 1.',
    '方程式 x² = x + 1 の正の解、黄金比。',
  ),
  entry('Ln2', ['N[Ln2,30]'], 'Natural logarithm of two.', 'Logarithme naturel de deux.', '2 の自然対数。'),
  entry(
    'Apery',
    ['N[Apery,30]'],
    'Sum of reciprocal cubes, ζ(3).',
    'Somme des inverses des cubes, ζ(3).',
    '立方数の逆数の和、ζ(3)。',
  ),
  entry(
    'Glaisher',
    ['N[Glaisher,30]'],
    'Glaisher–Kinkelin constant.',
    'Constante de Glaisher–Kinkelin.',
    'グレイシャー・キンケリン定数。',
  ),
  entry(
    'Khinchin',
    ['N[Khinchin,30]'],
    'Khinchin’s constant for continued fractions.',
    'Constante de Khintchine des fractions continues.',
    '連分数のヒンチン定数。',
  ),
]

export const precisionDocs: Category[] = [
  {
    id: 'real',
    title: t('Special functions & π', 'Fonctions spéciales et π', '特殊関数と円周率'),
    fns: [
      entry(
        'RealFunctions["filter"]',
        ['RealFunctions["airy"]', 'RealFunctions["zeta"]'],
        'Find real functions by part of their name. Omit the filter to see every signature.',
        'Cherchez par partie du nom. Sans filtre, toutes les signatures sont affichées.',
        '関数名の一部で検索。引数なしですべての関数と引数名を表示。',
      ),
      entry(
        'RealFunction["name", {arguments}, bits]',
        ['RealFunction["airy_ai",{0}]', 'RealFunction["lerp",{4,12,1/4}]', 'RealFunction["legendre",{3,1/2},80]'],
        'Evaluate a named puremp function. Use {} for constants. Output precision defaults to 128 bits, up to 1024. Use integers for n and d.',
        'Évalue une fonction de puremp. Utilisez {} pour une constante. Précision par défaut de 128 bits, maximum 1024. Les paramètres n et d sont entiers.',
        'puremp の実関数を計算。定数には {} を指定。出力精度は既定で 128 ビット、最大 1024。n と d は整数。',
      ),
      entry(
        'PiDigits[places]',
        ['PiDigits[50]'],
        'Certified decimal expansion of π, truncated after the specified number of places.',
        'Développement décimal certifié de π, tronqué au nombre de décimales demandé.',
        'π を指定した小数桁で切り捨て、各桁を保証。',
      ),
      entry(
        'PiHexDigits[places]',
        ['PiHexDigits[16]'],
        'Certified base-16 expansion of π.',
        'Développement certifié de π en base 16.',
        'π の保証付き十六進展開。',
      ),
      entry(
        'PiHexBlock[offset, count]',
        ['PiHexBlock[10,8]'],
        'Read a block of hexadecimal digits. Offset 0 starts just after the point.',
        'Lit un bloc hexadécimal. La position 0 suit immédiatement la virgule.',
        'π の十六進展開の一部を取得。小数点の直後が位置 0。',
      ),
      entry(
        'BestFraction["constant", maxDenominator]',
        ['BestFraction["pi",314]', 'BestFraction["golden_ratio",100]'],
        'Closest fraction with denominator at most the given bound.',
        'Fraction la plus proche dont le dénominateur ne dépasse pas la limite.',
        '分母に上限を設けた最良近似分数。',
      ),
      entry(
        'FractionError["constant", maxDenominator]',
        ['FractionError["pi",314]'],
        'Rational bounds on the constant minus its best fraction. A negative upper bound proves an overshoot.',
        'Encadre la constante moins sa meilleure fraction. Une borne supérieure négative prouve que la fraction est trop grande.',
        '定数と最良近似分数の差を有理数で挟む。上限が負なら分数の方が大きい。',
      ),
      entry(
        'VerifyMachin[{d…}, {a₀, a₁, …}]',
        ['VerifyMachin[{5,239},{-1,4,-1}]'],
        'Check exactly whether a₀π/4 + Σ aᵢ arctan(1/dᵢ) = 0, accounting for whole turns.',
        'Vérifie exactement si a₀π/4 + Σ aᵢ arctan(1/dᵢ) = 0, tours complets compris.',
        '一周分の角度も考慮して a₀π/4 + Σ aᵢ arctan(1/dᵢ) = 0 を厳密に確認。',
      ),
    ],
  },
  {
    id: 'enclosures',
    title: t('Intervals & balls', 'Intervalles et boules', '区間と球'),
    fns: [
      entry(
        'IntervalBounds[expression, {x, low, high}, …]',
        [
          'IntervalBounds[4-(x-2)^2,{x,1,3}]',
          'IntervalBounds[x*y,{x,-1,2},{y,2,4}]',
          'IntervalBounds[Sin[x],{x,-2,2}]',
        ],
        'Enclose arithmetic and elementary functions with outward rounding. Each occurrence of a variable can vary independently. Use rational endpoints.',
        'Encadre calculs et fonctions usuelles avec arrondi vers l’extérieur. Chaque occurrence peut varier indépendamment. Bornes rationnelles.',
        '区間演算で式の値を外側から囲む。変数の各出現は独立に変化しうる。端点は有理数。',
      ),
      entry(
        'BallBounds[expression, {x, center, radius}, …]',
        ['BallBounds[x^2,{x,3,1/2}]'],
        'Evaluate over intervals given by center and radius. Return a covering {center, radius}.',
        'Calcule sur des intervalles donnés par centre et rayon et renvoie une boule englobante {centre, rayon}.',
        '中心と半径で区間を指定。値域を含む {中心, 半径} を返す。',
      ),
      entry(
        'IntervalBall[{low, high}]',
        ['IntervalBall[{2,4}]'],
        'Enclose an interval in a ball.',
        'Couvre un intervalle par une boule.',
        '区間を覆う球を返す。',
      ),
      entry(
        'BallInterval[center, radius]',
        ['BallInterval[3,1/2]'],
        'Return the endpoints of a ball, rounded outwards.',
        'Donne les bornes de la boule arrondies vers l’extérieur.',
        '球の両端を外向きに丸めて返す。',
      ),
    ],
  },
  {
    id: 'realroots',
    title: t('Exact algebraic numbers', 'Nombres algébriques exacts', '厳密な代数的数'),
    fns: [
      entry(
        'AlgebraicRoot[coefficients, i]',
        ['AlgebraicRoot[{-2,0,1},2]', 'AlgebraicRoot[{-2,0,1},2]^8'],
        'Select the i-th distinct real root from the left, starting at 1. Coefficients start at the constant term.',
        'Sélectionne la iᵉ racine réelle distincte, de gauche à droite à partir de 1. Terme constant en premier.',
        '左から i 番目の異なる実根を求める。番号は 1 から、係数は定数項から。',
      ),
      entry(
        'RealRadical[a, n]',
        ['RealRadical[-8,3]'],
        'Exact real nth root of a rational or algebraic number.',
        'Racine réelle n-ième exacte d’un rationnel ou d’un nombre algébrique.',
        '有理数または代数的数の実 n 乗根を厳密に求める。',
      ),
      entry(
        'PolynomialSign[coefficients, a]',
        ['PolynomialSign[{-7,5},AlgebraicRoot[{-2,0,1},2]]'],
        'Determine the sign of a polynomial at an exact algebraic point.',
        'Détermine le signe d’un polynôme en un point algébrique exact.',
        '代数的数での多項式の符号を判定。',
      ),
      entry(
        'AlgebraicValue[coefficients, a]',
        ['AlgebraicValue[{-2,0,1},AlgebraicRoot[{-2,0,1},2]]'],
        'Evaluate a polynomial exactly at one algebraic root.',
        'Évalue exactement un polynôme en une racine algébrique.',
        '代数的数での多項式の値を厳密に求める。',
      ),
    ],
  },
  {
    id: 'finite',
    title: t('Finite fields', 'Corps finis', '有限体'),
    fns: [
      entry(
        'GFModulus[p, k]',
        ['GFModulus[2,2]'],
        'Find a monic irreducible polynomial for a small field of pᵏ elements. All vectors start with the constant term.',
        'Trouve un polynôme unitaire irréductible pour un petit corps à pᵏ éléments. Tous les vecteurs commencent par le terme constant.',
        '元の数が pᵏ の小さな体に使うモニック既約多項式を求める。係数列は定数項から。',
      ),
      entry(
        'GFReduce[p, modulus, a]',
        ['GFReduce[2,{1,1,1},{0,0,1}]'],
        'Reduce a coefficient list modulo p and the defining polynomial.',
        'Réduit une liste de coefficients modulo p et le polynôme de définition.',
        '係数列を p と定義多項式で簡約。',
      ),
      entry(
        'GFInverse[p, modulus, a]',
        ['GFInverse[2,{1,1,1},{0,1}]'],
        'Multiplicative inverse of a nonzero element.',
        'Inverse multiplicatif d’un élément non nul.',
        'ゼロでない元の乗法逆元。',
      ),
      entry(
        'GFPower[p, modulus, a, n]',
        ['GFPower[2,{1,1,1},{0,1},3]'],
        'Raise a field element to a nonnegative integer power.',
        'Élève un élément à une puissance entière positive ou nulle.',
        '体の元を非負整数乗。',
      ),
      entry(
        'GFFrobenius[p, modulus, a]',
        ['GFFrobenius[2,{1,1,1},{0,1}]'],
        'Frobenius map a ↦ aᵖ in a finite field.',
        'Application de Frobenius a ↦ aᵖ dans un corps fini.',
        '有限体上のフロベニウス写像 a ↦ aᵖ。',
      ),
      ...['GFAdd', 'GFSubtract', 'GFMultiply', 'GFDivide'].map((name, i) => {
        const op = ['+', '−', '×', '÷'][i]
        return entry(
          name + '[p, modulus, a, b]',
          [name + '[2,{1,1,1},{0,1},{1,1}]'],
          'Compute a ' + op + ' b on coefficient lists in the same finite field.',
          'Calcule a ' + op + ' b sur deux listes de coefficients du même corps fini.',
          '同じ有限体の係数列で a ' + op + ' b を計算。',
        )
      }),
    ],
  },
]

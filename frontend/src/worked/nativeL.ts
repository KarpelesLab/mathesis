import { worked, t } from './types'

export default [
  worked(
    'euler',
    1,
    '{EulerCoefficients[{1,-1,-1},12],EulerPowerSums[{1,-1,-1},12]}',
    t('One rule, two sequences?', 'Une règle, deux suites ?', '同じ規則で二つの数列？'),
    t(
      'Both rows add their last two entries. Starting at 1, 1 produces Fibonacci numbers. Starting at 2, 1 produces Lucas numbers. At index 12 the results are 233 and 322. For a single distant index puremp offers EulerFactor::coefficient and power_sum.',
      'Chaque ligne additionne ses deux derniers termes. En partant de 1, 1 on obtient les nombres de Fibonacci, et de 2, 1 ceux de Lucas. À l’indice 12 on lit 233 et 322. Pour un indice isolé puremp propose EulerFactor::coefficient et power_sum.',
      'どちらも直前の二つを足す規則です。1、1 で始めるとフィボナッチ数、2、1 ならリュカ数。添字 12 では 233 と 322 です。離れた一点なら puremp の EulerFactor::coefficient と power_sum を使えます。',
    ),
  ),
  worked(
    'euler',
    1,
    '{EulerPowerSums[{1,-3,5},4],EulerPowerSums[{1,1,25},2]}',
    t(
      'Can we recover a pair from its sums?',
      'Retrouver une paire à partir de ses sommes ?',
      '和から二つの値の組を復元するには？',
    ),
    t(
      'Two parameters add to 3 and their squares add to −1. Their product is (9 + 1)/2 = 5. EulerFactor::from_power_sums recovers 1 − 3X + 5X². Squaring both parameters with base_change gives the second row, keeping every second entry of the first.',
      'Deux paramètres ont pour somme 3 et pour somme des carrés −1. Leur produit vaut (9 + 1)/2 = 5. EulerFactor::from_power_sums retrouve 1 − 3X + 5X². Élever chaque paramètre au carré avec base_change conserve un terme sur deux dans la seconde ligne.',
      '二つの値の和は 3、平方和は −1。積は (9 + 1)/2 = 5 です。EulerFactor::from_power_sums は 1 − 3X + 5X² を復元します。base_change で両方を 2 乗すると元の行の一つおきの値が得られます。',
    ),
    '2ab=(a+b)^2-(a^2+b^2)',
  ),
  worked(
    'euler',
    1,
    '{PolynomialRoots[{4,-3,1}],PolynomialRoots[{4,-5,1}]}',
    t(
      'Does product four mean radius two?',
      'Un produit de quatre impose-t-il un rayon de deux ?',
      '積が 4 なら半径は 2？',
    ),
    t(
      'The first pair consists of conjugates whose product is 4. Both lie on the circle of radius 2. The other pair is 1 and 4, off the circle. These are numerical roots. EulerFactor::is_pure checks the common radius exactly, using a real Weil polynomial.',
      'La première paire est formée de conjugués de produit 4, sur le cercle de rayon 2. L’autre paire, 1 et 4, est hors du cercle. Ici les racines sont approchées. EulerFactor::is_pure vérifie le rayon commun exactement à l’aide d’un polynôme de Weil réel.',
      '最初の組は複素共役で積が 4。両方とも半径 2 の円上です。もう一組の 1 と 4 は円上にありません。ここでは根の近似値を示します。EulerFactor::is_pure は実ヴェイユ多項式を用いて半径が等しいか厳密に調べます。',
    ),
  ),
  worked(
    'euler',
    2,
    '{EulerPowerSums[{1,-3,2},3],EulerPowerSums[{1,-7,10},3],EulerPowerSums[{1,-21,148,-420,400},3]}',
    t(
      'What happens if every pair multiplies?',
      'Et si on multipliait toutes les paires ?',
      'すべての組み合わせを掛けると？',
    ),
    t(
      'Pair 1 and 2 with 2 and 5. The four products are 2, 5, 4 and 10. EulerFactor::tensor models this operation. The third row multiplies matching entries of the first two because each power distributes over the pairs. Even the first entry works, 2 × 2 = 4 parameters.',
      'Associons 1 et 2 avec 2 et 5. Les produits sont 2, 5, 4 et 10. EulerFactor::tensor décrit cette opération. Chaque puissance se distribue sur les paires, donc la troisième ligne multiplie terme à terme les deux premières. Même l’indice zéro donne 2 × 2 = 4 paramètres.',
      '1 と 2 に、2 と 5 を組み合わせます。積は 2、5、4、10。EulerFactor::tensor がこの操作です。積のべきはべきの積なので、3 行目は上の 2 行の対応する項の積です。最初の項も 2 × 2 = 4 個という個数を表します。',
    ),
  ),
  worked(
    'euler',
    2,
    '{EulerPowerSums[{1,-7,14,-8},1],EulerPowerSums[{1,-2},1],Det[{{2,5},{1,3}}]}',
    t(
      'How does a symmetry rule change the count?',
      'Comment la symétrie change-t-elle le décompte ?',
      '対称性を変えると数え方はどう変わる？',
    ),
    t(
      'With parameters 1 and 2, the symmetric square uses 1, 2, 4, giving trace 7. The exterior square keeps just 2. EulerFactor::schur_trace handles other shapes too. For shape (2,1) and elementary sums 2, 3, 5 it gives the determinant 2 × 3 − 5 = 1.',
      'Pour les paramètres 1 et 2, le carré symétrique utilise 1, 2, 4, de trace 7. Le carré extérieur ne garde que 2. EulerFactor::schur_trace traite aussi d’autres formes. Pour (2,1) et les sommes élémentaires 2, 3, 5, il donne le déterminant 2 × 3 − 5 = 1.',
      '値 1、2 の対称 2 乗は 1、2、4 で跡は 7。外積の 2 乗には 2 だけが残ります。EulerFactor::schur_trace は他の形にも対応します。形 (2,1) で基本対称式が 2、3、5 なら行列式は 2 × 3 − 5 = 1 です。',
    ),
  ),
  worked(
    'euler',
    3,
    '{EulerCoefficients[{1,-2},3],DirichletConvolve[{1,2,3,4,5,6,7,8},DirichletInverse[{1,1,1,1,1,1,1,1}]]}',
    t(
      'Why are four numbers coprime to eight?',
      'Pourquoi quatre entiers sont-ils premiers avec huit ?',
      '8 と互いに素な数が四つなのはなぜ？',
    ),
    t(
      'At 2 the factor 1/(1−2X) counts all 8 choices at X³. Multiplying by 1−X removes the 4 even choices. EulerRatio records the quotient and EulerProductPlan combines it with its counterparts at other primes. The convolution computes the same totients through 8.',
      'En 2, le facteur 1/(1−2X) compte les 8 choix en X³. Multiplier par 1−X enlève les 4 choix pairs. EulerRatio représente le quotient et EulerProductPlan le combine avec ses analogues aux autres premiers. La convolution retrouve ces indicatrices jusqu’à 8.',
      '素数 2 の因子 1/(1−2X) は X³ で 8 個の候補を数えます。1−X を掛けて偶数の 4 個を除きます。EulerRatio がこの商を表し、EulerProductPlan が他の素数の分と合わせます。畳み込みも 8 までの同じトーシェントを返します。',
    ),
    '\\frac{1-X}{1-2X}=1+X+2X^2+4X^3+\\cdots',
  ),
  worked(
    'euler',
    3,
    '{PowerFreeCount[2,24],PowerFreeCount[2,25],MertensM[24],MertensM[25]}',
    t('What happens as we cross 25?', 'Que se passe-t-il en passant à 25 ?', '25 をまたぐと何が起きる？'),
    t(
      'The square 5² contributes nothing to either total. The count stays at 16 and the signed sum at −2. PowerFreePlan and MertensPlan reuse the work for repeated endpoints. Try moving the second endpoint to 26, a product of two different primes.',
      'Le carré 5² n’apporte rien aux deux totaux. Le décompte reste à 16 et la somme signée à −2. PowerFreePlan et MertensPlan partagent les calculs pour plusieurs bornes. Essayez ensuite 26, produit de deux nombres premiers distincts.',
      '5² はどちらの合計にも寄与せず、個数は 16、符号付きの和は −2 のままです。PowerFreePlan と MertensPlan は複数の上限で計算を再利用します。次は異なる二つの素数の積 26 に上限を移してみましょう。',
    ),
  ),
  worked(
    'lfunctions',
    1,
    '{DirichletSum[{1,1,1,1},2],RealFunction["zeta",{2}],205/144+1/25+1/5}',
    t('How much can four terms miss?', 'Que manque-t-il après quatre termes ?', '4 項だけならどれだけ足りない？'),
    t(
      'The omitted tail starts at 1/25. The rest fits below the integral of 1/x² from 5 onward, another 1/5. So ζ(2) lies between 205/144 and 5989/3600. DirichletSeries::enclose_sum needs a bound on all missing coefficients. Here every one is 1.',
      'Il manque d’abord 1/25, puis au plus l’intégrale de 1/x² à partir de 5, soit 1/5. Ainsi ζ(2) est entre 205/144 et 5989/3600. DirichletSeries::enclose_sum demande une borne pour tous les coefficients omis. Ici ils valent tous 1.',
      '最初の残りは 1/25。その後は 1/x² を 5 から積分した 1/5 以下です。よって ζ(2) は 205/144 と 5989/3600 の間。DirichletSeries::enclose_sum には未知の全係数の上界が必要です。ここではすべて 1 です。',
    ),
  ),
  worked(
    'lfunctions',
    2,
    '{DirichletLogCoefficients[{1,3,4,7,6,12,8,15}],(5+3*3)/2}',
    t('Can we reconstruct the missing seven?', 'Peut-on retrouver le sept disparu ?', '消えた 7 を復元するには？'),
    t(
      'The divisor sums at 2 and 4 are 3 and 7. The negative logarithmic derivative records 3 and 5 after dropping the log 2 weights. DirichletSeries::from_log_derivative_coefficients restores the 7 by combining 5 with the contribution 3 × 3 and dividing by 2.',
      'Les sommes de diviseurs en 2 et 4 valent 3 et 7. L’opposé de la dérivée logarithmique donne 3 et 5 sans les facteurs log 2. DirichletSeries::from_log_derivative_coefficients retrouve le 7 en ajoutant 3 × 3 à 5 puis en divisant par 2.',
      '2 と 4 での約数和は 3 と 7 です。負の対数微分から log 2 の重みを除くと 3 と 5。DirichletSeries::from_log_derivative_coefficients は 5 に 3 × 3 を足し、2 で割って 7 を復元します。',
    ),
  ),
  worked(
    'zeta',
    2,
    '{PeriodicDirichletL[{1,-1},1]+RegularizedDirichletL[{1},1],RegularizedDirichletL[{2,0},1]}',
    t(
      'What survives after removing a pole?',
      'Que reste-t-il après avoir retiré un pôle ?',
      '極を取り除くと何が残る？',
    ),
    t(
      'Split the pattern 2, 0 into constant ones plus alternating signs. Only the constant part has a pole at one. PeriodicDirichletSeries subtracts that pole to leave Euler’s constant plus log 2, about 1.27036.',
      'Décomposons 2, 0 en une suite de uns et des signes alternés. Seule la partie constante a un pôle en un. PeriodicDirichletSeries le soustrait, laissant la constante d’Euler plus log 2, soit environ 1,27036.',
      '2、0 の繰り返しを 1 の列と交代する符号の列に分けます。1 で極を持つのは定数部分だけです。PeriodicDirichletSeries で極を引くと、オイラー定数に log 2 を足した約 1.27036 が残ります。',
    ),
  ),
  worked(
    'lfunctions',
    3,
    '{QuadraticCharacter[-12,6],QuadraticCharacter[-3,6]}',
    t(
      'Can a shorter pattern be hiding inside?',
      'Un motif plus court se cache-t-il ici ?',
      '短い周期が隠れている？',
    ),
    t(
      'On numbers coprime to 12 both characters agree. At 2 the first vanishes and the second gives −1. DirichletCharacter::primitive recovers the character of conductor 3. Calling induce with modulus 12 restores the extra zeros at even positions.',
      'Sur les entiers premiers avec 12 les caractères coïncident. En 2 le premier s’annule et le second vaut −1. DirichletCharacter::primitive retrouve le caractère de conducteur 3. Avec le module 12, induce rétablit les zéros aux places paires.',
      '12 と互いに素な数では二つの指標は一致します。2 では最初が 0、次が −1。DirichletCharacter::primitive は導手 3 の指標を取り出します。法 12 で induce すると偶数の位置の 0 が復活します。',
    ),
  ),
  worked(
    'lfunctions',
    3,
    'DirichletPartialSums[DirichletTwist[{1,2,3,4,5,6,7,8},-4]]',
    t(
      'Will signs still cancel after weighting?',
      'Les signes se compensent-ils après pondération ?',
      '重みを掛けても打ち消し合う？',
    ),
    t(
      'One period of the character sums to zero. Weight by position and the first period now contributes 1 − 3 = −2, the next 5 − 7 = −2. The last running total gives DirichletCharacter::power_sum at endpoint 8 and exponent 1.',
      'La somme du caractère sur une période est nulle. Pondérée par la position, la première période donne 1 − 3 = −2 et la seconde 5 − 7 = −2. Le dernier total donne DirichletCharacter::power_sum pour la borne 8 et l’exposant 1.',
      '指標だけなら 1 周期の和は 0。位置を掛けると最初の周期で 1 − 3 = −2、次は 5 − 7 = −2。累積和の最後が上限 8、指数 1 の DirichletCharacter::power_sum に対応します。',
    ),
  ),
  worked(
    'quadratic',
    2,
    '{I-I^3,(I-I^3)/(2*I)}',
    t(
      'How do quarter turns give a root number?',
      'Comment des quarts de tour donnent-ils le signe de l’équation ?',
      '4 分の 1 回転と関数等式の符号の関係は？',
    ),
    t(
      'Use the four weights 1, 0, −1, 0 of the character modulo four. Multiply by successive powers of i. The Gauss sum is i − i³ = 2i. The character is odd, so checked_root_number divides by i√4 and gives 1.',
      'Prenons les poids 1, 0, −1, 0 du caractère modulo quatre. Multiplions-les par les puissances successives de i. La somme de Gauss vaut i − i³ = 2i. Le caractère étant impair, checked_root_number divise par i√4 et donne 1.',
      '法 4 の指標の重み 1、0、−1、0 に i の 1 乗から順に掛けます。ガウス和は i − i³ = 2i。奇指標なので checked_root_number は i√4 で割って 1 を返します。',
    ),
  ),
  worked(
    'quadratic',
    2,
    '{1+I-1-I,Abs[1+I]^2+Abs[0]^2+Abs[1-I]^2}',
    t(
      'How can a zero sum still carry information?',
      'Que peut révéler une somme nulle ?',
      '和が 0 でも分かることは？',
    ),
    t(
      'At 2 the four characters modulo five give 1, i, −1, −i. Their sum is zero by orthogonality. For the three primitive characters, add the value at 1 before squaring lengths. The total is 2 + 0 + 2 = 4. CharacterFamily calls this twisted_second_moment.',
      'En 2 les quatre caractères modulo cinq donnent 1, i, −1, −i. Leur somme est nulle par orthogonalité. Pour les trois caractères primitifs ajoutons la valeur en 1 avant de prendre les carrés des modules. Le total 2 + 0 + 2 = 4 correspond à twisted_second_moment de CharacterFamily.',
      '法 5 の四つの指標は 2 で 1、i、−1、−i をとり、直交性から和は 0 です。原始指標三つについて、1 での値を足してから長さの平方をとると合計は 2 + 0 + 2 = 4。CharacterFamily の twisted_second_moment です。',
    ),
  ),
  worked(
    'quadratic',
    3,
    'DirichletPartialSums[QuadraticZetaCoefficients[-4,10]]',
    t('How many ideals fit below a bound?', 'Combien d’idéaux sous une borne ?', '上限までにイデアルは何個？'),
    t(
      'For the Gaussian integers the count jumps from 3 to 5 at norm 5 and stays flat at norms 6 and 7. Nine ideals have norm at most ten. QuadraticIdealPlan reuses character sums for repeated calls to summatory.',
      'Pour les entiers de Gauss le total passe de 3 à 5 à la norme 5 et reste fixe aux normes 6 et 7. Neuf idéaux sont de norme au plus dix. QuadraticIdealPlan réutilise les sommes de caractères lors des appels à summatory.',
      'ガウス整数ではノルム 5 で累計が 3 から 5 に増え、6 と 7 では変わりません。ノルムが 10 以下のイデアルは 9 個。QuadraticIdealPlan は summatory を繰り返し呼ぶ際に指標の和を再利用します。',
    ),
  ),
  worked(
    'quadratic',
    3,
    '{EulerCoefficients[{1,-2,1},2],EulerCoefficients[{1,0,-1},2],EulerCoefficients[{1,-1},2],QuadraticZetaCoefficients[-4,9]}',
    t(
      'What changes from prime to prime?',
      'Qu’est-ce qui change d’un premier à l’autre ?',
      '素数によって何が変わる？',
    ),
    t(
      'In the Gaussian integers 5 splits, 3 stays prime and 2 ramifies. At each prime read the coefficient of X as the number of ideals of that norm. The three counts are 2, 0 and 1. QuadraticZeta::coefficient_from_prime_powers also gives 1 ideal of norm 3².',
      'Dans les entiers de Gauss, 5 se décompose, 3 reste premier et 2 se ramifie. Pour chaque premier, le coefficient de X compte les idéaux de cette norme. On obtient 2, 0 et 1. QuadraticZeta::coefficient_from_prime_powers donne aussi 1 idéal de norme 3².',
      'ガウス整数では 5 は分解し、3 は素数のまま、2 は分岐します。各素数で X の係数を読むと、そのノルムのイデアルの数は 2、0、1 個。QuadraticZeta::coefficient_from_prime_powers ではノルム 3² のイデアルも 1 個と分かります。',
    ),
  ),
  worked(
    'eisenstein',
    1,
    '{1^3+2^3+3^3+4^3,(5^4-2*5^3+5^2)/4}',
    t('What if we count every cube?', 'Et si on comptait tous les cubes ?', 'すべての立方体を数えると？'),
    t(
      'Include all lengths through four. Int::power_sum gives 100. The same total comes from a Bernoulli polynomial because its difference across one step is four times a cube. The constant term cancels when we subtract the endpoints.',
      'Prenons toutes les longueurs jusqu’à quatre. Int::power_sum donne 100. Un polynôme de Bernoulli donne le même total car sa variation sur un pas vaut quatre fois un cube. Sa constante s’annule dans la différence aux bornes.',
      '4 までの長さを全部使うと Int::power_sum は 100。ベルヌーイ多項式でも同じ合計が出ます。1 歩の差は立方数の 4 倍で、端点どうしの差をとると定数項が消えます。',
    ),
    'B_4(x+1)-B_4(x)=4x^3',
  ),
  worked(
    'eisenstein',
    2,
    '{QExpansion["Theta",6,2],DirichletConvolve[{1,1,1,1,1,1},QuadraticCharacter[-4,6]]}',
    t(
      'How does a character count lattice points?',
      'Comment un caractère compte-t-il des points du réseau ?',
      '指標で格子点を数えるには？',
    ),
    t(
      'Weight one with the trivial character and χ₋₄ gives the divisor sum in the second row. EisensteinSeries supplies a constant 1/4. Insert it and multiply the row by four to get the two-square theta series. At 5 the sum 2 becomes 8 points.',
      'En poids un le caractère trivial et χ₋₄ donnent la somme de diviseurs de la seconde ligne. EisensteinSeries fournit la constante 1/4. Insérons-la et multiplions la ligne par quatre pour obtenir la série thêta de deux carrés. En 5 la somme 2 devient 8 points.',
      '重さ 1 で自明な指標と χ₋₄ を使うと、2 行目の約数和になります。EisensteinSeries の定数項は 1/4。これを先頭に補って 4 倍すると二平方のテータ級数です。5 の和 2 は格子点 8 個になります。',
    ),
  ),
  worked(
    'eisenstein',
    2,
    '{QExpansion["Eisenstein",1,4],QExpansion["Eisenstein",1,12],-24/(-691/2730)}',
    t('Where does the scale factor come from?', 'D’où vient le facteur d’échelle ?', '倍率はどこから来る？'),
    t(
      'For even weight k ≥ 4 the first positive-index coefficient after normalizing the constant to one is −2k divided by the Bernoulli number Bₖ. Rational::bernoulli_numbers gives B₄ = −1/30 and B₁₂ = −691/2730. The two scales are 240 and 65520/691.',
      'Pour le poids pair k ≥ 4 avec constante un, le premier coefficient d’indice positif vaut −2k divisé par le nombre de Bernoulli Bₖ. Rational::bernoulli_numbers donne B₄ = −1/30 et B₁₂ = −691/2730. On obtient 240 et 65520/691.',
      '偶数の重さ k ≥ 4 で定数項を 1 にすると、1 次係数は −2k をベルヌーイ数 Bₖ で割った値です。Rational::bernoulli_numbers で B₄ = −1/30、B₁₂ = −691/2730。倍率は 240 と 65520/691 です。',
    ),
  ),
  worked(
    'eisenstein',
    3,
    '{Part[QExpansion["Eisenstein",1,12],2]-720,Part[QExpansion["Eisenstein",1,4],2]}',
    t('Which two forms make up E₁₂?', 'Quelles formes composent E₁₂ ?', 'E₁₂ を作る二つの形式は？'),
    t(
      'The constant 1 requires one copy of E₄³. Its next coefficient is 3 × 240 = 720. Subtract that from the coefficient of E₁₂ and we get −432000/691 copies of Δ. ModularFormBasis::decompose uses leading terms this way.',
      'La constante 1 impose un exemplaire de E₄³. Son coefficient suivant vaut 3 × 240 = 720. En le retranchant à celui de E₁₂ on obtient −432000/691 fois Δ. ModularFormBasis::decompose exploite ainsi les premiers termes.',
      '定数項が 1 なら E₄³ が一つ必要で、次の係数は 3 × 240 = 720。E₁₂ の係数から引くと Δ の倍率 −432000/691 が分かります。ModularFormBasis::decompose はこのように先頭の項を利用します。',
    ),
    'E_{12}=E_4^3-\\frac{432000}{691}\\Delta',
  ),
  worked(
    'eisenstein',
    3,
    '{240-(240-24)/3,4*(-504)-6*240}',
    t(
      'How can differentiation preserve modularity?',
      'Comment dériver en préservant la modularité ?',
      '微分しながらモジュラー性を保つには？',
    ),
    t(
      'The operator θ multiplies each coefficient by its exponent. For E₄, serre_derivative corrects θ by subtracting E₂E₄/3. The q coefficient becomes 168, matching −E₆/3. The first rankin_cohen bracket of E₄ and E₆ gives −3456Δ by combining two derivatives.',
      'L’opérateur θ multiplie chaque coefficient par son exposant. Pour E₄, serre_derivative corrige θ en retranchant E₂E₄/3. On obtient 168 en q comme pour −E₆/3. Le premier crochet rankin_cohen de E₄ et E₆ combine deux dérivées et donne −3456Δ.',
      '作用素 θ は各係数に指数を掛けます。E₄ の serre_derivative はそこから E₂E₄/3 を引いて補正します。q の係数は −E₆/3 と同じ 168。E₄ と E₆ の 1 次の rankin_cohen 括弧は二つの微分を組み合わせ −3456Δ を与えます。',
    ),
    '[E_4,E_6]_1=4E_4\\theta E_6-6E_6\\theta E_4',
  ),
  worked(
    'modular',
    2,
    '{QExpansion["Delta",3],Binomial[24,2]-24}',
    t('Where does 252 come from?', 'D’où vient 252 ?', '252 はどこから？'),
    t(
      'In the eta product for Δ, a leading q leaves two powers to collect. Either choose two copies of −q among 24, or one of the 24 copies of −q². QExpansion::eta_quotient includes the leading q, while q_product starts with the constant one.',
      'Dans le produit êta de Δ, un q initial laisse deux puissances à recueillir. On choisit deux fois −q parmi 24 ou l’une des 24 copies de −q². QExpansion::eta_quotient inclut le q initial, tandis que q_product commence par la constante un.',
      'Δ のエータ積は最初に q があり、残り 2 次分が必要です。24 個の −q から二つ選ぶか、−q² を一つ選ぶかです。QExpansion::eta_quotient は先頭の q を含み、q_product は定数 1 から始まります。',
    ),
    '\\binom{24}{2}-24=252',
  ),
  worked(
    'modular',
    3,
    '{RamanujanTau[4]+2^11*RamanujanTau[1],RamanujanTau[2]^2}',
    t(
      'How do two index changes give a Hecke operator?',
      'Comment deux changements d’indice donnent-ils un opérateur de Hecke ?',
      '二つの添字操作からヘッケ作用素を作るには？',
    ),
    t(
      'At q², u_operator takes the coefficient at q⁴ and v_operator takes the one at q. Weighting the second by 2¹¹ gives −1472 + 2048 = 576. This agrees with multiplying Δ by its T₂ eigenvalue −24.',
      'En q², u_operator prend le coefficient en q⁴ et v_operator celui en q. Pondérer le second par 2¹¹ donne −1472 + 2048 = 576. On retrouve le résultat de la multiplication de Δ par sa valeur propre −24 pour T₂.',
      'q² の位置に u_operator は q⁴ の係数を、v_operator は q の係数を移します。後者を 2¹¹ 倍して足すと −1472 + 2048 = 576。Δ に T₂ の固有値 −24 を掛けた結果と一致します。',
    ),
    'T_2=U_2+2^{11}V_2',
  ),
  worked(
    'modular',
    3,
    '{HeckeMatrix[24,2],696+384,Det[{{696,1},{20736000,384}}]}',
    t(
      'What does a two-dimensional cusp space reveal?',
      'Que révèle un espace parabolique de dimension deux ?',
      '2 次元の尖点形式の空間から何が分かる？',
    ),
    t(
      'At weight 24 take the lower right two-by-two block for cusp forms. Its trace is 1080 and its determinant −20468736. Together they give the polynomial computed by cusp_hecke_polynomial. Both eigenvalues will be real.',
      'En poids 24 isolons le bloc inférieur droit de taille deux des formes paraboliques. Sa trace est 1080 et son déterminant −20468736. Ensemble ils donnent le polynôme de cusp_hecke_polynomial. Ses deux racines sont réelles.',
      '重さ 24 では右下 2 行 2 列が尖点形式の部分です。跡は 1080、行列式は −20468736。これで cusp_hecke_polynomial が返す多項式ができ、二つの固有値は実数です。',
    ),
    '\\chi(X)=X^2-1080X-20468736',
  ),
  worked(
    'modular',
    3,
    '{RealRootIntervals[{-20468736,-1080,1},8],N[195660-48*(540-12*Sqrt[144169])],N[195660-48*(540+12*Sqrt[144169])]}',
    t(
      'Why can the third coefficients reverse order?',
      'Pourquoi l’ordre des troisièmes coefficients s’inverse-t-il ?',
      '3 番目の係数で順序が逆転するのはなぜ？',
    ),
    t(
      'For the two weight-24 forms, HeckeEigenforms gives a₃ = 195660 − 48a₂. HeckeEmbeddings orders the two roots a₂ from smaller to larger. The negative slope sends them to about 388445 and −48965 in that order.',
      'Pour les deux formes de poids 24, HeckeEigenforms donne a₃ = 195660 − 48a₂. HeckeEmbeddings classe les deux racines a₂ par ordre croissant. La pente négative donne environ 388445 puis −48965 dans cet ordre.',
      '重さ 24 の二つの形式に対し HeckeEigenforms から a₃ = 195660 − 48a₂。HeckeEmbeddings は二つの根 a₂ を小さい順に並べます。傾きが負なので同じ順で a₃ は約 388445、−48965 となります。',
    ),
  ),
  worked(
    'periods',
    1,
    '{5!/(2*Pi)^6,1/64}',
    t('What does doubling a frequency do?', 'Que fait le doublement de la fréquence ?', '周波数を倍にすると？'),
    t(
      'For one exponential the sixth moment weighs the nth frequency by 5! divided by (2πn)⁶. Doubling n leaves 1/64 as much. LevelOneCuspForm uses the full modular symmetry to compute critical values even where summing the Fourier terms directly would fail.',
      'Pour une exponentielle le sixième moment pondère la fréquence n par 5! divisé par (2πn)⁶. Doubler n ne laisse que 1/64. LevelOneCuspForm utilise la symétrie modulaire pour évaluer les valeurs critiques même là où la sommation directe échoue.',
      '指数関数一つなら、6 番目の積分で周波数 n に掛かる重みは 5! を (2πn)⁶ で割ったものです。n を 2 倍すると 1/64。LevelOneCuspForm は直接足せない臨界値でもモジュラー対称性を使って計算できます。',
    ),
    '\\int_0^\\infty y^5 e^{-2\\pi n y}\\,dy=\\frac{5!}{(2\\pi n)^6}',
  ),
  worked(
    'periods',
    2,
    '{RealFunction["delta_completed_l",{4}]/RealFunction["delta_completed_l",{6}],5!/3!*(5/4)}',
    t(
      'How is a completed quotient unscaled?',
      'Comment rétablir l’échelle du quotient ?',
      '完備化した比の倍率を戻すには？',
    ),
    t(
      'At 4 and 6 the completed ratio is 5/4. To remove the factorials multiply by 5!/3! = 20. CriticalPeriods::scaled_l_quotient therefore gives 25, still including the indicated power of 2π.',
      'En 4 et 6 le rapport complété vaut 5/4. Pour retirer les factorielles multiplions par 5!/3! = 20. CriticalPeriods::scaled_l_quotient donne donc 25, en conservant la puissance indiquée de 2π.',
      '4 と 6 での完備化した比は 5/4。階乗を取り除くため 5!/3! = 20 を掛けます。CriticalPeriods::scaled_l_quotient は 2π のべきが残った 25 を返します。',
    ),
    '(2\\pi)^2\\frac{L(\\Delta,4)}{L(\\Delta,6)}=25',
  ),
  worked(
    'periods',
    3,
    '{Binomial[10,2]*(-691/1620),-691/36}',
    t(
      'Where is the first fraction stored?',
      'Où retrouve-t-on la première fraction ?',
      '最初の分数をどこに記録する？',
    ),
    t(
      'The even part of the period polynomial has leading term X¹⁰ after normalization. Its X⁸ coefficient takes the third period relative to the first, multiplied by −45. ManinRelations supplies linear constraints and CriticalPeriods::even_polynomial records the answer −691/36.',
      'La partie paire du polynôme des périodes commence par X¹⁰ après normalisation. Le coefficient de X⁸ est le rapport de la troisième période à la première multiplié par −45. ManinRelations fournit des contraintes et CriticalPeriods::even_polynomial donne −691/36.',
      '周期多項式の偶数次の部分を正規化すると最高次の項は X¹⁰。X⁸ の係数は 3 番目と最初の周期の比を −45 倍したものです。ManinRelations が一次条件を与え、CriticalPeriods::even_polynomial に −691/36 が現れます。',
    ),
  ),
  worked(
    'periods',
    3,
    '{HeckeMatrix[24,2],Expand[371437/2511648000*x+847/60279552000*y]}',
    t(
      'Can a form have two reference periods?',
      'Peut-on avoir deux périodes de référence ?',
      '基準となる周期が二つなら？',
    ),
    t(
      'For f = Δ² the last matrix column mixes two cusp forms. Take x as the completed value at 2 for f and y as that for T₂f. The displayed combination gives the completed value at 12. Its two exact weights are row 12 of HeckePeriodRelations for weight 24.',
      'Pour f = Δ², la dernière colonne mêle deux formes paraboliques. Posons x et y les valeurs complétées en 2 de f et de T₂f. La combinaison affichée donne celle de f en 12. Ses facteurs exacts viennent de la ligne 12 de HeckePeriodRelations en poids 24.',
      'f = Δ² では行列の最終列で二つの尖点形式が混ざります。f と T₂f の 2 での完備値を x、y とすると、表示した式は f の 12 での完備値です。係数は重さ 24 の HeckePeriodRelations の第 12 行です。',
    ),
  ),
]

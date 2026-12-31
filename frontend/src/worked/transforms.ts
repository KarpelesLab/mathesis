import { worked, t } from './types'
export default [
  worked(
    'powersums',
    1,
    '{1^3+2^3+3^3+4^3,(1+2+3+4)^2,(10*11/2)^2}',
    t(
      'What changes for stacks of cubes instead of squares?',
      'Et si l’on additionne des cubes entiers ?',
      '立方数を足すとどうなる？',
    ),
    t(
      'The first four cubes sum to 100. That is the square of the ten dots in four triangular rows. To see why, square consecutive triangular numbers and subtract. Their difference is k times k². The first ten cubes therefore total 55² = 3025.',
      'Les quatre premiers cubes donnent 100, le carré des dix points d’un triangle de quatre rangées. La différence des carrés de deux nombres triangulaires consécutifs vaut k fois k². Les dix premiers cubes donnent donc 55² = 3025.',
      '最初の 4 個の立方数の和は 100。4 段の三角形の点 10 個を二乗した数です。隣り合う三角数の平方の差を取ると k と k² の積になります。最初の 10 個なら 55² = 3025 です。',
    ),
    'T_k^2-T_{k-1}^2=(T_k-T_{k-1})(T_k+T_{k-1})=k^3',
  ),
  worked(
    'powersums',
    2,
    '{Binomial[3,1]*(-1/2),Binomial[3,2]/6,D[x^3-3/2*x^2+x/2,x]}',
    t(
      'How does one row of numbers generate two polynomials?',
      'Comment une suite donne-t-elle deux polynômes ?',
      '一つの数列から二つの多項式を作るには？',
    ),
    t(
      'The middle coefficients of B₃ are −3/2 and 1/2. Differentiate, then divide by 3. This recovers B₂(x) = x² − x + 1/6. Native Poly::bernoulli stores the coefficients from lowest power to highest so a polynomial can be reused.',
      'Les coefficients intermédiaires de B₃ valent −3/2 et 1/2. Dérivons puis divisons par 3 pour retrouver B₂(x) = x² − x + 1/6. La fonction Poly::bernoulli range les coefficients par puissances croissantes pour réutiliser le polynôme.',
      'B₃ の中間の係数は −3/2 と 1/2 です。微分して 3 で割れば B₂(x) = x² − x + 1/6 が戻ります。Poly::bernoulli は係数を次数の低い順に保存し、多項式を再利用できます。',
    ),
  ),
  worked(
    'powersums',
    2,
    '{-(1-5/2+10/6)/5,2*3*5}',
    t('Why does the fraction 1/30 appear?', 'Pourquoi le dénominateur 30 ?', '分母 30 はどこから来る？'),
    t(
      'The recurrence using B₀ through B₃ gives B₄ = −1/30. A separate check uses the primes p for which p − 1 divides 4. They are 2,3,5 and their product is 30. This is the denominator rule of von Staudt and Clausen for positive even indices.',
      'La récurrence utilisant B₀ à B₃ donne B₄ = −1/30. Vérifions avec les nombres premiers p tels que p − 1 divise 4. Ce sont 2,3,5 et leur produit vaut 30. C’est la règle de von Staudt et Clausen pour le dénominateur aux indices pairs positifs.',
      'B₀ から B₃ を使う漸化式で B₄ = −1/30 です。別の確かめ方として p − 1 が 4 を割り切る素数 p を探すと 2、3、5 で、積は 30。正の偶数番目の分母に関するフォン・シュタウトとクラウゼンの定理です。',
    ),
    '\\sum_{k=0}^{4}\\binom5k B_k=0',
  ),
  worked(
    'powersums',
    2,
    '{-((1/2)^2-1/2+1/6)/2,-(1-1+1/6)/2}',
    t(
      'What does the same polynomial tell us about zeta?',
      'Que dit ce même polynôme sur zêta ?',
      '同じ多項式でゼータ関数も計算できる？',
    ),
    t(
      'At s = −1 the continued Hurwitz zeta function is −B₂(x)/2. Evaluating at x = ½ and x = 1 gives 1/24 and −1/12. These values come from analytic continuation. The ordinary sum of the positive integers diverges. Native hurwitz_zeta_at_nonpositive evaluates the rational formula.',
      'En s = −1 le prolongement de la fonction zêta de Hurwitz vaut −B₂(x)/2. Pour x = ½ puis 1 on obtient 1/24 et −1/12. Ces valeurs viennent du prolongement analytique. La somme ordinaire des entiers positifs diverge. La fonction hurwitz_zeta_at_nonpositive applique la formule rationnelle.',
      's = −1 で解析接続したフルヴィッツゼータ関数は −B₂(x)/2 です。x = ½ と 1 でそれぞれ 1/24 と −1/12。これは解析接続の値で、正の整数の通常の和は発散します。hurwitz_zeta_at_nonpositive で有理数の式を評価できます。',
    ),
    '\\zeta(-n,x)=-B_{n+1}(x)/(n+1)',
  ),
  worked(
    'powersums',
    3,
    '{Expand[(x+1)^4-2*(x+1)^3+x+1+x^4-2*x^3+x],D[x^4-2*x^3+x,x]}',
    t(
      'How can we check the fourth Euler polynomial?',
      'Comment vérifier le quatrième polynôme d’Euler ?',
      '4 次のオイラー多項式を確かめるには？',
    ),
    t(
      'Add neighbouring values of x⁴ − 2x³ + x and every term except 2x⁴ cancels. Its derivative is 4x³ − 6x² + 1. Dividing by four recovers E₃, whose constant term is ¼. Native Poly::euler constructs either polynomial directly.',
      'Additionnons deux valeurs voisines de x⁴ − 2x³ + x. Seul 2x⁴ reste. La dérivée vaut 4x³ − 6x² + 1. En divisant par quatre on retrouve E₃ de terme constant ¼. La fonction Poly::euler construit directement chacun des deux polynômes.',
      'x⁴ − 2x³ + x の隣り合う値を足すと 2x⁴ 以外は消えます。導関数は 4x³ − 6x² + 1。4 で割れば定数項が ¼ の E₃ が戻ります。Poly::euler はどちらの多項式も直接構成します。',
    ),
  ),
  worked(
    'powersums',
    3,
    '{Expand[(1+t^2)*(2*t)],Expand[(1+t^2)*(2+6*t^2)]}',
    t(
      'Why do tangents show up when counting cubes?',
      'Pourquoi la tangente intervient-elle dans ces sommes ?',
      '数え上げに正接が現れるのはなぜ？',
    ),
    t(
      'Write t = tan x. Differentiating with respect to x applies (1+t²) d/dt. Starting with 1+t², the next two derivatives end at 2+8t²+6t⁴. At x = 0 this gives tangent number 2. The even Bernoulli numbers can be recovered from these derivatives, a path used by bernoulli_numbers.',
      'Posons t = tan x. Dériver en x applique (1+t²) d/dt. En partant de 1+t², deux dérivations donnent 2+8t²+6t⁴, soit le nombre tangent 2 en x = 0. Ces dérivées permettent de retrouver les nombres de Bernoulli pairs, comme dans bernoulli_numbers.',
      't = tan x と置くと、x での微分は (1+t²) d/dt です。1+t² からさらに 2 回微分すると 2+8t²+6t⁴。x = 0 で接線数 2 が得られます。bernoulli_numbers はこうした微分から偶数番目のベルヌーイ数を求めます。',
    ),
  ),
  worked(
    'quadrature',
    1,
    '{3/4*(2/3)^2,(4*(1/2)^3+1)/6,NIntegrate[x^3,{x,0,1}]}',
    t(
      'What if a measurement must come from the end?',
      'Et si une mesure doit venir du bord ?',
      '端の値も使いたいときは？',
    ),
    t(
      'On [0,1], a two-node Radau rule uses 0 and ⅔ with weights ¼ and ¾. It integrates x² exactly, giving ⅓. With both ends fixed, a three-node Lobatto rule adds the midpoint. Its weights 1,4,1 divided by 6 integrate x³ exactly to ¼.',
      'Sur [0,1], la formule de Radau à deux points utilise 0 et ⅔ de poids ¼ et ¾. Elle intègre x² exactement et donne ⅓. Avec les deux extrémités, Lobatto à trois points ajoute le milieu. Ses poids 1,4,1 divisés par 6 donnent exactement ¼ pour x³.',
      '[0,1] 上のラダウ 2 点公式は 0 と ⅔ の重みを ¼ と ¾ にします。x² の積分は正確に ⅓。両端を使うロバット 3 点公式は中点を加えます。重みは 1、4、1 を 6 で割ったもので、x³ の積分は正確に ¼ です。',
    ),
  ),
  worked(
    'quadrature',
    1,
    '{1/16+6*(1/4)*(1/12)+1/144,1/5,1/5-7/36}',
    t(
      'When do two Gauss readings fail?',
      'Quand deux points de Gauss échouent-ils ?',
      'ガウス 2 点では足りないときは？',
    ),
    t(
      'For x⁴ the average of the two readings at ½ ± 1/√12 is 7/36. The true integral is 1/5, leaving a gap of 1/180. In exact arithmetic an n-node Gaussian rule covers every polynomial through degree 2n−1. A third node covers this quartic.',
      'Pour x⁴ la moyenne aux points ½ ± 1/√12 vaut 7/36. L’intégrale exacte vaut 1/5, d’où un écart de 1/180. Une règle gaussienne à n points couvre en calcul exact tous les polynômes de degré au plus 2n−1. Un troisième point suffit ici.',
      'x⁴ では ½ ± 1/√12 の 2 点の平均は 7/36。積分は 1/5 なので 1/180 ずれます。n 点ガウス公式は厳密計算なら 2n−1 次以下の多項式に正確です。今回は 3 点なら十分です。',
    ),
  ),
  worked(
    'quadrature',
    1,
    '{2*3/6,2*9/6,2*27/6}',
    t(
      'Can three readings recover normal moments?',
      'Trois mesures suffisent-elles pour les moments d’une loi normale ?',
      '3 点で正規分布のモーメントが分かる？',
    ),
    t(
      'The standard normal three-node rule uses −√3, 0 and √3, with weights ⅙, ⅔ and ⅙. For squares and fourth powers it gives the exact averages 1 and 3. For sixth powers it gives 9 while the true value is 15. GaussRule::standard_normal includes the probability density in the weights.',
      'Pour la normale centrée réduite, les points −√3, 0 et √3 ont les poids ⅙, ⅔ et ⅙. Les moments d’ordres deux et quatre valent exactement 1 et 3. À l’ordre six la formule donne 9 au lieu de 15. GaussRule::standard_normal intègre déjà la densité dans les poids.',
      '標準正規分布の 3 点は −√3、0、√3、重みは ⅙、⅔、⅙ です。2 乗と 4 乗の平均は正確に 1 と 3。6 乗では真の 15 に対し 9 です。GaussRule::standard_normal の重みには確率密度がすでに入っています。',
    ),
  ),
  worked(
    'quadrature',
    1,
    '{NIntegrate[Cos[t]^2,{t,0,Pi}],NIntegrate[Sin[t]^2,{t,0,Pi}]}',
    t(
      'How can a change of angle remove an edge spike?',
      'Comment un angle peut-il éliminer un pic au bord ?',
      '角度を使って端の山を消すには？',
    ),
    t(
      'Put x = cos t on [−1,1]. The first Chebyshev weight 1/√(1−x²) cancels the sine in the width, so the integral of x² becomes the first calculation. The second weight √(1−x²) adds a sine, so the integral of 1 becomes the second. Both give π/2.',
      'Posons x = cos t sur [−1,1]. Le premier poids de Tchebychev 1/√(1−x²) annule le sinus de la largeur et l’intégrale de x² donne le premier calcul. Le second poids √(1−x²) ajoute un sinus et l’intégrale de 1 donne le second calcul. Les deux valent π/2.',
      '[−1,1] で x = cos t とします。第 1 種チェビシェフの重み 1/√(1−x²) は幅の正弦を打ち消し、x² の積分は最初の式になります。第 2 種の重み √(1−x²) は正弦を一つ増やし、1 の積分は次の式になります。両方とも π/2 です。',
    ),
  ),
  worked(
    'quadrature',
    2,
    '{NIntegrate[1/(1+400*(x-3/4)^2),{x,1,0}],NIntegrate[1/(1+400*(x-3/4)^2),{x,0,1}]}',
    t(
      'What changes if the gauge runs backwards?',
      'Et si l’on lit les mesures à rebours ?',
      '逆向きに積分すると？',
    ),
    t(
      'The same surge has signed area −0.143881 when traversed backwards and +0.143881 going forwards. Native integrate_piecewise accepts breakpoints in either strictly increasing or strictly decreasing order. Reversing the whole list changes the sign once.',
      'La même poussée a une aire algébrique de −0,143881 à rebours et +0,143881 dans le sens direct. La fonction integrate_piecewise accepte les points strictement croissants ou strictement décroissants. Inverser toute la liste change le signe une fois.',
      '同じ山でも逆向きの積分は約 −0.143881、順方向は約 +0.143881 です。integrate_piecewise は分割点が狭義単調増加でも狭義単調減少でも使えます。リスト全体を逆にすると符号が反転します。',
    ),
  ),
  worked(
    'quadrature',
    2,
    '{NIntegrate[1,{x,0,1/3}],NIntegrate[3,{x,1/3,1}],1/3+3*2/3}',
    t(
      'What if the pump jumps instantaneously?',
      'Et si la pompe change de débit instantanément ?',
      '流量が一瞬で切り替わったら？',
    ),
    t(
      'The first third of an hour at one litre per hour contributes ⅓. The next two thirds at three contribute 2. The total is 7/3 litres. Splitting makes the value assigned to the single jump irrelevant. Native integrate_piecewise never samples a supplied breakpoint.',
      'Le premier tiers d’heure à un litre par heure apporte ⅓. Les deux tiers suivants à trois apportent 2. Le volume atteint 7/3 litres. Avec la coupure, la valeur en cet unique instant importe peu. La fonction integrate_piecewise ne mesure jamais un point de coupure fourni.',
      '最初の ⅓ 時間は毎時 1 リットルで ⅓ リットル。後の ⅔ 時間は毎時 3 リットルで 2 リットル。合計は 7/3 リットルです。切り替わる瞬間の値に影響されず、integrate_piecewise は指定した分割点を評価しません。',
    ),
  ),
  worked(
    'quadrature',
    3,
    '{N[Log[10],10],N[Log[100],10],N[Log[1000],10]}',
    t(
      'Can a trickle approach zero and still overflow?',
      'Un filet d’eau toujours plus faible peut-il déborder ?',
      '流量が 0 に近づいても水があふれる？',
    ),
    t(
      'At rate 1/(1+x), the volume by hour T is log(1+T). Reading at hours 9, 99 and 999 gives 2.30, 4.61 and 6.91. Each tenfold increase of 1+T adds the same amount forever. The t substitution leaves 1/t, whose integral diverges near zero.',
      'Au débit 1/(1+x), le volume à l’heure T vaut log(1+T). Aux heures 9, 99 et 999 on lit 2,30, 4,61 et 6,91. Chaque multiplication de 1+T par dix ajoute la même quantité indéfiniment. Le changement de variable laisse 1/t, d’intégrale divergente près de zéro.',
      '流量 1/(1+x) で T 時間までの体積は log(1+T) です。9、99、999 時間で約 2.30、4.61、6.91。1+T が 10 倍になるたびに同じ量が増え続けます。t に変換しても 1/t が残り、0 付近で積分が発散します。',
    ),
  ),
  worked(
    'quadrature',
    3,
    '{NIntegrate[1/(t^2+(1-t)^2),{t,0,1}],N[Pi/2,12]}',
    t(
      'How much area lies under a curve stretching both ways?',
      'Quelle aire sous une courbe infinie des deux côtés ?',
      '両側に伸びる曲線の面積は？',
    ),
    t(
      'For 1/(1+x²), split the whole line at zero. Substituting x = (1−t)/t gives this smooth integrand on the right half. Its integral is π/2. Reflection gives the same finite result on the left, so the two halves sum to π.',
      'Pour 1/(1+x²), coupons la droite en zéro. Le changement x = (1−t)/t donne cet intégrande régulier pour la moitié droite. L’intégrale vaut π/2. La symétrie donne la même valeur finie à gauche et les deux moitiés donnent π.',
      '1/(1+x²) の全実数での積分を 0 で分けます。右半分は x = (1−t)/t と置くとこの滑らかな関数になり、積分は π/2 です。左半分も対称性で同じ有限値なので、合わせて π です。',
    ),
  ),
  worked(
    'spectra',
    1,
    '{Fourier[{1,-1,1,-1}],Fourier[{1,0,0,0,0}]}',
    t('Why save the original length?', 'Pourquoi conserver la longueur d’origine ?', '元の長さを保存する理由は？'),
    t(
      'The first spectrum is (0,0,4,0). The alternating pattern contributes only to index 2, the Nyquist frequency. The five-point impulse gives five ones. Native rfft keeps just the first three bins in either case. Only the original length tells irfft whether the final stored bin is its own mirror.',
      'Le premier spectre vaut (0,0,4,0). L’alternance alimente seulement l’indice 2, fréquence de Nyquist. L’impulsion à cinq points donne cinq uns. La fonction rfft garde les trois premiers termes dans les deux cas. La longueur initiale indique à irfft si le dernier terme est son propre reflet.',
      '最初のスペクトルは (0,0,4,0)。交互の波はナイキスト周波数の番号 2 にだけ現れます。5 点のインパルスではすべて 1。どちらも rfft が保存するのは最初の 3 個です。irfft は元の長さから最後の係数が自分自身の鏡像かを判定します。',
    ),
  ),
  worked(
    'spectra',
    1,
    '{Fourier[{1,2,0,0}],Fourier[{0,1,2,0}],ListConvolve[{0,1,2},{2,1}]}',
    t(
      'How can we spot a signal delayed by one step?',
      'Comment repérer un signal décalé d’un pas ?',
      '1 歩遅れた信号を見つけるには？',
    ),
    t(
      'The second sequence starts one step later. The Fourier magnitudes stay fixed as the phases change. Convolving with the reversed short pattern (2,1) scores the overlaps. Its largest score 5 occurs one slot after the zero-lag position. Native correlate_real handles the reversal and autocorrelate_real compares a signal with itself.',
      'La seconde suite commence un pas plus tard. Les modules de Fourier restent fixes tandis que les phases changent. Le produit de convolution avec le motif inversé (2,1) mesure les recouvrements. Le maximum 5 suit d’un cran la position de retard nul. La fonction correlate_real effectue l’inversion et autocorrelate_real compare le signal à lui-même.',
      '二つ目の列は 1 歩遅れます。フーリエ係数は大きさが同じで位相が変わります。短い模様を逆にした (2,1) と畳み込むと、遅れ 0 の位置の一つ後で最大値 5。correlate_real は反転も行い、autocorrelate_real は同じ信号どうしを比べます。',
    ),
  ),
  worked(
    'spectra',
    1,
    '{ListConvolve[{1,2,3,4,5},{1,-1}],4-2+1}',
    t(
      'How do small transform blocks filter a long signal?',
      'Comment filtrer un long signal par petits blocs ?',
      '長い信号を小さなブロックで処理するには？',
    ),
    t(
      'The kernel (1,−1) records adjacent differences, including the jumps from and to zero. The tiny imaginary parts here come from rounding. A length-four transform has room for three new outputs with this two-tap kernel. Native RealConvolutionPlan reuses the kernel spectrum and overlaps blocks to keep the boundary contributions.',
      'Le noyau (1,−1) donne les différences successives, avec les sauts depuis et vers zéro. Les minuscules parties imaginaires viennent des arrondis. Une transformée de longueur quatre fournit trois nouvelles sorties pour ce noyau à deux termes. RealConvolutionPlan réutilise son spectre et fait se chevaucher les blocs pour conserver les contributions aux bords.',
      'カーネル (1,−1) で隣り合う差を取り、両端では 0 からの差も含めます。微小な虚部は丸め誤差です。長さ 4 の変換に 2 項のカーネルなら新しい出力は 3 個。RealConvolutionPlan はカーネルのスペクトルを再利用し、ブロックを重ねて境界の寄与を保ちます。',
    ),
    'N-m+1=3',
  ),
  worked(
    'spectra',
    2,
    '{(8+2*(2*Sqrt[2])*Cos[Pi/4])/4,(8+2*(2*Sqrt[2])*Cos[3*Pi/4])/4}',
    t(
      'How do we get the first two readings back?',
      'Comment retrouver les deux premières mesures ?',
      '最初の 2 点を復元するには？',
    ),
    t(
      'The inverse cosine transform divides the constant 8 by four. It doubles the higher coefficient 2√2 before dividing by four. At the first two cell centres the cosine has opposite signs. Add the two contributions and the results are 3 and 1.',
      'La transformée inverse en cosinus divise la constante 8 par quatre. Elle double le coefficient 2√2 avant de le diviser par quatre. Aux deux premiers milieux le cosinus change de signe. L’addition des contributions redonne 3 et 1.',
      '逆余弦変換では定数 8 を 4 で割り、高い方の係数 2√2 は 2 倍してから 4 で割ります。最初の 2 区間の中央では余弦の符号が逆になるので、足すと 3 と 1 に戻ります。',
    ),
  ),
  worked(
    'spectra',
    2,
    '{Cos[3*Pi/8],-Cos[9*Pi/8],Sin[Pi/8],Sin[3*Pi/8]}',
    t(
      'Can cosine machinery measure a sine?',
      'Peut-on mesurer un sinus avec les cosinus ?',
      '余弦変換で正弦波を測れる？',
    ),
    t(
      'At the first two midpoints the cosine values with frequency index three equal the first sine mode after reversing every other sign. In general, negating odd-indexed readings and reversing cosine coefficient order gives the midpoint sine transform. This lets DctPlan share work.',
      'Aux deux premiers milieux, le cosinus d’indice trois donne le premier mode sinus en inversant un signe sur deux. En général, on change le signe des mesures d’indice impair puis on inverse l’ordre des coefficients cosinus. DctPlan peut ainsi partager les calculs.',
      '最初の二つの中点では番号 3 の余弦の符号を交互に変えると第 1 正弦モードになります。一般にも奇数番の値を反転し、余弦係数の順を逆にすれば中点の正弦変換です。DctPlan はこの関係で計算を共有します。',
    ),
  ),
  worked(
    'spectra',
    3,
    '{Fourier[{1,2}],Fourier[{3,4}],Fourier[{3,7}],Fourier[{-1,-1}]}',
    t(
      'How does a two-dimensional Fourier transform begin?',
      'Comment commence une transformée de Fourier à deux dimensions ?',
      '2 次元フーリエ変換を始めるには？',
    ),
    t(
      'First transform each row, getting (3,−1) and (7,−1). Transform their columns to get (10,−4) and (−2,0). The top left value 10 is the brightness sum. Native fft2 and ifft2 follow both axes. A real input lets rfft2 keep only half the horizontal frequencies plus the zero column for even widths.',
      'Transformons les lignes pour obtenir (3,−1) et (7,−1), puis leurs colonnes pour obtenir (10,−4) et (−2,0). Le coin supérieur gauche 10 donne la somme des luminosités. Les fonctions fft2 et ifft2 traitent les deux axes. Pour une largeur paire et des valeurs réelles, rfft2 garde la moitié des fréquences horizontales plus la colonne zéro.',
      'まず各行を変換して (3,−1) と (7,−1)、次に列を変換して (10,−4) と (−2,0) です。左上の 10 は明るさの合計。fft2 と ifft2 は両軸を扱います。実数入力で幅が偶数なら rfft2 は横方向の周波数の半分と番号 0 の列を保持します。',
    ),
  ),
  worked(
    'spectra',
    3,
    '{Fourier[{0,1,0,-1}],InverseFourier[{0,-I,0,I}]}',
    t(
      'Can we edit a real image spectrum one cell at a time?',
      'Peut-on modifier le spectre d’une image réelle case par case ?',
      '実画像のスペクトルを 1 成分ずつ変えてよい？',
    ),
    t(
      'Consider the column of zero horizontal frequency in a four-row spectrum. Its vertical bins 1 and 3 are −2i and 2i. Halve them together, preserving conjugacy. The recovered amplitudes become ±½. Native irfft2 checks this symmetry in the zero column and the Nyquist column when present.',
      'Pour la fréquence horizontale nulle d’une image à quatre lignes, les termes verticaux 1 et 3 valent −2i et 2i. Divisons-les ensemble par deux en gardant la conjugaison. Les amplitudes reviennent à ±½. La fonction irfft2 vérifie cette symétrie dans la colonne zéro et dans celle de Nyquist si elle existe.',
      '4 行の画像で横の周波数が 0 の列を考えます。縦の番号 1 と 3 は −2i と 2i。共役を保って両方を半分にすると、復元した振幅は ±½ です。irfft2 は 0 列と、ある場合はナイキスト列でこの対称性を確認します。',
    ),
    'X_{u,v}=\\overline{X_{-u\\bmod m,-v\\bmod n}}',
  ),
  worked(
    'quadrature',
    1,
    '{NIntegrate[2*(1-u^2),{u,0,Sqrt[2]}]/(2*Sqrt[2]),2*(1/(1+1/2))-1}',
    t(
      'What if readings near the right edge matter more?',
      'Et si les mesures de droite pesaient davantage ?',
      '右端の測定を重く見ると？',
    ),
    t(
      'The Jacobi weight 1/√(1−x) on [−1,1] puts more mass near 1. Substitute u = √(1−x) to get the weighted mean ⅓. Equivalently, (1+x)/2 has a beta law with shapes 1 and ½. GaussRule::jacobi and GaussRule::beta use these two conventions.',
      'Le poids de Jacobi 1/√(1−x) sur [−1,1] donne plus de masse près de 1. La substitution u = √(1−x) donne la moyenne pondérée ⅓. Cela revient à donner à (1+x)/2 une loi bêta de paramètres 1 et ½. GaussRule::jacobi et GaussRule::beta utilisent ces deux conventions.',
      '[−1,1] のヤコビの重み 1/√(1−x) は 1 の近くを重く見ます。u = √(1−x) と置くと加重平均は ⅓。同じことを (1+x)/2 が母数 1 と ½ のベータ分布に従うとも表せます。GaussRule::jacobi と GaussRule::beta はこの二つの規約を使います。',
    ),
  ),
  worked(
    'quadrature',
    1,
    '{Gamma[3],Gamma[4],Gamma[4]/Gamma[3]}',
    t(
      'When is a weighted integral an average?',
      'Quand une intégrale pondérée est-elle une moyenne ?',
      '重み付き積分が平均になる条件は？',
    ),
    t(
      'For x ≥ 0 the weight x² exp(−x) has total mass Γ(3) = 2. Its first moment Γ(4) is 6. Divide by the mass to obtain mean 3. Native generalized_laguerre keeps the mass while gamma normalizes it. Ordinary laguerre uses just exp(−x).',
      'Sur x ≥ 0, le poids x² exp(−x) a pour masse Γ(3) = 2 et pour premier moment Γ(4) = 6. La division donne une moyenne de 3. La règle generalized_laguerre conserve la masse, gamma la normalise. La règle laguerre utilise simplement exp(−x).',
      'x ≥ 0 で重み x² exp(−x) の総量は Γ(3) = 2、一次モーメントは Γ(4) = 6。総量で割れば平均は 3 です。generalized_laguerre は総量を保ち、gamma は規格化します。通常の laguerre の重みは exp(−x) です。',
    ),
  ),
  worked(
    'quadrature',
    1,
    '{NIntegrate[x^2*Exp[-x^2],{x,-7,7}],N[Sqrt[Pi]/2,12]}',
    t('Which bell does Hermite use?', 'Quelle cloche utilise Hermite ?', 'エルミート公式の釣り鐘形はどれ？'),
    t(
      'GaussRule::hermite uses exp(−x²), with total mass √π and normalized variance ½. The whole-line integral of x² against this weight is √π/2. Integrating from −7 to 7 already gives about 0.886227. GaussRule::standard_normal uses a normalized bell of variance 1.',
      'GaussRule::hermite utilise exp(−x²), de masse √π et de variance normalisée ½. L’intégrale de x² sous ce poids sur la droite vaut √π/2. Entre −7 et 7 on trouve déjà environ 0,886227. GaussRule::standard_normal utilise une cloche normalisée de variance 1.',
      'GaussRule::hermite の重み exp(−x²) は総量 √π、規格化後の分散は ½。全実数で x² にこの重みを掛けた積分は √π/2 です。−7 から 7 でも約 0.886227 です。GaussRule::standard_normal は分散 1 の規格化した釣り鐘形を使います。',
    ),
  ),
  worked(
    'quadrature',
    1,
    'SymmetricEigensystem[{{0,1},{1,0}}]',
    t(
      'Can a matrix choose the measurement sites?',
      'Une matrice peut-elle choisir les points de mesure ?',
      '行列で測定点を決められる？',
    ),
    t(
      'For the two-node standard normal rule, the recurrence matrix has eigenvalues −1 and 1. These are the nodes. Square the first entry of each unit eigenvector to get the weights ½ and ½. GaussRule::from_recurrence generalizes this construction, multiplying by the total mass.',
      'Pour la normale centrée réduite à deux points, la matrice de récurrence a pour valeurs propres −1 et 1. Ce sont les points. Le carré de la première coordonnée de chaque vecteur propre unitaire donne les poids ½ et ½. GaussRule::from_recurrence généralise cette construction en multipliant par la masse totale.',
      '標準正規分布の 2 点公式では漸化式の行列の固有値 −1 と 1 が節点になります。単位固有ベクトルの先頭成分を二乗すると重みは ½ と ½。GaussRule::from_recurrence は総量を掛けてこの方法を一般化します。',
    ),
  ),
  worked(
    'spectra',
    1,
    '{Part[Fourier[{1,1,1,1,1,1,1,1,1,1,1}],1],2*11-1,2^5}',
    t(
      'Does the number of readings have to be a power of two?',
      'Faut-il une puissance de deux pour le nombre de mesures ?',
      '測定点の数は 2 の累乗に限られる？',
    ),
    t(
      'Eleven constant readings give a zero-frequency sum of 11, up to rounding. For length 11 puremp uses Bluestein’s method internally. Its convolution needs room for at least 21 entries, so the workspace transform uses 32. The signal itself still has eleven frequencies.',
      'Onze mesures constantes donnent une somme de fréquence nulle de 11 aux arrondis près. Pour cette longueur puremp utilise la méthode de Bluestein. La convolution demande au moins 21 places, donc la transformée de travail en utilise 32. Le signal conserve onze fréquences.',
      '一定の値を 11 回測ると、周波数 0 の和は丸め誤差を除き 11 になります。長さ 11 では puremp はブルースタイン法を使います。畳み込みに最低 21 要素必要なので作業用変換は長さ 32。信号の周波数は 11 個のままです。',
    ),
  ),
]

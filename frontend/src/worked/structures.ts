import { worked, t } from './types'

export default [
  worked(
    'approximants',
    1,
    '{TaylorCoefficients[x-x^2,{x,1/2,2}],DerivativeAt[x-x^2,{x,1/2,1}]}',
    t(
      'Why does inversion stop at the square?',
      'Pourquoi l’inversion s’arrête-t-elle au carré ?',
      '正方形で逆算できなくなる理由は？',
    ),
    t(
      'Move the width by h from one half. The area drops by h² regardless of the sign. The missing linear term means the two directions look identical to first order. Taylor::revert needs a nonzero linear coefficient.',
      'Écartons la largeur de h à partir de un demi. L’aire diminue de h² dans les deux sens. L’absence de terme linéaire rend ces directions identiques au premier ordre. Taylor::revert demande un coefficient linéaire non nul.',
      '幅を 1/2 から h だけずらすと、どちらの方向でも面積は h² 減ります。1 次の項がなく、1 次まででは両方向の違いが分かりません。Taylor::revert には 0 でない 1 次係数が必要です。',
    ),
    'A(1/2+h)=1/4-h^2',
  ),
  worked(
    'approximants',
    2,
    'TaylorCoefficients[(x+x^2+2*x^3+5*x^4)-(x+x^2+2*x^3+5*x^4)^2,{x,0,5}]',
    t(
      'How can we check a proposed inverse?',
      'Comment tester la réciproque proposée ?',
      '逆関数の候補をどう確かめる？',
    ),
    t(
      'Put the four-term approximation into the area formula. The coefficients of degrees two through four vanish, leaving the input and an error beginning at −14x⁵. Adding 14x⁵ to the proposed width removes that error. Taylor::compose performs the substitution for stored series.',
      'Insérons les quatre termes dans la formule de l’aire. Les degrés deux à quatre disparaissent. Il reste l’entrée et une erreur commençant en −14x⁵. Ajouter 14x⁵ à la largeur corrige cet écart. Taylor::compose réalise cette substitution sur des séries en mémoire.',
      '4 項の近似を面積の式に入れると 2 次から 4 次が消え、入力値と −14x⁵ から始まる誤差が残ります。予想した幅に 14x⁵ を補うとその誤差が消えます。Taylor::compose で級数を代入できます。',
    ),
  ),
  worked(
    'approximants',
    3,
    '{N[Exp[1]],N[65/24],N[19/7]}',
    t(
      'How much closer is the fraction at one?',
      'Que gagne la fraction au point un ?',
      '1 では分数の方がどれくらい近い？',
    ),
    t(
      'Subtract each estimate from the first number. The fourth-degree sum falls short by about 0.00995. The fraction found by Taylor::pade(2,2) falls short by about 0.00400. In this example the error shrinks by roughly sixty percent.',
      'Retranchons chaque estimation au premier nombre. Le polynôme de degré quatre manque la cible d’environ 0,00995. Pour la fraction de Taylor::pade(2,2), l’écart est proche de 0,00400. Ici l’erreur diminue d’environ soixante pour cent.',
      '最初の値から各近似を引きます。4 次多項式の不足は約 0.00995。Taylor::pade(2,2) の分数では約 0.00400。この例では誤差が約 6 割減ります。',
    ),
  ),
  worked(
    'approximants',
    3,
    '{TaylorCoefficients[(1+x/2)/(1-x/2),{x,0,3}],N[Exp[2]]}',
    t('Can the fraction break down?', 'La fraction peut-elle cesser d’exister ?', '分数が使えなくなる場所は？'),
    t(
      'The smaller Padé fraction agrees with the exponential through x². Its denominator vanishes at two while exp(2) is about 7.389. Extending a Padé approximant with to_taylor gives coefficients of the fraction. The first discrepancy here is 1/4 in place of 1/6.',
      'La petite fraction de Padé coïncide avec l’exponentielle jusqu’à x². Son dénominateur s’annule en deux alors que exp(2) vaut environ 7,389. Prolonger par to_taylor donne les coefficients de la fraction. Le premier écart est 1/4 à la place de 1/6.',
      '小さなパデ近似は x² まで指数関数と同じです。2 では分母が 0 ですが exp(2) は約 7.389。to_taylor で展開を続けると分数の係数が得られます。最初の違いは 1/6 のところが 1/4 になることです。',
    ),
  ),
  worked(
    'towers',
    1,
    '{FieldMatrix[1+NumberField[{-2,0,1}]],FieldTrace[1+NumberField[{-2,0,1}]],FieldNorm[1+NumberField[{-2,0,1}]]}',
    t(
      'Can multiplying a number become a matrix?',
      'La multiplication peut-elle devenir une matrice ?',
      '数の掛け算を行列にできる？',
    ),
    t(
      'Multiply 1 and a by 1 + a. Their images are 1 + a and 2 + a. Those two coordinate columns determine the whole matrix. Its diagonal adds to 2 and its determinant is −1. These are the trace and norm.',
      'Multiplions 1 et a par 1 + a. On obtient 1 + a et 2 + a. Les deux colonnes de coordonnées donnent la matrice. La diagonale a pour somme 2 et le déterminant vaut −1. Voilà la trace et la norme.',
      '1 と a に 1 + a を掛けると 1 + a と 2 + a。二つの座標を列に並べると行列になります。対角和は 2、行列式は −1。これがトレースとノルムです。',
    ),
  ),
  worked(
    'towers',
    2,
    '{FieldMinimalPolynomial[(NumberField[{1,0,-10,0,1}]^3-9*NumberField[{1,0,-10,0,1}])/2],FieldMinimalPolynomial[(11*NumberField[{1,0,-10,0,1}]-NumberField[{1,0,-10,0,1}]^3)/2]}',
    t('Where are the original square roots?', 'Où sont les racines de départ ?', '元の平方根はどこにある？'),
    t(
      'The quartic equation gives 1/θ = 10θ − θ³. Use this to recover a and b as polynomials in θ. Their minimal polynomials are X² − 2 and X² − 3. NumberField::embedding checks a proposed image using the source equation.',
      'L’équation de degré quatre donne 1/θ = 10θ − θ³. On retrouve a et b comme polynômes en θ. Les polynômes minimaux sont X² − 2 et X² − 3. NumberField::embedding vérifie une image proposée à l’aide de l’équation de départ.',
      '4 次方程式から 1/θ = 10θ − θ³。これで a と b を θ の多項式として復元します。最小多項式は X² − 2 と X² − 3。NumberField::embedding は元の方程式で像の候補を確かめます。',
    ),
  ),
  worked(
    'towers',
    2,
    '{FieldCharacteristicPolynomial[NumberField[{1,0,-10,0,1}]^2],FieldMinimalPolynomial[NumberField[{1,0,-10,0,1}]^2]}',
    t('Why does one polynomial repeat?', 'Pourquoi un polynôme se répète-t-il ?', '同じ多項式が重複するのはなぜ？'),
    t(
      'The four images of θ yield two different squares. Each occurs twice. The characteristic polynomial of multiplication by θ² on the full field is the square of its minimal polynomial. That repetition measures the relative degree.',
      'Les quatre images de θ donnent deux carrés différents, chacun deux fois. Le polynôme caractéristique de la multiplication par θ² sur le corps entier est le carré de son polynôme minimal. Cette répétition mesure le degré relatif.',
      'θ の四つの像を 2 乗すると二つの値がそれぞれ 2 回ずつ現れます。体全体で θ² を掛ける行列の特性多項式は最小多項式の平方です。この繰り返しが相対次数を表します。',
    ),
  ),
  worked(
    'towers',
    3,
    '{FieldTrace[NumberField[{1,0,-10,0,1}]^2],FieldNorm[NumberField[{1,0,-10,0,1}]^2]}',
    t(
      'What happens to an element already downstairs?',
      'Que devient un élément du sous-corps ?',
      '初めから部分体にある数なら？',
    ),
    t(
      'The element θ² lies in the quadratic subfield generated by √6. Its two images there add to 10 and multiply to 1. Upstairs each appears twice, so the sum doubles to 20 and the product squares to 1. For an element already in the subfield the relative multiplication matrix is scalar.',
      'Le nombre θ² appartient au sous-corps engendré par √6. Ses deux images y ont pour somme 10 et produit 1. Dans le grand corps chacune apparaît deux fois. La somme double à 20 et le produit au carré reste 1. La matrice de multiplication relative d’un élément du sous-corps est scalaire.',
      'θ² は √6 で生成される 2 次部分体の数です。そこでの二つの像の和は 10、積は 1。大きな体では各像が 2 回ずつなので、和は 2 倍の 20、積は 2 乗して 1。部分体の元の相対乗算行列はスカラー行列です。',
    ),
  ),
  worked(
    'certificates',
    1,
    '{PowerMod[5,48,97],PowerMod[5,96,97],GCD[5^48-1,97]}',
    t(
      'Why check a greatest common divisor?',
      'Pourquoi vérifier un plus grand commun diviseur ?',
      '最大公約数を確かめる理由は？',
    ),
    t(
      'The last answer, 1, says that no prime divisor of 97 divides the halfway power minus one. That ensures every such prime sees the same failure to return halfway. A Pocklington certificate stores a witness and PrimalityCertificate::verify checks the conditions again.',
      'Le dernier résultat, 1, dit qu’aucun diviseur premier de 97 ne divise la puissance à mi-chemin diminuée de un. Ainsi aucun ne voit un retour à mi-chemin. Un certificat de Pocklington conserve un témoin et PrimalityCertificate::verify vérifie à nouveau les conditions.',
      '最後の 1 は、97 のどの素因数も半分の回数でのべきから 1 を引いた数を割らないことを意味します。つまりどの素因数でも途中で 1 に戻りません。ポックリントン証明書には証拠を保存し、PrimalityCertificate::verify が条件を再確認します。',
    ),
  ),
  worked(
    'certificates',
    2,
    '{8^2,8^3,3^2-4,PerfectSquareQ[3^2-4]}',
    t('Where does the second test help?', 'Où le second test aide-t-il ?', '二つ目の判定が役立つのは？'),
    t(
      'The numbers 64 and 512 put 89 between the two cutoffs. In this example the extra square check rules out the only possible sum and product. More precisely, a sum of three and product one would give a squared difference of five, between 2² and 3².',
      'Les nombres 64 et 512 encadrent 89 entre les deux seuils. Ici le contrôle supplémentaire exclut la seule combinaison possible. Une somme de trois et un produit de un imposeraient un carré égal à cinq, entre 2² et 3².',
      '64 と 512 という二つの境界の間に 89 があります。この例では平方数の確認で唯一の候補が消えます。和が 3 で積が 1 なら差の平方は 5。これは 2² と 3² の間です。',
    ),
  ),
  worked(
    'certificates',
    3,
    '{Mod[5^2,17],Mod[12^2,17],Mod[16^3+6*16+8,17]}',
    t('Why do dots appear in pairs?', 'Pourquoi les points vont-ils par deux ?', '点が対で現れるのはなぜ？'),
    t(
      'At zero the right side is eight. Both 5 and 12 square to that remainder because 12 represents −5. At 16 the right side gives one, so heights 1 and 16 work. A height of zero would pair with itself. The point at infinity is counted separately.',
      'En zéro le membre droit vaut huit. Les carrés de 5 et 12 donnent ce reste car 12 représente −5. En 16 le membre droit donne un, donc les hauteurs 1 et 16 conviennent. Une hauteur nulle serait sa propre partenaire. On compte le point à l’infini séparément.',
      '0 での右辺は 8。12 は −5 を表すので、5 と 12 を 2 乗した余りはともに 8。16 では右辺の余りが 1 で、高さ 1 と 16 が使えます。高さ 0 があればそれ自身が相手です。無限遠点は別に数えます。',
    ),
  ),
]

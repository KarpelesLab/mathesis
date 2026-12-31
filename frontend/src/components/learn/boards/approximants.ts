import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'approximants',
  title: t('Reading a curve backwards', 'Lire une courbe à l’envers', '曲線を逆から読む'),
  subtitle: t(
    'Can we recover a length from an area, then fit a curve with a fraction?',
    'Peut-on retrouver une longueur à partir d’une aire puis approcher une courbe par une fraction ?',
    '面積から長さを復元し、曲線を分数で近似するには？',
  ),
  lessons: [
    {
      id: 'area',
      title: t('Two lengths, one area', 'Deux longueurs, une aire', '一つの面積と二つの長さ'),
      references: ['TaylorCoefficients'],
      expression: '{(1/5)*(1-1/5),(4/5)*(1-4/5),TaylorCoefficients[x-x^2,{x,0,3}]}',
      steps: [
        {
          heading: t('Bend a wire', 'Plier un fil', '針金を曲げる'),
          body: t(
            'Make a rectangle from two metres of wire. The width and height must add to one metre. Widen it and the height shrinks. The square in the middle encloses the most area.',
            'Formons un rectangle avec deux mètres de fil. Largeur et hauteur doivent faire un mètre en tout. Si la largeur augmente, la hauteur diminue. Le carré au milieu enferme l’aire maximale.',
            '2 メートルの針金で長方形を作ります。横と縦の合計は 1 メートル。横に広げると縦は短くなり、ちょうど正方形のときに面積が最大です。',
          ),
          note: t(
            'The wire goes along two widths and two heights. Half the wire makes one of each. If the width is x metres, the height must be 1 − x.',
            'Le fil suit deux largeurs et deux hauteurs. Une moitié du fil donne donc une largeur et une hauteur. Si la largeur mesure x mètres, la hauteur vaut 1 − x.',
            '針金は横と縦を 2 回ずつ通ります。半分で横と縦が 1 本ずつです。横が x メートルなら縦は 1 − x メートルです。',
          ),
          formula: 'A=x(1-x)',
          animated: true,
        },
        {
          heading: t('Ask for the width', 'Retrouver la largeur', '横の長さを求める'),
          body: t(
            'Plot the area above each width. An area of 0.16 square metres cuts the curve twice. A width of 0.2 or 0.8 works. The two rectangles differ by a quarter turn.',
            'Traçons l’aire en fonction de la largeur. La droite à 0,16 mètre carré coupe la courbe deux fois. La largeur peut valoir 0,2 ou 0,8. Les deux rectangles se déduisent l’un de l’autre par un quart de tour.',
            '横の長さごとに面積を描きます。0.16 平方メートルの線は曲線と 2 回交わります。横は 0.2 でも 0.8 でもよく、二つの長方形は 90 度回転すると重なります。',
          ),
          formula: '0.2(1-0.2)=0.8(1-0.8)=0.16',
        },
        {
          heading: t('Choose the narrower branch', 'Choisir la branche étroite', '幅が狭い方を選ぶ'),
          body: t(
            'Agree to call the shorter side the width. Start at zero and stop at the square. Each area now picks out one width. Reading this part of the curve backwards means solving a quadratic and choosing the smaller root.',
            'Convenons d’appeler largeur le petit côté. Partons de zéro et arrêtons-nous au carré. Chaque aire indique alors une seule largeur. Lire cette partie à l’envers revient à résoudre une équation du second degré et garder la petite racine.',
            '短い方を横と決めましょう。0 から始めて正方形で止めると、各面積に対し幅は一つです。曲線のこの部分を逆に読むには二次方程式の小さい方の根を選びます。',
          ),
          note: t(
            'From A = x − x² we get 1 − 4A = (1 − 2x)². On our half of the curve, x is at most ½. So 1 − 2x is nonnegative and we can take the positive square root.',
            'De A = x − x² on tire 1 − 4A = (1 − 2x)². Sur notre moitié de la courbe, x vaut au plus ½. Ainsi 1 − 2x est positif ou nul et on prend la racine carrée positive ou nulle.',
            'A = x − x² から 1 − 4A = (1 − 2x)² です。この曲線の左半分では x は ½ 以下です。だから 1 − 2x は 0 以上で、0 以上の平方根を選べます。',
          ),
          formula: 'x=\\frac{1-\\sqrt{1-4A}}2',
        },
      ],
    },
    {
      id: 'reversion',
      title: t(
        'Build the inverse one term at a time',
        'Construire la réciproque terme à terme',
        '逆関数を一項ずつ作る',
      ),
      references: ['TaylorCoefficients'],
      expression: 'TaylorCoefficients[(1-Sqrt[1-4*y])/2,{y,0,6}]',
      steps: [
        {
          heading: t('First guess from a thin strip', 'Partir d’une bande mince', '細い帯から最初の近似へ'),
          body: t(
            'Can we recover the shorter side of our wire rectangle without a square root? When its area A is tiny, the height is almost one metre. With lengths in metres, try x = A. Substituting gives area A − A², short by A². Add that missing amount to the width as a first correction.',
            'Peut-on retrouver le petit côté du rectangle de fil sans racine carrée ? Quand l’aire A est minuscule, la hauteur est presque un mètre. En mesurant les longueurs en mètres, essayons x = A. L’aire obtenue vaut A − A². Il manque A². Ajoutons cette quantité à la largeur comme première correction.',
            '針金の長方形の短い辺を、平方根を使わずに求められるでしょうか。面積 A が小さいとき、高さはほぼ 1 m。長さを m で測り x = A と仮定して式に入れると、面積は A − A² で A² 足りません。まずその分を幅に足して補正します。',
          ),
          formula: 'x\\approx A+A^2',
        },
        {
          heading: t('See the next correction', 'Voir la correction suivante', '次の補正を探す'),
          body: t(
            'Squaring A + A² gives two copies of A³, one from each off-diagonal cell. Subtracting the square from the guess leaves a deficit starting at 2A³. The next term in the width is therefore 2A³.',
            'Dans le carré de A + A², chaque case hors diagonale apporte A³. Retrancher le carré à l’estimation donne un déficit commençant par 2A³. Le terme suivant de la largeur est donc 2A³.',
            'A + A² を 2 乗すると対角線の外の 2 マスから A³ が一つずつ出ます。予想値からその平方を引くと不足分は 2A³ から始まります。幅の次の項は 2A³ です。',
          ),
          formula: '(A+A^2)-(A+A^2)^2=A-2A^3-A^4',
        },
        {
          heading: t('Watch the coefficients grow', 'Voir croître les coefficients', '係数の増え方を見る'),
          body: t(
            'The multipliers of successive powers of A are 1, 1, 2, 5, 14, 42, the Catalan numbers. Reconstructing the input series from the output is called reversion. Native Taylor::revert starts where the output is zero and the slope is nonzero. At the square, a tiny width change has no first-order effect on area, so this recipe breaks down.',
            'Les coefficients des puissances de A sont 1, 1, 2, 5, 14, 42, les nombres de Catalan. Retrouver la série de l’entrée en fonction de la sortie s’appelle inverser une série. Taylor::revert part d’une valeur nulle avec une pente non nulle. Au carré, une petite variation de largeur n’a plus d’effet au premier ordre sur l’aire. La recette échoue.',
            'A の各累乗に掛かる数は 1、1、2、5、14、42 と続くカタラン数です。出力から入力の級数を求め直すのが級数の逆転です。Taylor::revert は出力が 0 で傾きが 0 でない点から始めます。正方形では幅を少し変えても面積の一次の変化が 0 になるので、この方法が使えません。',
          ),
          formula: 'x=A+A^2+2A^3+5A^4+14A^5+\\cdots',
        },
      ],
    },
    {
      id: 'pade',
      title: t(
        'Trade a long sum for a fraction',
        'Remplacer une longue somme par une fraction',
        '長い和を分数に置き換える',
      ),
      references: ['TaylorCoefficients', 'Exp'],
      expression: '{TaylorCoefficients[Exp[x],{x,0,5}],TaylorCoefficients[(12+6*x+x^2)/(12-6*x+x^2),{x,0,5}]}',
      steps: [
        {
          heading: t('Keep five numbers', 'Garder cinq nombres', '五つの数を残す'),
          body: t(
            'A few coefficients helped us rebuild the width curve. How much of another curve can five coefficients capture? Take exponential growth, eˣ. We could keep the five terms through x⁴. Or try a fraction of two quadratics. With the denominator starting at 1, we can choose three numbers on top and two below.',
            'Quelques coefficients ont permis de retrouver la largeur. Que peut-on reconstituer d’une autre courbe avec cinq coefficients ? Prenons la croissance exponentielle eˣ. On peut garder les cinq termes jusqu’à x⁴ ou essayer un quotient de deux polynômes du second degré. Si le dénominateur commence par 1, il reste trois nombres à choisir en haut et deux en bas.',
            '幅の曲線をいくつかの係数から復元しました。別の曲線なら 5 個の係数でどこまで表せるでしょう。指数関数 eˣ で、x⁴ までの 5 項を残す方法と、二つの二次式の比にする方法を比べます。分母の定数項を 1 にすると、分子に 3 個、分母に 2 個の数を選べます。',
          ),
          formula: 'e^x=1+x+\\frac{x^2}2+\\frac{x^3}6+\\frac{x^4}{24}+\\cdots',
        },
        {
          heading: t('Cancel two high powers', 'Annuler deux puissances élevées', '高い次数を二つ消す'),
          body: t(
            'Choose the two numbers below so that multiplying the series by the denominator cancels the x³ and x⁴ terms. With 1 − x/2 + x²/12, the cubic coefficient is 1/6 − 1/4 + 1/12 = 0. The fourth power cancels too. The three low terms form the numerator. This fraction matching five terms is a Padé approximant.',
            'Choisissons les deux nombres du bas pour que la multiplication par le dénominateur annule les termes en x³ et x⁴. Avec 1 − x/2 + x²/12, le coefficient de x³ vaut 1/6 − 1/4 + 1/12 = 0. Celui de x⁴ s’annule aussi. Les trois premiers termes donnent le numérateur. Cette fraction qui reproduit cinq termes est un approximant de Padé.',
            '級数に分母を掛けたとき、x³ と x⁴ の項が消えるように分母の二つの数を選びます。1 − x/2 + x²/12 なら x³ の係数は 1/6 − 1/4 + 1/12 = 0。x⁴ の係数も消えます。最初の 3 項が分子になります。このように 5 項まで一致させた分数がパデ近似です。',
          ),
          formula: 'R(x)=\\frac{12+6x+x^2}{12-6x+x^2}',
        },
        {
          heading: t('Check the prediction', 'Vérifier la prédiction', '予想を確かめる'),
          body: t(
            'At one the polynomial gives about 2.7083 and the fraction gives 19/7, about 2.7143. The latter is closer to 2.7183 here. At degree five the notebook shows the first mismatch. Matching near zero gives no general error guarantee far away.',
            'En un le polynôme donne environ 2,7083 et la fraction 19/7, environ 2,7143. Ici la seconde est plus proche de 2,7183. Le carnet révèle le premier écart au degré cinq. L’accord près de zéro ne garantit aucune erreur maximale au loin.',
            '1 で多項式は約 2.7083、分数は 19/7 で約 2.7143。ここでは後者が 2.7183 に近いです。ノートでは 5 次で初めてずれます。0 の近くで一致しても遠くでの誤差は保証できません。',
          ),
          note: t(
            'The bracket [x⁵] means “take the coefficient of x⁵”. The coefficients of all lower powers have already matched.',
            'La notation [x⁵] signifie « prendre le coefficient de x⁵ ». Tous les coefficients de rang inférieur correspondent déjà.',
            '[x⁵] は「x⁵ の係数を取り出す」という意味です。それより低い次数の係数はすべて一致しています。',
          ),
          formula: '[x^5]R=\\frac1{144}\\ne\\frac1{120}',
        },
      ],
    },
  ],
} satisfies Course

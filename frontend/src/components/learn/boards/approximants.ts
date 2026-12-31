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
            'Near zero the height is almost one, so a first guess for width is the area itself. Put x = A back into x − x². We get A − A², short by A². Add A² to our guess.',
            'Près de zéro la hauteur est proche de un. Pour la largeur, essayons l’aire elle-même. En remplaçant x par A dans x − x² on obtient A − A². Il manque A². Ajoutons-le à notre estimation.',
            '0 に近いと高さはほぼ 1 なので、横も面積の値とほぼ同じです。x − x² に x = A を入れると A − A²。A² だけ足りないので、幅の予想値に A² を足します。',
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
            'Repeat the correction and we get 1, 1, 2, 5, 14, 42, the Catalan numbers. Native Taylor::revert does this inversion using a zero constant and a nonzero slope. At the square the slope vanishes, so this local recipe cannot start there.',
            'En répétant la correction on trouve les nombres de Catalan 1, 1, 2, 5, 14, 42. Taylor::revert réalise cette inversion avec un terme constant nul et une pente non nulle. Au carré la pente s’annule et cette méthode locale ne peut pas y démarrer.',
            '補正を続けると 1、1、2、5、14、42 というカタラン数が現れます。Taylor::revert は定数項が 0、傾きが 0 でない級数でこの逆算を行います。正方形では傾きが 0 なので、この方法をそこから始めることはできません。',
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
            'Take a familiar growth curve, the exponential. Keep the coefficients up to x⁴. One choice is a degree-four polynomial. Another is a fraction with two quadratics. Fix the denominator’s constant at one and the fraction also has five free coefficients.',
            'Prenons l’exponentielle, courbe de croissance familière. Gardons les coefficients jusqu’à x⁴. On peut former un polynôme de degré quatre ou un quotient de deux polynômes de degré deux. Si le dénominateur commence par un, la fraction a aussi cinq coefficients libres.',
            '成長を表す指数関数で x⁴ までの係数を残します。4 次多項式でも、二つの 2 次式の比でも近似できます。分母の定数項を 1 に固定すると、分数の自由な係数も五つです。',
          ),
          formula: 'e^x=1+x+\\frac{x^2}2+\\frac{x^3}6+\\frac{x^4}{24}+\\cdots',
        },
        {
          heading: t('Cancel two high powers', 'Annuler deux puissances élevées', '高い次数を二つ消す'),
          body: t(
            'Multiply the series by 1 − x/2 + x²/12. The coefficients of x³ and x⁴ both vanish. What remains through degree four is the numerator. This is how the Padé approximation of degrees two and two matches five terms.',
            'Multiplions la série par 1 − x/2 + x²/12. Les coefficients de x³ et x⁴ s’annulent. Ce qui reste jusqu’au degré quatre est le numérateur. L’approximation de Padé de degrés deux et deux retrouve ainsi cinq termes.',
            '級数に 1 − x/2 + x²/12 を掛けると x³ と x⁴ の係数が両方 0 になります。4 次までに残るものが分子です。これが分子と分母がともに 2 次のパデ近似で 5 項を合わせる仕組みです。',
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
          formula: '[x^5]R=\\frac1{144}\\ne\\frac1{120}',
        },
      ],
    },
  ],
} satisfies Course

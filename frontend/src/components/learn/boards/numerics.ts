import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'numerics',
  title: t('Numerical methods', 'Calcul numérique', '数値計算'),
  subtitle: t(
    'How does a calculator find a number with endlessly many digits?',
    'Comment trouver un nombre dont les décimales n’en finissent pas ?',
    '無限に続く数を電卓はどう求めるのでしょうか。',
  ),
  lessons: [
    {
      id: 'bracket',
      title: t('Trap a square root', 'Encadrer une racine', '平方根を挟む'),
      references: ['Sqrt', 'N'],
      expression: 'N[Sqrt[2],35]',
      steps: [
        {
          heading: t('Two tiles, one square', 'Deux carreaux, un carré', 'タイル 2 枚分の正方形'),
          body: t(
            'We want one square with the same area as two unit tiles. A side of one covers only one tile. A side of two would cover four. Somewhere between them is the length we call the square root of two.',
            'Cherchons un carré de même aire que deux carreaux unités. Un côté de un couvre un carreau. Un côté de deux en couvre quatre. Entre les deux se trouve la racine carrée de deux.',
            '面積 1 のタイル 2 枚分を一つの正方形にします。一辺 1 なら面積 1、一辺 2 なら 4。その間にある求めたい長さが 2 の平方根です。',
          ),
          formula: '1<\\sqrt2<2',
        },
        {
          heading: t('Try the midpoint', 'Essayer le milieu', '中点を試す'),
          body: t(
            'A side of 1.5 produces an area of 2.25. Too much. A larger positive side would only increase the area. We can discard the entire upper half of the interval.',
            'Un côté de 1,5 donne une aire de 2,25. C’est trop. Un côté plus grand donnerait encore plus. On élimine toute la moitié supérieure de l’intervalle.',
            '一辺 1.5 では面積 2.25 で大きすぎます。正の長さを増やすと面積はさらに大きくなるので、区間の上半分をすべて除けます。',
          ),
          formula: '1<\\sqrt2<1.5',
        },
        {
          heading: t('Keep the other half this time', 'Garder cette fois l’autre moitié', '今度は反対側を残す'),
          body: t(
            'Halfway between 1 and 1.5 we find 1.25. Its square is only 1.5625. Now the lower half goes. Each decision uses multiplication alone.',
            'À mi-chemin de 1 à 1,5 on trouve 1,25. Son carré vaut seulement 1,5625. Éliminons cette fois la moitié inférieure. Une multiplication suffit pour décider.',
            '1 と 1.5 の中点は 1.25。二乗しても 1.5625 です。今度は下半分を除きます。掛け算だけで判断できます。',
          ),
          formula: '1.25<\\sqrt2<1.5',
        },
      ],
    },
    {
      id: 'bisection',
      title: t('How many digits can we trust?', 'Quelle précision garantie ?', 'どこまで正確？'),
      references: ['Power', 'Abs'],
      expression: '{1/2^10,Abs[1414/1000-Sqrt[2]]}',
      steps: [
        {
          heading: t('Above and below', 'Au-dessus et en dessous', '上と下'),
          body: t(
            'Our last two sides, 1.25 and 1.5, gave areas on opposite sides of two. Mark that difference with a sign. Plot the surplus area, x squared minus two. The curve is below zero when the square is too small, above when too large. It is continuous, so opposite signs at the ends guarantee a crossing.',
            'Pour nos deux derniers côtés, 1,25 et 1,5, les aires encadrent 2. Donnons un signe à l’écart. Traçons l’excès d’aire, x au carré moins deux. La courbe passe sous zéro quand le carré est trop petit et au-dessus quand il est trop grand. Sa continuité garantit un passage par zéro entre deux signes opposés.',
            '直前の辺の長さ 1.25 と 1.5 で、面積は 2 を挟みました。差の符号に注目します。面積から 2 を引いた差を描きます。正方形が小さければ 0 より下、大きければ上。連続な曲線なので、両端の符号が違えば途中で 0 を通ります。',
          ),
          formula: 'f(x)=x^2-2',
        },
        {
          heading: t('Nest the intervals', 'Emboîter les intervalles', '区間を重ねる'),
          body: t(
            'Repeat the same test. Lay each surviving interval below its parent. The crossing stays inside every strip while each strip is half as wide. This is bisection.',
            'Répétons le test. Plaçons chaque intervalle gardé sous le précédent. Tous contiennent la solution et leur largeur diminue de moitié. C’est la dichotomie.',
            '同じ判定を繰り返し、残った区間を一つ前の下に並べます。交点を含んだまま幅は半分ずつになります。これが二分法です。',
          ),
          note: t(
            'The starting interval from 1 to 2 has width 1. After n cuts its width wₙ is 1 divided by 2, n times.',
            'L’intervalle de 1 à 2 a une largeur de 1. Après n coupes, sa largeur wₙ s’obtient en divisant 1 par 2 à n reprises.',
            '1 から 2 までの区間の幅は 1 です。n 回切ったあとの幅 wₙ は、1 を 2 で n 回割った数です。',
          ),
          formula: 'w_n=2^{-n}',
        },
        {
          heading: t('A bound before we start', 'Une borne avant de calculer', '計算前に誤差を知る'),
          body: t(
            'After ten cuts the width is less than one thousandth. Pick the midpoint of this interval. Its error can be at most half the width, even without knowing the exact root.',
            'Après dix coupes, la largeur est inférieure à un millième. Prenons le milieu de cet intervalle. Son erreur ne dépasse pas la demi-largeur, même sans connaître la racine exacte.',
            '10 回切れば幅は 0.001 未満です。この区間の中点を選ぶと、正確な解を知らなくても誤差は幅の半分以下だと分かります。',
          ),
        },
      ],
    },
    {
      id: 'newton',
      title: t('Let a tangent take a shortcut', 'Le raccourci de la tangente', '接線で近道する'),
      references: ['D', 'N'],
      expression: '{D[x^2-2,x],N[577/408,15]}',
      steps: [
        {
          heading: t('Use the slope', 'Utiliser la pente', '傾きを使う'),
          body: t(
            'Bisection only asked which side of zero we were on. A tangent also tells us how fast the surplus changes. Go back to x = 2. The surplus is two and the local slope is four. A straight path with that slope must go left by half a unit to fall by two. Its crossing predicts 1.5.',
            'La dichotomie utilisait le signe de l’écart. Une tangente indique aussi la vitesse à laquelle cet écart change. Revenons à x = 2. L’excès vaut deux et la pente locale quatre. Sur la tangente, pour descendre de deux, on revient d’une demi-unité vers la gauche. Elle prédit 1,5.',
            '二分法では差の符号を使いました。接線を使うと差がどれだけの速さで変わるかも分かります。x = 2 に戻ります。差は 2、傾きは 4。この傾きの直線で 2 下がるには左へ 0.5 進みます。接線の交点は 1.5 です。',
          ),
          formula: '2-\\frac24=1.5',
        },
        {
          heading: t('Draw a fresh tangent', 'Changer de tangente', '接線を引き直す'),
          body: t(
            'At 1.5 the curve is already close to zero. Its slope is three. Divide the remaining surplus by this slope and step left again. This is Newton’s method.',
            'En 1,5 la courbe est déjà proche de zéro. Sa pente vaut trois. Divisez l’excès restant par cette pente et repartez à gauche. C’est la méthode de Newton.',
            '1.5 では曲線はもう 0 の近くで、傾きは 3。残った差をこの傾きで割り、もう一度左へ進みます。これがニュートン法です。',
          ),
          note: t(
            'For x² − 2 the slope is 2x, written f′(x). Here the surplus is 1.5² − 2 = 0.25, so the next guess is 1.5 − 0.25/3 ≈ 1.4167.',
            'Pour x² − 2, la pente notée f′(x) vaut 2x. Ici l’excès vaut 1,5² − 2 = 0,25. Le prochain essai est donc 1,5 − 0,25/3 ≈ 1,4167.',
            'x² − 2 の傾き f′(x) は 2x です。今の超過分は 1.5² − 2 = 0.25 なので、次の予想は 1.5 − 0.25/3 ≈ 1.4167 です。',
          ),
          formula: "x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}",
        },
        {
          heading: t('Why accuracy accelerates', 'Pourquoi la précision s’accélère', '正しい桁が急に増える理由'),
          body: t(
            'Substitute our quadratic into Newton’s rule and subtract the true root r. The new error contains the old error squared. Near this root the number of accurate digits roughly doubles. A flat tangent elsewhere could fail completely, so keeping a bracket is valuable.',
            'Appliquons la règle à notre carré et soustrayons la racine r. La nouvelle erreur contient l’ancienne au carré. Près de cette racine, le nombre de chiffres fiables double environ. Ailleurs, une tangente horizontale peut bloquer le calcul. L’encadrement reste utile.',
            'この二次式を代入して真の根 r を引くと、前の誤差の二乗が現れます。根の近くでは正確な桁数がほぼ倍になります。別の場所で接線が水平だと進めないこともあり、区間で挟む方法も大切です。',
          ),
          note: t(
            'Use r² = 2. The next guess is (xₙ² + 2)/(2xₙ). Subtracting r leaves xₙ² − 2rxₙ + r² in the numerator, a perfect square.',
            'On utilise r² = 2. La nouvelle estimation vaut (xₙ² + 2)/(2xₙ). En retirant r, il reste au numérateur xₙ² − 2rxₙ + r², un carré parfait.',
            'r² = 2 を使います。次の予想は (xₙ² + 2)/(2xₙ) で、r を引くと分子は xₙ² − 2rxₙ + r² となり、(xₙ − r)² にまとまります。',
          ),
          formula: 'x_{n+1}-r=\\frac{(x_n-r)^2}{2x_n}',
        },
      ],
    },
  ],
} satisfies Course

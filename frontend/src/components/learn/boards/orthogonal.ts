import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'orthogonal',
  title: t('Orthogonal polynomials', 'Polynômes orthogonaux', '直交多項式'),
  subtitle: t(
    'How can a curve split into pieces that never interfere with one another?',
    'Comment décomposer une courbe en morceaux indépendants les uns des autres ?',
    '互いに影響しない部品に曲線を分けられるでしょうか。',
  ),
  lessons: [
    {
      id: 'balance',
      title: t('Balance the signed areas', 'Équilibrer les aires signées', '符号をつけて面積を比べる'),
      references: ['RealFunction', 'SimpsonIntegral'],
      expression: '{RealFunction["legendre",{2,1/2}],SimpsonIntegral[(3*x^2-1)/2,{x,-1,1}]}',
      steps: [
        {
          heading: t('A level and a tilt', 'Un niveau et une pente', '水平と傾き'),
          body: t(
            'Imagine measuring a road from position −1 to 1. Two simple adjustments change its profile. A constant lifts every point. A tilt lowers one side as much as it raises the other, leaving average height alone.',
            'Mesurons une route entre −1 et 1. Deux réglages simples changent son profil. Une constante relève tous les points. Une inclinaison abaisse un côté autant qu’elle relève l’autre, sans toucher à la hauteur moyenne.',
            '−1 から 1 までの道路を測ります。一定の高さを足すと全体が上がります。傾きをつけると片側を下げた分だけ反対側が上がり、平均の高さは変わりません。',
          ),
          formula: 'P_0(x)=1,\\qquad P_1(x)=x',
        },
        {
          heading: t('Add a bend', 'Ajouter une courbure', '曲がりを加える'),
          body: t(
            'A bowl shaped like x squared raises both ends and changes the mean. Its average height over the interval is one third. Lower the bowl by that much. The two outer patches together now balance the central dip.',
            'Le profil x au carré relève les deux bouts et modifie la moyenne. Sa hauteur moyenne vaut un tiers. Abaissons-le d’autant. Les deux zones extérieures compensent maintenant le creux central.',
            'x の 2 乗の形では両端が上がり、平均も変わります。区間での平均は 3 分の 1。その分だけ下げれば、外側二つの面積と中央のくぼみが釣り合います。',
          ),
          formula: '\\frac12\\int_{-1}^1x^2\\,dx=\\frac13',
          note: t(
            'Average height is the signed area divided by the width, here two. A dip below zero contributes negative area.',
            'La hauteur moyenne est l’aire signée divisée par la largeur, ici deux. Un creux sous zéro apporte une aire négative.',
            '平均の高さは符号付き面積を幅で割ったもの。ここでは幅は 2 です。0 より下のくぼみは負の面積として数えます。',
          ),
        },
        {
          heading: t('Test for interference', 'Vérifier l’indépendance', '干渉を調べる'),
          body: t(
            'Scale the balanced bowl to equal one at the right end. This is the second Legendre polynomial. Multiply it by the tilt and the left half cancels the right. When the integral of a product is zero we call the two profiles orthogonal.',
            'Ajustons le bol pour avoir un à droite. C’est le deuxième polynôme de Legendre. Multiplions-le par la pente et les deux moitiés s’annulent. Si l’intégrale du produit est nulle, les profils sont orthogonaux.',
            '右端が 1 になるように倍率を調整したものが 2 次のルジャンドル多項式です。傾きの x を掛けると左右が打ち消し合います。積の積分が 0 になるとき、二つの形は直交するといいます。',
          ),
          formula: 'P_2=\\frac{3x^2-1}{2},\\quad\\int_{-1}^1xP_2(x)\\,dx=0',
          note: t(
            'This makes the two adjustments independent. Adding more bowl changes neither the average height nor the amount of tilt.',
            'Les deux réglages deviennent indépendants. Renforcer la cuvette ne change ni la hauteur moyenne ni l’inclinaison globale.',
            '二つの調整は独立です。くぼみを深くしても平均の高さや全体の傾きは変わりません。',
          ),
        },
      ],
    },
    {
      id: 'projection',
      title: t('Recover the hidden tilt', 'Retrouver la pente cachée', '隠れた傾きを取り出す'),
      references: ['GaussIntegral'],
      expression: '{GaussIntegral[x^4,{x,-1,1}],GaussIntegral[x^2,{x,-1,1}],(2/5)/(2/3)}',
      steps: [
        {
          heading: t('A curve with a straight part', 'Une droite dans une courbe', '曲線に含まれる直線'),
          body: t(
            'Use this cancellation to measure how much tilt hides in the bend x³. Fit a line ax through zero. At each position the vertical gap is x³ − ax. Square it so gaps above and below the line both count. Which slope a makes the total smallest?',
            'Utilisons cette compensation pour mesurer la pente cachée dans la courbe x³. Ajustons une droite ax passant par zéro. À chaque position l’écart vertical vaut x³ − ax. Son carré compte les écarts des deux côtés. Quelle pente a minimise leur somme continue ?',
            '打ち消し合いを利用して曲線 x³ に隠れた傾きを測ります。原点を通る直線 ax との縦のずれは x³ − ax。上下どちらも数えるため 2 乗します。合計が最小になる傾き a はいくつでしょう。',
          ),
          formula: 'E(a)=\\int_{-1}^1(x^3-ax)^2\\,dx',
        },
        {
          heading: t('Turn the dial to balance', 'Régler la pente', '釣り合う傾きにする'),
          body: t(
            'Call the gap the residual. Increasing the slope by a tiny amount raises the line at x by that amount times x. If the integral of residual times x were positive, a steeper line would help. If negative, a flatter one would help. At the best fit it is zero. This way of extracting a component is called projection.',
            'Appelons l’écart résidu. Une petite hausse de la pente relève la droite en x de cette hausse multipliée par x. Si l’intégrale du résidu multiplié par x était positive, il faudrait accentuer la pente. Si elle était négative, il faudrait l’adoucir. Au meilleur ajustement elle est nulle. Cette extraction d’une composante est une projection.',
            'ずれを残差と呼びます。傾きを少し増やすと、位置 x の高さは増加分に x を掛けただけ変わります。残差に x を掛けた積分が正なら傾きを増やし、負なら減らせば改善できます。最適なときは 0。このように成分を取り出すのが射影です。',
          ),
          formula: 'a=\\frac{\\int_{-1}^1x^4dx}{\\int_{-1}^1x^2dx}=\\frac35',
        },
        {
          heading: t('Read the remainder', 'Lire le résidu', '残りを読む'),
          body: t(
            'Subtract that line. What remains is two fifths of the third Legendre polynomial. Its product with x has balanced area. Changing the slope again can only add the square of the change times the integral of x squared.',
            'Enlevons cette droite. Il reste deux cinquièmes du troisième polynôme de Legendre. Son produit par x a une aire signée nulle. Modifier la pente ajoute le carré du changement multiplié par l’intégrale de x au carré.',
            '直線を引くと 3 次のルジャンドル多項式の 5 分の 2 が残ります。x との積の面積は釣り合っています。ここから傾きを変えると、変化量の 2 乗に x の 2 乗の積分を掛けた分だけ誤差が増えます。',
          ),
          formula: 'x^3=\\frac35P_1(x)+\\frac25P_3(x)',
        },
      ],
    },
    {
      id: 'minimax',
      title: t('Limit the worst miss', 'Limiter le pire écart', '最大のずれを抑える'),
      references: ['RealFunction'],
      expression: '{RealFunction["chebyshev_t",{3,1/2}],RealFunction["legendre",{3,1/2}]}',
      steps: [
        {
          heading: t('A different purpose', 'Un autre objectif', '目的を変える'),
          body: t(
            'A line of slope 3/5 best fits x³ on [−1, 1] when we add squared gaps. Suppose a machine must stay within tolerance at every point. Now only the worst gap matters. The line misses by 0.4 at both ends. Making it steeper reduces that miss while increasing one inside.',
            'Sur [−1, 1] la droite de pente 3/5 approche le mieux x³ pour les carrés des écarts. Si une machine doit respecter une tolérance en tout point, seul le plus grand écart compte. Aux deux bouts il vaut 0,4. Accentuer la pente le réduit mais agrandit un écart intérieur.',
            '[−1, 1] で x³ とのずれの平方を合計するなら傾き 3/5 の直線が最適です。機械がどの位置でも許容範囲に収まる必要があれば、最大のずれが問題です。両端のずれは 0.4。傾きを増すと端のずれは減りますが内側のずれが増えます。',
          ),
        },
        {
          heading: t('Equal ripples', 'Des oscillations égales', '山と谷の高さをそろえる'),
          body: t(
            'Choose slope 3/4. The residual now reaches ±1/4 in alternation at four points. Four times that residual is the Chebyshev polynomial T₃. Putting x = cos θ turns it into cos 3θ, so it cannot escape the band.',
            'Prenons une pente de 3/4. Le résidu atteint ±1/4 en alternance en quatre points. Son quadruple est le polynôme de Tchebychev T₃. Poser x = cos θ donne cos 3θ, ce qui le maintient dans la bande.',
            '傾きを 3/4 にすると残差は 4 点で交互に ±1/4 に達します。残差の 4 倍がチェビシェフ多項式 T₃ です。x = cos θ とすると cos 3θ になるので帯から出られません。',
          ),
          formula: 'x^3-\\frac34x=\\frac14T_3(x)',
          note: t(
            'Check x = −1, −1/2, 1/2, 1. The four signed gaps are −1/4, +1/4, −1/4, +1/4.',
            'Prenons x = −1, −1/2, 1/2, 1. Les quatre écarts signés sont −1/4, +1/4, −1/4, +1/4.',
            'x = −1、−1/2、1/2、1 と順に入れると符号付きのずれは −1/4、+1/4、−1/4、+1/4 です。',
          ),
        },
        {
          heading: t('Why nobody beats the band', 'Pourquoi la bande est optimale', 'これより狭くできない理由'),
          body: t(
            'A better quadratic approximation would have to lower each positive peak and lift each negative trough. Its difference from our line would therefore change sign three times. A nonzero quadratic has at most two zeros. Even allowing a quadratic cannot improve the worst error.',
            'Une meilleure approximation quadratique devrait réduire chaque sommet positif et relever chaque creux négatif. Sa différence avec notre droite changerait trois fois de signe. Un polynôme non nul de degré au plus deux n’a que deux zéros au plus. Le pire écart est donc optimal.',
            'もっと良い 2 次以下の式があれば、正の山をすべて下げ負の谷をすべて上げる必要があります。その式と直線の差は 3 回符号が変わります。0 でない 2 次以下の多項式の零点は高々二つ。2 次まで許しても最大のずれは改善できません。',
          ),
          formula: '\\min_{\\deg p\\le2}\\max_{-1\\le x\\le1}\\vert x^3-p(x)\\vert=\\frac14',
        },
      ],
    },
  ],
} satisfies Course

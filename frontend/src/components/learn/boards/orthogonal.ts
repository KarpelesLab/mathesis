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
        },
        {
          heading: t('Test for interference', 'Vérifier l’indépendance', '干渉を調べる'),
          body: t(
            'Scale the balanced bowl to equal one at the right end. This is the second Legendre polynomial. Multiply it by the tilt and the left half cancels the right. When the integral of a product is zero we call the two profiles orthogonal.',
            'Ajustons le bol pour avoir un à droite. C’est le deuxième polynôme de Legendre. Multiplions-le par la pente et les deux moitiés s’annulent. Si l’intégrale du produit est nulle, les profils sont orthogonaux.',
            '右端が 1 になるように倍率を調整したものが 2 次のルジャンドル多項式です。傾きの x を掛けると左右が打ち消し合います。積の積分が 0 になるとき、二つの形は直交するといいます。',
          ),
          formula: 'P_2=\\frac{3x^2-1}{2},\\quad\\int_{-1}^1xP_2(x)\\,dx=0',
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
            'Try to match the S-shaped profile x cubed with a line through zero. The curve is flat at the middle and steep at the ends. Which slope makes the total squared vertical error smallest?',
            'Approchons le profil en S de x au cube par une droite passant par zéro. Le milieu est plat, les bords sont raides. Quelle pente minimise l’intégrale des écarts verticaux au carré ?',
            'S 字型の x の 3 乗に、原点を通る直線を合わせます。中央は平らで端は急です。縦のずれの 2 乗を積分した値が最も小さいのはどの傾きでしょうか。',
          ),
          formula: 'E(a)=\\int_{-1}^1(x^3-ax)^2\\,dx',
        },
        {
          heading: t('Turn the dial to balance', 'Régler la pente', '釣り合う傾きにする'),
          body: t(
            'Changing the slope a slightly changes the error at each point in proportion to x. At the minimum the residual times x must integrate to zero. Solve for a by dividing two integrals. This operation is a projection.',
            'Une petite variation de la pente a modifie l’écart en proportion de x. Au minimum, le résidu multiplié par x doit avoir une intégrale nulle. Deux intégrales donnent a par division. Cette opération est une projection.',
            '傾き a を少し変えると各点のずれは x に比例して変わります。最小のときは残差に x を掛けて積分すると 0。二つの積分の比で傾きが決まります。これが射影です。',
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
            'Suppose a machine must stay within tolerance everywhere. The largest absolute error now matters most. The least-squares line misses by 0.4 at each endpoint. Tilting it more reduces that miss but enlarges the interior one.',
            'Une machine doit respecter une tolérance partout. C’est le plus grand écart absolu qui compte. La droite des moindres carrés manque de 0,4 aux extrémités. Augmenter sa pente réduit cet écart mais agrandit celui de l’intérieur.',
            'どの位置でも許容範囲に収める機械なら、ずれの絶対値の最大が重要です。最小二乗の直線は両端で 0.4 ずれます。傾きを増やすと端のずれは減り、内側のずれは増えます。',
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

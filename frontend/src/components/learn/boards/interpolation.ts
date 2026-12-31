import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'interpolation',
  title: t('Between the measurements', 'Entre deux mesures', '測定点の間を読む'),
  subtitle: t(
    'Fill a missing reading, keep a flat section flat and move the sample points to tame a wobbling curve.',
    'Retrouvez une mesure, conservez un palier et déplacez les points pour calmer les oscillations d’une courbe.',
    '欠けた測定値を補い、水平な区間を守り、測定位置の工夫で曲線の振れを抑えます。',
  ),
  lessons: [
    {
      id: 'weights',
      title: t('Fill a missing frame', 'Retrouver une image manquante', '抜けたコマを補う'),
      references: ['Dot', 'Expand'],
      expression: '{Dot[{{3/8,3/4,-1/8}},{{0},{3},{4}}],Expand[t*(4-t)]}',
      steps: [
        {
          heading: t('A moving light', 'Une lumière en mouvement', '動く光'),
          body: t(
            'A light rises from height zero to three after one second and four after two. Where was it halfway through the first second? A straight line between the first two measurements predicts 1.5. This assumes steady motion.',
            'Une lumière monte de zéro à trois en une seconde puis à quatre en deux secondes. À quelle hauteur était-elle après une demi-seconde ? La droite entre les deux premières mesures donne 1,5 en supposant une vitesse constante.',
            '光は高さ 0 から 1 秒後に 3、2 秒後に 4 に上がります。最初の 0.5 秒ではどこでしょう。初めの 2 点を直線で結ぶと高さは 1.5。速さを一定とした予測です。',
          ),
          formula: '\\frac{0+3}{2}=1.5',
        },
        {
          heading: t('Let the third point matter', 'Faire intervenir le troisième point', '3 点目も使う'),
          body: t(
            'The second rise is smaller. Try a curve whose speed drops steadily. A parabola passes through all three measurements and puts the missing frame at 1.75. Both estimates respect the observations used. The assumed motion matters.',
            'La deuxième montée est moindre. Essayons une vitesse qui diminue régulièrement. Une parabole passe par les trois mesures et place l’image manquante à 1,75. Chaque estimation respecte les mesures utilisées. Le choix du mouvement compte.',
            '次の 1 秒は上昇が小さいので、速さが一定の割合で下がると仮定します。3 点を通る放物線なら 0.5 秒で 1.75 です。どちらも使った測定値とは一致しますが、仮定で答えが変わります。',
          ),
          formula: 'h(t)=t(4-t)',
        },
        {
          heading: t('Read the weights', 'Lire les poids', '重みを読む'),
          body: t(
            'At this time, mix the three heights with weights 3/8, 3/4 and −1/8. They sum to one. The last point pulls the curve down if we raise that measurement while keeping the others fixed. Barycentric interpolation computes these weights from distances to the sample times.',
            'Ici les trois hauteurs ont pour poids 3/8, 3/4 et −1/8. Leur somme vaut un. Relever seulement la dernière mesure fait baisser l’estimation. L’interpolation barycentrique calcule ces poids à partir des écarts aux instants mesurés.',
            'この時刻での重みは 3/8、3/4、−1/8 で和は 1 です。最後の測定値だけを上げると推定値は下がります。重心形式の補間では測定時刻までの差からこれらの重みを計算します。',
          ),
          note: t(
            'To isolate the last reading, use a curve that is zero at times 0 and 1 and one at time 2. The curve t(t − 1)/2 does this. At t = ½ it gives −⅛, which explains the negative weight.',
            'Pour isoler la dernière mesure, cherchons une courbe nulle aux instants 0 et 1 et valant un à 2. La courbe t(t − 1)/2 convient. À t = ½ elle donne −⅛, d’où le poids négatif.',
            '最後の測定だけを見るには時刻 0 と 1 で 0、時刻 2 で 1 の曲線を使います。t(t − 1)/2 がその一つです。t = ½ で −⅛ になるので最後の重みが負になります。',
          ),
          formula: '\\frac38(0)+\\frac34(3)-\\frac18(4)=\\frac74',
        },
      ],
    },
    {
      id: 'spline',
      title: t('Respect a pause', 'Respecter un arrêt', '停止区間を守る'),
      references: ['D'],
      expression: '{(3/2)*(3-3/2)/2,D[(3*x-x^3)/2,x]}',
      steps: [
        {
          heading: t('A plateau in the readings', 'Un palier dans les mesures', '測定値が横ばいになる'),
          body: t(
            'A parabola filled a gap between three readings. Can we still trust one when the light pauses? Suppose the heights at seconds 0, 1, 2 and 3 are 0, 1, 1 and 0. A parabola hits all four marks, yet at 1.5 seconds it reaches 9/8, above the known plateau.',
            'Une parabole a comblé un vide entre trois mesures. Peut-on encore lui faire confiance pendant une pause ? Aux secondes 0, 1, 2 et 3 les hauteurs valent 0, 1, 1 et 0. La parabole passe par les quatre points mais atteint 9/8 à 1,5 seconde, au-dessus du palier prévu.',
            '3 個の測定値の隙間は放物線で埋められました。光が止まるときも使えるでしょうか。0、1、2、3 秒で高さが 0、1、1、0 だとします。放物線は全点を通りますが 1.5 秒で 9/8 まで上がり、静止しているはずの高さを超えます。',
          ),
          formula: 'h(t)=t(3-t)/2',
        },
        {
          heading: t('Fit one piece per gap', 'Une courbe par intervalle', '区間ごとに曲線を当てる'),
          body: t(
            'Give each interval its own polynomial of degree at most three. Keep the middle piece flat at one. Choose the rising and falling pieces to reach it with zero slope. The meeting points are called knots. Matching the slopes makes the whole path smooth to the eye.',
            'Donnons à chaque intervalle un polynôme de degré au plus trois. Gardons le morceau du milieu constant à un. Faisons arriver les deux autres avec une pente nulle. Ces points de jonction sont des nœuds. L’accord des pentes donne un tracé sans cassure.',
            '区間ごとに 3 次以下の多項式を使います。真ん中は高さ 1 の水平線にし、上りと下りが傾き 0 でつながるようにします。つなぎ目を節点と呼びます。傾きが合えば見た目にも滑らかです。',
          ),
          formula: 'h(t)=1,\\qquad 1\\le t\\le2',
        },
        {
          heading: t('Choose how the pieces join', 'Choisir le raccord', 'つなぎ方を選ぶ'),
          body: t(
            'On the first second use the cubic below. Its slope reaches zero at one. Reflect the curve for the descent. This is the shape-preserving PCHIP fit for these samples. Matching slopes avoids a kink even though the rate of bending can jump.',
            'Sur la première seconde, prenons le polynôme ci-dessous. Sa pente devient nulle à un. Retournons-le pour la descente. C’est ici le résultat de PCHIP, qui préserve la forme. Les pentes se raccordent, même si la courbure peut sauter.',
            '初めの 1 秒は下の式を使うと、時刻 1 で傾きが 0 になります。下りは左右反転します。これが今回の形状を保つ PCHIP 補間です。傾きはつながりますが、曲がり具合は急に変わることがあります。',
          ),
          note: t(
            'The derivative is 3(1 − t²)/2 on the first second. It stays positive until it reaches zero at t = 1. The light can rise and settle, with no overshoot.',
            'La dérivée vaut 3(1 − t²)/2 pendant la première seconde. Elle reste positive jusqu’à s’annuler en t = 1. La lumière monte puis s’arrête sans dépasser la cible.',
            '最初の 1 秒の導関数は 3(1 − t²)/2。t = 1 で 0 になるまで正なので、光は目標を超えず上昇して止まります。',
          ),
          formula: "h(t)=\\frac{3t-t^3}{2},\\qquad h'(1)=0",
        },
      ],
    },
    {
      id: 'nodes',
      title: t('Choose better samples', 'Mieux placer les mesures', '測定位置を工夫する'),
      references: ['Cos'],
      expression: '{Cos[Pi/8],Cos[2*Pi/8],Cos[3*Pi/8],1/(1+25*(9/10)^2)}',
      steps: [
        {
          heading: t('Equal gaps?', 'Des intervalles égaux ?', '等間隔でよい？'),
          body: t(
            'Separate pieces protected a flat section from an invented peak. If we want one polynomial across a smooth curve, could moving the measurements help? Try nine equally spaced readings from −1 to 1. The gold curve hits them all but dips below zero near the edges. The dotted original stays positive.',
            'Des morceaux séparés ont protégé le palier d’un faux sommet. Si l’on veut un seul polynôme pour une courbe lisse, déplacer les mesures peut-il aider ? Prenons neuf points équidistants de −1 à 1. La courbe dorée les rejoint tous mais devient négative près des bords. L’original en pointillé reste positif.',
            '区間を分ければ平らな部分に余計な山ができませんでした。滑らかな曲線を一つの多項式で表したいときは、測定位置を工夫できるでしょうか。−1 から 1 まで等間隔に 9 点取ると、金色の曲線は全点を通っても端で負になります。点線の元の曲線は常に正です。',
          ),
          formula: 'f(x)=\\frac1{1+25x^2}',
        },
        {
          heading: t('Project a semicircle', 'Projeter un demi-cercle', '半円を投影する'),
          body: t(
            'Space nine marks at equal angles around a semicircle. Drop them straight down to the diameter. They crowd together near the ends. These Chebyshev–Lobatto points include both endpoints and give the curve extra support there.',
            'Plaçons neuf marques à angles égaux sur un demi-cercle et projetons-les sur le diamètre. Elles se resserrent aux extrémités. Ces points de Chebyshev–Lobatto incluent les deux bords et y renforcent l’interpolation.',
            '半円に等角度で 9 点を置き、直径に下ろします。両端で点が密になります。これが両端を含むチェビシェフ・ロバット点で、端で曲線をしっかり支えます。',
          ),
          formula: 'x_k=\\cos(k\\pi/8),\\qquad k=0,\\ldots,8',
        },
        {
          heading: t('Check a hidden point', 'Tester un point caché', '隠した点で確かめる'),
          body: t(
            'Check at 0.9, between sample points. Equal spacing predicts −0.960 and the projected points give 0.064. The true value is about 0.047. Crowding the points near the ends helped here, but gaps remain elsewhere. Test new points before choosing a finer grid.',
            'Vérifions en 0,9, entre les mesures. Les points équidistants donnent −0,960 et les points projetés 0,064. La vraie valeur est proche de 0,047. Resserrer les points près des bords a aidé ici, mais des écarts subsistent ailleurs. Testons de nouveaux points avant de raffiner la grille.',
            '測定点の間にある 0.9 で確かめます。等間隔なら −0.960、投影した点なら 0.064。真の値は約 0.047 です。端に点を集めるとここでは改善しますが、ほかの場所ではまだ差があります。格子を細かくする前に新しい位置で調べます。',
          ),
          formula: 'f(0.9)=4/85',
        },
      ],
    },
  ],
} satisfies Course

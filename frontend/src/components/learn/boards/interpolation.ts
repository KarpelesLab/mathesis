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
            'The light now rises to one, waits there for a second and returns to zero. A single polynomial through the four samples peaks at 9/8. It agrees at every recorded time but invents motion during the pause.',
            'La lumière monte à un, attend une seconde et redescend à zéro. Un polynôme passant par les quatre mesures atteint 9/8. Il respecte tous les relevés mais invente un mouvement pendant la pause.',
            '今度は高さ 1 まで上がり、1 秒止まって 0 に戻ります。4 点を通る一つの多項式は 9/8 まで上がります。測定値には合いますが、停止中にも動いてしまいます。',
          ),
          formula: 'h(t)=t(3-t)/2',
        },
        {
          heading: t('Fit one piece per gap', 'Une courbe par intervalle', '区間ごとに曲線を当てる'),
          body: t(
            'Use a separate cubic on each interval. Set the middle piece to one and let its neighbours level out as they meet it. Such a chain is called a cubic spline. The joins are knots.',
            'Utilisons un polynôme de degré au plus trois par intervalle. Gardons le milieu à un et faisons arriver les voisins à plat. Cette chaîne est une spline cubique et ses raccords sont les nœuds.',
            '各区間に 3 次以下の式を使います。真ん中は 1 のまま、左右はつなぎ目で水平にします。このつながった曲線が 3 次スプラインで、つなぎ目を節点と呼びます。',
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
            'Suppose we can choose where to measure a smooth peak. Use nine evenly spaced points between minus one and one. The gold polynomial goes through every dot. Near the edges it plunges below zero even though the true curve stays positive.',
            'Choisissons où mesurer un pic lisse. Plaçons neuf points régulièrement entre moins un et un. Le polynôme doré passe par tous les points. Près des bords, il devient négatif alors que la courbe réelle reste positive.',
            '滑らかな山を測る場所を決められるとします。−1 から 1 に 9 点を等間隔に置きます。金色の補間多項式は各点を通りますが、元の曲線が正でも端で負になります。',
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
            'Compare both predictions at 0.9, away from the samples. Clustering helps here. Even the improved polynomial misses parts of the peak. Test fresh points before deciding whether a finer grid is needed.',
            'Comparons les deux prédictions en 0,9, hors des mesures. Le resserrement aide ici. Même le meilleur polynôme manque des parties du pic. Testons de nouveaux points pour savoir s’il faut affiner.',
            '測定点以外の 0.9 で両方の予測を比べます。ここでは端を密にすると改善しますが、山の一部にはまだずれがあります。新しい点で確かめ、もっと細かくするかを決めましょう。',
          ),
          formula: 'f(0.9)=4/85',
        },
      ],
    },
  ],
} satisfies Course

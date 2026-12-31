import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'regression',
  title: t('Can we predict delivery time?', 'Prévoir le temps de livraison', '配達時間を予測できる？'),
  subtitle: t(
    'Separate the effect of distance from an extra stop along the way.',
    'Distinguez la distance d’un arrêt supplémentaire en chemin.',
    '走る距離と途中の立ち寄りを分けて考えます。',
  ),
  lessons: [
    {
      id: 'paired',
      title: t('Read two numbers together', 'Lire deux mesures ensemble', '二つの量を組にする'),
      references: ['Covariance', 'SampleCovariance', 'Correlation', 'RunningCovariance'],
      expression:
        '{Covariance[{1,2,3,4},{4,8,8,12}],SampleCovariance[{1,2,3,4},{4,8,8,12}],Correlation[{1,2,3,4},{4,8,8,12}],RunningCovariance[{1,2,3,4},{4,8,8,12}]}',
      steps: [
        {
          heading: t('Four journeys', 'Quatre trajets', '4 回の配達'),
          body: t(
            'Each dot is a ride. Read kilometres across, minutes up. The second and third rides both took eight minutes despite a kilometre of difference.',
            'Chaque point est un trajet. Lisons les kilomètres horizontalement et les minutes verticalement. Un kilomètre sépare les deux trajets de huit minutes.',
            '点一つが配達 1 回です。横が距離、縦が時間。2 回目と 3 回目は距離が 1 km 違っても同じ 8 分でした。',
          ),
          animated: true,
        },
        {
          heading: t('Measure from the middle', 'Mesurer depuis le centre', '中心から測る'),
          body: t(
            'Through the average ride draw a cross. Each dot and the center span a rectangle. A longer ride taking more time gives a positive area score. A short, quick ride does too. Opposing changes would count negatively.',
            'Traçons une croix au trajet moyen. Chaque point et ce centre délimitent un rectangle. Plus long et plus lent donne une aire positive, tout comme plus court et plus rapide. Des écarts opposés compteraient négativement.',
            '平均の位置に十字を引き、各点と中心で長方形を作ります。距離も時間も平均より大きければ面積はプラス。両方が小さくてもプラス。向きが逆ならマイナスにします。',
          ),
          note: t(
            'The cross is at 2.5 km and 8 minutes. For the first trip both differences are negative, so their product is (−1.5) × (−4) = +6. A ride lasting eight minutes has zero vertical difference and contributes zero.',
            'La croix est à 2,5 km et 8 minutes. Pour le premier trajet les deux écarts sont négatifs. Leur produit vaut (−1,5) × (−4) = +6. Un trajet de huit minutes a un écart vertical nul et contribue zéro.',
            '交点は 2.5 km、8 分です。最初の旅では両方の差が負なので、積は (−1.5) × (−4) = +6。8 分の旅なら縦の差が 0 なので寄与も 0 です。',
          ),
        },
        {
          heading: t('Remove the units', 'Éliminer les unités', '単位を取り除く'),
          body: t(
            'Average the signed areas for covariance. Dividing by the two standard deviations gives correlation. Near one means a strong upward linear trend. It cannot explain why the trend exists.',
            'La moyenne des aires signées donne la covariance. En divisant par les deux écarts types, on obtient la corrélation. Proche de un, elle signale une forte tendance linéaire croissante sans en expliquer la cause.',
            '符号付き面積の平均が共分散です。両方の標準偏差で割ると相関係数になります。1 に近ければ強い右上がりの直線傾向がありますが、原因までは分かりません。',
          ),
          formula: 'r=\\frac{(6+0+0+6)/4}{\\sqrt{1.25}\\sqrt{8}}\\approx0.949',
          note: t(
            'SampleCovariance divides by three here. RunningCovariance updates after each pair.',
            'SampleCovariance divise ici par trois. RunningCovariance se met à jour après chaque paire.',
            'SampleCovariance はここでは 3 で割ります。RunningCovariance は毎回の共分散を返します。',
          ),
        },
      ],
    },
    {
      id: 'line',
      title: t('The best straight route', 'La meilleure droite', '予測の直線'),
      references: ['LinearRegression', 'Part'],
      expression: 'LinearRegression[{1,2,3,4},{4,8,8,12}]',
      steps: [
        {
          heading: t('A first prediction', 'Une première prévision', '最初の予測'),
          body: t(
            'The four rides show a strong upward trend. Does using distance really improve a prediction? First ignore distance and guess the mean of eight minutes for every trip. The vertical errors for 4, 8, 8 and 12 minutes have squared lengths totalling 32.',
            'Les quatre trajets montrent une tendance croissante. La distance améliore-t-elle les prévisions ? Commençons sans elle et prévoyons la moyenne de huit minutes partout. Pour les durées de 4, 8, 8 et 12 minutes, les écarts verticaux au carré totalisent 32.',
            '4 回の旅には強い右上がりの傾向があります。距離を使うと予測はどれほど良くなるでしょう。まず距離を使わず全員を平均の 8 分と予測します。実測 4、8、8、12 分との縦の差を二乗して足すと 32 です。',
          ),
          formula: '4^2+0+0+4^2=32',
        },
        {
          heading: t('Tilt the line', 'Incliner la droite', '直線を傾ける'),
          body: t(
            'Rotate about the center. A steeper line helps the outer rides but hurts the middle ones. Watch the error meter fall and rise again.',
            'Tournons autour du centre. Une pente plus forte aide les extrémités mais pénalise le milieu. La jauge des erreurs descend puis remonte.',
            '中心の周りで回転します。急にすると両端の予測は改善しても中央の誤差は増えます。誤差の目盛りが下がってからまた上がります。',
          ),
          note: t(
            'For any fixed slope, moving the line up or down until the errors balance gives the smallest total squared error. That balance places the line through the average point, 2.5 km and 8 minutes.',
            'Pour chaque pente, faisons monter ou descendre la droite jusqu’à équilibrer les erreurs. La somme de leurs carrés est alors minimale et la droite passe par le point moyen, 2,5 km et 8 minutes.',
            '傾きを固定して直線を上下させると、誤差の合計が 0 のときに二乗和が最小になります。そこで直線は平均の点 2.5 km、8 分を通ります。',
          ),
          animated: true,
        },
        {
          heading: t('The balance point', 'Le point d’équilibre', '釣り合う傾き'),
          body: t(
            'Covariance divided by distance variance gives the minimizing slope. Each extra kilometre predicts 2.4 more minutes. Only 3.2 of the original 32 remains, so the line accounts for 90% of the variation here.',
            'La covariance divisée par la variance des distances donne la pente optimale. Chaque kilomètre ajoute 2,4 minutes prévues. Il reste 3,2 sur 32. La droite explique ici 90 % de la variation.',
            '共分散を距離の分散で割ると最適な傾きです。1 km ごとに 2.4 分増える予測。32 のうち 3.2 が残り、この直線で変動の 90% を説明できます。',
          ),
          note: t(
            'The covariance is 3 and the distance variance is 1.25. Their ratio is 2.4. To pass through the average point, the line must start at 8 − 2.4 × 2.5 = 2 minutes.',
            'La covariance vaut 3 et la variance des distances 1,25. Leur rapport vaut 2,4. Pour passer par le point moyen, la droite doit partir de 8 − 2,4 × 2,5 = 2 minutes.',
            '共分散は 3、距離の分散は 1.25。割ると 2.4 です。平均の点を通るようにすると、出発点の予測は 8 − 2.4 × 2.5 = 2 分です。',
          ),
          formula: '\\widehat t=2+2.4x,\\qquad R^2=0.90',
        },
      ],
    },
    {
      id: 'stops',
      title: t('One more piece of information', 'Une information de plus', 'もう一つの情報'),
      references: ['MultipleLinearRegression', 'LinearRegression'],
      expression: 'MultipleLinearRegression[{{1,0},{2,1},{3,0},{4,1}},{4,8,8,12}]',
      steps: [
        {
          heading: t('Color the stops', 'Colorer les arrêts', '立ち寄りを色分け'),
          body: t(
            'The distance-only line predicts 6.8 minutes at 2 km and 11.6 at 4 km. The actual rides took 8 and 12 minutes. What did both slower rides have in common? Each included a pickup. Mark them in gold.',
            'La droite fondée sur la distance prévoit 6,8 minutes à 2 km et 11,6 à 4 km. Les trajets ont duré 8 et 12 minutes. Qu’avaient en commun ces deux retards ? Un arrêt pour prendre un colis. Marquons-les en doré.',
            '距離だけの直線では 2 km で 6.8 分、4 km で 11.6 分と予測します。実際は 8 分と 12 分。どちらも遅れた理由に共通点はあるでしょうか。両方とも集荷に寄った旅です。金色で示しましょう。',
          ),
        },
        {
          heading: t('Compare similar rides', 'Comparer des trajets semblables', '同じ条件で比べる'),
          body: t(
            'Within each color, two more kilometres cost four minutes. Both lines now rise by two minutes per kilometre. The gold line sits two minutes higher.',
            'Dans chaque couleur, deux kilomètres ajoutent quatre minutes. Les deux droites montent de deux minutes par kilomètre. La dorée est deux minutes plus haut.',
            'どちらの色も 2 km 増えると 4 分増えます。1 km あたり 2 分の傾きです。金の線は 2 分上にあります。',
          ),
        },
        {
          heading: t('Put the stop in the equation', 'Ajouter l’arrêt à l’équation', '立ち寄りを式に入れる'),
          body: t(
            'Enter zero for a direct trip and one for a pickup. Multiple regression fits both inputs together. All four dots now fit exactly. Four observations are still too few to promise that precision tomorrow.',
            'Codons un trajet direct par zéro et un retrait par un. La régression multiple ajuste les deux variables ensemble. Les quatre points concordent exactement. Quatre observations ne garantissent pas cette précision demain.',
            '直行は 0、集荷ありは 1 と入力し、重回帰で二つの変数を同時に当てはめます。4 点にぴったり合いますが、明日も同じ精度とは限りません。',
          ),
          formula: '\\widehat t=2+2x+2z,\\quad z\\in\\{0,1\\}',
        },
      ],
    },
  ],
} satisfies Course

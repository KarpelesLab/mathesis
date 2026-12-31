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
            'Always guessing eight minutes ignores distance. The vertical segments are prediction errors. Their squared lengths sum to 32.',
            'Toujours prédire huit minutes ignore la distance. Les segments verticaux sont les erreurs de prédiction. La somme de leurs carrés vaut 32.',
            '常に 8 分と予測すると距離を無視します。縦の線が予測誤差です。二乗の合計は 32 です。',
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
          animated: true,
        },
        {
          heading: t('The balance point', 'Le point d’équilibre', '釣り合う傾き'),
          body: t(
            'Covariance divided by distance variance gives the minimizing slope. Each extra kilometre predicts 2.4 more minutes. Only 3.2 of the original 32 remains, so the line accounts for 90% of the variation here.',
            'La covariance divisée par la variance des distances donne la pente optimale. Chaque kilomètre ajoute 2,4 minutes prévues. Il reste 3,2 sur 32. La droite explique ici 90 % de la variation.',
            '共分散を距離の分散で割ると最適な傾きです。1 km ごとに 2.4 分増える予測。32 のうち 3.2 が残り、この直線で変動の 90% を説明できます。',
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
            'The second and fourth rides included a pickup. Mark them in gold. Both took longer than the single line predicted.',
            'Les deuxième et quatrième trajets comprenaient un retrait. En or, tous deux dépassent la prévision de la droite.',
            '2 回目と 4 回目は集荷に立ち寄りました。金色にすると、両方とも直線の予測より遅いと分かります。',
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

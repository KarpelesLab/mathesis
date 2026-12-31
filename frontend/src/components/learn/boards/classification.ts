import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'classification',
  title: t('Will the scanner read the label?', 'Le lecteur lira-t-il l’étiquette ?', 'ラベルは読み取れる？'),
  subtitle: t(
    'Eight yes-or-no answers draw a curve of probabilities.',
    'Huit réponses par oui ou non dessinent une courbe de probabilités.',
    '8 回の成否から確率の曲線を作ります。',
  ),
  lessons: [
    {
      id: 'trials',
      title: t('Turn yes and no into data', 'Coder les réponses', '成否を数に変える'),
      references: ['Mean', 'LinearRegression'],
      expression: '{Mean[{1,0,0,0}],Mean[{0,1,1,1}],LinearRegression[{0,0,0,0,1,1,1,1},{1,0,0,0,0,1,1,1}]}',
      steps: [
        {
          heading: t('Under a dim lamp', 'Sous une lumière faible', '暗い照明で'),
          body: t(
            'A scanner tries four labels under dim light. It reads one. Give each success a one and each failed scan a zero. The average is the fraction read.',
            'Sous une lumière faible, le lecteur déchiffre une étiquette sur quatre. Codons chaque réussite par un et chaque échec par zéro. La moyenne donne la part lue.',
            '暗い照明では 4 枚のうち 1 枚を読み取れました。成功を 1、失敗を 0 と書くと平均が成功率になります。',
          ),
          formula: '(1+0+0+0)/4=0.25',
          animated: true,
        },
        {
          heading: t('A brighter setting', 'Une lumière plus forte', '明るくすると'),
          body: t(
            'At a brighter setting, three of four new labels scan successfully. Call the dim setting zero and the bright one one. Draw a dot for each observed fraction.',
            'À la lumière plus forte, trois des quatre nouvelles étiquettes passent. Nommons zéro le réglage faible et un le fort. Plaçons un point pour chaque fréquence.',
            '明るくすると別の 4 枚のうち 3 枚成功。暗い設定を 0、明るい設定を 1 として、観測した割合を点で表します。',
          ),
        },
        {
          heading: t('The straight line escapes', 'La droite sort du cadre', '直線は範囲を超える'),
          body: t(
            'Connect the two dots and extend the line. At setting two it predicts 125% success. A useful probability model needs to stay between zero and one for any input.',
            'Relions les points et prolongeons la droite. Au réglage deux, elle prévoit 125 % de réussite. Une probabilité doit rester entre zéro et un pour toute entrée.',
            '2 点を結んで延ばすと設定 2 で成功率は 125%。確率として使うにはどんな入力でも 0 と 1 の間に収まる必要があります。',
          ),
          formula: '0.25+0.50\\times2=1.25',
        },
      ],
    },
    {
      id: 'odds',
      title: t('A scale without endpoints', 'Une échelle sans bornes', '上限も下限もない目盛り'),
      references: ['RealFunction', 'Log'],
      expression: '{RealFunction["logit",{1/4}],RealFunction["logit",{3/4}],RealFunction["sigmoid",{0}]}',
      steps: [
        {
          heading: t('Compare successes to failures', 'Comparer réussites et échecs', '成功と失敗の比'),
          body: t(
            'For each group, divide successes by failures. This ratio is called the odds. One success for three misses gives one third. Three successes for one miss gives three.',
            'Divisons les réussites par les échecs. Ce rapport s’appelle la cote. Une réussite pour trois échecs donne un tiers. Trois réussites pour un échec donnent trois.',
            '成功数を失敗数で割った比をオッズと呼びます。成功 1 に失敗 3 なら 3 分の 1、成功 3 に失敗 1 なら 3 です。',
          ),
          formula: '\\text{odds}=\\frac{p}{1-p}',
        },
        {
          heading: t('Take the logarithm', 'Passer au logarithme', '対数を取る'),
          body: t(
            'Swapping success and failure flips the ratio. Taking a logarithm turns that flip into a sign change. Equally likely outcomes sit at zero on this logit scale.',
            'Échanger réussite et échec inverse la cote. Le logarithme transforme cette inversion en changement de signe. Deux issues équiprobables donnent zéro sur cette échelle logit.',
            '成否を交換すると比が逆になります。対数を取ると符号の反転に変わり、半々なら 0 になります。これがロジットの目盛りです。',
          ),
          formula: '\\log(1/3)=-\\log3',
        },
        {
          heading: t('Bend the line back', 'Revenir aux probabilités', '曲線に戻す'),
          body: t(
            'Draw a straight line through the two log odds. The inverse transformation, called the sigmoid, folds every finite score back into a probability strictly between zero and one.',
            'Relions les deux logarithmes des cotes par une droite. La transformation inverse, la sigmoïde, ramène chaque score fini à une probabilité strictement entre zéro et un.',
            '二つの対数オッズを直線で結びます。逆変換のシグモイド関数は有限の値を必ず 0 より大きく 1 より小さい確率に戻します。',
          ),
          formula: 'p=\\frac{1}{1+e^{-z}}',
          animated: true,
        },
      ],
    },
    {
      id: 'logistic',
      title: t('Fit all eight scans', 'Ajuster les huit lectures', '8 回すべてに当てはめる'),
      references: ['LogisticRegression', 'RealFunction'],
      expression:
        '{LogisticRegression[{{0},{0},{0},{0},{1},{1},{1},{1}},{1,0,0,0,0,1,1,1}],RealFunction["sigmoid",{3*Log[3]}]}',
      steps: [
        {
          heading: t('Score one prediction', 'Évaluer une prévision', '一つの予測の良さ'),
          body: t(
            'For each success the model earns a factor p. For each failure it earns 1−p. At the bright setting we multiply three successes and one failure. A confident mistake makes the product tiny.',
            'Chaque réussite apporte un facteur p, chaque échec un facteur 1−p. Au réglage fort, multiplions trois réussites et un échec. Une erreur confiante rend le produit minuscule.',
            '成功なら p、失敗なら 1−p を掛けます。明るい設定では成功 3 回と失敗 1 回。自信のある予測を外すと積は小さくなります。',
          ),
          formula: 'L(p)=p^3(1-p)',
        },
        {
          heading: t('Find the peak', 'Trouver le sommet', '頂点を探す'),
          body: t(
            'For independent scans logistic regression maximizes the sum of log factors. Here the bright group peaks at 0.75 and the dim one at 0.25. The fitted score rises by about 2.20 per setting.',
            'Pour des lectures indépendantes, la régression logistique maximise la somme des logarithmes. Ici les maxima valent 0,75 et 0,25. Le score ajusté augmente d’environ 2,20 par unité.',
            '独立な試行ならロジスティック回帰では各因子の対数の和を最大化します。明るい方の最大点は 0.75、暗い方は 0.25。設定 1 あたりスコアは約 2.20 上がります。',
          ),
          formula: 'z=-\\log3+2x\\log3',
          animated: true,
        },
        {
          heading: t('Predict outside the sample', 'Prévoir au-delà des essais', '標本の外を予測する'),
          body: t(
            'Setting two now gives about 96.4%. That is a valid probability, but no label was tested there. A reflection from the brighter lamp could change everything. Measure again before trusting the extrapolation.',
            'Au réglage deux, on obtient environ 96,4 %. La probabilité est possible, mais aucun essai ne la confirme. Un reflet pourrait tout changer. Vérifions avant de nous fier à cette extrapolation.',
            '設定 2 の予測は約 96.4%。確率の範囲には収まりましたが、その設定で試していません。光の反射で結果が変わる可能性もあります。外挿を信じる前に測り直しましょう。',
          ),
          formula: 'p(2)=27/28',
        },
      ],
    },
  ],
} satisfies Course

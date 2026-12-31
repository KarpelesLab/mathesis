import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'diagnostics',
  title: t('Does the model fit?', 'Le modèle convient-il ?', 'モデルはデータに合う？'),
  subtitle: t(
    'A packing line promises consistent results. Three checks reveal different kinds of mismatch.',
    'Trois contrôles sur une chaîne d’emballage révèlent des écarts différents.',
    '包装ラインのばらつきを三つの検査で調べます。',
  ),
  lessons: [
    {
      id: 'bins',
      title: t('Count the colors', 'Compter les couleurs', '色を数える'),
      references: ['ChiSquareTest', 'Distribution'],
      expression: '{ChiSquareTest[{12,8,10},{10,10,10}],Distribution["ChiSquared",{2},"SF",0.8]}',
      steps: [
        {
          heading: t('Thirty wrappers', 'Trente emballages', '30 個の包み'),
          body: t(
            'A machine chooses one of three colors independently with equal chances. In thirty packages we expect ten of each. We see twelve, eight and ten.',
            'Une machine choisit indépendamment entre trois couleurs équiprobables. Sur trente emballages on en attend dix de chaque. On en trouve douze, huit et dix.',
            '機械が三色から独立に同じ確率で選びます。30 個なら各色 10 個が期待値です。実際は 12 個、8 個、10 個でした。',
          ),
          animated: true,
        },
        {
          heading: t('Keep both errors', 'Garder les deux écarts', '両方のずれを残す'),
          body: t(
            'Two extra wrappers cancel the two missing ones. Square each difference before adding. Divide each square by its expected count to allow for the scale of ordinary fluctuations.',
            'Les deux emballages en trop compensent les deux manquants. Élevons chaque écart au carré puis divisons par l’effectif attendu pour tenir compte de l’échelle des fluctuations.',
            '余分な 2 個と足りない 2 個は相殺します。各差を二乗してから、通常の変動の大きさに合わせて期待個数で割ります。',
          ),
          formula: '\\chi^2=4/10+4/10+0=0.8',
        },
        {
          heading: t('A common discrepancy', 'Un écart courant', 'よくあるずれ'),
          body: t(
            'Two counts determine the third. The reference chi-square curve has two degrees of freedom. Its area above 0.8 is about 67%. This discrepancy is ordinary under the equal-color model.',
            'Deux effectifs imposent le troisième. La courbe de référence du khi-deux a deux degrés de liberté. L’aire au-delà de 0,8 vaut environ 67 %. Cet écart est courant dans ce modèle.',
            '二つの個数から三つ目が決まるので自由度は 2。カイ二乗分布で 0.8 より右の面積は約 67%。等確率のモデルでよくあるずれです。',
          ),
        },
      ],
    },
    {
      id: 'stairs',
      title: t('Weigh the contents', 'Peser le contenu', '中身を量る'),
      references: ['KolmogorovSmirnovTest', 'NormalCDF'],
      expression: '{NormalCDF[0,1,0],KolmogorovSmirnovTest[{-1,0,0.5,1,3},500,11]}',
      steps: [
        {
          heading: t('An agreed scale', 'Une échelle fixée', '基準を先に決める'),
          body: t(
            'Now check weight. The target and usual spread were fixed before measuring. Record each excess in units of that spread. Five packages give −1, 0, 0.5, 1 and 3.',
            'Pour le poids, la cible et la dispersion habituelle sont fixées à l’avance. Exprimons chaque écart en unités de cette dispersion. Cinq paquets donnent −1, 0, 0,5, 1 et 3.',
            '次は重さです。目標と標準偏差は測定前に決めます。目標からの差を標準偏差を単位に表すと、5 個は −1、0、0.5、1、3 でした。',
          ),
        },
        {
          heading: t('Build a staircase', 'Une courbe en escalier', '階段を作る'),
          body: t(
            'Slide a cutoff from left to right. Every package passed adds one fifth to the fraction at or below the cutoff. The model predicts a smooth rise given by the standard normal CDF.',
            'Déplaçons un seuil vers la droite. Chaque paquet franchi ajoute un cinquième à la proportion cumulée. La fonction de répartition normale standard prévoit une montée lisse.',
            '境目を左から右へ動かします。各点を過ぎるたびに、それ以下の割合が 5 分の 1 ずつ増えます。標準正規分布の累積確率は滑らかな曲線です。',
          ),
          animated: true,
        },
        {
          heading: t('The widest gap', 'Le plus grand écart', '最も広い隙間'),
          body: t(
            'Just before zero, one fifth of the packages have passed. The model is nearly at one half. This largest vertical gap is the Kolmogorov–Smirnov statistic. Simulating 500 samples with seed 11 gives p near 0.66.',
            'Juste avant zéro, un cinquième des paquets est passé. Le modèle est presque à la moitié. Le plus grand écart vertical donne la statistique de Kolmogorov–Smirnov. Avec 500 simulations et la graine 11, p vaut environ 0,66.',
            '0 の直前では 5 分の 1 に対しモデルはほぼ半分。この最大の縦の差がコルモゴロフ・スミルノフ統計量です。シード 11 で 500 回模擬すると p 値は約 0.66 です。',
          ),
          formula: 'D=0.50-0.20=0.30',
        },
      ],
    },
    {
      id: 'edges',
      title: t('Pay attention to the edges', 'Surveiller les extrêmes', '端に注目する'),
      references: ['AndersonDarlingTest', 'NormalSF'],
      expression: '{NormalSF[0,1,3],AndersonDarlingTest[{-1,0,0.5,1,3},500,11]}',
      steps: [
        {
          heading: t('A very heavy package', 'Un paquet très lourd', 'とても重い 1 個'),
          body: t(
            'One package sits three standard deviations above target. Only about 0.135% of model weights would exceed this mark. The largest gap occurred elsewhere.',
            'Un paquet dépasse la cible de trois écarts types. Seulement 0,135 % environ des poids du modèle dépasseraient ce seuil. Le plus grand écart était ailleurs.',
            '目標より標準偏差の 3 倍重いものが一つ。モデルでこれを超える確率は約 0.135% です。最大の隙間は別の場所にありました。',
          ),
        },
        {
          heading: t('Weight the gaps', 'Pondérer les écarts', '差に重みを付ける'),
          body: t(
            'Anderson–Darling adds up squared gaps across the whole probability scale. Dividing by F times one minus F gives more weight near either edge, where F is the model’s cumulative probability.',
            'Anderson–Darling cumule les écarts au carré sur l’échelle des probabilités. Diviser par F fois un moins F renforce les extrémités. F est la probabilité cumulée du modèle.',
            'アンダーソン・ダーリング検定では確率の軸全体で差の二乗を集めます。モデルの累積確率 F を使い F(1−F) で割るので、両端ほど重みが増します。',
          ),
          formula: 'w(F)=1/[F(1-F)]',
        },
        {
          heading: t('Two questions, one sample', 'Deux questions, un échantillon', '同じ標本に二つの問い'),
          body: t(
            'On the same five measurements the second test gives a simulated p near 0.26. Five weights offer limited evidence. Choose a test for the mismatch that matters before looking at the data.',
            'Sur les mêmes mesures, le deuxième test donne p proche de 0,26 par simulation. Cinq poids apportent peu d’information. Choisissons le test selon l’écart important avant de voir les données.',
            '同じ 5 個でも後者の模擬 p 値は約 0.26。5 個から分かることには限りがあります。データを見る前に、どんなずれが重要かに合わせて検定を選びます。',
          ),
        },
      ],
    },
  ],
} satisfies Course

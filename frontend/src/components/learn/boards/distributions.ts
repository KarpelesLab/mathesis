import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'distributions',
  title: t('The normal distribution', 'La loi normale', '正規分布'),
  subtitle: t(
    'How wide should a hole be to fit 95% of the pins a machine makes?',
    'Quel diamètre de trou laissera passer 95 % des goupilles usinées ?',
    '何ミリの穴なら、機械で作るピンの 95% が通るでしょうか。',
  ),
  lessons: [
    {
      id: 'density',
      title: t('From measurements to a bell', 'Des mesures à la cloche', '測定値が描く釣り鐘'),
      references: ['NormalPDF', 'NormalCDF'],
      expression: '{NormalPDF[10,0.1,10],NormalCDF[10,0.1,10.1]-NormalCDF[10,0.1,9.9]}',
      steps: [
        {
          heading: t('Sort a hundred pins', 'Trier cent goupilles', 'ピンを 100 本並べる'),
          body: t(
            'A machine aims for a diameter of 10 mm. Even on a good day the pins differ a little. Give each pin one dot. Stack it above the narrow band of diameters it falls into. The tallest piles gather near the target.',
            'La machine vise un diamètre de 10 mm. Même bien réglée, elle produit des goupilles légèrement différentes. Un point par pièce, empilé au-dessus de la tranche de diamètres qui lui correspond. Les piles les plus hautes se regroupent près de la cible.',
            '直径 10 mm を狙って作っても、ピンの太さには少しずつ違いがあります。1 本を点 1 個で表し、直径の範囲ごとに積み上げます。目標値の近くで山が高くなりました。',
          ),
          animated: true,
        },
        {
          heading: t('Imagine a whole production run', 'Imaginer toute la production', '生産全体を思い描く'),
          body: t(
            'With many more pins we could use narrower bands. For this machine we model the resulting shape with a normal density. Its center μ is 10 mm. Its standard deviation σ, the unit we use to measure spread, is 0.1 mm.',
            'Avec plus de pièces, on pourrait affiner les tranches. Pour cette machine, on modélise la forme obtenue par une densité normale. Son centre μ vaut 10 mm. Son écart type σ, l’unité qui mesure la dispersion, vaut 0,1 mm.',
            '本数が増えれば、もっと細かな幅で分類できます。この機械では山の形を正規分布の密度曲線で近似します。中心の平均 μ は 10 mm、ばらつきを測る単位となる標準偏差 σ は 0.1 mm です。',
          ),
          formula: '\\mu=10,\\quad \\sigma=0.1',
        },
        {
          heading: t('Count by area', 'Compter par l’aire', '面積で数える'),
          body: t(
            'The whole area under the curve counts as one. Cut a window one standard deviation to either side of center. About 68% of the area lies inside. The density can rise above one because a narrow band gets its probability from height times width.',
            'L’aire totale sous la courbe vaut un. Ouvrons une fenêtre d’un écart type de chaque côté du centre. Elle contient environ 68 % de l’aire. La densité peut dépasser un, car la probabilité d’une tranche fine dépend du produit de sa hauteur par sa largeur.',
            '曲線の下の面積全体を 1 とします。中心から左右に標準偏差一つ分ずつ取ると、面積の約 68% が入ります。細い帯の確率は高さと幅の積で近似できるので、密度の高さ自体は 1 を超えてもよいのです。',
          ),
          note: t(
            'NormalPDF gives a height of about 3.99 per millimetre at the centre. A very narrow 0.01 mm band there contains roughly 3.99 × 0.01 ≈ 4% of pins. For wider bands we need the full area.',
            'Au centre, NormalPDF donne une hauteur d’environ 3,99 par millimètre. Une fine bande de 0,01 mm à cet endroit contient environ 3,99 × 0,01 ≈ 4 % des tiges. Pour les bandes plus larges, il faut toute l’aire.',
            '中央の NormalPDF の高さは 1 mm 当たり約 3.99 です。そこに幅 0.01 mm の細い帯を取ると、ピンの割合は約 3.99 × 0.01 ≈ 4%。広い帯では曲線下の面積を求めます。',
          ),
          formula: 'P(9.9\\le X\\le10.1)\\approx 0.683',
        },
      ],
    },
    {
      id: 'quantile',
      title: t('Choose a hole diameter', 'Choisir le diamètre du trou', '穴の直径を決める'),
      references: ['NormalCDF', 'NormalQuantile'],
      expression: '{NormalCDF[10,0.1,10.1],NormalQuantile[10,0.1,0.95]}',
      steps: [
        {
          heading: t('Keep everything to the left', 'Garder tout ce qui est à gauche', '左側をすべて含める'),
          body: t(
            'The band from 9.9 to 10.1 mm contains about 68% of pins. A 10.1 mm hole also accepts every thinner pin to the left. Add that area and about 84% pass. This running total as the opening grows is the cumulative distribution function, or CDF.',
            'La bande de 9,9 à 10,1 mm contient environ 68 % des tiges. Un trou de 10,1 mm laisse aussi passer toutes les tiges plus fines à gauche. Avec cette aire on atteint environ 84 %. Ce cumul selon l’ouverture est la fonction de répartition, ou CDF.',
            '9.9 から 10.1 mm の帯にはピンの約 68% が入ります。穴が 10.1 mm なら左側のもっと細いピンも通るので、合計で約 84% です。開口径に応じたこの累計が累積分布関数、CDF です。',
          ),
          formula: 'F(10.1)=P(X\\le 10.1)\\approx 0.8413',
        },
        {
          heading: t('Measure from the center', 'Mesurer depuis le centre', '中心から測り直す'),
          body: t(
            'Keep the opening still. Relabel the center zero and count in steps of 0.1 mm. The opening is now at +1. The same bell and the same shaded fraction can describe any normal model measured in its own standard deviations.',
            'Gardons l’ouverture fixe. Plaçons zéro au centre et graduons par pas de 0,1 mm. L’ouverture est maintenant à +1. La même cloche et la même proportion conviennent à toute loi normale ainsi centrée et réduite.',
            '穴はそのままにして、中心を 0 と書き、0.1 mm 刻みで目盛りを振り直します。穴の直径は +1。どんな正規分布でも、中心から標準偏差を単位として測れば、同じ山と同じ面積の割合を使えます。',
          ),
          formula: 'Z=\\frac{X-\\mu}{\\sigma}',
        },
        {
          heading: t('Run the question backward', 'Poser la question à l’envers', '問いを逆にする'),
          body: t(
            'Choose the green area first. Slide the cut until it captures 95%. This cut is the 95th percentile, a quantile. It lies about 1.645 standard deviations above the mean. Convert back to millimeters to set the drill.',
            'Fixons d’abord l’aire verte. Déplaçons la coupure jusqu’à couvrir 95 %. Voilà le 95ᵉ centile, un quantile situé à environ 1,645 écart type au-dessus de la moyenne. Revenons aux millimètres pour régler le foret.',
            '今度は先に緑の面積を決めます。95% に達するまで境界線を動かした位置が 95 パーセンタイル、つまり確率 0.95 の分位点です。平均から標準偏差約 1.645 個分だけ上です。ミリに戻して穴の直径を決めましょう。',
          ),
          note: t(
            'One unit on the standardized ruler is 0.1 mm. The extra width is therefore 1.645 × 0.1 = 0.1645 mm above 10 mm.',
            'Sur la règle centrée réduite, une unité représente 0,1 mm. Ajoutons donc 1,645 × 0,1 = 0,1645 mm aux 10 mm de départ.',
            '標準化した目盛りの 1 は 0.1 mm。したがって 10 mm に 1.645 × 0.1 = 0.1645 mm を加えます。',
          ),
          formula: 'F^{-1}(0.95)\\approx 10.1645\\ \\mathrm{mm}',
        },
      ],
    },
    {
      id: 'tails',
      title: t('Measure a rare miss', 'Mesurer un événement rare', 'まれな外れを測る'),
      references: ['NormalSF', 'NormalCDF'],
      expression: '{NormalSF[0,1,1.64485362695147],NormalSF[0,1,9]}',
      steps: [
        {
          heading: t('Look beyond the cut', 'Regarder au-delà du seuil', '境界線の先を見る'),
          body: t(
            'A hole set at the 95th percentile admits 95% of the pins in our normal model. The gold area beyond the cut is the remaining 5%, the pins that are too thick. The survival function SF measures this upper tail directly. For a tail this size, subtracting the CDF from one works too.',
            'Avec un trou au 95ᵉ centile, le modèle normal prévoit que 95 % des tiges passent. L’aire dorée au-delà du seuil représente les 5 % trop épaisses. La fonction de survie SF calcule directement cette queue supérieure. À cette échelle, soustraire la CDF de un fonctionne aussi.',
            '正規分布モデルで 95 パーセンタイルの穴ならピンの 95% が通ります。境界の右の金色の面積は太すぎる残りの 5% です。生存関数 SF はこの右裾の確率を直接求めます。この大きさなら 1 から CDF を引く方法も使えます。',
          ),
          formula: 'S(z)=P(Z>z)=1-F_Z(z)',
        },
        {
          heading: t(
            'When the last digit disappears',
            'Quand le dernier chiffre disparaît',
            '最後の桁が消えるとき',
          ),
          body: t(
            'Move nine standard deviations out. In the model the missing area is smaller than a billionth of a billionth. Round the CDF to 16 decimal places and it becomes exactly one. Subtract it from one and even the first meaningful digit of the tail is gone.',
            'Éloignons-nous de neuf écarts types. Dans le modèle, l’aire manquante est inférieure à un milliardième de milliardième. Arrondie à 16 décimales, la fonction de répartition vaut exactement un. La soustraction fait alors disparaître toute la queue.',
            '中心から標準偏差 9 個分まで離れましょう。モデルでの残りの面積は 10 億分の 1 の、さらに 10 億分の 1 未満です。累積確率を小数第 16 位までに丸めると 1 になり、1 から引けば有効な桁はすべて消えます。',
          ),
          formula: '1-\\mathrm{round}_{16}(F_Z(9))=0',
        },
        {
          heading: t('Magnify the tail itself', 'Agrandir la queue elle-même', '裾そのものを拡大する'),
          body: t(
            'Zoom in just beyond nine. Computing SF directly keeps the small area on its own scale. It survives as 1.13 times ten to the minus nineteen. This is a property of the assumed bell curve. A hundred measurements cannot establish how a real factory behaves that far out.',
            'Agrandissons la région au-delà de neuf. Calculer directement SF conserve la petite aire à sa propre échelle. Elle vaut environ 1,13 fois dix puissance moins dix-neuf. C’est une propriété du modèle. Cent mesures ne permettent pas de vérifier un tel extrême en usine.',
            '9 の右を拡大します。SF を直接計算すると小さな面積をその桁のまま扱えて、約 1.13 × 10⁻¹⁹ という値が残ります。これは仮定した正規分布の性質です。100 本の測定だけでは実際の工場のこの先までの振る舞いは確かめられません。',
          ),
          formula: 'S(9)\\approx 1.12859\\times10^{-19}',
        },
      ],
    },
  ],
} satisfies Course

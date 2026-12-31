import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'confidence',
  title: t('Is the printer slower?', 'L’imprimante ralentit-elle ?', '印刷は遅くなった？'),
  subtitle: t(
    'Five print runs miss a target. How much evidence is that?',
    'Cinq impressions pour juger un délai. Que peut-on en conclure ?',
    '5 回の計測で、どこまで判断できるでしょうか。',
  ),
  lessons: [
    {
      id: 'sample',
      title: t('One short sample', 'Un petit échantillon', '少ない測定値'),
      references: ['Mean', 'SampleStandardDeviation'],
      expression: '{Mean[{8,9,10,11,12}],SampleStandardDeviation[{8,9,10,11,12}]/Sqrt[5]}',
      steps: [
        {
          heading: t('Time five jobs', 'Chronométrer cinq tâches', '5 回の時間を測る'),
          body: t(
            'A printer promises an average of eight seconds per page. Five independent runs of the same page take eight through twelve seconds. Each bar ends when its page emerges.',
            'Une imprimante annonce huit secondes en moyenne par page. Cinq essais indépendants de la même page durent de huit à douze secondes. Chaque barre finit à la sortie de la page.',
            '平均 8 秒で印刷できる機種です。同じページを独立に 5 回印刷すると 8 秒から 12 秒かかりました。棒の先端が印刷完了の時刻です。',
          ),
          animated: true,
        },
        {
          heading: t('An extra two seconds', 'Deux secondes de plus', '平均で 2 秒の差'),
          body: t(
            'The average is ten seconds. Even a perfectly stable process can yield different sample averages. Compare the two-second gap with the noise in an average.',
            'La moyenne vaut dix secondes. Même un processus stable produit des moyennes différentes selon l’échantillon. Comparons ces deux secondes aux fluctuations de la moyenne.',
            '平均は 10 秒。安定した仕組みでも、標本ごとに平均は変わります。この 2 秒の差と平均のばらつきを比べましょう。',
          ),
        },
        {
          heading: t('A ruler for averages', 'Une règle pour les moyennes', '平均を測る物差し'),
          body: t(
            'Individual times have a sample standard deviation of 1.58 seconds. For independent runs the estimated spread of their average is smaller by the square root of five. This is the standard error.',
            'L’écart type estimé des durées vaut 1,58 seconde. Pour des essais indépendants, divisons par la racine de cinq pour estimer la dispersion de la moyenne. C’est l’erreur type.',
            '各回の標本標準偏差は 1.58 秒。独立した 5 回の平均のばらつきはこれを √5 で割って推定します。これが標準誤差です。',
          ),
          formula: 'SE=\\frac{s}{\\sqrt{5}}\\approx0.707\\ \\mathrm{s}',
        },
      ],
    },
    {
      id: 'interval',
      title: t('Build an interval', 'Construire un intervalle', '区間を作る'),
      references: ['ConfidenceInterval', 'Distribution'],
      expression: '{ConfidenceInterval["NormalMean",{8,9,10,11,12},0.95],Distribution["StudentT",{4},"ISF",0.025]}',
      steps: [
        {
          heading: t('Leave room on both sides', 'Une marge de chaque côté', '左右に幅を取る'),
          body: t(
            'Assume the underlying times are approximately normal. We estimated the spread from just five runs. Student’s t distribution allows for that uncertainty. With four degrees of freedom, the middle 95% reaches 2.776 standard errors each way.',
            'Supposons les temps à peu près normaux. La loi t de Student tient compte de la dispersion estimée sur cinq essais seulement. Avec quatre degrés de liberté, les 95 % centraux s’étendent sur 2,776 erreurs types de chaque côté.',
            '時間がおよそ正規分布に従うとします。わずか 5 回からばらつきを推定する不確かさを t 分布で扱います。自由度 4 なら中央 95% は左右に標準誤差の 2.776 倍です。',
          ),
        },
        {
          heading: t('Return to seconds', 'Revenir aux secondes', '秒に戻す'),
          body: t(
            'Move that margin to the time scale. The lower end just clears eight. A small change in a single run could change this conclusion.',
            'Reportons cette marge sur l’échelle du temps. La borne basse dépasse huit de peu. Une petite variation sur un seul essai pourrait changer la conclusion.',
            '時間の目盛りに幅を移すと、下限は 8 秒をわずかに上回ります。1 回の値の小さな違いで結論が変わりそうです。',
          ),
          formula: '10\\pm2.776(0.707)\\approx[8.04,11.96]',
        },
        {
          heading: t('What 95% means', 'Le sens de 95 %', '95% の意味'),
          body: t(
            'Imagine repeating the whole experiment. The true mean stays put while the intervals move. Under the normal model, about 95% of intervals made this way cover that mean in the long run. The diagram shows one possible sequence.',
            'Répétons toute l’expérience en pensée. La vraie moyenne reste fixe, les intervalles bougent. Sous le modèle normal, environ 95 % de ces intervalles couvrent la vraie moyenne à long terme. Le dessin illustre une suite possible.',
            '実験全体を繰り返すと、真の平均は一定でも区間は動きます。正規モデルの下では長期的に約 95% の区間が真の平均を含みます。図は一つの例です。',
          ),
          animated: true,
        },
      ],
    },
    {
      id: 'test',
      title: t('What was the target?', 'Que vaut la cible ?', '比較の基準は？'),
      references: ['TTest', 'WelchTTest'],
      expression: '{TTest[{8,9,10,11,12},8],WelchTTest[{8,9,10,11,12},{6,7,9,10}]}',
      steps: [
        {
          heading: t('A fixed benchmark', 'Une référence fixe', '固定の基準'),
          body: t(
            'Suppose the true mean really is eight. Our observed difference is 2.83 standard errors from zero. The one-sample t test places this on its reference curve.',
            'Supposons la vraie moyenne égale à huit. L’écart observé est à 2,83 erreurs types de zéro. Le test t à un échantillon le place sur sa courbe de référence.',
            '真の平均が 8 秒だと仮定します。観測した差は 0 から標準誤差の 2.83 倍離れています。1 標本 t 検定の曲線に置きます。',
          ),
          formula: 't=(10-8)/0.707\\approx2.83',
        },
        {
          heading: t('Both tails count', 'Les deux extrémités comptent', '両方の裾を足す'),
          body: t(
            'A two-sided test counts deviations at least this extreme in either direction. Under the eight-second model their probability is about 4.74%. This p-value describes possible data under that assumption. It gives no probability for the assumption itself.',
            'Le test bilatéral compte les écarts au moins aussi extrêmes dans les deux sens. Sous le modèle à huit secondes, leur probabilité vaut environ 4,74 %. Cette valeur p concerne les données sous l’hypothèse. Elle ne donne aucune probabilité à l’hypothèse elle-même.',
            '両側検定ではどちらの向きでも同じかそれ以上に離れた結果を数えます。8 秒という仮定の下での確率は約 4.74%。この p 値は仮定の下でのデータに関するもので、仮定自体の確率ではありません。',
          ),
        },
        {
          heading: t('A second printer', 'Une deuxième imprimante', '別のプリンター'),
          body: t(
            'What if eight was the average of four runs on another machine? That estimate also varies. Welch’s test combines both sources of uncertainty. The same gap now gives p about 0.134. Evidence for a difference is weaker.',
            'Et si huit était la moyenne de quatre essais sur une autre machine ? Elle varie aussi. Le test de Welch combine les deux incertitudes. Le même écart donne alors p proche de 0,134. L’indice d’une différence est plus faible.',
            'もし 8 秒が別の機種を 4 回測った平均なら、その値にも誤差があります。ウェルチ検定は両方の不確かさを組み合わせます。同じ差でも p 値は約 0.134 になり、差を示す証拠は弱まります。',
          ),
          formula: 't=\\frac{10-8}{\\sqrt{2.5/5+(10/3)/4}}\\approx1.73',
        },
      ],
    },
  ],
} satisfies Course

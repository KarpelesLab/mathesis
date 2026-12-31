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
          note: t(
            'The five times differ from ten by −2, −1, 0, 1 and 2. The squared differences sum to ten. Dividing by 5 − 1 gives sample variance 2.5. Its square root gives 1.58 seconds.',
            'Les écarts à dix sont −2, −1, 0, 1 et 2. Leurs carrés totalisent dix. En divisant par 5 − 1 on obtient une variance d’échantillon de 2,5. Sa racine carrée donne 1,58 seconde.',
            '10 秒との差は −2、−1、0、1、2。二乗和の 10 を 5 − 1 で割ると不偏分散は 2.5、平方根は約 1.58 秒です。',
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
            'Five independent print runs gave a mean of 10 seconds and a standard error of 0.707 seconds. How wide an interval should we draw around 10? Under a normal model, Student’s t accounts for estimating the spread from the same runs. Its middle 95% extends 2.776 standard errors each way.',
            'Cinq impressions indépendantes donnent une moyenne de 10 secondes et une erreur type de 0,707 seconde. Quelle marge prévoir autour de 10 ? Dans un modèle normal, la loi de Student tient compte de la dispersion estimée sur ces mêmes mesures. Ses 95 % centraux s’étendent de 2,776 erreurs types de chaque côté.',
            '独立な 5 回の印刷で平均は 10 秒、標準誤差は 0.707 秒。10 秒の周りにどれだけ幅を取りましょう。正規モデルで同じ測定からばらつきも推定した影響を t 分布で考慮すると、中央の 95% は左右それぞれ標準誤差の 2.776 倍までです。',
          ),
          note: t(
            'The five differences from the sample mean sum to zero. Four determine the fifth, leaving four degrees of freedom. The notebook finds the upper edge with a tail probability of 0.025, half the excluded 5%.',
            'Les cinq écarts à la moyenne ont une somme nulle. Quatre déterminent le dernier, d’où quatre degrés de liberté. Pour la borne haute le carnet laisse une probabilité de 0,025 à droite, la moitié des 5 % exclus.',
            '平均との差の合計は 0。最初の 4 個から最後が決まるので自由度は 4 です。除いた 5% を左右に半分ずつ分け、ノートでは右裾の確率 0.025 から上限を求めます。',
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
            'The printer’s eight-second promise sits just outside the 95% interval starting at 8.04. How surprising would these five runs be if the true mean were eight? Divide the two-second gap by the standard error of 0.707. The one-sample t test puts this score on the same four-degree reference curve.',
            'La promesse de huit secondes est juste en dehors de l’intervalle à 95 % qui commence à 8,04. Ces cinq mesures seraient-elles surprenantes si la vraie moyenne était huit ? Divisons les deux secondes d’écart par l’erreur type de 0,707. Le test t place ce score sur la même courbe à quatre degrés de liberté.',
            '約束の 8 秒は下限 8.04 秒の 95% 信頼区間をわずかに外れます。真の平均が 8 秒ならこの 5 回の結果はどれほど珍しいでしょう。差の 2 秒を標準誤差 0.707 で割り、1 標本 t 検定で同じ自由度 4 の曲線上に置きます。',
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
          note: t(
            'The other times are 6, 7, 9 and 10 seconds. Their squared deviations total 10, giving variance 10/3. For independent groups the two mean variances add, so the same two-second gap spans fewer standard errors.',
            'Les autres durées sont 6, 7, 9 et 10 secondes. La somme des écarts au carré vaut 10, soit une variance de 10/3. Les variances des deux moyennes indépendantes s’ajoutent. Les deux secondes d’écart représentent alors moins d’erreurs types.',
            'もう一台は 6、7、9、10 秒。平均との差の二乗和は 10 なので不偏分散は 10/3 です。独立な 2 群の平均の分散は足し合わせるので、同じ 2 秒の差でも標準誤差の何倍かは小さくなります。',
          ),
          formula: 't=\\frac{10-8}{\\sqrt{2.5/5+(10/3)/4}}\\approx1.73',
        },
      ],
    },
  ],
} satisfies Course

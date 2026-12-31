import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'arrivals',
  title: t('Waiting for a shooting star', 'Attendre une étoile filante', '流れ星を待つ'),
  subtitle: t(
    'Count streaks in the sky, then turn that count into a waiting time.',
    'Du nombre de traînées dans le ciel au temps d’attente.',
    '空を横切る光の数から、待ち時間を考えます。',
  ),
  lessons: [
    {
      id: 'counts',
      title: t('How many in one minute?', 'Combien en une minute ?', '1 分に何個？'),
      references: ['Distribution', 'DistributionFit'],
      expression:
        '{DistributionFit["Poisson",{1,3,0,2,4}],Distribution["Poisson",{2},"PMF",0],Distribution["Poisson",{2},"PMF",3]}',
      steps: [
        {
          heading: t('Five minutes outdoors', 'Cinq minutes dehors', '夜空を 5 分間眺める'),
          body: t(
            'One streak in the first minute, three in the next, then none. Five equal windows catch ten in total. Our estimate is two per minute.',
            'Une traînée la première minute, trois la suivante, puis aucune. Dix en cinq minutes donnent une estimation de deux par minute.',
            '最初の 1 分に 1 個、次に 3 個、その次は 0 個。5 分間で合計 10 個なので、1 分あたり 2 個と見積もります。',
          ),
          formula: '\\lambda=10/5=2',
          animated: true,
        },
        {
          heading: t('Separate possibilities', 'Des possibilités distinctes', '数えられる結果'),
          body: t(
            'Assume independent arrivals at a steady average rate. The Poisson model assigns a probability to each count. A minute can hold two or three streaks. There is no bar for two and a half.',
            'Supposons des arrivées indépendantes à rythme moyen constant. Le modèle de Poisson donne une probabilité à chaque nombre entier. On peut voir deux ou trois traînées, jamais deux et demie.',
            '一定の平均ペースで独立に現れると仮定します。ポアソン分布は各個数に確率を割り当てます。2 個や 3 個はあっても、2.5 個の棒はありません。',
          ),
          note: t(
            'The rate is an average over many equal windows. It need not be a whole number. The number of streaks in any single window must be whole.',
            'Le taux est une moyenne sur de nombreux intervalles égaux. Il peut être fractionnaire. Le nombre d’étoiles filantes dans un intervalle donné est entier.',
            '率は同じ長さの多くの区間の平均なので、小数でもかまいません。一つの区間で見えた流れ星の数は必ず整数です。',
          ),
        },
        {
          heading: t('An empty minute', 'Une minute vide', '何も見えない 1 分'),
          body: t(
            'Even with two expected, an empty minute has probability about 13.5%. The probability mass function, PMF, gives the height of this single bar.',
            'Même avec deux en moyenne, la probabilité de zéro atteint 13,5 % environ. La fonction de masse, PMF, donne la hauteur de cette barre.',
            '平均 2 個でも、0 個の確率は約 13.5% あります。確率質量関数 PMF が、この 1 本の棒の高さを返します。',
          ),
          formula: 'P(N=0)=e^{-2}',
        },
      ],
    },
    {
      id: 'wait',
      title: t('Start a stopwatch', 'Lancer le chronomètre', '時計を動かす'),
      references: ['Distribution', 'DistributionFit'],
      expression:
        '{DistributionFit["Exponential",{1/4,1/2,3/4}],Distribution["Exponential",{2},"SF",1],Distribution["Exponential",{2},"CDF",1]}',
      steps: [
        {
          heading: t('Two views of one event', 'Deux vues du même événement', '同じ出来事を二通りに見る'),
          body: t(
            'At a steady Poisson rate of two streaks per minute, the zero-count bar has height 0.135. Start a stopwatch instead. Waiting longer than a minute for the next streak describes exactly the same event as seeing none in that minute.',
            'Au taux de Poisson de deux étoiles filantes par minute, la barre du zéro vaut 0,135. Démarrons un chronomètre. Attendre plus d’une minute la prochaine étoile revient exactement à n’en voir aucune pendant cette minute.',
            '毎分平均 2 個のポアソンモデルで、流れ星が 0 個の棒の高さは 0.135 です。今度は時計を動かします。次の流れ星まで 1 分を超えて待つことと、その 1 分に一つも見えないことは同じです。',
          ),
          formula: 'P(T>1)=P(N=0)',
          animated: true,
        },
        {
          heading: t('Stretch the window', 'Allonger la fenêtre', '観測時間を延ばす'),
          body: t(
            'In t minutes the expected count becomes 2t. The probability of zero falls exponentially. This survival function, SF, measures how often we are still waiting.',
            'En t minutes on en attend 2t. La probabilité de zéro décroît exponentiellement. La fonction de survie, SF, mesure la probabilité d’attendre encore.',
            't 分なら平均 2t 個です。0 個の確率は指数関数に沿って下がります。この生存関数 SF は、まだ待っている確率です。',
          ),
          formula: 'P(T>t)=e^{-2t}',
        },
        {
          heading: t('Any instant between ticks', 'Entre deux graduations', '目盛りの間のどの時刻でも'),
          body: t(
            'A wait can last any fraction of a minute. Now probability is area under a density curve. The area to the left of one is the chance of a sighting within one minute. CDF returns that accumulated area.',
            'L’attente peut durer une fraction quelconque de minute. La probabilité devient une aire sous la densité. À gauche de un, elle mesure la chance d’une apparition en une minute. CDF donne cette aire cumulée.',
            '待ち時間は 1 分のどんな端数にもなります。確率は密度曲線の下の面積です。1 より左の面積が 1 分以内に見える確率で、CDF がその累積面積を返します。',
          ),
          note: t(
            'The notebook fits a rate from three waits of ¼, ½ and ¾ minute. Three sightings in a total of 1½ minutes give 3/1.5 = 2 per minute, matching the count model.',
            'Le carnet estime un taux à partir de trois attentes de ¼, ½ et ¾ de minute. Trois observations en 1½ minute donnent 3/1,5 = 2 par minute, comme le modèle de comptage.',
            'ノートは ¼、½、¾ 分の三つの待ち時間から率を求めます。合計 1½ 分で 3 個なので 3/1.5 = 毎分 2 個。個数から求めた値と同じです。',
          ),
          formula: 'P(T\\le1)=1-e^{-2}',
        },
      ],
    },
    {
      id: 'detector',
      title: t('Set the camera', 'Régler la caméra', 'カメラの設定'),
      references: ['Distribution', 'NormalISF', 'NormalSF'],
      expression: '{Distribution["Exponential",{2},"ISF",1/20],NormalISF[0,1,1/100],NormalSF[0,1,2.326347874]}',
      steps: [
        {
          heading: t('A five percent risk', 'Un risque de cinq pour cent', '5% の見逃し'),
          body: t(
            'An empty exposure means the wait exceeds the shutter time. With two streaks per minute on average, one minute still leaves a 13.5% chance of an empty frame. To bring that down to 5%, work backwards from the survival probability. The inverse, ISF, gives about 90 seconds.',
            'Une photo vide signifie que l’attente dépasse la durée de pose. Avec deux étoiles filantes par minute en moyenne, une minute laisse encore 13,5 % de risque. Pour descendre à 5 %, remontons la fonction de survie. Son inverse, ISF, donne environ 90 secondes.',
            '空の写真になるのは待ち時間が露光時間を超えるときです。毎分平均 2 個なら、1 分でも 13.5% は空です。これを 5% に下げるため、生存確率から時間を逆に求めます。逆生存関数 ISF で約 90 秒です。',
          ),
          formula: 'e^{-2t}=0.05\\implies t\\approx1.50\\ \\mathrm{min}',
        },
        {
          heading: t('A different kind of tail', 'Une autre queue de distribution', '別の分布の裾'),
          body: t(
            'The stopwatch tells us how often a streak arrives. The camera still needs to tell a streak from background light. An empty frame still contains sensor noise. Suppose its brightness score follows a normal bell centered on zero with standard deviation one. A high score alone can give a false alarm.',
            'Le chronomètre nous renseigne sur les arrivées. La caméra doit encore distinguer une traînée du fond lumineux. Une image vide contient aussi du bruit. Supposons que son score de luminosité suive une loi normale centrée sur zéro d’écart type un. Un score élevé peut déclencher une fausse alerte.',
            '時計で分かるのは流れ星が来る頻度です。カメラではさらに背景の光と流れ星を見分ける必要があります。何も写らない画像にもセンサーの雑音があります。明るさの指標が平均 0、標準偏差 1 の正規分布に従うと仮定します。雑音だけでも値が大きければ誤検出します。',
          ),
        },
        {
          heading: t('Choose the threshold', 'Choisir le seuil', 'しきい値を選ぶ'),
          body: t(
            'Keep only the brightest 1% of noise scores beyond the threshold. NormalISF gives 2.326. That limits false alarms per empty frame under this model. A fainter real streak could still be missed.',
            'Laissons seulement 1 % des scores de bruit au-dessus du seuil. NormalISF donne 2,326. Cela limite les fausses alertes par image vide selon ce modèle. Une vraie traînée faible peut encore échapper.',
            '雑音だけの値のうち上位 1% が超えるしきい値を NormalISF で求めると 2.326。モデル上、空の画像 1 枚あたりの誤検出を抑えられますが、暗い流れ星を見逃すこともあります。',
          ),
          formula: 'P(Z>2.326)\\approx0.01',
          animated: true,
        },
      ],
    },
  ],
} satisfies Course

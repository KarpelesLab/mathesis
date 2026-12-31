import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'summaries',
  title: t('How long is the queue?', 'Combien de temps dans la file ?', '待ち時間は何分？'),
  subtitle: t(
    'Five wait times tell three different stories about a busy counter.',
    'Cinq attentes racontent trois histoires sur un guichet animé.',
    '窓口での 5 人の待ち時間から、三つの見方を学びます。',
  ),
  lessons: [
    {
      id: 'center',
      title: t('A typical wait', 'Une attente typique', 'いつもの待ち時間'),
      references: ['Mean', 'Median', 'RunningMoments'],
      expression: '{Mean[{9,2,7,4,3}],Median[{9,2,7,4,3}],RunningMoments[{9,2,7,4,3}]}',
      steps: [
        {
          heading: t('Five receipts', 'Cinq tickets', '5 枚のレシート'),
          body: t(
            'Each square is a minute someone spent waiting. The first person waited nine minutes and the next only two. How could one number describe all five visits?',
            'Chaque carré représente une minute d’attente. La première personne a attendu neuf minutes, la suivante seulement deux. Comment résumer les cinq visites par un seul nombre ?',
            '正方形一つが待ち時間の 1 分です。最初の人は 9 分、次の人は 2 分。この 5 回の待ち時間を一つの数でどう表しましょう。',
          ),
          animated: true,
        },
        {
          heading: t('Share the minutes', 'Répartir les minutes', '時間を分け合う'),
          body: t(
            'Pass squares from the taller stacks to the shorter ones until they level out. The total stays at 25. Five minutes each is the mean. RunningMoments gives the mean and variance after each visit.',
            'Transférons des carrés des grandes piles aux petites pour les égaliser. Le total reste de 25. Cinq minutes par personne, c’est la moyenne. RunningMoments donne moyenne et variance après chaque visite.',
            '高い山から低い山に正方形を移して高さをそろえます。合計 25 はそのままで 1 人 5 分。これが平均です。RunningMoments は各回までの平均と分散を返します。',
          ),
          formula: '\\bar x=25/5=5',
        },
        {
          heading: t('Find the middle person', 'Au milieu de la file', '真ん中の人'),
          body: t(
            'Return the minutes and line everyone up from shortest to longest wait. Two people on each side leave four minutes in the middle. That is the median. Even doubling the longest wait leaves this person in the middle.',
            'Restituons les minutes et classons les attentes. Avec deux personnes de chaque côté, celle du milieu a attendu quatre minutes. C’est la médiane. Même si la plus longue attente double, cette personne reste au milieu.',
            '元の時間に戻し、短い順に並べます。両側に 2 人ずついる真ん中の人は 4 分。これが中央値です。最長の待ち時間が倍になっても真ん中の人は変わりません。',
          ),
        },
      ],
    },
    {
      id: 'percentile',
      title: t('Allow time for a delay', 'Prévoir un retard', '遅れを見込む'),
      references: ['Quantile', 'Median'],
      expression: '{Quantile[{9,2,7,4,3},1/2],Quantile[{9,2,7,4,3},3/4],Quantile[{9,2,7,4,3},9/10]}',
      steps: [
        {
          heading: t('Evenly spaced ranks', 'Des rangs régulièrement espacés', '順位を等間隔に'),
          body: t(
            'Place the five ordered receipts along a rail. There are four equal gaps between ranks. Label the first receipt 0% and the last 100%. Halfway along is the median again.',
            'Posons les cinq tickets classés sur un rail. Quatre intervalles égaux séparent les rangs. Marquons le premier à 0 % et le dernier à 100 %. À mi-chemin, retrouvons la médiane.',
            '短い順のレシートを等間隔に並べます。隙間は四つ。最初を 0%、最後を 100% とすると、ちょうど半分はまた中央値です。',
          ),
        },
        {
          heading: t('Three gaps along', 'Après trois intervalles', '三つ目の隙間の先'),
          body: t(
            'At 75% the pointer lands on seven minutes. This upper quartile is a useful planning figure when a typical wait feels too optimistic.',
            'À 75 %, le curseur indique sept minutes. Ce quartile supérieur aide à prévoir une marge quand l’attente habituelle paraît trop optimiste.',
            '75% の位置は 7 分。これが第 3 四分位数です。いつも通りでは余裕が足りなさそうなときに参考になります。',
          ),
          formula: 'Q(0.75)=7',
        },
        {
          heading: t('Between receipts', 'Entre deux tickets', 'レシートとレシートの間'),
          body: t(
            'At 90% we have crossed 3.6 gaps. Walk six tenths of the way from seven to nine. This interpolation estimates a quantile from five visits. It cannot guarantee a future waiting time.',
            'À 90 %, nous avons parcouru 3,6 intervalles. Avançons de six dixièmes du chemin de sept à neuf. Cette interpolation estime un quantile sur cinq visites, sans garantir les attentes futures.',
            '90% なら隙間を 3.6 個進みます。7 から 9 までの 6 割です。5 回のデータを補間して分位点を推定した値で、次回の待ち時間を保証するものではありません。',
          ),
          formula: '7+0.6(9-7)=8.2',
        },
      ],
    },
    {
      id: 'variation',
      title: t('How steady is service?', 'Le service est-il régulier ?', '待ち時間のばらつき'),
      references: ['Variance', 'StandardDeviation', 'SampleVariance', 'SampleStandardDeviation'],
      expression:
        '{Variance[{2,3,4,7,9}],StandardDeviation[{2,3,4,7,9}],SampleVariance[{2,3,4,7,9}],SampleStandardDeviation[{2,3,4,7,9}]}',
      steps: [
        {
          heading: t('How far from five?', 'À quelle distance de cinq ?', '5 分との差'),
          body: t(
            'Mark the difference from the mean for each visitor. Short waits cancel long ones exactly. To measure how much variation is hiding in that zero, give each difference a square of its own.',
            'Mesurons chaque écart à la moyenne. Les attentes courtes compensent exactement les longues. Pour révéler la dispersion cachée dans ce zéro, construisons un carré sur chaque écart.',
            '平均との差を取ると、短い時間と長い時間が打ち消し合います。合計 0 に隠れたばらつきを見るため、差の大きさを一辺とする正方形を作ります。',
          ),
          formula: '-3-2-1+2+4=0',
        },
        {
          heading: t('Back to minutes', 'Retour aux minutes', '分に戻す'),
          body: t(
            'The five areas total 34 square minutes. Their average is the variance. Its square root brings us back to minutes. This standard deviation is about 2.61 minutes for these five visits.',
            'Les cinq aires font 34 minutes carrées. Leur moyenne est la variance. Sa racine carrée redonne des minutes. Cet écart type vaut environ 2,61 minutes pour ces cinq visites.',
            '面積の合計は 34 分²。その平均が分散です。平方根を取ると単位が分に戻り、この 5 回の標準偏差は約 2.61 分になります。',
          ),
          formula: '\\sigma=\\sqrt{34/5}\\approx2.61',
        },
        {
          heading: t('One gap is fixed', 'Un écart imposé', '最後の差は決まる'),
          body: t(
            'If these visits are an independent sample from one stable process, we can estimate its variance. We used the same five visits to find the mean. Four deviations determine the last, since they must sum to zero. Dividing by four corrects the downward bias in the variance estimate.',
            'Pour estimer la variance d’un processus stable à partir de cinq visites indépendantes, la moyenne a déjà été ajustée sur ces données. Quatre écarts imposent le dernier puisque leur somme est nulle. Diviser par quatre corrige la sous-estimation de la variance.',
            '同じ安定した仕組みから独立に得た 5 回を標本として、全体の分散を推定します。平均もこの標本から求めたため、差が四つ決まれば合計 0 から最後の差も決まります。4 で割ると分散を過小評価する偏りを補正できます。',
          ),
          formula: 's^2=34/4=8.5,\\qquad s\\approx2.92',
        },
      ],
    },
  ],
} satisfies Course

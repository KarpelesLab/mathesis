import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'fitting',
  title: t('Fitting a probability model', 'Ajuster une loi de probabilité', '確率モデルの当てはめ'),
  subtitle: t(
    'Seven hits in ten shots. How likely is the next arrow to land inside the target?',
    'Sept succès en dix tirs. Quelle chance la prochaine flèche a-t-elle d’atteindre la cible ?',
    '10 本のうち 7 本が的中。次の 1 本が当たる確率はどれくらいでしょうか。',
  ),
  lessons: [
    {
      id: 'observations',
      title: t('A target and ten arrows', 'Une cible et dix flèches', '的と 10 本の矢'),
      references: ['Mean', 'Distribution'],
      expression: '{Mean[{1,0,1,1,0,1,1,1,0,1}],Distribution["Binomial",{10,1/2},"PMF",7]}',
      steps: [
        {
          heading: t('Keep one detail per shot', 'Retenir un détail par tir', '矢ごとに一つだけ記録する'),
          body: t(
            'Mark where each arrow lands. The game awards one point for anywhere inside the target and none outside. We can replace each location with a one or a zero without losing any information about the score.',
            'Marquons chaque impact. Tout tir à l’intérieur de la cible vaut un point et tout tir extérieur zéro. On peut remplacer chaque position par un un ou un zéro en gardant toute l’information sur le score.',
            '矢が落ちた位置に印をつけます。的の内側ならどこでも 1 点、外なら 0 点です。位置を 1 か 0 に置き換えても得点に関する情報はすべて残ります。',
          ),
          animated: true,
        },
        {
          heading: t('Separate the score from the skill', 'Distinguer score et adresse', '得点と実力を分ける'),
          body: t(
            'Seven of the ten marks are inside. Our observed fraction is 0.7. Imagine an unknown chance p of hitting on each shot. Even if conditions and skill stay fixed, another round could give a different score. Which values of p make this round plausible?',
            'Sept impacts sur dix sont à l’intérieur. La fréquence observée vaut 0,7. Imaginons une probabilité inconnue p de réussir chaque tir. À conditions et adresse constantes, un autre tour peut donner un autre score. Quelles valeurs de p rendent ce tour plausible ?',
            '10 本中 7 本が的に入ったので観測した割合は 0.7 です。1 本が当たる未知の確率を p とします。環境と実力が同じでも、次の 10 本の得点は変わり得ます。どんな p ならこの結果が起こりやすいでしょうか。',
          ),
          formula: '\\bar x=\\frac{7}{10}',
        },
        {
          heading: t('Try a fifty-fifty archer', 'Essayer une chance sur deux', '半分当たると仮定する'),
          body: t(
            'Assume independent shots with p equal to one half. Every ten-shot sequence is equally likely. Of 1,024 possible sequences, 120 contain exactly seven hits. Even an archer who usually hits half the time can have our round.',
            'Supposons les tirs indépendants avec une probabilité de succès de un demi. Les suites de dix tirs sont équiprobables. Parmi les 1 024 suites possibles, 120 contiennent exactement sept succès. Notre score est donc possible même avec une chance sur deux.',
            '各射が独立で、p が 1/2 だとします。10 本の当たり外れの並びはすべて同じ確率です。1,024 通りのうち、ちょうど 7 本当たるのは 120 通り。普段は半分当たる人でも今回の得点は出せます。',
          ),
          formula: 'P(K=7\\mid p=0.5)=\\binom{10}7\\,2^{-10}',
        },
      ],
    },
    {
      id: 'likelihood',
      title: t('Which model fits best?', 'Quel modèle convient le mieux ?', '最もよく合うモデルは？'),
      references: ['Distribution', 'DistributionFit'],
      expression: '{Distribution["Binomial",{10,7/10},"PMF",7],DistributionFit["Binomial",{7},10]}',
      steps: [
        {
          heading: t(
            'Move the chances, keep the score',
            'Changer la chance, garder le score',
            '得点は固定して確率を変える',
          ),
          body: t(
            'Compare three archers. At p = 0.7 the bar for seven hits is taller than it was at 0.5. At p = 0.9 it falls again. Three misses would be surprising for such an accurate archer. We are always looking at the same observed bar.',
            'Comparons trois archers. À p = 0,7, la barre de sept succès est plus haute qu’à 0,5. À p = 0,9 elle baisse de nouveau. Trois échecs seraient étonnants pour un archer aussi précis. On regarde toujours la même barre observée.',
            '3 人を比べます。p が 0.7 なら 7 本的中の棒は 0.5 のときより高くなります。0.9 では再び低くなります。それほど上手な人が 3 本外すのは珍しいからです。比べているのは常に観測した 7 本の棒です。',
          ),
        },
        {
          heading: t('Turn bars into a likelihood', 'Des barres à la vraisemblance', '棒から尤度曲線へ'),
          body: t(
            'Plot just that bar’s height for every possible p. This is the likelihood of p for our observation. Each hit contributes p, each miss contributes 1 − p, and the 120 possible orders have the same probability. The curve compares possible explanations for fixed data.',
            'Traçons la hauteur de cette barre pour chaque p possible. C’est la vraisemblance de p pour notre observation. Chaque succès apporte p, chaque échec 1 − p, et les 120 ordres possibles sont équiprobables. La courbe compare les explications des mêmes données.',
            'p の候補ごとにその棒の高さだけを描きます。これが今回の観測に対する p の尤度です。的中ごとに p、外れごとに 1 − p を掛け、並びはどの 120 通りも同じ確率です。観測を固定して候補のもっともらしさを比べます。',
          ),
          formula: 'L(p)=120\\,p^7(1-p)^3',
        },
        {
          heading: t('Find the peak', 'Repérer le sommet', '頂点を探す'),
          body: t(
            'Taking a logarithm preserves the peak and turns products into sums. Inside the interval the slope of the log likelihood has the sign of 7 − 10p. It rises up to 0.7 and falls afterward. The observed hit fraction is the maximum likelihood estimate.',
            'Le logarithme conserve le sommet et transforme les produits en sommes. Dans l’intervalle ouvert, la pente de la log-vraisemblance a le signe de 7 − 10p. Elle monte jusqu’à 0,7 puis redescend. La fréquence observée donne l’estimation du maximum de vraisemblance.',
            '対数を取ると頂点の位置を保ったまま積を和にできます。区間の内部で対数尤度の傾きの符号は 7 − 10p と同じです。0.7 まで増加し、その先は減少します。観測した的中率が最尤推定値になります。',
          ),
          formula: '\\frac{d}{dp}\\log L(p)=\\frac{7-10p}{p(1-p)}',
        },
      ],
    },
    {
      id: 'posterior',
      title: t('Predict the next arrow', 'Prédire le prochain tir', '次の 1 本を予測する'),
      references: ['ConjugatePosterior', 'Distribution'],
      expression: '{ConjugatePosterior["Beta",{1,1},7,10],Distribution["Beta",{8,4},"SF",1/2],8/12}',
      steps: [
        {
          heading: t(
            'Give every interval a starting weight',
            'Donner un poids initial aux intervalles',
            '区間に初めの重みをつける',
          ),
          body: t(
            'The peak alone hides how broad the curve is. To express uncertainty about p itself, start with a prior distribution. Choose a flat density on zero to one, so intervals of equal width get equal weight before any shots. This choice is called Beta(1, 1).',
            'Le sommet à lui seul masque la largeur de la courbe. Pour exprimer l’incertitude sur p, choisissons une loi a priori uniforme entre zéro et un. Avant les tirs, deux intervalles de même largeur ont le même poids. Ce choix s’appelle Bêta(1, 1).',
            '頂点だけでは曲線の広がりが分かりません。p 自体の不確かさを表すため事前分布を決めます。ここでは 0 から 1 の間で平らな密度を選びます。まだ射る前は同じ幅の区間に同じ重みがつきます。これはベータ分布 Beta(1, 1) です。',
          ),
        },
        {
          heading: t(
            'Let the observations reshape it',
            'Laisser les observations la remodeler',
            '観測で形を変える',
          ),
          body: t(
            'Multiply the prior density by the likelihood, then scale the total area to one. The result is the posterior distribution. A beta prior stays in the beta family. Add seven hits to the first parameter and three misses to the second. About 89% of the new area lies above p = 0.5.',
            'Multiplions la densité initiale par la vraisemblance puis ramenons l’aire totale à un. Voici la loi a posteriori. La famille bêta est conservée. Ajoutons sept succès au premier paramètre et trois échecs au second. Environ 89 % de la nouvelle aire se trouve au-delà de p = 0,5.',
            '事前密度に尤度を掛けて、面積が 1 になるように調整すると事後分布になります。ベータ分布は更新後もベータ分布で、第 1 引数に的中 7 回、第 2 引数に外れ 3 回を加えます。新しい面積の約 89% が p = 0.5 より右にあります。',
          ),
          formula: '\\mathrm{Beta}(1+7,1+3)=\\mathrm{Beta}(8,4)',
        },
        {
          heading: t('Average the predictions', 'Faire la moyenne des prédictions', '予測を平均する'),
          body: t(
            'Each possible p predicts its own chance for the next arrow. Weight these predictions by the posterior. A beta distribution has mean a divided by a + b. Under this model the next arrow has a two-thirds chance of hitting. A different prior could change that prediction.',
            'Chaque p possible prédit sa propre chance pour la prochaine flèche. Pondérons ces prédictions par la loi a posteriori. La moyenne d’une loi bêta est a divisé par a + b. Avec ce modèle la chance de succès est de deux tiers. Un autre choix initial pourrait la modifier.',
            'p の各候補がそれぞれ次の 1 本の的中確率を予測します。事後分布で重みをつけて平均します。ベータ分布の平均は a を a + b で割った値です。このモデルで次に当たる確率は 3 分の 2。別の事前分布を選べばこの予測は変わり得ます。',
          ),
          formula: 'P(X_{11}=1\\mid K=7)=\\frac{8}{8+4}=\\frac23',
        },
      ],
    },
  ],
} satisfies Course

import { worked, t } from './types'
export default [
  worked(
    'summaries',
    2,
    '{Distribution["Uniform",{5,15},"Quantile",4/5],Distribution["Uniform",{5,15},"CDF",13]}',
    t(
      'How do we find the 80th percentile of a flat wait?',
      'Comment trouver le 80ᵉ centile d’une attente uniforme ?',
      '一様な待ち時間の 80 パーセンタイルは？',
    ),
    t(
      'Every minute from 5 to 15 carries equal weight. Walk eight of the ten minutes to reach 13. The CDF confirms 80% lies to its left.',
      'Chaque minute de 5 à 15 a le même poids. Avançons de huit sur dix pour atteindre 13. La fonction de répartition confirme les 80 % à gauche.',
      '5 分から 15 分まで各分の重みは同じ。幅 10 分のうち 8 分進んで 13 分です。累積確率は 0.8 になります。',
    ),
  ),
  worked(
    'summaries',
    3,
    '{Distribution["Cauchy",{0,1},"Quantile",3/4],Distribution["Normal",{0,1},"Quantile",3/4]}',
    t(
      'When is a quartile safer than the mean?',
      'Quand préférer un quartile à la moyenne ?',
      '平均より四分位数が頼れる場合は？',
    ),
    t(
      'The standard Cauchy distribution has such heavy tails that its mean is undefined. Its upper quartile still exists at 1, farther out than the standard normal value 0.674.',
      'La loi de Cauchy standard a des queues si lourdes que sa moyenne est indéfinie. Son quartile supérieur vaut pourtant 1, au-delà de 0,674 pour la normale standard.',
      '標準コーシー分布は裾が重く平均を定義できません。第 3 四分位数は 1 で、標準正規分布の約 0.674 より外側です。',
    ),
  ),
  worked(
    'arrivals',
    1,
    '{Distribution["Poisson",{3},"PMF",1],Distribution["Poisson",{3},"SF",1]}',
    t(
      'How often are there two or more flashes?',
      'Combien de fois voit-on au moins deux éclairs ?',
      '光が 2 回以上見える確率は？',
    ),
    t(
      'At three flashes on average, exactly one has probability 0.149. The strict upper tail at one includes two, three and beyond. It gives 0.801.',
      'Avec trois éclairs en moyenne, un seul a une probabilité de 0,149. La queue strictement au-dessus de un commence à deux et vaut 0,801.',
      '平均 3 回のとき 1 回ちょうどの確率は 0.149。1 を超える上側確率は 2 回以上を含み、0.801 です。',
    ),
  ),
  worked(
    'arrivals',
    2,
    '{Distribution["Exponential",{2},"CDF",1],Distribution["Gamma",{2,1/2},"CDF",1]}',
    t(
      'How long until the second shooting star?',
      'Quand verra-t-on la deuxième étoile filante ?',
      '2 個目の流れ星までの時間は？',
    ),
    t(
      'At two per minute, the first wait has rate 2. Two independent waits add to a gamma law with shape 2 and scale ½. Within one minute the chances are 86.5% for one or more and 59.4% for two or more.',
      'À deux par minute, le premier délai a un taux de 2. Deux délais indépendants donnent une loi gamma de forme 2 et d’échelle ½. En une minute, 86,5 % de chances d’en voir au moins une et 59,4 % d’en voir au moins deux.',
      '毎分 2 個なら最初の待ち時間は率 2 の指数分布。独立な待ち時間二つの和は形状 2、尺度 ½ のガンマ分布です。1 分以内に 1 個以上は 86.5%、2 個以上は 59.4% です。',
    ),
  ),
  worked(
    'arrivals',
    3,
    '{Distribution["Weibull",{2,1},"SF",2],Distribution["Pareto",{1,2},"SF",2],Distribution["LogNormal",{0,1},"SF",2]}',
    t(
      'Do positive lifetimes all have similar tails?',
      'Les durées positives ont-elles des queues semblables ?',
      '正の寿命なら裾も似ている？',
    ),
    t(
      'The same cutoff of 2 leaves 1.83% for a Weibull with shape 2 and scale 1, 25% for a Pareto with minimum 1 and shape 2, and 24.4% when log duration is standard normal. Matching the support alone cannot pick a model.',
      'Au seuil 2, il reste 1,83 % pour Weibull de forme 2 et d’échelle 1, 25 % pour Pareto de minimum 1 et de forme 2, et 24,4 % si le logarithme suit la normale standard. La positivité seule ne suffit pas pour choisir.',
      '同じ 2 を超える確率も、形状 2・尺度 1 のワイブルなら 1.83%、最小値 1・形状 2 のパレートなら 25%、対数が標準正規なら 24.4%。正の値という条件だけでは分布は選べません。',
    ),
  ),
  worked(
    'probability',
    3,
    '{Distribution["Binomial",{4,1/2},"PMF",2],Distribution["Hypergeometric",{8,4,4},"PMF",2]}',
    t(
      'What changes if we keep each ticket we draw?',
      'Que change un tirage sans remise ?',
      '引いた券を戻さないとどうなる？',
    ),
    t(
      'Draw four times from four red and four blue tickets. With replacement, two red has chance 6/16. Without replacement, the hypergeometric model counts 36 choices among 70. Two red becomes more likely.',
      'Sur quatre tirages parmi quatre tickets rouges et quatre bleus, deux rouges ont une probabilité de 6/16 avec remise. Sans remise, la loi hypergéométrique donne 36 choix sur 70. Deux rouges devient plus probable.',
      '赤 4 枚と青 4 枚から 4 回引きます。毎回戻すと赤 2 枚は 6/16。戻さない場合は超幾何分布で 70 通り中 36 通りとなり、赤 2 枚が出やすくなります。',
    ),
  ),
  worked(
    'classification',
    1,
    '{Distribution["Geometric",{1/2},"PMF",2],Distribution["NegativeBinomial",{2,1/2},"PMF",2]}',
    t(
      'How many failed scans before success?',
      'Combien d’échecs avant la réussite ?',
      '成功するまでの失敗回数は？',
    ),
    t(
      'Each independent scan succeeds half the time. Two failures before the first success fixes one sequence and gives 1/8. Before the second success there are three possible four-scan sequences, giving 3/16.',
      'Chaque lecture indépendante réussit une fois sur deux. Deux échecs avant la première réussite donnent une seule suite de probabilité 1/8. Avant la deuxième réussite, trois suites de quatre lectures donnent 3/16.',
      '各回独立に成功率 ½ です。最初の成功までに 2 回失敗する並びは一つで 1/8。2 回目の成功までに 2 回失敗する並びは 3 通りで 3/16 です。',
    ),
  ),
  worked(
    'diagnostics',
    1,
    '{Distribution["Categorical",{1,2,1},"PMF",2],Distribution["Multinomial",{4,{1,2,1}},"PMF",{1,2,1}]}',
    t('How do one package and a whole box differ?', 'Un paquet ou toute une boîte ?', '1 個と箱全体で何が違う？'),
    t(
      'The second color carries half the total weight, so one package has probability ½ of that color. Four independent packages give counts 1,2,1 in twelve different orders, for probability 3/16.',
      'La deuxième couleur porte la moitié du poids, soit une probabilité de ½ par paquet. Quatre paquets indépendants donnent les effectifs 1,2,1 en douze ordres possibles, pour une probabilité de 3/16.',
      '第 2 色の重みは全体の半分なので、1 個なら確率 ½。独立な 4 個の色の個数が 1、2、1 になる順番は 12 通りで確率 3/16 です。',
    ),
  ),
  worked(
    'fitting',
    3,
    '{ConjugatePosterior["Dirichlet",{1,1,1},{2,1,0}],Distribution["Dirichlet",{1,1,1},"PDF",{1/4,1/4,1/2}]}',
    t(
      'How does a beta update extend to three colors?',
      'Comment étendre la mise à jour bêta à trois couleurs ?',
      'ベータ分布の更新を三色に広げるには？',
    ),
    t(
      'Start with one prior count per color. Add the observed counts to obtain 3,2,1. The initial uniform density is 2 on the triangle of allowed proportions. Its area is ½, so total probability is one.',
      'Partons d’une unité par couleur et ajoutons les effectifs pour obtenir 3,2,1. La densité uniforme initiale vaut 2 sur le triangle des proportions. Son aire est ½, donc la probabilité totale vaut un.',
      '各色 1 から観測数を足すと 3、2、1 になります。更新前は割合の三角形上で一様な密度 2。三角形の面積は ½ なので全確率は 1 です。',
    ),
  ),
  worked(
    'fitting',
    3,
    '{ConjugatePosterior["Beta",{2,2},3,4],Distribution["Beta",{5,3},"SF",1/2]}',
    t(
      'Is the hit probability above half?',
      'La probabilité de réussite dépasse-t-elle la moitié ?',
      '成功率が半分を超える確率は？',
    ),
    t(
      'With a Beta(2,2) prior, three hits in four add three to the first shape and one to the second. The updated distribution puts about 77.3% of its probability above ½.',
      'Avec une loi a priori bêta(2,2), trois succès sur quatre ajoutent trois au premier paramètre et un au second. La loi mise à jour place environ 77,3 % de sa probabilité au-dessus de ½.',
      '事前分布がベータ(2,2) で 4 回中 3 回成功すると、最初の形状に 3、次に 1 を足します。更新後に ½ を超える確率は約 77.3% です。',
    ),
  ),
  worked(
    'regression',
    1,
    '{Distribution["MultivariateNormal",{{0,0},{{1,0},{0,1}}},"PDF",{0,0}],Distribution["MultivariateNormal",{{0,0},{{1,0},{0,1}}},"PDF",{1,1}]}',
    t(
      'Where are two independent errors most concentrated?',
      'Où deux erreurs indépendantes se concentrent-elles ?',
      '独立な二つの誤差はどこに集中する？',
    ),
    t(
      'For two independent standard normal coordinates the density peaks at the origin at 1/(2π). Moving one unit along each axis reduces the density by a factor of e, from 0.159 to 0.0585.',
      'Pour deux coordonnées normales standards indépendantes, la densité culmine à 1/(2π) à l’origine. À une unité sur chaque axe, elle est divisée par e et passe de 0,159 à 0,0585.',
      '独立な標準正規分布の二つの座標では、原点で密度が最大の 1/(2π)。両軸に 1 ずつ進むと密度は 1/e 倍、0.159 から 0.0585 になります。',
    ),
  ),
  worked(
    'classification',
    2,
    '{RealFunction["logit",{4/5}],RealFunction["sigmoid",{Log[4]}],Distribution["Logistic",{0,1},"CDF",Log[4]]}',
    t(
      'Can a probability become a score and back?',
      'Peut-on aller de la probabilité au score et revenir ?',
      '確率をスコアにして元に戻せる？',
    ),
    t(
      'Four successes per failure mean odds of four. The logit sends 80% to log 4. The sigmoid sends it back to 80%, exactly what the standard logistic CDF does.',
      'Quatre succès par échec donnent une cote de quatre. Le logit envoie 80 % sur log 4. La sigmoïde redonne 80 %, comme la fonction de répartition logistique standard.',
      '失敗 1 回に成功 4 回でオッズは 4。ロジットは 80% を log 4 にし、シグモイドは 80% に戻します。標準ロジスティック分布の累積確率も同じです。',
    ),
  ),
  worked(
    'classification',
    3,
    '{RealFunction["softplus",{-Log[4]}],RealFunction["log_sigmoid",{Log[4]}],Log[4/5]}',
    t(
      'What loss does a correct 80% prediction incur?',
      'Quelle perte pour une prédiction juste à 80 % ?',
      '80% と予測して当たったときの損失は？',
    ),
    t(
      'The log probability of a success is log(0.8), about −0.223. Negating it gives a positive loss. Softplus at the opposite score computes that same loss directly.',
      'Le logarithme de la probabilité de réussite vaut log(0,8), environ −0,223. Son opposé donne une perte positive. Softplus appliquée au score opposé calcule directement cette perte.',
      '成功の対数確率は log(0.8) で約 −0.223。符号を変えると正の損失です。逆符号のスコアに softplus を適用すると同じ損失を直接求められます。',
    ),
  ),
  worked(
    'confidence',
    3,
    '{Distribution["StudentT",{4},"SF",2],Distribution["ChiSquared",{4},"SF",4],Distribution["FisherF",{4,4},"SF",1]}',
    t(
      'Which reference curve answers which question?',
      'Quelle courbe de référence choisir ?',
      'どの基準分布を使う？',
    ),
    t(
      'A standardized mean with estimated spread uses Student t. A sum of four squared independent standard normal errors uses χ². A ratio of two independent such sums uses F(4,4), with equal chances above and below one.',
      'Une moyenne standardisée avec dispersion estimée utilise Student. La somme de quatre carrés d’erreurs normales standards indépendantes utilise χ². Le rapport de deux telles sommes indépendantes suit F(4,4), avec une chance sur deux de dépasser un.',
      '標準偏差を推定した正規標本の平均には t 分布。独立な標準正規誤差 4 個の二乗和にはカイ二乗分布。そのような独立な二つの和の比には F(4,4) を使い、1 を超える確率は ½ です。',
    ),
  ),
]

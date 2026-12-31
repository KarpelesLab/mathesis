import { worked, t } from './types'
export default [
  worked(
    'summaries',
    1,
    '{DistributionFit["Normal",{2,4,6}],DistributionFit["Uniform",{2,4,6}]}',
    t('What does it mean to fit a distribution?', 'Que signifie ajuster une loi ?', '分布を当てはめるとは？'),
    t(
      'Pick the parameters that make the observed values most plausible under the chosen family. This is maximum likelihood. A normal fit centres on 4 with spread 1.63, using divisor 3. A uniform fit chooses the tightest interval covering the readings, [2,6]. The model decides what to estimate.',
      'On choisit les paramètres qui rendent les observations les plus plausibles dans la famille retenue. C’est le maximum de vraisemblance. La loi normale se centre en 4 avec un écart type de 1,63 en divisant par 3. La loi uniforme retient le plus petit intervalle couvrant tout, [2,6].',
      '選んだ分布の中で観測データの尤度が最大になる値を探します。これが最尤推定です。正規分布なら平均は 4、分母を 3 とした標準偏差は約 1.63。一様分布なら観測値すべてを含む最短の区間 [2,6] です。',
    ),
  ),
  worked(
    'summaries',
    2,
    '{DistributionFit["LogNormal",{1,2,4}],DistributionFit["Pareto",{1,2,4}]}',
    t(
      'What if sizes double at every step?',
      'Et si les tailles doublent à chaque pas ?',
      '大きさが毎回 2 倍になると？',
    ),
    t(
      'The logs of 1, 2 and 4 are evenly spaced. The lognormal fit returns their mean 0.693 and standard deviation 0.566 in log units. The Pareto fit takes the smallest size 1 as its starting point and estimates a tail shape of 1.443.',
      'Les logarithmes de 1, 2 et 4 sont régulièrement espacés. L’ajustement lognormal donne leur moyenne 0,693 et leur écart type 0,566 en unités logarithmiques. Pareto part du minimum 1 et estime un paramètre de queue de 1,443.',
      '1、2、4 の対数は等間隔です。対数正規分布の当てはめでは対数の平均 0.693 と標準偏差 0.566 が返ります。パレート分布では最小値 1 を起点に、裾の形を決める母数を約 1.443 と推定します。',
    ),
  ),
  worked(
    'summaries',
    3,
    '{DistributionFit["Cauchy",{-2,-1,0,1,2}],DistributionFit["Logistic",{-2,-1,0,1,2}]}',
    t(
      'Do two scales measure the same thing?',
      'Deux paramètres d’échelle sont-ils comparables ?',
      '尺度の値は直接比べられる？',
    ),
    t(
      'Symmetry puts both fitted locations at zero up to numerical rounding. The Cauchy scale is about 1.062 and the logistic scale is 0.865. They play different roles. A Cauchy distribution has no finite variance. Compare model quantiles at a shared probability instead.',
      'La symétrie place les deux positions en zéro aux arrondis près. L’échelle de Cauchy vaut environ 1,062 et celle de la logistique 0,865. Leurs rôles diffèrent. La loi de Cauchy n’a pas de variance finie. Comparons les quantiles à une même probabilité.',
      '対称性から両方の位置母数は丸め誤差を除き 0 です。尺度はコーシー分布で約 1.062、ロジスティック分布で約 0.865。役割が異なり、コーシー分布には有限の分散もありません。同じ確率の分位点なら比べられます。',
    ),
  ),
  worked(
    'arrivals',
    2,
    '{DistributionFit["Gamma",{1,2,4,5}],DistributionFit["Weibull",{1,2,4,5}]}',
    t(
      'Can two models explain the same waiting times?',
      'Deux lois peuvent-elles expliquer les mêmes attentes ?',
      '同じ待ち時間に二つのモデルを当てはめると？',
    ),
    t(
      'Both fits return shape then scale. For gamma they are roughly 2.99 and 1.00, with product 3, the sample mean. For Weibull they are 2.01 and 3.40. At the Weibull scale the chance of still waiting is 1/e. Equal parameter names can describe different features.',
      'Les deux modèles donnent forme puis échelle. Pour gamma elles valent environ 2,99 et 1,00, de produit 3, la moyenne observée. Pour Weibull on lit 2,01 et 3,40. À cette échelle la probabilité d’attendre encore vaut 1/e. Les mêmes noms décrivent des rôles différents.',
      'どちらも形状、尺度の順です。ガンマ分布では約 2.99 と 1.00 で、積は標本平均の 3。ワイブル分布では約 2.01 と 3.40 です。ワイブル分布の尺度と同じ時間が過ぎても待つ確率は 1/e。名前が同じでも役割が違います。',
    ),
  ),
  worked(
    'classification',
    1,
    'DistributionFit["Beta",{1/8,3/8,5/8,7/8}]',
    t(
      'How can we fit proportions between zero and one?',
      'Comment ajuster des proportions entre zéro et un ?',
      '0 と 1 の間の比率をどう当てはめる？',
    ),
    t(
      'Each value is a measured fraction strictly between 0 and 1. The data mirror one another about ½, so the beta fit returns equal shapes of about 1.322. Values above 1 for both shapes make a hill in the middle. For counts of successes, use the number of trials as well.',
      'Chaque fraction est strictement comprise entre 0 et 1. Les valeurs se répondent autour de ½. L’ajustement bêta donne donc deux paramètres égaux, environ 1,322. Tous deux supérieurs à 1, ils créent une bosse centrale. Pour des nombres de succès, il faut aussi le nombre d’essais.',
      '各観測値は 0 より大きく 1 より小さい比率です。½ を中心に対称なので、ベータ分布の形状母数は両方とも約 1.322。どちらも 1 より大きいため中央が高くなります。成功回数を扱うときは試行回数も使います。',
    ),
  ),
  worked(
    'confidence',
    2,
    'DistributionFit["StudentT",{-4,-1,0,1,4}]',
    t(
      'Can we estimate how heavy the tails are?',
      'Peut-on estimer le poids des queues ?',
      '裾の重さを推定できる？',
    ),
    t(
      'For these already centred and scaled readings, the standard Student model fits about 1.18 degrees of freedom. The two distant points favour heavy tails. Degrees of freedom here are a fitted shape, distinct from the sample size minus one used in a t interval.',
      'Pour ces mesures déjà centrées et mises à l’échelle, la loi de Student standard estime environ 1,18 degré de liberté. Les deux points éloignés favorisent des queues lourdes. Il s’agit ici d’une forme ajustée, à distinguer de l’effectif moins un d’un intervalle de Student.',
      '中心と尺度をあらかじめ定めたデータに標準 t 分布を当てはめると自由度は約 1.18。遠い 2 点が重い裾を支持します。ここでの自由度は推定した形状で、t 信頼区間で使う標本数から 1 を引いた値とは別です。',
    ),
  ),
  worked(
    'diagnostics',
    1,
    'DistributionFit["ChiSquared",{1,2,4,8}]',
    t(
      'Can degrees of freedom be fractional?',
      'Les degrés de liberté peuvent-ils être fractionnaires ?',
      '自由度が整数でないことはある？',
    ),
    t(
      'When fitting positive measurements, the chi-squared family allows any positive shape parameter expressed as degrees of freedom. These four readings give about 3.77. In a category test the groups determine the reference degrees of freedom separately.',
      'Pour ajuster des mesures positives, la famille du khi-deux accepte toute valeur positive des degrés de liberté comme paramètre de forme. Ces quatre mesures donnent environ 3,77. Dans un test par catégories, les groupes déterminent séparément les degrés de liberté de référence.',
      '正の測定値にカイ二乗分布を当てはめるとき、形状を表す自由度は正の実数にできます。4 点からの推定は約 3.77。区分ごとの検定に使う基準分布では、自由度を区分数などから別に決めます。',
    ),
  ),
  worked(
    'diagnostics',
    1,
    'DistributionFit["FisherF",{1/4,1/2,1,2,4}]',
    t(
      'What if every ratio has a reciprocal partner?',
      'Et si chaque rapport a son inverse ?',
      'すべての比に逆数の相手があったら？',
    ),
    t(
      'The ratios ¼ and 4 pair up, as do ½ and 2. Inverting a Fisher F variable swaps its two degrees of freedom. This symmetric sample leads to a fitted pair of approximately (4.88,4.88). Five observations alone give little precision.',
      'Les rapports ¼ et 4 forment une paire, de même que ½ et 2. Inverser une variable de Fisher échange ses deux degrés de liberté. Cet échantillon symétrique donne environ (4,88, 4,88). Avec cinq observations, la précision reste faible.',
      '¼ と 4、½ と 2 が組になります。F 分布に従う値の逆数を取ると分子と分母の自由度が入れ替わります。この対称な標本では両方が約 4.88 です。5 点だけの推定は精度が限られます。',
    ),
  ),
  worked(
    'arrivals',
    1,
    '{DistributionFit["Geometric",{0,1,2}],DistributionFit["NegativeBinomial",{0,1,2},2]}',
    t(
      'How many successes ended each wait?',
      'Combien de succès ont mis fin à chaque attente ?',
      '成功が何回で待ち時間が終わる？',
    ),
    t(
      'Across three sessions we count 0, 1 and 2 failures. If each session ended at its first success, that means three successes in six trials, giving ½. Stopping after two successes each gives six in nine, or ⅔. The negative binomial fit keeps the chosen target 2 fixed.',
      'On compte 0, 1 puis 2 échecs sur trois séances. Un arrêt au premier succès donne trois succès en six essais, soit ½. Un arrêt au deuxième succès donne six succès en neuf essais, soit ⅔. La loi binomiale négative conserve la cible fixée à 2.',
      '3 回の記録で失敗は 0、1、2 回です。成功 1 回で終えたなら全 6 試行で成功 3 回、推定確率は ½。成功 2 回なら全 9 試行で成功 6 回、確率は ⅔。負の二項分布では目標の 2 を固定します。',
    ),
  ),
  worked(
    'classification',
    1,
    '{DistributionFit["Binomial",{1,2,3},4],DistributionFit["Hypergeometric",{1,2,3},10,4]}',
    t(
      'Were the tickets replaced after each draw?',
      'A-t-on remis les billets après chaque tirage ?',
      'くじは毎回戻した？',
    ),
    t(
      'Three batches of four tickets contain 1, 2 and 3 winners. Independent draws give an estimated winning chance of 6/12. Drawing four from ten without replacement within each batch, then restoring the ten, gives a hypergeometric estimate of five marked tickets.',
      'Trois lots de quatre billets contiennent 1, 2 et 3 gagnants. Des tirages indépendants donnent une chance estimée à 6/12. En tirant quatre billets parmi dix sans remise dans chaque lot puis en reconstituant les dix, la loi hypergéométrique estime cinq gagnants.',
      '4 枚ずつ 3 組で当たりは 1、2、3 枚。独立に引くと当たる確率の推定値は 6/12 です。10 枚から 4 枚を戻さずに引き、組ごとに全体を元に戻すなら、超幾何分布で当たりの枚数を 5 枚と推定します。',
    ),
  ),
  worked(
    'classification',
    1,
    '{DistributionFit["Categorical",{2,5,3}],DistributionFit["Multinomial",{2,5,3}]}',
    t(
      'What do ten coloured tokens tell us?',
      'Que révèlent les couleurs de dix jetons ?',
      '色の違う 10 個の玉から分かることは？',
    ),
    t(
      'Two blue, five gold and three green tokens give the proportions (0.2,0.5,0.3). The categorical fit describes a single draw. Multinomial fitting keeps the batch size 10 too. Both inputs are totals by colour, in the same order.',
      'Deux jetons bleus, cinq dorés et trois verts donnent les proportions (0,2, 0,5, 0,3). La loi catégorielle décrit un seul tirage. La multinomiale garde aussi la taille du lot, 10. Les deux reçoivent les effectifs dans le même ordre.',
      '青 2、金 5、緑 3 個で比率は (0.2,0.5,0.3)。カテゴリ分布は 1 回の抽出を表し、多項分布は組の大きさ 10 も保持します。どちらも同じ色順に個数を渡します。',
    ),
  ),
  worked(
    'regression',
    1,
    'DistributionFit["MultivariateNormal",{{0,0},{0,2},{2,2},{2,4}}]',
    t(
      'What does a fitted cloud remember?',
      'Que retient le modèle d’un nuage de points ?',
      '点の集まりをどう要約する？',
    ),
    t(
      'The mean of the four pairs is (1,2). The covariance matrix has variances 1 and 2 on its diagonal and covariance 1 across it. The fitted cloud tilts up. Each row is a separate observation. The maximum likelihood fit divides by four.',
      'La moyenne des quatre paires vaut (1,2). La matrice contient les variances 1 et 2 sur la diagonale et la covariance 1 ailleurs. Le nuage ajusté monte. Chaque ligne donne une observation distincte. Le maximum de vraisemblance divise ici par quatre.',
      '4 組の平均は (1,2)。共分散行列の対角の分散は 1 と 2、対角以外の共分散は 1 で、雲は右上がりです。各行が別の観測を表し、最尤推定では 4 で割ります。',
    ),
  ),
  worked(
    'arrivals',
    1,
    'ConjugatePosterior["Gamma",{2,1/2},5,3]',
    t(
      'How do five arrivals update a rate?',
      'Comment cinq arrivées changent-elles le taux estimé ?',
      '5 回の到着で推定をどう更新する？',
    ),
    t(
      'A gamma prior with shape 2 and scale ½ has mean 1. Five Poisson events in three hours raise the shape to 7. Add the exposure 3 to the reciprocal scale 2, then invert to get scale ⅕. The updated mean is 7/5 per hour.',
      'Une loi gamma initiale de forme 2 et d’échelle ½ a pour moyenne 1. Cinq événements de Poisson en trois heures portent la forme à 7. Ajoutons 3 à l’inverse de l’échelle, 2, puis inversons pour obtenir ⅕. La moyenne actualisée vaut 7/5 par heure.',
      '事前分布を形状 2、尺度 ½ のガンマ分布とすると平均は 1。3 時間にポアソン事象が 5 回起きると形状は 7。尺度の逆数 2 に時間 3 を足し、逆数を取ると尺度は ⅕。更新後の平均は毎時 7/5 回です。',
    ),
    "\\alpha'=2+5,\\quad\\theta'=1/(2+3)",
  ),
  worked(
    'confidence',
    1,
    'ConjugatePosterior["Normal",{0,2},{1,2,3},2]',
    t(
      'How much weight does the first estimate keep?',
      'Quel poids garde l’estimation de départ ?',
      '最初の予想はどれくらい残る？',
    ),
    t(
      'The prior for a mean is normal with centre 0 and standard deviation 2. Each independent reading also has known noise 2. All four contributions carry equal precision, the inverse variance. The posterior centre is (0+1+2+3)/4 = 1.5 and its standard deviation drops to 1.',
      'La loi initiale de la moyenne est normale, centrée en 0, d’écart type 2. Chaque lecture indépendante a aussi un bruit connu d’écart type 2. Les quatre apports ont la même précision, l’inverse de la variance. Le centre actualisé vaut (0+1+2+3)/4 = 1,5 et l’écart type tombe à 1.',
      '平均の事前分布は中心 0、標準偏差 2 の正規分布です。独立な各観測の既知の標準偏差も 2。分散の逆数である精度が四つとも等しく、事後平均は (0+1+2+3)/4 = 1.5、標準偏差は 1 になります。',
    ),
  ),
  worked(
    'regression',
    1,
    '{RunningMoments[{2,4,7}],RunningCovariance[{1,2,3},{2,4,7}]}',
    t(
      'Can a running calculation catch a change?',
      'Une mise à jour peut-elle révéler un changement ?',
      '逐次計算で変化が見える？',
    ),
    t(
      'The second sensor reads 2, 4, 7 as the first reads 1, 2, 3. The running means of the second are 2, 3 and 4⅓. Its population variance grows to 4.22. The paired covariance climbs from zero to ½ to 1⅔ as the readings rise together.',
      'Le second capteur indique 2, 4, 7 quand le premier donne 1, 2, 3. Ses moyennes successives sont 2, 3 et 4⅓. Sa variance de population atteint 4,22. La covariance passe de zéro à ½ puis 1⅔ car les deux séries montent ensemble.',
      '最初の温度計が 1、2、3 のとき二つ目は 2、4、7 です。二つ目の平均は 2、3、4⅓ と変わり、母分散は約 4.22 に上がります。両方が一緒に上がるため、共分散は 0、½、1⅔ と増えます。',
    ),
  ),
  worked(
    'arrivals',
    1,
    'ConfidenceInterval["PoissonRate",0,0.95,2]',
    t(
      'No arrivals for two hours. Is the rate zero?',
      'Deux heures sans arrivée. Le taux est-il nul ?',
      '2 時間到着がゼロなら到着率はゼロ？',
    ),
    t(
      'Zero is the best fit, yet low positive rates can easily produce a quiet spell. The central 95% Garwood interval runs from 0 to about 1.844 events per hour. At that upper rate the probability of observing no events in two hours is 0.025.',
      'Le meilleur ajustement vaut zéro, mais un faible taux positif peut aussi produire une période calme. L’intervalle central de Garwood à 95 % va de 0 à environ 1,844 événement par heure. À cette borne haute, la probabilité de deux heures sans événement vaut 0,025.',
      '最尤推定は 0 でも、小さな正の率なら何も起きないことはあります。ガーウッドの中央 95% 信頼区間は毎時 0 から約 1.844 回。この上限の率なら 2 時間に 0 回となる確率は 0.025 です。',
    ),
    'e^{-2\\lambda}=0.025',
  ),
  worked(
    'arrivals',
    2,
    'ConfidenceInterval["ExponentialRate",{2,1,1},0.95]',
    t(
      'What can three waiting times tell us about the rate?',
      'Que révèlent trois attentes sur le taux ?',
      '3 回の待ち時間から率をどこまで絞れる？',
    ),
    t(
      'Three independent exponential waits total four hours. The fitted rate is ¾ per hour. Multiplying the total by the unknown rate gives a gamma variable of shape 3 and scale 1. Its central 95% range, divided by four, gives roughly 0.155 to 1.806 per hour.',
      'Trois attentes exponentielles indépendantes totalisent quatre heures. Le taux estimé vaut ¾ par heure. Le total multiplié par le taux inconnu suit une loi gamma de forme 3 et d’échelle 1. Son intervalle central à 95 %, divisé par quatre, donne environ 0,155 à 1,806 par heure.',
      '独立な指数分布の待ち時間 3 回で計 4 時間。推定率は毎時 ¾ 回です。合計時間と未知の率の積は形状 3、尺度 1 のガンマ分布に従います。中央 95% の範囲を 4 で割ると毎時約 0.155 から 1.806 回です。',
    ),
  ),
  worked(
    'confidence',
    2,
    'ConfidenceInterval["BinomialProportion",8,0.95,10]',
    t(
      'How certain is eight out of ten?',
      'Quelle précision avec huit succès sur dix ?',
      '10 回中 8 回の確かさは？',
    ),
    t(
      'With ten independent identical trials, eight successes give a proportion of 0.8. Inverting the two binomial tails gives the 95% Clopper–Pearson limits, about 0.444 and 0.975. Discrete counts can make the coverage of this method greater than 95%.',
      'Sur dix essais indépendants identiques, huit succès donnent 0,8. L’inversion des deux queues binomiales donne les bornes de Clopper–Pearson à 95 %, environ 0,444 et 0,975. Les effectifs discrets peuvent porter la couverture au-delà de 95 %.',
      '同じ条件で独立に 10 回試し 8 回成功すると比率は 0.8。二項分布の両側の裾を逆にたどると、クロッパー・ピアソンの 95% 信頼限界は約 0.444 と 0.975 です。回数は離散的なので被覆率が 95% を超えることもあります。',
    ),
  ),
  worked(
    'confidence',
    2,
    '{ConfidenceInterval["BootstrapMean",{2,3,4,5,31},0.9,499,31],ConfidenceInterval["BootstrapMedian",{2,3,4,5,31},0.9,499,31]}',
    t(
      'What if we drew the same five records again?',
      'Et si on tirait à nouveau cinq valeurs ?',
      '5 個のデータから引き直すと？',
    ),
    t(
      'Draw five values with replacement and repeat 499 times. Some draws include 31 several times. The middle 90% of bootstrap means spans 3 to 15.2. The median interval spans 2 to 5. Changing seed 31 shows simulation variability, especially with such a small sample.',
      'Tirons cinq valeurs avec remise et répétons 499 fois. Certaines séries reprennent 31 plusieurs fois. Les 90 % centraux des moyennes bootstrap vont de 3 à 15,2. Pour les médianes, de 2 à 5. Changer la graine 31 révèle la variabilité de simulation, surtout sur si peu de données.',
      '復元抽出で 5 個を選び直し、499 回繰り返します。31 が何回も入る組もあります。ブートストラップ平均の中央 90% は 3 から 15.2、中央値は 2 から 5。乱数の種 31 を変えると、小標本でのシミュレーションの揺れが分かります。',
    ),
  ),
  worked(
    'confidence',
    3,
    '{TTest[{9,10,11,12},12,"Less"],TTest[{9,10,11,12},12,"Greater"]}',
    t('Which side of the target matters?', 'De quel côté de la cible cherche-t-on ?', '目標のどちら側を調べる？'),
    t(
      'Choose the direction before seeing the readings. For a reference mean of 12, the t statistic is −2.324. A lower-mean alternative uses the left tail, about 0.051. An upper-mean alternative uses the right tail, about 0.949. The data are identical in both calculations.',
      'Choisissons la direction avant de voir les mesures. Pour une moyenne de référence de 12, la statistique t vaut −2,324. L’hypothèse d’une moyenne plus basse utilise la queue gauche, environ 0,051. L’autre sens utilise la droite, environ 0,949. Les données sont identiques.',
      '調べる方向は観測前に決めます。基準の平均を 12 とすると t 値は約 −2.324。平均が低いという対立仮説なら左裾の約 0.051、高いなら右裾の約 0.949 が p 値です。どちらもデータは同じです。',
    ),
  ),
  worked(
    'confidence',
    3,
    '{WelchTTest[{9,10,11,12},{6,8,9},"Greater"],WelchTTest[{6,8,9},{9,10,11,12},"Less"]}',
    t('What changes when we swap the groups?', 'Que change l’ordre des groupes ?', 'グループを入れ替えると？'),
    t(
      'Welch’s statistic takes the first mean minus the second and allows the variances to differ. Swapping groups reverses the sign from 2.59 to −2.59. Swapping Greater for Less at the same time preserves the question and gives the same one-sided p-value of about 0.0306.',
      'Le test de Welch soustrait la seconde moyenne de la première et permet des variances différentes. Inverser les groupes change le signe de 2,59 à −2,59. Remplacer aussi Greater par Less maintient la question et la valeur p unilatérale, environ 0,0306.',
      'ウェルチ検定は第 1 群の平均から第 2 群の平均を引き、分散の違いを許します。群を入れ替えると統計量は 2.59 から −2.59 に変わります。Greater も Less に替えれば、問いは同じで片側 p 値は約 0.0306 のままです。',
    ),
  ),
  worked(
    'distributions',
    3,
    '{Distribution["Normal",{0,1},"LogCDF",-12],Distribution["Normal",{0,1},"LogSF",12],Distribution["Normal",{0,1},"LogPDF",12]}',
    t(
      'Why keep a tail on a logarithmic scale?',
      'Pourquoi mesurer une queue en logarithmes ?',
      '裾の確率を対数で扱う理由は？',
    ),
    t(
      'By symmetry, the log probability below −12 equals the log probability above 12, about −75.41. This preserves a tiny tail directly. Subtracting a rounded CDF from 1 can erase it. The log density at 12 is −72.92 and measures height at a point.',
      'Par symétrie, le logarithme de la probabilité sous −12 est celui de la probabilité au-dessus de 12, environ −75,41. On garde cette toute petite queue directement. Soustraire de 1 une fonction de répartition arrondie peut l’effacer. La log-densité −72,92 mesure la hauteur en 12.',
      '対称性から −12 より下の対数確率と 12 より上の対数確率は等しく約 −75.41。直接求めると、丸めた累積確率を 1 から引くときに小さな値が消えるのを防げます。12 での対数密度 −72.92 はその点での高さです。',
    ),
  ),
  worked(
    'distributions',
    2,
    '{Distribution["Binomial",{4,1/2},"Quantile",3/4],Distribution["Binomial",{4,1/2},"ISF",1/4],Distribution["Binomial",{4,1/2},"CDF",3]}',
    t(
      'Can a quantile jump past its requested probability?',
      'Un quantile peut-il dépasser la probabilité demandée ?',
      '分位点の累積確率が目標を超える？',
    ),
    t(
      'Four fair flips have at most two heads with probability 11/16. The next threshold, three heads, gives 15/16. Both the 75% quantile and the inverse 25% survival threshold return 3. It is the first count to cross the requested bound.',
      'Sur quatre lancers équilibrés, la probabilité d’au plus deux piles vaut 11/16. Le seuil suivant, trois piles, donne 15/16. Le quantile à 75 % et le seuil de survie inverse à 25 % donnent tous deux 3. C’est le premier entier à franchir la limite.',
      '公平なコインを 4 回投げて表が 2 回以下になる確率は 11/16。3 回以下なら 15/16 です。75% 分位点と上側確率が 25% 以下になる最小の回数はどちらも 3。初めて境界を越える回数を選びます。',
    ),
  ),
  worked(
    'arrivals',
    3,
    '{Distribution["Poisson",{2},"LogPMF",1],Distribution["Poisson",{2},"LogSF",1],Distribution["Poisson",{2},"LogCDF",1]}',
    t(
      'Exactly one, at most one, or more than one?',
      'Exactement un, au plus un ou plus d’un ?',
      'ちょうど 1 回、1 回以下、1 回より多い？',
    ),
    t(
      'For a Poisson mean of two, the natural log of the mass at one is −1.307. The logs for more than one and at most one are −0.521 and −0.901. Exponentiate the last two and their probabilities add to one. Add log masses instead when combining independent observations by multiplication.',
      'Pour une moyenne de Poisson de deux, le logarithme naturel de la probabilité d’un seul événement vaut −1,307. Pour plus d’un et au plus un, on trouve −0,521 et −0,901. Leurs exponentielles ont pour somme un. Additionner les log-probabilités correspond au produit pour des observations indépendantes.',
      '平均 2 のポアソン分布でちょうど 1 回の対数確率は −1.307。1 回より多い場合は −0.521、1 回以下は −0.901 です。後の二つを指数に戻して足すと 1。独立な観測の確率を掛けるときには対数確率を足します。',
    ),
  ),
  worked(
    'randomart',
    3,
    '{Distribution["Categorical",{3,0,2},"Sample",{9,7}],Distribution["Categorical",{3,0,2},"LogPMF",3]}',
    t(
      'Can a colour with zero weight appear?',
      'Une couleur de poids nul peut-elle apparaître ?',
      '重みが 0 の色も出る？',
    ),
    t(
      'Give the palette weights 3, 0 and 2. The seven draws use seed 9 and return only colour numbers 1 and 3. The notebook counts categories from one. The third colour has probability 2/5 and log probability −0.916. A short run can depart noticeably from that proportion.',
      'Donnons aux couleurs les poids 3, 0 et 2. Les sept tirages avec la graine 9 ne donnent que les couleurs 1 et 3. Le carnet numérote à partir de un. La troisième a une probabilité de 2/5 et un logarithme de −0,916. Une courte série peut s’écarter nettement de cette proportion.',
      '配色の重みを 3、0、2 にします。種 9 で 7 回選ぶと色番号 1 と 3 だけが出ます。ノートでの番号は 1 からです。第 3 色の確率は 2/5、対数確率は −0.916。少数の試行では割合が大きくずれることもあります。',
    ),
  ),
  worked(
    'randomart',
    3,
    '{Distribution["Multinomial",{4,{1,1,2}},"Sample",{9,3}],Distribution["Multinomial",{4,{1,1,2}},"LogPMF",{1,1,2}]}',
    t('How many stars of each colour?', 'Combien d’étoiles de chaque couleur ?', '色ごとの星の数は？'),
    t(
      'Draw three groups of four stars with weights 1, 1 and 2. Each row sums to four. The last row (1,1,2) has twelve possible arrangements. Its probability is 12 × ¼ × ¼ × ½² = 3/16, or −1.674 on the log scale.',
      'Tirons trois groupes de quatre étoiles avec les poids 1, 1 et 2. Chaque ligne totalise quatre. La dernière (1,1,2) permet douze arrangements. Sa probabilité vaut 12 × ¼ × ¼ × ½² = 3/16, soit −1,674 en logarithme.',
      '重み 1、1、2 で星 4 個を 3 組選びます。各行の合計は 4。最後の組 (1,1,2) の並べ方は 12 通りです。確率は 12 × ¼ × ¼ × ½² = 3/16、対数で約 −1.674 です。',
    ),
  ),
  worked(
    'randomart',
    3,
    '{Distribution["Dirichlet",{2,2,2},"Sample",{21,1}],Distribution["Dirichlet",{2,2,2},"LogPDF",{1/4,1/4,1/2}]}',
    t('What if the palette itself varies?', 'Et si la palette variait elle aussi ?', '配色自体を毎回変えるには？'),
    t(
      'A Dirichlet draw chooses three proportions together. This one gives about 35%, 52% and 13%. At the exact proportions (¼,¼,½), the log density is 1.322. Densities can exceed one. Use exact fractions adding to one when asking for a density because rounded samples can drift slightly.',
      'Un tirage de Dirichlet choisit trois proportions ensemble. On obtient environ 35 %, 52 % et 13 %. Aux proportions exactes (¼,¼,½), la log-densité vaut 1,322. Une densité peut dépasser un. Pour l’évaluer, utilisez des fractions de somme exacte un car les arrondis peuvent modifier légèrement le total.',
      'ディリクレ分布では三つの比率をまとめて選びます。今回は約 35%、52%、13% です。正確な (¼,¼,½) での対数密度は 1.322。密度は 1 を超えることがあります。丸めで合計が少しずれる場合があるので、密度を調べるときは和が正確に 1 になる分数を使います。',
    ),
  ),
  worked(
    'randomart',
    1,
    '{Distribution["MultivariateNormal",{{1,2},{{1,1},{1,2}}},"Sample",{21,1}],Distribution["MultivariateNormal",{{1,2},{{1,1},{1,2}}},"LogPDF",{1,2}]}',
    t(
      'Can one drop move both right and up together?',
      'Une goutte peut-elle aller à droite et monter à la fois ?',
      'インクの位置を右上がりに散らすには？',
    ),
    t(
      'Start at (1,2) and give the horizontal and vertical offsets positive covariance 1. One draw lands near (0.42,1.23), below both means. The joint log density at the centre is about −1.838. Many draws reveal the upward tilt. A single draw need not follow it.',
      'Partons de (1,2) avec une covariance positive de 1 entre les écarts horizontal et vertical. Un tirage tombe près de (0,42, 1,23), sous les deux moyennes. La log-densité jointe au centre vaut environ −1,838. La pente montante apparaît sur de nombreux tirages sans s’imposer à chacun.',
      '中心を (1,2) とし、横と縦のずれに正の共分散 1 を与えます。1 回の結果は約 (0.42,1.23) で両方の平均より下です。中心の同時対数密度は約 −1.838。右上がりの傾向は多数の点で見え、毎回そうなるとは限りません。',
    ),
  ),
  worked(
    'randomart',
    1,
    '{Distribution["Normal",{0,1},"Sample",{7,3}],Distribution["Binomial",{4,1/2},"Sample",{7,3}]}',
    t('How do we repeat the same drawing?', 'Comment reproduire le même dessin ?', '同じ絵を再現するには？'),
    t(
      'The pair {7,3} means seed 7 and three draws. A normal sample gives continuous positions near −0.61, 2.71 and 1.06. The binomial gives whole counts 2, 2 and 0. Repeating the same expression reproduces both lists. A new seed gives another run.',
      'La paire {7,3} indique la graine 7 et trois tirages. La loi normale donne des positions continues proches de −0,61, 2,71 et 1,06. La binomiale donne les entiers 2, 2 et 0. Relancer le calcul reproduit les listes. Une autre graine crée une nouvelle série.',
      '{7,3} は種 7 で 3 回引く意味です。正規分布では連続的な位置が約 −0.61、2.71、1.06、二項分布では整数の回数 2、2、0 を得ます。同じ式を繰り返せば両方の列を再現でき、種を変えると別の試行になります。',
    ),
  ),
  worked(
    'classification',
    3,
    '{RealFunction["log_sigmoid",{20}],RealFunction["log_sigmoid",{-20}],RealFunction["sigmoid",{20}]}',
    t(
      'How small is the chance of the opposite label?',
      'Quelle chance reste-t-il pour l’autre classe ?',
      '反対のラベルになる確率は？',
    ),
    t(
      'With score 20 the fitted chance of class one is about 0.999999998. The two log probabilities come from scores 20 and −20. Evaluating both directly keeps the unlikely class visible. Its log probability is near −20. Native predict_log_probabilities gives both in class order 0 then 1.',
      'Pour un score de 20, la probabilité de la classe un vaut environ 0,999999998. Les deux log-probabilités utilisent les scores 20 et −20. Leur calcul direct garde la classe rare visible, avec une log-probabilité proche de −20. La fonction predict_log_probabilities donne les classes dans l’ordre 0 puis 1.',
      'スコア 20 ならクラス 1 の推定確率は約 0.999999998。両クラスの対数確率はスコア 20 と −20 から直接求められ、低確率の側も約 −20 と読み取れます。puremp の predict_log_probabilities はクラス 0、1 の順で両方を返します。',
    ),
  ),
  worked(
    'summaries',
    3,
    '{Variance[{10^24+1,10^24+2,10^24+3}],Variance[{1,2,3}]}',
    t(
      'Can a large starting value hide a small spread?',
      'Un grand décalage peut-il masquer une petite dispersion ?',
      '大きな基準値で小さなばらつきが隠れる？',
    ),
    t(
      'Adding the same huge offset changes every reading while keeping each distance from the mean. Both variances are ⅔. The batch calculation in puremp can preserve these small differences with exact intermediate sums. If the original sensor already rounded them away, extra precision cannot restore them.',
      'Ajouter le même grand nombre décale toutes les mesures en gardant les distances à la moyenne. Les deux variances valent ⅔. Le calcul par lot de puremp peut préserver les petits écarts par des sommes intermédiaires exactes. Un arrondi du capteur reste irréversible.',
      '全観測値に大きな同じ数を足しても平均からの距離は一定で、どちらの分散も ⅔。puremp の一括計算では中間の和を正確に保ち、小さな違いを残せます。センサーがすでに丸めて失った差は復元できません。',
    ),
  ),
  worked(
    'summaries',
    3,
    '{Mean[{0,0}],Mean[{6,6}],Variance[{0,0,6,6}]}',
    t(
      'Can two perfectly steady batches vary together?',
      'Deux lots constants peuvent-ils donner une variance positive ?',
      'ばらつきのない 2 組をまとめると？',
    ),
    t(
      'Each batch has variance zero. Combined, the mean is 3 and every reading lies three units away. The variance becomes 9. To merge separate streams, keep the counts and means along with each spread. Native StreamingStats and StreamingCovariance use this idea for disjoint groups.',
      'Chaque lot a une variance nulle. Ensemble, la moyenne vaut 3 et chaque mesure en est distante de trois unités. La variance atteint 9. Pour fusionner des flux distincts, gardons aussi les effectifs et les moyennes. StreamingStats et StreamingCovariance utilisent ce principe pour des groupes disjoints.',
      '各組の分散は 0 です。合わせると平均は 3、すべての観測値が平均から 3 離れ、分散は 9 になります。別々の流れを合成するには、ばらつきに加えて個数と平均も保存します。StreamingStats と StreamingCovariance は重複しない群にこの考えを使います。',
    ),
  ),
  worked(
    'summaries',
    2,
    '{DistributionFit["Cauchy",{-1,1}],Distribution["Cauchy",{0,1},"PDF",1]^2,Distribution["Cauchy",{3/5,4/5},"PDF",1]*Distribution["Cauchy",{3/5,4/5},"PDF",-1]}',
    t(
      'Can two different fits be equally good?',
      'Deux ajustements différents peuvent-ils se valoir ?',
      '別の推定値でも同じくらいよく合う？',
    ),
    t(
      'For observations −1 and 1, the Cauchy fits (0,1) and (0.6,0.8) give the same product of densities, about 0.02533. The likelihood alone leaves a choice. With two equally frequent values puremp takes the midpoint and half the range.',
      'Pour −1 et 1, les ajustements de Cauchy (0,1) et (0,6, 0,8) donnent le même produit de densités, environ 0,02533. La vraisemblance laisse un choix. Pour deux valeurs de même fréquence, puremp prend le milieu et la demi-étendue.',
      '観測値 −1 と 1 に対し、コーシー分布の母数 (0,1) と (0.6,0.8) はどちらも密度の積が約 0.02533 です。尤度だけでは選べません。2 値が同じ頻度なら puremp は中点と範囲の半分を採用します。',
    ),
  ),
  worked(
    'diagnostics',
    3,
    '{KolmogorovSmirnovTest[{3,3.1,3.2},19,42],AndersonDarlingTest[{3,3.1,3.2},19,42]}',
    t(
      'Why can two very different test scores give the same p-value?',
      'Pourquoi des scores si différents donnent-ils la même valeur p ?',
      '統計量が大きく違うのに p 値が同じ？',
    ),
    t(
      'Against a fixed standard normal model, none of 19 simulated samples reaches either observed score for its test. Counting the observed sample too gives 1/20 = 0.05, the smallest possible estimate here. More simulations can resolve smaller probabilities.',
      'Pour une loi normale centrée réduite fixée, aucune des 19 simulations n’atteint le score observé de son test. En comptant aussi l’échantillon observé, on obtient 1/20 = 0,05, le minimum ici. Davantage de simulations permettent de distinguer des probabilités plus petites.',
      '固定した標準正規分布で 19 回シミュレーションすると、どちらの検定でも観測統計量に届きませんでした。観測標本も数えると 1/20 = 0.05 で、これが今回の最小値です。試行数を増やすとさらに小さな確率を区別できます。',
    ),
    '\\hat p=\\frac{1+\\#\\{T_i\\ge T_{\\rm obs}\\}}{1+N}',
  ),
]

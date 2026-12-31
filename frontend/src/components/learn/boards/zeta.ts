import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'zeta',
  title: t('The zeta function', 'La fonction zêta', 'ゼータ関数'),
  subtitle: t(
    'How can a sum run away to infinity yet leave a measurable gap?',
    'Comment une somme peut-elle croître sans limite tout en laissant un écart mesurable ?',
    '和がいくらでも大きくなるのに、差は測れるのはなぜでしょうか。',
  ),
  lessons: [
    {
      id: 'harmonic',
      title: t('Never reaching a ceiling', 'Sans plafond', 'どこまでも増える和'),
      references: ['DirichletSum', 'PeriodicDirichletL'],
      expression: '{DirichletSum[{1,1,1,1,1,1,1,1},1],PeriodicDirichletL[{1,-1},1]}',
      steps: [
        {
          heading: t('Take a shorter step', 'Raccourcir le pas', '歩幅を小さくする'),
          body: t(
            'Walk one meter, then half a meter, then a third, then a quarter. Continue by dividing one by the step number. The steps shrink. Is there a wall we can never reach?',
            'Avançons d’un mètre, puis d’un demi, d’un tiers et d’un quart. Divisons toujours un par le numéro du pas. Les pas raccourcissent. Y a-t-il un mur qu’on ne pourra jamais atteindre ?',
            '1 m、次は半分、次は 3 分の 1、4 分の 1 と進みます。毎回 1 を歩数で割るので歩幅は小さくなります。どうしても届かない壁があるでしょうか。',
          ),
          formula: 'H_n=1+\\frac12+\\cdots+\\frac1n',
        },
        {
          heading: t('Bundle the steps', 'Regrouper les pas', '歩みをまとめる'),
          body: t(
            'Pair steps three and four. Each is at least a quarter. Bundle steps five through eight. Each is at least an eighth. Every doubling adds a fresh group worth at least half a meter, so any fixed wall is reachable.',
            'Regroupons les pas trois et quatre. Chacun vaut au moins un quart. Du cinquième au huitième, chacun vaut au moins un huitième. Chaque doublement ajoute au moins un demi-mètre. On atteint donc tout mur à distance finie.',
            '3、4 歩目はそれぞれ少なくとも 4 分の 1。5 から 8 歩目はそれぞれ少なくとも 8 分の 1。歩数を倍にするたびに少なくとも半メートル増えるので、有限の距離ならいつか届きます。',
          ),
          formula: '\\underbrace{\\frac15+\\frac16+\\frac17+\\frac18}_{\\ge 4/8}',
        },
        {
          heading: t('Walk backward every other time', 'Reculer un pas sur deux', '一歩おきに戻る'),
          body: t(
            'Alternate the signs. The forward and backward moves now squeeze the finish point between successive landings. This periodic change makes the series converge to the natural logarithm of two.',
            'Alternons les signes. Les pas en avant et en arrière encadrent le point d’arrivée entre deux positions successives. Ce changement périodique fait converger la série vers le logarithme naturel de deux.',
            '符号を交互にします。進んでは戻ることで、続く二つの到着点が終点を挟みます。この周期的な変更で級数は 2 の自然対数に収束します。',
          ),
          formula: '1-\\tfrac12+\\tfrac13-\\tfrac14+\\cdots=\\ln2',
        },
      ],
    },
    {
      id: 'pole',
      title: t('Cut away a growing area', 'Retirer une aire croissante', '増大する面積を取り除く'),
      references: ['RealFunction', 'RegularizedDirichletL'],
      expression: '{RealFunction["zeta",{2}],RealFunction["zeta",{11/10}],RegularizedDirichletL[{1},1]}',
      steps: [
        {
          heading: t('Turn up the exponent', 'Augmenter l’exposant', '指数を上げる'),
          body: t(
            'Keep all signs positive and raise each denominator to a power s. At two the sum settles near 1.645. It converges for every real s greater than one. We call that sum ζ(s).',
            'Gardons les signes positifs et élevons les dénominateurs à une puissance s. En deux, la somme approche 1,645. Elle converge pour tout réel s supérieur à un. Cette somme s’appelle ζ(s).',
            '符号をすべて正にして分母を s 乗します。2 乗なら和は約 1.645。実数 s が 1 より大きければ収束します。この和を ζ(s) と呼びます。',
          ),
          formula: '\\zeta(s)=\\sum_{n=1}^{\\infty}n^{-s}',
        },
        {
          heading: t('Find the runaway part', 'Repérer la partie divergente', '発散する部分を見つける'),
          body: t(
            'Draw a rectangle of width one starting at each integer n, with height one over n to the power s. The falling curve fits below. Its area is 1/(s − 1). As s approaches one from above, this part grows without bound. It is the pole term.',
            'À partir de chaque entier n, traçons un rectangle de largeur un et de hauteur n puissance moins s. La courbe décroissante passe dessous. Son aire vaut 1/(s − 1). Quand s tend vers un par valeurs supérieures, cette partie croît sans limite. C’est le terme du pôle.',
            '各整数 n から幅 1、高さ n の −s 乗の長方形を描きます。右下がりの曲線はその下にあり、面積は 1/(s − 1)。s が上から 1 に近づくとこの部分は限りなく増えます。これが極の項です。',
          ),
          formula: '\\int_1^\\infty x^{-s}\\,dx=\\frac1{s-1}',
        },
        {
          heading: t('Keep only the caps', 'Ne garder que les écarts', 'はみ出た部分を残す'),
          body: t(
            'Subtract the curved area before approaching one. The small caps left above it have a finite total. At one this limit is Euler’s constant γ. Regularization records that gap. The original harmonic sum still diverges.',
            'Retirons l’aire sous la courbe avant d’approcher un. Les petits écarts au-dessus ont une somme finie. En un, cette limite est la constante d’Euler γ. La régularisation retient cet écart. La série harmonique diverge toujours.',
            '1 に近づく前に曲線の下の面積を引きます。上に残る小さな部分の和は有限です。1 での極限がオイラー定数 γ です。正則化でこの差を取り出せます。元の調和級数は依然として発散します。',
          ),
          formula: '\\lim_{s\\to1}\\left(\\zeta(s)-\\frac1{s-1}\\right)=\\gamma',
        },
      ],
    },
    {
      id: 'mirror',
      title: t('A hidden mirror', 'Une symétrie cachée', '隠れた対称性'),
      references: ['GammaR', 'CompletedZeta', 'CompletedZetaDerivative'],
      expression:
        '{GammaR[2],CompletedZeta[2],CompletedZeta[-1],CompletedZetaDerivative[2],CompletedZetaDerivative[-1]}',
      steps: [
        {
          heading: t('Change the scale', 'Changer d’échelle', '尺度を変える'),
          body: t(
            'A symmetry appears after multiplying by a scale factor built from the gamma function. The result is called completed zeta, Λ. At two the factor is 1/π, so the value becomes π/6.',
            'Une symétrie apparaît après multiplication par un facteur construit avec la fonction gamma. On obtient la fonction zêta complétée Λ. En deux le facteur vaut 1/π, ce qui donne π/6.',
            'ガンマ関数で作った係数を掛けると対称性が現れます。得られるのは完備ゼータ関数 Λ です。2 では係数が 1/π なので値は π/6 です。',
          ),
          formula: '\\Lambda(s)=\\pi^{-s/2}\\Gamma(s/2)\\zeta(s)',
        },
        {
          heading: t('Reflect across one half', 'Réfléchir autour de un demi', '1/2 を軸に映す'),
          body: t(
            'Analytic continuation extends the function beyond the region where its sum works. Its functional equation pairs points equally far from one half. Reflect two across that center to get minus one. Both completed values agree, even though adding all the positive integers would diverge.',
            'Le prolongement analytique étend la fonction au-delà du domaine de convergence de la série. Son équation fonctionnelle associe les points équidistants de un demi. Le reflet de deux est moins un. Les valeurs complétées coïncident, même si la somme des entiers positifs diverge.',
            '解析接続で、級数が収束する範囲の外にも関数を延ばせます。関数等式は 1/2 から等距離の点を結びます。2 を映すと −1。完備した値は一致しますが、正の整数をそのまま足す級数は発散します。',
          ),
          formula: '\\Lambda(1-s)=\\Lambda(s)',
        },
        {
          heading: t('The slopes point opposite ways', 'Les pentes s’opposent', '傾きは反対向きに'),
          body: t(
            'Move a little to the right at two. Its mirror moves the same amount to the left at minus one. The heights still match. Dividing their equal changes by opposite steps gives opposite derivatives. The notebook checks both slopes.',
            'Avançons un peu à droite de deux. Son reflet recule d’autant à gauche de moins un. Les hauteurs coïncident toujours. En divisant les variations égales par des pas opposés, on trouve des dérivées opposées. Le carnet vérifie les deux pentes.',
            '2 から少し右へ動くと、鏡の点は −1 から同じだけ左へ動きます。高さの変化は同じです。逆向きの歩幅で割れば導関数の符号も逆になります。ノートで二つの傾きを確認できます。',
          ),
          formula: "\\Lambda'(-1)=-\\Lambda'(2)",
        },
      ],
    },
  ],
} satisfies Course

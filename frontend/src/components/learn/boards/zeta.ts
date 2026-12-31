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
          note: t(
            'The first two landings are 1 and 1/2. The next two, 5/6 and 7/12, narrow the interval. The remaining uncertainty never exceeds the next step.',
            'Les deux premières positions sont 1 et 1/2. Les deux suivantes, 5/6 et 7/12, resserrent l’intervalle. L’incertitude restante ne dépasse jamais le pas suivant.',
            '最初の二つの位置は 1 と 1/2。次の 5/6 と 7/12 で区間が狭くなります。残りの誤差は次の歩幅を超えません。',
          ),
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
            'Changing direction made our walk settle. Could we keep moving forwards and shorten the steps instead? Raise each denominator to a power s. At s = 2 the distance settles near 1.645 metres. The sum has a finite limit for every real s above one. We call it ζ(s), read “zeta of s”.',
            'Changer de direction a limité la marche. Et si l’on avançait toujours en raccourcissant les pas ? Élevons chaque dénominateur à une puissance s. Pour s = 2 la distance se stabilise vers 1,645 mètre. La somme a une limite finie pour tout réel s supérieur à un. On l’appelle ζ(s), « zêta de s ».',
            '向きを変えると行き先が定まりました。前進だけでも歩幅をもっと縮めればどうでしょう。各分母を s 乗します。s = 2 なら距離は約 1.645 メートルに近づきます。1 より大きい実数 s では常に和に有限の極限があり、ζ(s) と書いてゼータ関数と呼びます。',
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
          note: t(
            'At s = 1.1 the area under the curve alone is 10. At 1.01 it is 100. The staircase has to be taller still.',
            'En s = 1,1 la courbe à elle seule couvre déjà une aire de 10. En 1,01 l’aire vaut 100. L’escalier couvre encore davantage.',
            's = 1.1 で曲線の下の面積だけでも 10。1.01 なら 100。階段の面積はそれより大きくなります。',
          ),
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
            'The sum for ζ(s) works to the right of one. To discover what happens on the other side, first change its scale. The gamma function Γ extends factorials, with Γ(1) = 1. At s = 2 the scale is 1/π, turning ζ(2) = π²/6 into π/6. This rescaled function is completed zeta, Λ.',
            'La somme de ζ(s) fonctionne à droite de un. Pour découvrir l’autre côté, changeons d’abord l’échelle. La fonction gamma Γ prolonge les factorielles, avec Γ(1) = 1. En s = 2 le facteur 1/π transforme ζ(2) = π²/6 en π/6. On obtient la fonction zêta complétée Λ.',
            'ζ(s) の和が使えるのは 1 より右側です。反対側を調べる準備に尺度を変えます。ガンマ関数 Γ は階乗を広げた関数で Γ(1) = 1。s = 2 では 1/π 倍するので ζ(2) = π²/6 が π/6 になります。これが完備ゼータ関数 Λ です。',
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
          note: t(
            'Think of extending a curve by matching its local power series wherever the next piece overlaps. The new rule must agree with the old one wherever both work.',
            'Imaginez une courbe prolongée par des séries locales qui coïncident à chaque chevauchement. Là où les deux règles fonctionnent, elles doivent donner la même valeur.',
            '局所的なべき級数を重なる範囲で一致させながら曲線を延ばすと考えます。新旧の規則が両方使える場所では値が一致します。',
          ),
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

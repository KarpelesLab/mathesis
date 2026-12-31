import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'periods',
  title: t('Periods of a modular form', 'Périodes d’une forme modulaire', 'モジュラー形式の周期'),
  subtitle: t(
    'Why do two areas under a curve have the exact ratio 691 to 1620?',
    'Pourquoi deux aires sous une courbe sont-elles dans le rapport exact de 691 à 1620 ?',
    '曲線の下の二つの面積の比がちょうど 691 対 1620 になるのはなぜでしょうか。',
  ),
  lessons: [
    {
      id: 'moments',
      title: t('Weigh a hill', 'Peser une colline', '山の重みを変える'),
      references: ['DiscriminantL', 'RealFunction'],
      expression: '{DiscriminantL[6],5!/(2*Pi)^6,RealFunction["delta_completed_l",{6}]}',
      steps: [
        {
          heading: t('Read the horizontal scale', 'Lire l’échelle horizontale', '横軸を読む'),
          body: t(
            'Start at one. Move a tick to the right and the number doubles. Move left and it halves. This scale fits very small and very large positive numbers on the same page. Call the number y and the horizontal coordinate x, its natural logarithm.',
            'Partons de un. Une graduation à droite double le nombre, une à gauche le divise par deux. Cette échelle réunit des nombres positifs très petits et très grands. Appelons y le nombre et x sa position horizontale, le logarithme naturel de y.',
            '1 から始めて右へ 1 目盛り進むと 2 倍、左へ進むと半分。小さな正の数も大きな数も一緒に表示できます。数を y、横軸の位置をその自然対数 x とします。',
          ),
          formula: 'x=\\ln y,\\qquad y=e^x',
        },
        {
          heading: t('Give each slice a weight', 'Pondérer chaque tranche', '細い帯に重みをつける'),
          body: t(
            'The blue hill comes from evaluating a modular form called Δ at points iy on the imaginary axis. Multiply the height at each y by y. This favors the right side. The new area is called a period. Here the word period means an integral.',
            'La colline bleue donne les valeurs de la forme modulaire Δ aux points iy de l’axe imaginaire. Multiplions chaque hauteur par y. La droite est favorisée. La nouvelle aire est une période, mot qui désigne ici une intégrale.',
            '青い山は虚軸上の点 iy でモジュラー形式 Δ の値を測ったもの。各点の高さに y を掛けると右側が重くなります。新しい面積を周期と呼びます。ここでいう周期とは積分のことです。',
          ),
          formula: '\\Lambda(1)=\\int_{-\\infty}^{\\infty}y\\,\\Delta(iy)\\,dx',
          animated: true,
          note: t(
            'The symbol i marks a quarter turn. For instance, 2i is the point two units above zero. We use the positive height y to choose the point where Δ is evaluated.',
            'Le symbole i marque un quart de tour. Par exemple, 2i se trouve deux unités au-dessus de zéro. La hauteur positive y indique où évaluer Δ.',
            'i は 90 度の回転を表します。例えば 2i は 0 から上に 2 の点です。正の高さ y で Δ を測る位置を選びます。',
          ),
        },
        {
          heading: t('Raise the weight to six', 'Passer à la puissance six', '6 乗の重みに変える'),
          body: t(
            'Now use y⁶. The area becomes about 0.001545. We call it the completed L-value at six. The ordinary L-value is about 0.7921. Completion multiplies this by a factor that comes from integrating exponential terms. The notebook shows all three numbers.',
            'Avec y⁶, l’aire devient environ 0,001545. C’est la valeur de la fonction L complétée en six. La valeur ordinaire est proche de 0,7921. Pour la compléter, on applique un facteur issu de l’intégration des termes exponentiels. Le carnet affiche les trois nombres.',
            'y⁶ を使うと面積は約 0.001545。これが完備 L 関数の 6 での値です。通常の L 関数の値は約 0.7921。指数関数の項を積分するときに現れる係数を掛けると完備化できます。ノートで三つの値を確認できます。',
          ),
          formula: '\\Lambda(6)=\\frac{5!}{(2\\pi)^6}L(\\Delta,6)',
          note: t(
            'In Λ(s) the number s tells us to multiply the original height by yˢ. For instance, at y = 2 the sixth weight is 64 and at y = 1/2 it is 1/64.',
            'Dans Λ(s), le nombre s indique que la hauteur initiale est multipliée par yˢ. En y = 2 le sixième poids vaut 64, en y = 1/2 il vaut 1/64.',
            'Λ(s) の s は元の高さに yˢ を掛ける指定です。6 乗なら y = 2 で重み 64、y = 1/2 で 1/64 です。',
          ),
        },
      ],
    },
    {
      id: 'reflection',
      title: t('Fold the scale at one', 'Plier l’échelle en un', '1 で目盛りを折る'),
      references: ['RealFunction'],
      expression: '{RealFunction["delta_completed_l",{2}],RealFunction["delta_completed_l",{10}]}',
      steps: [
        {
          heading: t('Trade halves for doubles', 'Échanger moitiés et doubles', '半分と 2 倍を交換する'),
          body: t(
            'Compare areas built from the same hill Δ(iy) with different weights. Start with y². On the logarithmic scale fold at y = 1. A half moves to two and a quarter to four. Each point meets its reciprocal because their logarithms have opposite signs.',
            'Comparons les aires de la même colline Δ(iy) avec des poids différents. Partons de y². Sur l’échelle logarithmique plions en y = 1. Un demi rejoint deux et un quart rejoint quatre. Chaque point rencontre son inverse car leurs logarithmes sont opposés.',
            '同じ山 Δ(iy) に違う重みをつけた面積を比べます。まず y²。対数目盛りを y = 1 で折ると 1/2 が 2 に、1/4 が 4 に重なります。対数の符号が反対なので各点が逆数と出会います。',
          ),
          formula: '\\ln(1/y)=-\\ln y',
        },
        {
          heading: t('Follow one height across', 'Suivre une hauteur', '一つの高さを追いかける'),
          body: t(
            'Δ has weight twelve. That means replacing y with its reciprocal multiplies this hill by y¹². The factor for our weighted area changes to y⁻². Together they give y¹⁰. The reflected curve is exactly the curve for ten, so their areas match.',
            'Δ est de poids douze. Remplacer y par son inverse multiplie cette colline par y¹². Le facteur de pondération devient y⁻². Ensemble ils donnent y¹⁰. La courbe réfléchie est exactement celle de dix, les aires coïncident.',
            'Δ の重さは 12 で、y を逆数にすると山の高さは y¹² 倍になります。面積の重みは y⁻² に変わります。合わせて y¹⁰。鏡に映した曲線は 10 の曲線と一致し、面積も同じです。',
          ),
          formula: '(1/y)^2\\Delta(i/y)=y^{10}\\Delta(iy)',
          animated: true,
        },
        {
          heading: t('Line up eleven areas', 'Aligner onze aires', '十一の面積を並べる'),
          body: t(
            'In weight twelve the integers from one to eleven are called critical. Draw a bar for the area at each. Reflection pairs one with eleven, two with ten and so on. Six is its own partner. This symmetry is the functional equation at those integers.',
            'Pour le poids douze les entiers de un à onze sont dits critiques. Une barre par aire suffit pour voir les paires. Un rejoint onze, deux rejoint dix et ainsi de suite. Six reste fixe. Cette symétrie est l’équation fonctionnelle en ces entiers.',
            '重さ 12 では 1 から 11 の整数を臨界点と呼びます。各面積を棒で表すと 1 と 11、2 と 10 のように対になります。6 は自分自身が相手です。この対称性は整数での関数等式です。',
          ),
          formula: '\\Lambda(s)=\\Lambda(12-s)',
        },
      ],
    },
    {
      id: 'relations',
      title: t(
        'From symmetry to an exact fraction',
        'De la symétrie à la fraction exacte',
        '対称性から正確な分数へ',
      ),
      references: ['RealFunction', 'N'],
      expression: '{RealFunction["delta_completed_l",{3}]/RealFunction["delta_completed_l",{1}],N[691/1620]}',
      steps: [
        {
          heading: t('Give the integral a detour', 'Faire un détour', '積分を遠回りさせる'),
          body: t(
            'Reflection pairs equal areas. Another symmetry links different areas. For these integrals of Δ we can go straight up from zero or detour along an arc to one before going up. Modular transformations return both pieces to the vertical axis. Expanding powers now gives linear equations between periods.',
            'La réflexion associe des aires égales. Une autre symétrie relie des aires différentes. Pour ces intégrales de Δ, montons depuis zéro ou suivons un arc jusqu’à un avant de monter. Des transformations modulaires ramènent les deux morceaux à l’axe vertical. Développer les puissances relie les périodes par des équations linéaires.',
            '鏡映は等しい面積を結びます。別の対称性で大きさの違う面積も結べます。Δ のこの積分では 0 から真上に進む代わりに 1 まで円弧をたどってから上がれます。モジュラー変換で両区間を縦軸に戻し、べきを展開すると周期どうしの一次方程式が得られます。',
          ),
          formula: 'C_j=\\int_0^{i\\infty}z^j\\Delta(z)\\,dz=i^{j+1}\\Lambda(j+1)',
          note: t(
            'The letter z tracks the path. On the vertical path z = iy and dz = i dy. Since dx = dy/y on the log scale, integrating zʲ gives the same weights as the period with index j + 1, up to a power of i.',
            'La lettre z suit le chemin. Sur la verticale z = iy et dz = i dy. Comme dx = dy/y sur l’échelle logarithmique, le facteur zʲ donne les poids de la période d’indice j + 1, à une puissance de i près.',
            'z は道に沿って動きます。縦の道では z = iy、dz = i dy。対数目盛りで dx = dy/y なので、zʲ の重みは i のべきの分を除けば添字 j + 1 の周期に対応します。',
          ),
        },
        {
          heading: t('Sort odd from even', 'Séparer pairs et impairs', '奇数と偶数に分ける'),
          body: t(
            'Powers of i separate the real and imaginary parts. The resulting Manin relations leave one free scale among the even indices, but two degrees of freedom among the odd ones. One more property selects Δ. Applying the Hecke operator T₂ multiplies it by −24, providing additional equations.',
            'Les puissances de i séparent parties réelles et imaginaires. Les relations de Manin laissent un facteur libre aux indices pairs et deux degrés de liberté aux impairs. Une propriété de Δ donne d’autres équations. L’opérateur de Hecke T₂ la multiplie par −24.',
            'i のべきで実部と虚部が分かれます。得られるマニン関係式では、偶数側の自由度は一つ、奇数側は二つ。さらにヘッケ作用素 T₂ が Δ を −24 倍する性質から式が加わります。',
          ),
          formula: 'T_2\\Delta=-24\\Delta',
          note: t(
            'One free scale means that choosing the first area fixes all the others in that group. Two degrees of freedom would leave one further choice.',
            'Un seul facteur libre signifie que choisir la première aire fixe toutes les autres du groupe. Deux degrés de liberté laisseraient encore un choix.',
            '自由度が一つならグループの最初の面積を決めると残りも決まります。二つならもう一つ選ぶ必要があります。',
          ),
        },
        {
          heading: t('Measure relative to one', 'Prendre un comme référence', '1 を基準に測る'),
          body: t(
            'Now all odd periods are fixed relative to the first one. Exact elimination in puremp’s critical_periods gives 691 over 1620 for the third. The notebook compares two decimal approximations. The linear equations explain why the match holds to every digit.',
            'Les périodes impaires sont maintenant déterminées par la première. L’élimination exacte de critical_periods dans puremp donne 691 sur 1620 pour la troisième. Le carnet compare deux approximations décimales. Les équations expliquent pourquoi tous les chiffres concordent.',
            '奇数の周期は最初の値を基準にすべて決まります。puremp の critical_periods で厳密に消去すると 3 番目の比は 691/1620。ノートでは近似値を比較できます。すべての桁が一致する理由は連立方程式にあります。',
          ),
          formula: '\\frac{\\Lambda(3)}{\\Lambda(1)}=\\frac{691}{1620}',
        },
      ],
    },
  ],
} satisfies Course

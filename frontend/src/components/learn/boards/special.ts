import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'special',
  title: t('A factorial between the integers', 'Une factorielle entre les entiers', '整数の間の階乗'),
  subtitle: t(
    'What would half a factorial mean, and why would a circle have anything to do with it?',
    'Que signifie la factorielle de ½, et que vient faire un cercle ici ?',
    '½ の階乗とは何でしょう。そこに円が関わるのはなぜでしょうか。',
  ),
  lessons: [
    {
      id: 'factorial',
      title: t('Counting arrangements', 'Compter les arrangements', '並べ方を数える'),
      references: ['Factorial', 'Gamma'],
      expression: '{0!,1!,2!,3!,4!,Gamma[5]}',
      steps: [
        {
          heading: t('Three places in a row', 'Trois places en ligne', '横一列に三つ'),
          body: t(
            'Arrange three different beads. There are three choices for the first place. After each choice two colors remain for the second. The last place takes the only bead left. Read down the six possible rows. We call this count three factorial.',
            'Alignons trois perles différentes. Il y a trois choix pour la première place. Pour chaque choix, deux couleurs restent possibles à la deuxième. La dernière place prend la seule perle restante. Les six lignes montrent toutes les possibilités. Ce nombre est la factorielle de trois.',
            '色の違うビーズを三つ並べます。最初の場所には 3 通り、どれを選んでも次は 2 通り。最後は残った 1 個です。並べ方は図の 6 通り。この数を 3 の階乗と呼びます。',
          ),
          formula: '3!=3\\cdot2\\cdot1=6',
          animated: true,
        },
        {
          heading: t('One more bead', 'Une perle de plus', 'ビーズをもう一つ'),
          body: t(
            'Place a new golden bead in each gap, including the two ends. Each old row produces four new rows. Every new row has a unique parent, since removing the gold bead restores the old order. This explains the multiplication rule.',
            'Glissons une perle dorée dans chaque espace, extrémités comprises. Chaque ligne donne quatre nouvelles lignes. En retirant la perle dorée, on retrouve sans ambiguïté la ligne de départ. Voilà pourquoi on multiplie.',
            '両端を含めた隙間に金色のビーズを入れます。元の 1 列から 4 列ずつできます。金色を取り除けば、元の列が一意に分かります。これが掛け算になる理由です。',
          ),
          formula: '4!=4\\cdot 3!=24',
          animated: true,
        },
        {
          heading: t('Between two dots', 'Entre deux points', '二つの点の間'),
          body: t(
            'Plot each count against the number of beads. Even zero beads have one arrangement, the empty row. A smooth line through these dots would suggest a value for ½ factorial. Many curves fit. We want one that keeps the rule for adding a bead.',
            'Plaçons chaque nombre de rangements en fonction du nombre de perles. Même zéro perle donne un rangement, la ligne vide. Une courbe lisse suggérerait une valeur pour la factorielle de ½. De nombreuses courbes conviennent. Cherchons-en une qui conserve la règle d’ajout d’une perle.',
            '横軸をビーズの個数、縦軸を並べ方の数にします。0 個にも空の列という 1 通りがあります。点を滑らかに結べば ½ の階乗が読めそうですが、曲線はいくらでも引けます。1 個追加する規則を保つものを探しましょう。',
          ),
          formula: 'F(0)=1,\\qquad F(x+1)=(x+1)F(x)',
        },
      ],
    },
    {
      id: 'gamma',
      title: t('An area that counts', 'Une aire qui sait compter', '並べ方を表す面積'),
      references: ['Gamma', 'RealFunction', 'RealFunctions'],
      expression: '{RealFunctions["gamma"],RealFunction["gamma",{7/2},128],Gamma[5/2]*5/2}',
      steps: [
        {
          heading: t('Start with one unit of area', 'Commencer par une aire de un', '面積 1 から始める'),
          body: t(
            'Imagine a quantity that loses the same fraction in each unit of time. Choose units so that its rate of loss equals its current amount. The curve starts at one and approaches zero. Its area adds up everything lost, exactly one. This gives our starting value F(0).',
            'Imaginons une quantité qui perd la même proportion à chaque unité de temps. Choisissons des unités où sa vitesse de perte égale sa valeur. La courbe part de un et tend vers zéro. Son aire additionne toutes les pertes, soit exactement un. Voici F(0).',
            '一定時間ごとに同じ割合で減る量を考えます。減る速さが今の量に等しくなる時間単位を選びます。曲線は 1 から 0 に近づき、面積は減った量の合計、つまりちょうど 1。これが出発点 F(0) です。',
          ),
          formula: 'F(0)=\\int_0^\\infty e^{-t}\\,dt=1',
          animated: true,
        },
        {
          heading: t('Give later moments more weight', 'Donner plus de poids à la suite', '遅い時刻に重みを付ける'),
          body: t(
            'Multiply the height at time t by t raised to x. For positive x the early part below t = 1 shrinks and the later part grows. The exponential still wins far to the right, so the total area stays finite. At x = 2 this area is two.',
            'Multiplions la hauteur à l’instant t par t à la puissance x. Pour x positif, la partie avant t = 1 diminue, la suite augmente. L’exponentielle l’emporte au loin et l’aire reste finie. Pour x = 2, cette aire vaut deux.',
            '時刻 t の高さに t の x 乗を掛けます。x が正なら t = 1 より前は低く、後は高くなります。十分右では指数関数の減少が勝つので、面積は有限です。x = 2 で面積は 2 になります。',
          ),
          formula: 'F(x)=\\int_0^\\infty t^x e^{-t}\\,dt\\quad(x>-1)',
          animated: true,
        },
        {
          heading: t('Why the rule survives', 'Pourquoi la règle tient', '規則が成り立つ理由'),
          body: t(
            'Compare the gold and mint curves. Their difference is the derivative of t³e⁻ᵗ. That function starts and ends at zero, so the areas where one curve wins exactly cancel the areas where the other wins. This gives F(3) = 3F(2). The same product rule works for fractional powers.',
            'Comparons les courbes or et menthe. Leur différence est la dérivée de t³e⁻ᵗ. Cette fonction part et revient à zéro. L’aire où une courbe domine compense donc exactement celle où l’autre domine. Ainsi F(3) = 3F(2). La même règle du produit vaut aux puissances fractionnaires.',
            '金色とミント色の曲線の差は t³e⁻ᵗ の導関数です。この関数は 0 から始まり 0 に戻るので、片方が上にある部分と、もう片方が上にある部分の面積が一致します。よって F(3) = 3F(2)。積の微分則は分数の指数でも使えます。',
          ),
          formula: "(t^3e^{-t})'=3t^2e^{-t}-t^3e^{-t}",
          note: t(
            'The usual name for this area shifts the input by one. F(x) = Γ(x + 1).',
            'Le nom habituel de cette aire décale l’entrée de un. F(x) = Γ(x + 1).',
            'この面積は引数を 1 ずらしたガンマ関数 F(x) = Γ(x + 1) です。',
          ),
        },
      ],
    },
    {
      id: 'bell',
      title: t('Why π appears', 'Pourquoi π apparaît', 'なぜ π が現れる？'),
      references: ['Gamma', 'SqrtPi', 'RealFunction'],
      expression: '{RealFunction["gamma",{1/2}],SqrtPi,Gamma[3/2],SqrtPi/2}',
      steps: [
        {
          heading: t('Turn a half power into a bell', 'Une demi-puissance devient une cloche', '半乗から釣り鐘へ'),
          body: t(
            'Our rule gives F(½) = ½ F(−½). To find the second area, substitute t = u². The troublesome factor 1/√t becomes 1/u and the width dt becomes 2u du. The u cancels. Twice the area on the positive side is the whole symmetric bell.',
            'La règle donne F(½) = ½ F(−½). Pour la seconde aire, posons t = u². Le facteur 1/√t devient 1/u et la largeur dt vaut 2u du. Les u se simplifient. Deux fois l’aire du côté positif donne la cloche symétrique entière.',
            '規則より F(½) = ½ F(−½)。後者の面積で t = u² と置くと、1/√t は 1/u に、幅 dt は 2u du になります。u が消え、正の側の面積の 2 倍、つまり左右対称な釣り鐘全体の面積が残ります。',
          ),
          formula: 'A=F(-\\tfrac12)=\\int_{-\\infty}^\\infty e^{-u^2}\\,du',
          animated: true,
        },
        {
          heading: t('Multiply two bell curves', 'Multiplier deux cloches', '釣り鐘を二つ掛ける'),
          body: t(
            'Copy the bell along a perpendicular axis. At each point multiply the two heights. The volume under the resulting hill is A times A, because each parallel slice is a scaled copy of the first bell. Equal heights now lie on circles. Only the distance r from the center matters.',
            'Plaçons une deuxième cloche sur un axe perpendiculaire. Multiplions les hauteurs en chaque point. Chaque coupe parallèle reproduit la première cloche à une échelle différente. Le volume vaut donc A fois A. À hauteur égale, les points forment des cercles. Seule compte la distance r au centre.',
            '垂直な方向にも同じ釣り鐘を置き、各点で二つの高さを掛けます。平行に切った断面は最初の釣り鐘を伸縮した形なので、山の体積は A と A の積です。高さは中心からの距離 r だけで決まり、等しい高さの点は円を描きます。',
          ),
          formula: 'e^{-u^2}e^{-v^2}=e^{-(u^2+v^2)}=e^{-r^2}',
          animated: true,
        },
        {
          heading: t(
            'Stack thin circular walls',
            'Additionner de fines parois circulaires',
            '薄い円筒を足し合わせる',
          ),
          body: t(
            'A thin wall of radius r has circumference 2πr, height e⁻ʳ² and thickness dr. Add the volumes. Substituting t = r² changes 2r dr into dt. The remaining integral is precisely the unit area we started with. So A² = π, and half a factorial is √π/2, about 0.886.',
            'Une paroi de rayon r a pour tour 2πr, hauteur e⁻ʳ² et épaisseur dr. Additionnons les volumes. Avec t = r², le produit 2r dr devient dt. Il reste exactement l’aire unité du départ. Ainsi A² = π et la factorielle de ½ vaut √π/2, soit environ 0,886.',
            '半径 r の薄い円筒は、周の長さ 2πr、高さ e⁻ʳ²、厚さ dr。体積を足し合わせ、t = r² と置くと 2r dr が dt になります。残るのは最初に見た面積 1。したがって A² = π で、½ の階乗は √π/2、約 0.886 です。',
          ),
          formula: 'A^2=\\int_0^\\infty 2\\pi r e^{-r^2}\\,dr=\\pi',
          animated: true,
        },
      ],
    },
  ],
} satisfies Course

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
            'We want a curve that starts at 0! = 1 and keeps the factorial rule between integers. Try building each value as an area. Start with one unit of a substance whose rate of loss equals the amount left. The rate falls towards zero. Its total area counts the entire unit lost.',
            'Cherchons une courbe qui part de 0! = 1 et garde la règle factorielle entre les entiers. Construisons chaque valeur comme une aire. Une substance part d’une unité et se perd à un rythme égal à la quantité restante. Ce rythme tend vers zéro. Son aire totale mesure l’unité perdue.',
            '0! = 1 から始まり、整数の間でも階乗の規則を保つ曲線が目標です。値を面積で作ってみます。初めに量が 1 で、残量と同じ速さで減る物質を考えます。減る速さは 0 に近づき、そのグラフの面積は失った全量 1 です。',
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
          note: t(
            'The two letters play different roles. The clock t runs from zero onwards. The fixed exponent x chooses which factorial to measure.',
            'Les deux lettres ont des rôles distincts. Le temps t s’écoule à partir de zéro. L’exposant fixe x choisit la factorielle à mesurer.',
            '文字の役割を分けます。時刻 t は 0 から進み、固定した指数 x が求めたい階乗を選びます。',
          ),
        },
        {
          heading: t('Why the rule survives', 'Pourquoi la règle tient', '規則が成り立つ理由'),
          body: t(
            'Gold measures three copies of F(2) and mint measures F(3). Subtract the heights. The difference is the rate of change of t³e⁻ᵗ. Adding up a rate gives the net change. Here the function starts at zero and returns towards zero, so the two areas agree. The same argument works for fractional exponents.',
            'En or on mesure trois fois F(2), en vert F(3). La différence des hauteurs est la vitesse de variation de t³e⁻ᵗ. Cumuler une vitesse donne la variation totale. La fonction part de zéro et tend vers zéro, donc les deux aires coïncident. Ce raisonnement vaut aussi pour les exposants fractionnaires.',
            '金色の面積は F(2) の 3 倍、緑は F(3)。高さの差は t³e⁻ᵗ の変化の速さです。変化の速さを積み上げると全体の変化になります。初めは 0、最後も 0 に近づくので面積は一致します。分数の指数でも同じ考えが使えます。',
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
            'To find half a factorial, take one step back in the rule F(x) = xF(x − 1). We need half the area F(−½). This area has a factor 1/√t. Let t = u² so that the width dt becomes 2u du. The u cancels, leaving twice the right half of a symmetric bell.',
            'Pour trouver la factorielle de ½, reculons d’un pas dans la règle F(x) = xF(x − 1). Il faut la moitié de l’aire F(−½). Elle contient un facteur 1/√t. Posons t = u². La largeur dt devient 2u du. Les u se simplifient et il reste deux fois la moitié droite d’une cloche symétrique.',
            '1/2 の階乗を求めるため F(x) = xF(x − 1) で一歩戻ります。必要なのは F(−½) の面積の半分です。面積の式には 1/√t があります。t = u² と置くと幅 dt が 2u du になり、u が消えて左右対称な釣り鐘の右半分の 2 倍になります。',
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
          note: t(
            'Since A is positive, A² = π means A = √π. The extra factor ½ comes from the factorial rule, giving Γ(3/2) = √π/2.',
            'A est positif, donc A² = π donne A = √π. Le facteur ½ vient de la règle factorielle et donne Γ(3/2) = √π/2.',
            'A は正なので A² = π から A = √π。階乗の規則でさらに 1/2 を掛けて Γ(3/2) = √π/2 です。',
          ),
        },
      ],
    },
  ],
} satisfies Course

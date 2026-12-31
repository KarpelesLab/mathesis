import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'integral',
  title: t('Certified integration', 'Intégration certifiée', '保証付き積分'),
  subtitle: t(
    'How can three measurements put a guarantee on the area under a curve?',
    'Comment trois mesures peuvent-elles garantir l’aire sous une courbe ?',
    '3 か所で高さを測って、曲線の下の面積をどう保証できるでしょうか。',
  ),
  lessons: [
    {
      id: 'bounds',
      title: t('Paint between two limits', 'Peindre entre deux limites', '面積を上下から挟む'),
      references: ['CertifiedIntegral'],
      expression: 'CertifiedIntegral[x^2,{x,0,1},8]',
      steps: [
        {
          heading: t('How much paint?', 'Quelle quantité de peinture ?', '必要なペンキの量は？'),
          body: t(
            'Paint a panel one meter wide whose top edge rises like x squared. Every square meter takes a liter. Covering the entire square would cost one liter, but some of that paint would miss the panel. The amount we need is the area under the curve, called an integral.',
            'Peignons un panneau d’un mètre de large dont le bord supérieur suit la courbe x au carré. Il faut un litre par mètre carré. Le carré entier demanderait un litre, dont une partie passerait à côté du panneau. L’aire sous la courbe, appelée intégrale, donne la quantité nécessaire.',
            '幅 1 m、上端の高さが x の 2 乗に沿って高くなる板を塗ります。1 平方メートルに 1 リットル必要です。正方形全体では 1 リットルですが、板のない部分にも塗ってしまいます。必要な量は曲線の下の面積、つまり積分で分かります。',
          ),
          formula: 'A=\\int_0^1 x^2\\,dx',
        },
        {
          heading: t('Cut out four strips', 'Découper quatre bandes', '4 本の帯に分ける'),
          body: t(
            'On each strip find the lowest and highest point. Here the top always rises, so the ends give these heights. The green rectangles fit entirely inside the panel. Including the gold caps covers every last piece. Our answer is trapped between those totals.',
            'Cherchons sur chaque bande le point le plus bas et le plus haut. Le bord monte toujours, les extrémités suffisent donc ici. Les rectangles verts tiennent dans le panneau. Avec les chapeaux dorés, tout le panneau est couvert. L’aire se trouve entre les deux totaux.',
            '各帯の最小と最大の高さを探します。ここでは右上がりなので両端を見れば十分です。緑の長方形はすべて板の内側。金色の部分を足すと板全体を覆います。答えは二つの合計の間にあります。',
          ),
          formula: '\\frac{7}{32}\\le A\\le\\frac{15}{32}',
          note: t(
            'With four strips each width is 1/4. For the first strip the height rises from 0 to 1/16. Its area is between 0 and 1/64.',
            'Avec quatre bandes la largeur vaut 1/4. Sur la première, la hauteur va de 0 à 1/16. Son aire est comprise entre 0 et 1/64.',
            '4 分割なら幅は 1/4。最初の帯の高さは 0 から 1/16 なので、面積は 0 以上 1/64 以下です。',
          ),
        },
        {
          heading: t('Watch the gap shrink', 'Observer l’écart se réduire', '隙間が縮まる'),
          body: t(
            'Each gold cap has width 1/n. Their heights together add up to the full rise of one meter. With 32 strips the total uncertainty is just 1/32 of a liter. For a curve with hidden peaks, an interval calculation must cover those peaks too, including rounding errors.',
            'Chaque chapeau doré a pour largeur 1/n. La somme de leurs hauteurs vaut la montée totale d’un mètre. Avec 32 bandes, l’écart tombe à 1/32 de litre. Si une courbe présente des pics intérieurs, le calcul par intervalles doit aussi les couvrir et tenir compte des arrondis.',
            '金色の部分はどれも幅が 1/n で、高さを全部足すと全体の高低差 1 m になります。32 本なら上下の差はわずか 1/32 リットルです。帯の途中に山がある曲線では、その山も丸め誤差も含めて範囲を求める必要があります。',
          ),
          formula: 'U_n-L_n=\\frac{1}{n}',
          note: t(
            'The notebook gives lower and upper bounds as fractions. The final input 8 asks for an error of at most 2⁻⁸, or 1/256, on either side of the central estimate.',
            'Le carnet donne les deux bornes sous forme de fractions. Le dernier argument 8 demande une erreur d’au plus 2⁻⁸, soit 1/256, de chaque côté de l’estimation centrale.',
            'ノートは上下の境界を分数で返します。最後の引数 8 は中心の推定値から上下それぞれの誤差を 2⁻⁸、つまり 1/256 以下にする指定です。',
          ),
        },
      ],
    },
    {
      id: 'simpson',
      title: t('Three heights and a bend', 'Trois hauteurs et une courbure', '3 点の高さと曲がり方'),
      references: ['SimpsonIntegral', 'D'],
      expression: '{SimpsonIntegral[x^4,{x,0,1}],D[x^4,x]}',
      steps: [
        {
          heading: t('Bend a strip through three pins', 'Courber une latte entre trois points', '3 点を通る放物線'),
          body: t(
            'Rectangles replace the changing height by a flat top. Could a bent top do better? On a panel shaped like x⁴ the heights at the left, middle and right are 0, 1/16 and 1. Fit a parabola through these three marks. We can integrate it exactly, counting parts below the axis as negative.',
            'Les rectangles remplacent la courbe par des segments horizontaux. Une courbe ferait-elle mieux ? Sur un panneau de profil x⁴ les hauteurs à gauche, au milieu et à droite sont 0, 1/16 et 1. Traçons la parabole passant par ces points. Son intégrale se calcule exactement, les parties sous l’axe comptant négativement.',
            '長方形では高さの変化を水平な線に置き換えました。曲線ならどうでしょう。x⁴ の板の左端、中央、右端の高さは 0、1/16、1。この 3 点を通る放物線を使えば軸より下を負として正確に積分できます。',
          ),
          formula: 'q(x)=\\tfrac74 x^2-\\tfrac34 x',
        },
        {
          heading: t('Give the middle four votes', 'Donner quatre voix au milieu', '中央に 4 倍の重みをつける'),
          body: t(
            'For a parabola on a unit interval, the integral equals a weighted average of those heights. The middle gets four times as much weight as either end because moving the middle changes the arch across the whole span. Applying these weights to our three samples gives Simpson’s rule.',
            'Pour une parabole sur un intervalle de longueur un, l’intégrale est une moyenne pondérée des trois hauteurs. Le milieu compte quatre fois autant que chaque extrémité, car le déplacer modifie toute l’arche. Ces poids appliqués à nos mesures donnent la règle de Simpson.',
            '幅 1 の区間では、放物線の積分は 3 点の高さの重み付き平均になります。中央を動かすと弧全体が変わり、面積への寄与は両端の各点の 4 倍です。この重みで測定値を足すのがシンプソン則です。',
          ),
          formula: 'S=\\frac{0+4(1/16)+1}{6}=\\frac5{24}',
        },
        {
          heading: t('Correct the signed error', 'Corriger l’erreur signée', '誤差の向きまで求める'),
          body: t(
            'The two curves enclose small slivers on opposite sides. For a smooth function on this unit interval, the exact area minus Simpson’s estimate equals minus the fourth derivative at some interior point divided by 2880. Here that derivative is 24 everywhere. The correction is exact.',
            'Les deux courbes délimitent de minces régions de signes opposés. Sur cet intervalle unité, pour une fonction lisse, l’aire exacte moins l’estimation vaut l’opposé de la dérivée quatrième en un point intérieur, divisé par 2880. Ici cette dérivée vaut toujours 24. La correction est exacte.',
            '曲線の間の細い部分は左右で符号が逆です。滑らかな関数をこの幅 1 の区間で積分すると、真の面積から推定値を引いた差は、ある内点での 4 階微分を −2880 で割った値です。今回はどこでも 24 なので補正量が正確に分かります。',
          ),
          formula: 'A=S-\\frac{24}{2880}=\\frac15',
          note: t(
            'A derivative measures a rate of change. Differentiate x⁴ four times and the successive answers are 4x³, 12x², 24x and 24. That last number controls the error.',
            'Une dérivée mesure une vitesse de variation. Les quatre dérivées successives de x⁴ sont 4x³, 12x², 24x et 24. Ce dernier nombre détermine l’erreur.',
            '導関数は変化の速さを表します。x⁴ を 4 回微分すると順に 4x³、12x²、24x、24。最後の数が誤差を決めます。',
          ),
        },
      ],
    },
    {
      id: 'gauss',
      title: t('Move the measuring points', 'Déplacer les mesures', '測定点を動かす'),
      references: ['GaussIntegral'],
      expression: '{GaussIntegral[x^4,{x,0,1}],GaussIntegral[x^6,{x,0,1}]}',
      steps: [
        {
          heading: t('Free the outer pins', 'Libérer les points extérieurs', '端の測定点を内側へ'),
          body: t(
            'Simpson’s three readings use the ends and the middle. Can three readings capture x⁴ exactly if we move the outer two inward together? Use a coordinate u with the middle at zero and the ends at −1 and 1. Equal weights at opposite positions make any odd power cancel.',
            'Les trois mesures de Simpson se prennent aux extrémités et au milieu. Peut-on intégrer x⁴ exactement en rapprochant les deux mesures extrêmes du centre ? Posons u égal à zéro au milieu et à −1 et 1 aux extrémités. Avec des poids égaux à des positions opposées, toute puissance impaire s’annule.',
            'シンプソン則では両端と中央で測ります。外の 2 点を同じだけ内側へ動かせば x⁴ も正確に積分できるでしょうか。中央を 0、両端を −1 と 1 とする座標 u を使います。反対の位置に同じ重みをつければ奇数乗は打ち消し合います。',
          ),
          formula: 'u=2x-1,\\qquad u\\in[-1,1]',
        },
        {
          heading: t('Match two even powers', 'Ajuster deux puissances paires', '二つの偶数乗を合わせる'),
          body: t(
            'The averages of u squared and u to the fourth are 1/3 and 1/5. With outer weights w at ±a, divide the second equation by the first to get a² = 3/5. Each outer weight becomes 5/18. The center takes the remaining 8/18. This Gauss rule integrates every polynomial through degree five exactly.',
            'Les moyennes de u au carré et de u puissance quatre valent 1/3 et 1/5. Pour un poids w en ±a, divisons la deuxième équation par la première. On obtient a² = 3/5 et w = 5/18. Il reste 8/18 au centre. Cette règle de Gauss est exacte pour tout polynôme de degré au plus cinq.',
            'u の 2 乗と 4 乗の平均は 1/3 と 1/5 です。±a の各点での重みを w とし、下の式を上の式で割ると a² = 3/5 です。外側は各 5/18、中央は残りの 8/18 となります。このガウス則は 5 次以下のすべての多項式を正確に積分します。',
          ),
          formula: '2wa^2=\\tfrac13,\\quad 2wa^4=\\tfrac15',
          note: t(
            'The centre contributes zero to both powers. That is why each equation has just two equal contributions.',
            'Au centre, les deux puissances valent zéro. Chaque équation ne garde donc que deux contributions égales.',
            '中央ではどちらのべきも 0。だから各式には等しい二つの寄与だけが残ります。',
          ),
        },
        {
          heading: t('Test the first missing power', 'Tester le premier degré manquant', '初めてずれる次数で試す'),
          body: t(
            'For x to the sixth power the weighted sum falls short by 1/2800. The error formula on this unit interval uses the sixth derivative at an unknown point. Here it is always 720. In general a certified calculation encloses the derivative over the whole strip and rounds the bounds outward.',
            'Pour x puissance six, il manque 1/2800 à la somme pondérée. Sur cet intervalle unité, la formule d’erreur utilise la dérivée sixième en un point inconnu. Ici elle vaut toujours 720. En général, le calcul certifié encadre la dérivée sur toute la bande et arrondit vers l’extérieur.',
            'x の 6 乗では重み付き和が 1/2800 だけ足りません。この幅 1 の区間での誤差の式には、どこか 1 点での 6 階微分が現れます。今回は常に 720。一般には帯全体で導関数を囲み、上下の限界を外向きに丸めて保証します。',
          ),
          formula: 'A=\\frac{57}{400}+\\frac{720}{2016000}=\\frac17',
        },
      ],
    },
  ],
} satisfies Course

import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'series',
  title: t('Taylor series', 'Séries de Taylor', 'テイラー級数'),
  subtitle: t(
    'How can a handful of powers follow a turning wheel?',
    'Comment quelques puissances suivent-elles une roue qui tourne ?',
    'いくつかのべき乗で、どうやって車輪の動きを追えるのでしょうか。',
  ),
  lessons: [
    {
      id: 'pieces',
      title: t('Straighten a small arc', 'Redresser un petit arc', '短い弧をまっすぐにする'),
      references: ['Sin', 'Plot'],
      expression: 'Plot[{Sin[x],x,x-x^3/6},{x,-1.6,1.6}]',
      steps: [
        {
          heading: t('Mark a point on a wheel', 'Marquer un point sur une roue', '車輪に印をつける'),
          body: t(
            'Start at the rightmost point of a wheel of radius one. Turn counterclockwise. Measure the distance x traveled along the rim. On this wheel x also gives the angle in radians. The height of the mark above the center is the sine of x.',
            'Partons du point le plus à droite d’une roue de rayon un. Tournons dans le sens inverse des aiguilles d’une montre. Mesurons la distance x le long du bord. Sur cette roue, x est aussi l’angle en radians. La hauteur du point au-dessus du centre est le sinus de x.',
            '半径 1 の車輪の右端に印をつけ、反時計回りに回します。縁に沿って進んだ距離を x とします。この車輪では x がそのままラジアンで測った角度です。中心を基準にした印の高さが x の正弦です。',
          ),
          formula: 'h=\\sin x',
          animated: true,
        },
        {
          heading: t('Try the distance itself', 'Essayer la distance parcourue', '進んだ距離をそのまま使う'),
          body: t(
            'For a tiny turn the mark moves almost straight up. Its rise nearly equals the length of the arc. Draw the distance along the bottom and the height vertically. The straight line and the sine curve leave zero with the same slope.',
            'Au début, le point monte presque verticalement. La hauteur gagnée est presque la longueur de l’arc. Portons la distance sur l’axe horizontal et la hauteur en vertical. La droite et la courbe du sinus quittent zéro avec la même pente.',
            'ほんの少し回すと、印はほぼ真上に進みます。高さは弧の長さとほとんど同じです。横に進んだ距離、縦に高さを取ると、直線と正弦曲線は 0 から同じ傾きで出発します。',
          ),
          formula: '\\sin x\\approx x',
          note: t(
            'Slope tells how much height we gain per unit of horizontal travel. A slope of one means equal changes at that instant.',
            'La pente mesure le gain de hauteur par unité de déplacement horizontal. Une pente de un indique des variations égales à cet instant.',
            '傾きは横の進み方に対する高さの変化の割合です。傾き 1 なら、その瞬間は両方が同じ速さで変わります。',
          ),
        },
        {
          heading: t('Bend the line back', 'Recourber la droite', '直線を曲げ戻す'),
          body: t(
            'As the wheel turns, more movement goes sideways. The line climbs too high. Subtract a small multiple of x cubed. Close to zero it barely changes the line. One radian out, it takes the prediction from 1 to about 0.833, close to the true height 0.841.',
            'En tournant, le point se déplace davantage de côté. La droite monte trop. Retirons un petit multiple du cube de x. Près de zéro l’effet est minime. À un radian, la prédiction passe de 1 à environ 0,833, près de la vraie hauteur 0,841.',
            '回るにつれ、横向きの動きが増えます。直線の予測は高すぎるので、x の 3 乗を少し引きます。0 の近くではほとんど変わりません。1 ラジアンでは予測が 1 から約 0.833 になり、本当の高さ 0.841 に近づきます。',
          ),
          formula: '\\sin x\\approx x-\\frac{x^3}{6}',
        },
      ],
    },
    {
      id: 'coefficients',
      title: t('Where does the six come from?', 'D’où vient le six ?', '6 はどこから来る？'),
      references: ['TaylorCoefficients', 'DerivativeAt'],
      expression: '{TaylorCoefficients[Sin[x],{x,0,5}],DerivativeAt[Sin[x],{x,0,3}]}',
      steps: [
        {
          heading: t('Match one detail at a time', 'Accorder un détail à la fois', '一つずつ性質を合わせる'),
          body: t(
            'To explain the sine correction x³/6, build a polynomial one power at a time. Sine starts at zero, so the constant is zero. Its initial slope is one, so the coefficient of x is one. Every higher power has zero slope there and leaves this match intact.',
            'Pour expliquer la correction x³/6 du sinus, construisons un polynôme puissance par puissance. Le sinus part de zéro, donc la constante est nulle. Sa pente initiale vaut un, donc le coefficient de x vaut un. Les puissances supérieures ont une pente nulle à l’origine et préservent cet accord.',
            '正弦の補正が x³/6 になる理由を調べるため、べきごとに多項式を作ります。正弦は 0 から始まるので定数項は 0。最初の傾きは 1 なので x の係数は 1。もっと高いべきの傾きは原点で 0 なので、この一致は崩れません。',
          ),
          formula: 'P(x)=a_0+a_1x+a_2x^2+\\cdots',
        },
        {
          heading: t('Differentiate three times', 'Dériver trois fois', '3 回微分する'),
          body: t(
            'A derivative records a rate of change. Apply it three times to the cubic term. The exponent drops by one each time and its old value multiplies the coefficient. At zero all lower terms have vanished and all higher ones still contain x. We have isolated six times the cubic coefficient.',
            'Une dérivée mesure un taux de variation. Dérivons trois fois le terme cubique. À chaque étape, l’exposant multiplie le coefficient avant de diminuer de un. En zéro les termes inférieurs ont disparu et les termes supérieurs contiennent encore x. Il reste six fois le coefficient cubique.',
            '微分は変化の速さを取り出します。3 次の項を 3 回微分します。毎回、指数を係数に掛けてから指数を 1 減らします。0 では低次の項は消え、高次の項にはまだ x が残っています。3 次の係数の 6 倍だけが取り出せます。',
          ),
          formula: 'a_3x^3\\to 3a_3x^2\\to 6a_3x\\to 6a_3',
        },
        {
          heading: t('Read the whole row', 'Lire toute la rangée', '係数を順に読み取る'),
          body: t(
            'The derivatives of sine cycle through cosine, minus sine, minus cosine and back to sine. At zero the third derivative is −1, so the cubic coefficient is −1/6. For power n divide the nth derivative by n factorial, the product from 1 to n. This builds the Taylor coefficients at zero.',
            'Les dérivées du sinus passent par le cosinus, l’opposé du sinus, l’opposé du cosinus, puis le sinus. En zéro la troisième dérivée vaut −1, d’où le coefficient −1/6. Pour le degré n, divisons la dérivée d’ordre n par n factorielle, produit de 1 à n. Voilà les coefficients de Taylor en zéro.',
            '正弦を微分していくと余弦、負の正弦、負の余弦、そして正弦に戻ります。0 での 3 階微分は −1 なので、3 次の係数は −1/6。n 次では n 階微分の値を 1 から n までの積、つまり n の階乗で割ります。これが 0 を中心とするテイラー係数です。',
          ),
          formula: 'a_n=\\frac{f^{(n)}(0)}{n!},\\qquad 0!=1',
          note: t(
            'Read the notebook list from power zero upward. The zeros at positions for x² and x⁴ reflect the sign change when we turn the wheel backwards.',
            'Lisez la liste du carnet à partir de la puissance zéro. Les zéros en x² et x⁴ traduisent le changement de signe du sinus quand la roue tourne en sens inverse.',
            'ノートの列は 0 乗から順に読みます。x² と x⁴ の係数が 0 なのは、逆向きに回すと正弦の符号が反転するためです。',
          ),
        },
      ],
    },
    {
      id: 'remainder',
      title: t(
        'How far can we trust the series?',
        'Jusqu’où faire confiance à la série ?',
        'どこまで級数を信頼できる？',
      ),
      references: ['TaylorCoefficients', 'Sin', 'N'],
      expression: '{N[Sin[1],15],1-1/6+1/120,TaylorCoefficients[1/(1-x),{x,0,6}]}',
      steps: [
        {
          heading: t('Bracket the height', 'Encadrer la hauteur', '高さを挟み込む'),
          body: t(
            'The coefficients tell us what to add. How much do we lose by stopping? At one radian the sine series starts 1 − 1/6 + 1/120. The terms keep alternating and shrinking to zero. Each new sum crosses the answer by a smaller amount, so the cubic and fifth-degree estimates bracket it.',
            'Les coefficients nous disent quoi ajouter. Que perd-on en s’arrêtant ? À un radian le sinus commence par 1 − 1/6 + 1/120. Les termes alternent et tendent vers zéro en valeur absolue décroissante. La somme passe de part et d’autre du résultat. Les degrés trois et cinq l’encadrent.',
            '係数から足す項が分かりました。途中で止めるとどれほどずれるでしょう。1 ラジアンの正弦は 1 − 1/6 + 1/120 から始まります。符号が交互に変わり大きさは 0 へ減るため、和は真の値を交互にまたぎます。3 次と 5 次で挟めます。',
          ),
          formula: '\\frac56\\le\\sin(1)\\le\\frac56+\\frac1{120}',
        },
        {
          heading: t('Measure the distance from center', 'Mesurer la distance au centre', '中心からの距離を測る'),
          body: t(
            'The fourth-degree Taylor polynomial of sine is still the cubic because the fourth coefficient vanishes. Taylor’s remainder theorem bounds its error using the fifth derivative somewhere between zero and x. Cosine never exceeds one in magnitude. Doubling the distance multiplies this error bound by 32.',
            'Le polynôme de Taylor de degré quatre du sinus reste le même car le quatrième coefficient est nul. Le théorème de Taylor borne l’erreur avec la dérivée cinquième entre zéro et x. Le cosinus ne dépasse jamais un en valeur absolue. Doubler la distance multiplie cette borne par 32.',
            '正弦の 4 次の係数は 0 なので、4 次まで取っても 3 次までと同じ多項式です。テイラーの定理では、0 と x の間での 5 階微分を使って誤差を抑えます。余弦の絶対値は 1 以下です。中心からの距離が 2 倍になると誤差の上限は 32 倍になります。',
          ),
          formula: '\\left\\vert\\sin x-P_3(x)\\right\\vert\\le\\frac{\\vert x\\vert^5}{120}',
        },
        {
          heading: t(
            'When more terms make it worse',
            'Quand ajouter des termes aggrave l’écart',
            '項を増やしても近づかないとき',
          ),
          body: t(
            'A different function, 1/(1 − x), has every Taylor coefficient equal to one at zero. Multiply its partial sum by 1 − x and the middle terms cancel. Only the first term and the negative of the next power of x remain. The leftover shrinks at x = 1/2 and grows at x = 2. This series converges only inside radius one.',
            'La fonction 1/(1 − x) a tous ses coefficients de Taylor égaux à un en zéro. Multiplions la somme partielle par 1 − x. Il reste le premier terme, un, moins la puissance n + 1 de x. Cette puissance décroît en x = 1/2 et croît en x = 2. Cette série converge seulement à l’intérieur du rayon un.',
            '別の関数 1/(1 − x) の 0 でのテイラー係数はすべて 1 です。部分和に 1 − x を掛けると途中の項が打ち消し合い、1 から x の n + 1 乗を引いたものが残ります。残ったべきは x = 1/2 で小さくなり、x = 2 で大きくなります。収束するのは半径 1 の内側だけです。',
          ),
          formula: '(1-x)\\sum_{k=0}^{n}x^k=1-x^{n+1}',
          note: t(
            'Convergence means that adding enough terms can make the error as small as we wish. At x = 2 even the next single term keeps getting bigger.',
            'Converger signifie que l’on peut rendre l’erreur aussi petite que voulu en prenant assez de termes. En x = 2 chaque nouveau terme grossit.',
            '収束するとは、十分に多くの項を足せば誤差をいくらでも小さくできることです。x = 2 では次に足す項がどんどん大きくなります。',
          ),
        },
      ],
    },
  ],
} satisfies Course

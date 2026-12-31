import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'complex',
  title: t('Complex numbers', 'Nombres complexes', '複素数'),
  subtitle: t(
    'How can multiplication turn an arrow? Follow a number line into a world of rotations and fractals.',
    'Comment une multiplication peut-elle faire tourner une flèche ? Partons d’une droite pour découvrir les rotations et les fractales.',
    '掛け算でどうして矢印が回るのでしょう。数直線から回転、そしてフラクタルへ。',
  ),
  lessons: [
    {
      id: 'rotation',
      title: t('What does multiplying by i do?', 'Que fait la multiplication par i ?', 'i を掛けるとどうなる？'),
      references: ['I', 'Re', 'Im', 'Abs'],
      expression: '{1, I, I^2, I^3, I^4}',
      steps: [
        {
          heading: t('Start with a single line', 'Une simple droite', 'まず、一本の直線から'),
          body: t(
            'Put zero in the middle. One step to the right gets you to 1. One step to the left gets you to −1. The arrow records a move from zero, so its direction matters as much as its length.',
            'Plaçons zéro au centre. Un pas vers la droite mène à 1. Un pas vers la gauche mène à −1. La flèche décrit un déplacement depuis zéro. Son sens compte autant que sa longueur.',
            '真ん中を 0 とします。右へ一歩進めば 1、左へ一歩なら −1 です。矢印は 0 からの移動を表し、長さと同じくらい向きも大切です。',
          ),
        },
        {
          heading: t(
            'A minus sign reverses direction',
            'Le signe moins inverse le sens',
            'マイナスで向きが反転する',
          ),
          body: t(
            'Multiply 1 by −1 and the arrow points left. Multiply by −1 again and it points right. Each multiplication flips the arrow from one side of zero to the other.',
            'Multipliez 1 par −1. La flèche pointe à gauche. Multipliez encore par −1 et elle pointe à droite. À chaque fois, la flèche change de côté par rapport à zéro.',
            '1 に −1 を掛けると矢印は左を向きます。もう一度 −1 を掛けると右に戻ります。掛けるたびに 0 の反対側へ移るのです。',
          ),
          formula: '1\\;\\xrightarrow{\\times(-1)}\\;-1\\;\\xrightarrow{\\times(-1)}\\;1',
        },
        {
          heading: t('Can we do half a flip?', 'Peut-on faire la moitié de ce geste ?', '反転の半分だけ動ける？'),
          body: t(
            'We want the same multiplication twice to send 1 to −1. No number on this line works. A positive times itself is positive, a negative times itself is also positive, and zero stays zero. We need somewhere else to go.',
            'Deux multiplications par le même nombre doivent mener de 1 à −1. Aucun nombre sur cette droite ne convient. Positif ou négatif, son carré est positif, et zéro reste zéro. Il faut une autre direction.',
            '同じ数を 2 回掛けて 1 を −1 にしたいのです。正の数も負の数も二乗すれば正、0 は 0 のまま。数直線の上には答えがありません。別の方向が必要です。',
          ),
          formula: '\\square\\,\\times\\,\\square = -1',
        },
        {
          heading: t('Make room for a new direction', 'Ouvrons une nouvelle direction', '新しい方向をつくる'),
          body: t(
            'Keep the number line exactly where it is. Draw a second line through zero, straight up and down. Call one step up i and one step down −i. The old line measures real steps. The new line measures imaginary steps. Together they make the complex plane.',
            'Gardons la droite en place. Traçons une verticale passant par zéro. Un pas vers le haut s’appelle i, un pas vers le bas −i. L’ancienne droite mesure la partie réelle, la nouvelle la partie imaginaire. Ensemble, elles forment le plan complexe.',
            '数直線を残したまま、0 を通る縦の線を引きます。上へ一歩を i、下へ一歩を −i と呼びます。横は実数の方向、縦は虚数の方向。合わせて複素平面になります。',
          ),
        },
        {
          heading: t('The first quarter turn', 'Le premier quart de tour', '最初の 4 分の 1 回転'),
          body: t(
            'Our starting arrow points right. That direction is 0°. A counterclockwise turn through 90° points straight up to i. We choose this upward turn for multiplication by i. The opposite turn would be multiplication by −i.',
            'La flèche initiale pointe vers la droite. Voilà la direction 0°. En tournant de 90° dans le sens inverse des aiguilles d’une montre, elle arrive sur i. Nous choisissons ce sens pour multiplier par i. Le sens opposé correspond à −i.',
            '最初の矢印は右向き。この方向が 0° です。反時計回りに 90° 回すと真上の i を指します。これを i 倍と決めます。逆向きの 90° 回転は −i 倍です。',
          ),
          formula: '1\\cdot i = i',
        },
        {
          heading: t(
            'Two turns give the missing flip',
            'Deux quarts de tour font un demi-tour',
            '2 回で反転になる',
          ),
          body: t(
            'Apply exactly the same turn again. Up becomes left. The arrow lands on −1, exactly where a single multiplication by −1 would take us. That is the meaning of i squared.',
            'Répétons le même geste. Le haut devient la gauche. La flèche arrive sur −1, là où une multiplication par −1 nous aurait menés. Voilà ce que signifie i au carré.',
            '同じ回転を繰り返すと、上向きから左向きへ。矢印は −1 を一度掛けたときと同じ −1 に着きます。これが i の二乗の意味です。',
          ),
          formula: 'i\\cdot i=i^2=-1',
        },
        {
          heading: t('Why a circle appears', 'Pourquoi un cercle apparaît', '円が現れる理由'),
          body: t(
            'Let the pen keep turning. Its distance from zero stays exactly one. The trail of every point at that distance is a circle of radius one. We drew it to remember the path of the arrow tip. Four quarter turns return it to 1.',
            'Laissons tourner le stylo. Sa distance à zéro reste égale à un. Tous les points à cette distance forment le cercle de rayon un. Le cercle garde la trace de la pointe. Quatre quarts de tour la ramènent à 1.',
            '先端を動かし続けても、0 からの距離は常に 1 です。この距離にある点を集めると半径 1 の円になります。円は矢印の先が通った跡です。4 回で元の 1 に戻ります。',
          ),
          formula: '1\\to i\\to-1\\to-i\\to1',
        },
        {
          heading: t('Any arrow can turn', 'Toutes les flèches tournent', 'どの矢印も回せる'),
          body: t(
            'Two steps right and one up is the number 2 + i. Turn the whole trip. Two right becomes two up, and one up becomes one left. The new number is −1 + 2i. In general, the upward and sideways parts trade places, and one changes sign.',
            'Deux pas à droite et un en haut donnent 2 + i. Tournons le trajet. Deux pas à droite deviennent deux pas en haut, et un pas en haut devient un pas à gauche. On obtient −1 + 2i. Les composantes s’échangent et l’une change de signe.',
            '右に 2、上に 1 が 2 + i です。道のり全体を回すと、右に 2 は上に 2、上に 1 は左に 1 に変わり、−1 + 2i になります。横と縦を入れ替え、片方の符号を逆にします。',
          ),
          note: t(
            'Write the sideways part as x and the upward part as y. Multiplying each by i gives xi and yi². Since i² = −1, that second piece is −y.',
            'Appelons x le déplacement horizontal et y le déplacement vertical. En multipliant x et yi par i, on obtient xi et yi². Comme i² = −1, le second morceau vaut −y.',
            '横に x、縦に y 進むと x + yi です。それぞれに i を掛けると xi と yi² になります。i² = −1 なので、後者は −y です。',
          ),
          formula: 'i(x+yi)=-y+xi',
        },
      ],
    },
    {
      id: 'roots',
      title: t('The roots of unity', 'Les racines de l’unité', '1 の累乗根'),
      references: ['Power', 'Exp', 'Pi'],
      expression: '{1^4,I^4,(-1)^4,(-I)^4}',
      steps: [
        {
          heading: t('One turn, many ways home', 'Un tour, plusieurs chemins', 'さまざまな一周の仕方'),
          body: t(
            'Four multiplications by i brought us back to 1. Which other numbers z do that? We call them fourth roots of unity. A quarter turn works. So do a half turn, three quarters of a turn and no turn at all. Repeat any of these four times and count the complete turns.',
            'Quatre multiplications par i nous ont ramenés à 1. Quels autres nombres z font de même ? Ce sont les racines quatrièmes de l’unité. Un quart de tour convient, mais aussi un demi-tour, trois quarts de tour et même zéro tour. Répétez chaque mouvement quatre fois et comptez les tours complets.',
            'i を 4 回掛けると 1 に戻りました。同じことができる数 z にはほかに何があるでしょうか。これらを 1 の 4 乗根といいます。4 分の 1 回転のほか、半回転、4 分の 3 回転、回転なしでも、4 回繰り返すとちょうど何周かして元に戻ります。',
          ),
          formula: 'z^4=1',
        },
        {
          heading: t('Distance matters too', 'La distance compte aussi', '長さも大切'),
          body: t(
            'Multiplication scales lengths as well as adding angles. A factor longer than one would grow with each step. A shorter one would shrink. Only length one can bring us back. That puts every answer on the same circle.',
            'En multipliant, les angles s’ajoutent et les longueurs se multiplient. Une longueur supérieure à un grandirait à chaque étape, une plus petite diminuerait. Seule la longueur un permet de revenir. Toutes les réponses sont donc sur le même cercle.',
            '掛け算では角度を足し、長さを掛けます。1 より長いと毎回伸び、短いと縮みます。元に戻れるのは長さ 1 だけ。だから答えはすべて同じ円の上です。',
          ),
          note: t(
            'The bars around z mean the length of the arrow from zero to z.',
            'Les barres autour de z désignent la longueur de la flèche qui va de zéro à z.',
            'z の両側の縦線は、原点から z までの矢印の長さを表します。',
          ),
          formula: '|z|^4=1\\quad\\Rightarrow\\quad |z|=1',
        },
        {
          heading: t('Divide a full turn', 'Découper un tour', '一周を分ける'),
          body: t(
            'The four answers were one quarter turn apart. What if we allow six multiplications? Divide 360° into six equal parts. The six marked points give six different numbers. Take the sixth power of any one of them and the angle becomes a whole number of turns. This works for any number of equal parts.',
            'Les quatre solutions étaient espacées d’un quart de tour. Et si on autorisait six multiplications ? Divisons 360° en six parts égales. Chaque point correspond à un nombre. Multipliez six exemplaires de ce nombre et son angle donne un nombre entier de tours. Le raisonnement fonctionne pour tous les découpages réguliers.',
            '四つの答えは 4 分の 1 回転ずつ離れていました。6 回掛けてよいならどうでしょうか。360° を 6 等分すると、六つの点が六つの数に対応します。どれも 6 乗すると角度がちょうど何周かになります。この考え方は何等分でも使えます。',
          ),
          note: t(
            'Here k counts steps of 60°. For example, k = 2 gives 120°. Six of those make 720°, exactly two turns.',
            'Ici k compte les pas de 60°. Par exemple, k = 2 donne 120°. Six fois 120° font 720°, soit deux tours complets.',
            'k は 60° ずつ何歩進むかを表します。例えば k = 2 なら 120°。これを 6 回分合わせると 720°、ちょうど 2 周です。',
          ),
          formula: '\\theta_k=\\frac{360^\\circ k}{6},\\quad 0\\le k<6',
        },
      ],
    },
    {
      id: 'julia',
      title: t('Julia sets', 'Ensembles de Julia', 'ジュリア集合'),
      references: ['Power', 'Abs', 'I'],
      expression: '{0, -4/5 + 39*I/250, (-4/5 + 39*I/250)^2 - 4/5 + 39*I/250}',
      steps: [
        {
          animated: true,
          heading: t('Square the same point again', 'Répéter le carré', '二乗を繰り返す'),
          body: t(
            'Change the rule. This time multiply each new arrow by itself. Squaring doubles the angle and squares the length. Start just inside the circle, at distance 0.8. The next distances are 0.64 and 0.4096. The point spirals inward. Just outside, at 1.2, the distances grow to 1.44, then 2.0736, then far beyond the board.',
            'Changeons de règle. À chaque étape, multiplions la nouvelle flèche par elle-même. Au carré, l’angle double et la longueur est élevée au carré. À une distance de 0,8, les distances suivantes sont 0,64 et 0,4096. Le point se rapproche de zéro. À 1,2, elles passent à 1,44 puis 2,0736 et dépassent le tableau.',
            'ルールを変えます。今度は毎回、新しくできた矢印をそれ自身に掛けます。二乗すると角度は 2 倍、長さは二乗になります。内側の 0.8 は 0.64、0.4096 と縮みます。外側の 1.2 は 1.44、2.0736 と大きくなり、やがて画面を飛び出します。',
          ),
          formula: 'z\\longmapsto z^2',
        },
        {
          heading: t('Paint the starting points', 'Colorier les points de départ', '出発点に色を塗る'),
          body: t(
            'Imagine starting this experiment at every pixel. Give a dark color to points that stay close. Color the others by how long they take to escape. With squaring alone, the boundary between the two behaviors is exactly the circle we already know.',
            'Lançons cette expérience à chaque pixel. Les points qui restent proches sont sombres. Les autres sont colorés selon le temps nécessaire pour s’échapper. Avec le carré seul, la frontière est exactement notre cercle.',
            '各画素を出発点にしてみます。近くにとどまる点は暗く、外に逃げる点はかかった時間に応じて色を付けます。二乗だけなら、境界は先ほどの円そのものです。',
          ),
        },
        {
          heading: t('One small change, every step', 'Un décalage à chaque étape', '毎回、少しだけずらす'),
          body: t(
            'After every square, move the result a little left and a little up. Now a point’s direction decides whether the shift pushes it closer or farther away. As the shift grows, the smooth boundary folds into finer and finer filaments.',
            'Après chaque carré, décalons le point un peu à gauche et vers le haut. Sa direction détermine si ce décalage le rapproche ou l’éloigne. La frontière lisse se replie en filaments de plus en plus fins.',
            '二乗するたびに、少し左、少し上にずらします。ずれが原点に近づけるか遠ざけるかは向きで変わります。ずれが大きくなると滑らかな境界は細かく折り重なります。',
          ),
          formula: 'z\\longmapsto z^2-0.8+0.156i',
        },
        {
          heading: t('An infinite boundary', 'Une frontière infiniment fine', 'どこまでも続く境界'),
          body: t(
            'That boundary is the Julia set. The picture estimates it using a finite number of steps. Dark pixels have survived the calculation so far, but some may escape later. Zoom near an edge and watch new curls appear where the colors seemed to touch.',
            'Cette frontière est l’ensemble de Julia. L’image l’estime en un nombre fini d’étapes. Les pixels sombres n’ont pas encore échappé au calcul, mais certains le feront peut-être. Zoomez près d’un bord pour voir de nouvelles boucles.',
            'この境界がジュリア集合です。有限回の計算で近似しているので、暗い点も後で外に逃げるかもしれません。境界を拡大すると、色が接していた場所に新たな渦が現れます。',
          ),
        },
      ],
    },
  ],
} satisfies Course

import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'calculus',
  title: t('Calculus', 'Analyse', '微積分'),
  subtitle: t(
    'Follow a rolling marble. Read its speed from its path, then rebuild the journey from its speed.',
    'Suivez une bille. Lisez sa vitesse sur le graphique de sa position, puis retrouvez son trajet à partir de sa vitesse.',
    '転がるビー玉の位置から速さを読み取り、今度は速さから道のりを再現します。',
  ),
  lessons: [
    {
      id: 'slope',
      title: t('A journey in two seconds', 'Un voyage de deux secondes', '2 秒間の旅'),
      references: ['Plot', 'Power'],
      expression: 'Plot[{t^3, 4*t}, {t, 0, 2}]',
      steps: [
        {
          animated: true,
          heading: t('Eight metres of track', 'Huit mètres de piste', '8 メートルのレール'),
          body: t(
            'A marble starts at rest. A motor drives it faster and faster along a straight rail. In two seconds it travels eight metres. The marks on the rail tell us where it is, but how fast is it moving?',
            'Une bille part du repos. Un moteur la pousse de plus en plus vite sur un rail droit. Elle parcourt huit mètres en deux secondes. Les repères indiquent sa position, mais à quelle vitesse avance-t-elle ?',
            '止まっていたビー玉をモーターで押して、まっすぐなレールの上で加速させます。2 秒で 8 メートル進みました。目盛りを見れば位置は分かります。では、速さはどうでしょうか。',
          ),
          note: t(
            'Watch where the marble is when the clock reaches one second.',
            'Observez sa position quand le chronomètre indique une seconde.',
            '時計が 1 秒を示すときの位置に注目しましょう。',
          ),
        },
        {
          animated: true,
          heading: t('Turn the clock into a line', 'Le temps devient un axe', '時間を横軸にする'),
          body: t(
            'Move right as time passes. Move up as the marble goes farther. The curve records its position x at each time t. It is a record of motion on a straight rail, so the marble never actually climbs that curve.',
            'Avancez vers la droite quand le temps passe, vers le haut quand la bille progresse. La courbe indique sa position x à chaque instant t. Elle décrit un trajet sur un rail droit. La bille ne monte donc jamais cette courbe.',
            '時間がたつと右に、ビー玉が進むと上に点を動かします。こうして描いた曲線は、時刻 t での位置 x の記録です。実際のレールは水平で、ビー玉が坂を登るわけではありません。',
          ),
          formula: 'x(t)=t^3=t\\cdot t\\cdot t',
          note: t(
            'The motor follows a simple rule. Cube the time in seconds to get the distance in metres.',
            'Le moteur suit une règle simple. Le temps en secondes élevé au cube donne la distance en mètres.',
            'このモーターの規則は単純です。秒数を 3 乗すると進んだ距離がメートルで分かります。',
          ),
        },
        {
          animated: true,
          heading: t('A straight line gives an average', 'Une droite donne la moyenne', '直線から平均を読む'),
          body: t(
            'Join the start and finish. The dashed triangle shows a rise of eight metres over a run of two seconds. Dividing the rise by the run gives the slope of the line. Here that slope is the average speed.',
            'Reliez le départ à l’arrivée. Le triangle en pointillés montre une montée de huit mètres pour deux secondes vers la droite. Diviser la montée par le déplacement horizontal donne la pente de la droite. Ici, c’est la vitesse moyenne.',
            '出発点と終点を結びます。破線の三角形を見ると、横に 2 秒進む間に縦に 8 メートル上がっています。縦の変化を横の変化で割った値が直線の傾きで、ここでは平均の速さです。',
          ),
          formula: '\\frac{8\\,\\mathrm{m}}{2\\,\\mathrm{s}}=4\\,\\mathrm{m/s}',
        },
        {
          animated: true,
          heading: t('One second, then another', 'Une seconde, puis une autre', '前半の 1 秒と後半の 1 秒'),
          body: t(
            'After one second the marble has covered just one metre. In the next second it travels seven more. The two straight segments show why a single average hides so much. The steeper segment belongs to the faster part of the trip.',
            'Après une seconde, la bille n’a parcouru qu’un mètre. Dans la seconde suivante, elle en parcourt sept de plus. Les deux segments révèlent ce que la moyenne cachait. Le plus pentu correspond à la partie la plus rapide.',
            '最初の 1 秒で進んだのはわずか 1 メートル。次の 1 秒ではさらに 7 メートル進みます。全体の平均だけでは見えない違いです。傾きの大きな線分が、速く進んだ区間に当たります。',
          ),
          formula: 'x(2)-x(1)=8-1=7',
          note: t(
            'What would a speedometer read at the exact instant between those seconds?',
            'Que marquerait un compteur de vitesse à l’instant précis qui sépare ces deux secondes ?',
            'ちょうど 1 秒の瞬間、速度計はいくつを示すでしょうか。',
          ),
        },
      ],
    },
    {
      id: 'derivative',
      title: t('The speed of an instant', 'La vitesse à un instant précis', '一瞬の速さ'),
      references: ['D', 'DerivativeAt', 'Plot'],
      expression: 'D[t^3, t]',
      steps: [
        {
          animated: true,
          heading: t('Keep one point still', 'Gardons un point fixe', '一つの点を固定する'),
          body: t(
            'The marble’s position in metres is the cube of the time in seconds. Pin the first dot at one second. Put a second dot a little later. The line through two points of a curve is called a secant. Its slope gives the average speed between them.',
            'La position de la bille en mètres est le cube du temps en secondes. Fixons un point à une seconde et plaçons-en un autre plus tard. La droite passant par deux points d’une courbe est une sécante. Sa pente donne la vitesse moyenne entre ces instants.',
            'ビー玉の位置は経過した秒数の 3 乗です。1 秒の位置に点を固定し、少し後の位置にも点を置きます。曲線上の 2 点を通る直線を割線と呼びます。その傾きは、2 点の間の平均の速さです。',
          ),
          note: t(
            'Call the time gap h. It starts at one second.',
            'Appelons h l’intervalle de temps. Au départ, il vaut une seconde.',
            '時間の間隔を h と呼びます。最初は 1 秒です。',
          ),
          formula: '\\frac{x(1+h)-x(1)}{h}',
        },
        {
          animated: true,
          heading: t('Bring the dots together', 'Rapprocher les points', '2 点を近づける'),
          body: t(
            'With half a second between the dots the average drops to 4.75 metres per second. With a tenth of a second it drops to 3.31. Shorter intervals give us a closer look at what is happening right at one second.',
            'Quand les points sont séparés d’une demi-seconde, la vitesse moyenne tombe à 4,75 mètres par seconde. Avec un dixième de seconde, elle vaut 3,31. Ces intervalles plus courts nous rapprochent de ce qui se passe à une seconde précise.',
            '間隔を 0.5 秒にすると平均の速さは毎秒 4.75 メートル。0.1 秒にすると毎秒 3.31 メートルまで下がります。間隔が短いほど、ちょうど 1 秒の瞬間に起きていることが分かります。',
          ),
          formula: '\\frac{1.1^3-1}{0.1}=3.31',
        },
        {
          animated: true,
          heading: t('A tangent emerges', 'La tangente apparaît', '接線が現れる'),
          body: t(
            'Expand (1 + h)³ by multiplying three copies of (1 + h). That gives 1 + 3h + 3h² + h³. Subtract the starting position 1, then divide each remaining term by h while h is nonzero. As the dots meet, the terms 3h and h² vanish. The line approaches the tangent. Its slope, 3 metres per second, is the derivative at one second.',
            'Multiplions trois fois le facteur (1 + h). On obtient 1 + 3h + 3h² + h³. Retirons la position initiale 1, puis divisons chaque terme restant par h tant que h est non nul. Quand les points se rejoignent, 3h et h² tendent vers zéro. La droite se rapproche de la tangente. Sa pente, 3 mètres par seconde, est la dérivée à une seconde.',
            '(1 + h) を三つ掛け合わせると 1 + 3h + 3h² + h³ です。出発位置の 1 を引き、h が 0 になる前に残りの各項を h で割ります。2 点が近づくと、3h と h² は 0 に近づき、直線は接線に近づきます。その傾きである秒速 3 メートルが、1 秒の時点での微分係数です。',
          ),
          formula: '\\frac{(1+h)^3-1}{h}=3+3h+h^2',
          note: t(
            'We can let h approach zero from either side. We never divide by zero.',
            'On peut faire tendre h vers zéro des deux côtés. Aucune division par zéro n’est nécessaire.',
            'h は正負どちらから 0 に近づけても同じ結果です。0 で割る操作はありません。',
          ),
        },
        {
          animated: true,
          heading: t('A speedometer for every moment', 'Une vitesse à chaque instant', 'どの瞬間にも速度計を'),
          body: t(
            'Repeat the same calculation at any time t. The average is 3t² + 3th + h². As h shrinks, only 3t² remains. This is the velocity v. The moving tangent measures it continuously, from rest to twelve metres per second.',
            'Refaisons le calcul à un instant quelconque t. La moyenne est 3t² + 3th + h². Quand h tend vers zéro, il reste 3t². C’est la vitesse v. La tangente mobile la mesure en continu, du repos à douze mètres par seconde.',
            '同じ計算を任意の時刻 t で行うと、平均の速さは 3t² + 3th + h² です。h を 0 に近づけると 3t² だけが残ります。これが速度 v です。接線が動くと、静止から毎秒 12 メートルまでの変化が見えます。',
          ),
          formula: 'v(t)=x^{\\prime}(t)=3t^2',
        },
      ],
    },
    {
      id: 'integral',
      title: t('Rebuilding the distance', 'Retrouver la distance', '速さから道のりを求める'),
      references: ['NIntegrate', 'Plot'],
      expression: 'NIntegrate[3*t^2, {t, 0, 2}]',
      steps: [
        {
          animated: true,
          heading: t('Turn speed into distance', 'De la vitesse à la distance', '速さを距離に変える'),
          body: t(
            'We read speed from position. Can we get the original eight metres back from the rule v(t) = 3t² alone? Now the vertical axis shows speed. At 1.5 seconds the marble moves at 6.75 metres per second. If it kept that speed for one second, it would go 6.75 metres. That distance is the area of the highlighted rectangle.',
            'On a lu la vitesse à partir de la position. Peut-on retrouver les huit mètres à partir de la seule règle v(t) = 3t² ? L’axe vertical indique maintenant la vitesse. À 1,5 seconde, la bille avance à 6,75 mètres par seconde. À cette vitesse pendant une seconde, elle parcourrait 6,75 mètres. Cette distance correspond à l’aire du rectangle coloré.',
            '位置から速さを求めました。逆に v(t) = 3t² だけから、元の 8 メートルを取り戻せるでしょうか。今度は縦軸が速さです。1.5 秒のとき、ビー玉は毎秒 6.75 メートルで進みます。その速さが 1 秒間続くと進む距離は 6.75 メートル。色の付いた長方形の面積がこの距離を表します。',
          ),
          formula: '6.75\\,\\mathrm{m/s}\\times1\\,\\mathrm{s}=6.75\\,\\mathrm{m}',
          note: t(
            'The seconds cancel, leaving metres.',
            'Les secondes se simplifient. Il reste des mètres.',
            '秒の単位が消え、メートルが残ります。',
          ),
        },
        {
          animated: true,
          heading: t('Sample the middle', 'Observer le milieu', '真ん中の速さを使う'),
          body: t(
            'The speed keeps changing. Use the speed at the middle of each second as a stand-in for that whole second. Adding the two rectangles estimates the distance. It falls short because this curve bends upward.',
            'La vitesse change sans cesse. Prenons la vitesse au milieu de chaque seconde pour représenter la seconde entière. La somme des deux aires estime la distance. Elle est trop petite car la courbe se creuse vers le haut.',
            '実際には速さは変わり続けます。そこで各 1 秒間の真ん中の速さを、その区間の代表にします。二つの長方形の面積を足すと道のりの近似値になります。曲線が上向きに反るため、少し小さめの値です。',
          ),
          note: t(
            'The midpoints are 0.5 and 1.5 seconds. Put each into 3t² to get 0.75 and 6.75 metres per second. Each strip is one second wide.',
            'Les milieux sont à 0,5 et 1,5 seconde. En remplaçant t dans 3t², on trouve 0,75 et 6,75 mètres par seconde. Chaque bande a une largeur d’une seconde.',
            '中点は 0.5 秒と 1.5 秒です。3t² に代入すると秒速 0.75 メートルと秒速 6.75 メートルです。どちらの帯も幅は 1 秒です。',
          ),
          formula: '0.75+6.75=7.5\\,\\mathrm{m}',
        },
        {
          animated: true,
          heading: t('Slice more finely', 'Affiner les tranches', 'もっと細かく分ける'),
          body: t(
            'Split each rectangle in two and sample the new midpoints. Four strips give 7.875 metres. Eight give 7.96875. Each time the widths halve, the error here drops to a quarter. The number approached as the strips get arbitrarily thin is the integral.',
            'Divisez chaque rectangle en deux et prenez les nouveaux milieux. Quatre bandes donnent 7,875 mètres. Huit donnent 7,96875. Ici, diviser la largeur par deux divise l’erreur par quatre. La limite quand les bandes deviennent infiniment fines est l’intégrale.',
            '長方形を二つずつに分け、新しい中点で速さを測ります。4 枚では 7.875 メートル、8 枚では 7.96875 メートルです。この例では幅を半分にするたびに誤差は 4 分の 1。幅を限りなく小さくしたときの極限が積分です。',
          ),
          formula: 'A_n=8-\\frac{2}{n^2}\\longrightarrow8',
          note: t(
            'Here n counts the strips and Aₙ is their total area.',
            'Ici, n est le nombre de bandes et Aₙ leur aire totale.',
            'n は長方形の数、Aₙ はその面積の合計です。',
          ),
        },
        {
          animated: true,
          heading: t('The journey comes back', 'Le trajet réapparaît', '元の動きが戻ってくる'),
          body: t(
            'Stop the shaded region at any time. Its area gives the distance travelled so far. A tiny extra slice adds the current speed times a tiny extra time. So the rate at which the area grows is the speed itself. This is the fundamental theorem of calculus in motion.',
            'Arrêtez la zone colorée à un instant quelconque. Son aire donne la distance déjà parcourue. Une tranche très fine ajoute la vitesse du moment multipliée par une durée infime. L’aire croît donc au rythme de la vitesse. C’est le théorème fondamental de l’analyse en mouvement.',
            '色を塗るのを任意の時刻で止めると、そこまでの面積が進んだ道のりです。薄い 1 枚を足すと、今の速さにごく短い時間を掛けた分だけ増えます。つまり面積の増加率が元の速さです。これが微積分の基本定理です。',
          ),
          formula: '\\int_0^t 3u^2\\,du=t^3',
          note: t(
            'The long S means add the slices from time 0 up to t. The letter u marks the time of each slice.',
            'Le grand S additionne les tranches du temps 0 jusqu’à t. La lettre u repère l’instant de chaque tranche.',
            '縦に長い S の記号は、時刻 0 から t までの薄い帯を足し合わせる意味です。u は各帯の時刻です。',
          ),
        },
      ],
    },
  ],
} satisfies Course

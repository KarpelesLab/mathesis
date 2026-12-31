import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'diffraction',
  title: t('Light around an edge', 'La lumière au bord d’un écran', '縁を回り込む光'),
  subtitle: t(
    'Add waves as arrows. Watch a slit paint dark bands and an edge draw a spiral.',
    'Additionnez les ondes comme des flèches. Une fente peint des bandes sombres et un bord trace une spirale.',
    '波を矢印として足すと、スリットから暗い縞が生まれ、縁から渦巻きが現れます。',
  ),
  lessons: [
    {
      id: 'slit',
      title: t('Where does the light go?', 'Où va la lumière ?', '光はどこへ行く？'),
      references: ['RealFunction'],
      expression: '{RealFunction["sincpi",{0}],RealFunction["sincpi",{1/2}],RealFunction["sincpi",{1}]}',
      steps: [
        {
          heading: t('Look through a slit', 'Regarder par une fente', '隙間を通る光'),
          body: t(
            'Light a narrow slit with one colour. Imagine twelve strips across the opening. Each sends out a small wave. Far ahead, straight on, they arrive together.',
            'Éclairez une fente d’une seule couleur. Divisez l’ouverture en douze bandes. Chacune émet une petite onde. Loin devant, dans l’axe, elles arrivent ensemble.',
            '細い隙間に単色光を当て、開口部を12本の帯に分けます。各帯から出た波は、遠くの正面では足並みがそろいます。',
          ),
          animated: true,
        },
        {
          heading: t('A clock hand for each wave', 'Une aiguille par onde', '波を時計の針で表す'),
          body: t(
            'One full turn stands for one wavelength of extra travel. Put each arrow at the tip of the last. In step, all twelve reach far. The arrow direction records where the wave is in its cycle, called its phase. The distance from the start of the first arrow to the end of the last measures the combined wave.',
            'Un tour représente une longueur d’onde supplémentaire. Placez les flèches bout à bout. Alignées, elles vont loin. La direction de la flèche indique où en est l’onde dans son cycle. C’est sa phase. La distance du départ de la première flèche à la pointe de la dernière mesure l’onde résultante.',
            '到着した波を時計の針で描き、1波長の遠回りを1回転とします。矢印を先端からつなぐと、同じ向きなら長く伸びます。矢印の向きは波が周期のどこにいるかを表し、これを位相といいます。最初の矢印の根元から最後の先端までの距離が、合成した波の大きさです。',
          ),
        },
        {
          heading: t('The first dark band', 'La première bande sombre', '最初の暗い縞'),
          body: t(
            'Look a little sideways. When paths across the slit differ by one wavelength from end to end, each wave has an opposite partner half a slit away. The arrows close into a loop. The last tip lands on the starting point. The combined wave is zero there, so that strip of the screen is dark.',
            'Décalez le regard. Quand les trajets aux deux bords diffèrent d’une longueur d’onde, chaque onde a son opposée à une demi-fente de distance. Les flèches se referment. La dernière pointe rejoint le départ. L’onde résultante y est nulle, d’où la bande sombre sur l’écran.',
            '少し横から見ると、両端の道のりが1波長違う所では、半分離れた相手と逆向きになります。矢印は閉じます。最後の先端は出発点に戻ります。合成した波が 0 になるので、スクリーンのその部分が暗くなります。',
          ),
        },
      ],
    },
    {
      id: 'bands',
      title: t('From arrows to intensity', 'Des flèches à l’intensité', '矢印から明るさへ'),
      references: ['RealFunction', 'Plot'],
      expression: 'Plot[(Sin[x]/x)^2,{x,-12,12}]',
      steps: [
        {
          heading: t('A chord measures the sum', 'La corde mesure la somme', '弦が和を測る'),
          body: t(
            'Look halfway from the bright centre to the first dark band. The arrows now make half a turn. Use ever thinner strips. The broken line becomes an arc of fixed length. The chord joining its ends gives the net amplitude in magnitude.',
            'Plaçons-nous à mi-chemin entre le centre lumineux et la première bande sombre. Les flèches font maintenant un demi-tour. Affinez les bandes. La ligne brisée devient un arc de longueur fixe. La corde qui joint ses extrémités donne la valeur absolue de l’amplitude.',
            '明るい中心と最初の暗い帯の中間を見ます。矢印全体で半回転します。帯を細かくすると折れ線は長さ一定の円弧になります。両端を結ぶ弦の長さが合成振幅の大きさです。',
          ),
        },
        {
          heading: t('Name the ratio', 'Nommer le rapport', '比に名前を付ける'),
          body: t(
            'Divide chord by arc length. The radius cancels. For t turns, the signed ratio along the middle direction is sincpi(t). At zero, chord and arc coincide.',
            'Divisez la corde par l’arc. Le rayon disparaît. Pour t tours, le rapport signé dans la direction médiane vaut sincpi(t). À zéro, corde et arc coïncident.',
            '弦と弧の比では半径が消えます。弧が t 回転なら中央方向の符号付きの比は sincpi(t)。0回転では弧と弦が一致します。',
          ),
          note: t(
            'An arc of radius r sweeps 2πt radians, so its length is 2πrt. Bisect the arc. The two half-chords each contribute r sin(πt) in the middle direction. At t = ½ the ratio is 2/π.',
            'Un arc de rayon r balaie 2πt radians. Sa longueur vaut donc 2πrt. En coupant l’arc en deux, chaque moitié de la corde contribue r sin(πt) dans la direction centrale. Pour t = ½ le rapport vaut 2/π.',
            '半径 r、角度 2πt ラジアンの弧の長さは 2πrt です。弧を二等分すると、弦の半分ずつが中央の向きに r sin(πt) だけ寄与します。t = ½ なら比は 2/π です。',
          ),
          formula: 'A(t)=\\frac{\\sin(\\pi t)}{\\pi t},\\quad A(0)=1',
        },
        {
          heading: t('The detector squares it', 'Le détecteur prend le carré', '検出器は二乗を見る'),
          body: t(
            'Brightness follows the square of amplitude. Watch the spot cross a zero and enter the fainter next band. Even a negative amplitude produces positive brightness.',
            'La luminosité suit le carré de l’amplitude. Le point traverse un zéro et entre dans une bande bien plus faible. Une amplitude négative donne aussi une luminosité positive.',
            '明るさは振幅の二乗です。点がゼロを通過し、ずっと弱い次の縞に入ります。負の振幅でも明るさは正です。',
          ),
          formula: 'I/I_0=A(t)^2',
          animated: true,
        },
      ],
    },
    {
      id: 'edge',
      title: t('Why an edge draws a spiral', 'Pourquoi un bord trace une spirale', '縁が渦を描く理由'),
      references: ['RealFunction'],
      expression: '{RealFunction["fresnel_c",{1}],RealFunction["fresnel_s",{1}]}',
      steps: [
        {
          heading: t('Move closer', 'Se rapprocher', '近づく'),
          body: t(
            'At the distant screen neighbouring arrows turned by equal angles. Bring the screen closer and cover one side of the opening. Near a straight edge, extra distance to the detector grows roughly as the square of the sideways offset. Double the offset and the phase turns four times as far.',
            'Sur l’écran lointain, l’angle entre deux flèches successives était constant. Rapprochons l’écran et masquons un côté de l’ouverture. Près d’un bord droit, le trajet supplémentaire croît environ comme le carré du décalage latéral. Doublez le décalage, la phase tourne quatre fois plus.',
            '遠くのスクリーンでは、隣り合う矢印の角度は等間隔でした。スクリーンを近づけ、開口部の片側を覆います。直線の縁に近づくと、余分な距離は横ずれのほぼ二乗に比例します。ずれが2倍なら位相は4倍回ります。',
          ),
          formula: '\\phi(u)=\\pi u^2/2',
        },
        {
          heading: t('Trace the running total', 'Tracer la somme cumulée', '和の軌跡を描く'),
          body: t(
            'Each tiny step now turns faster than the previous one for positive u. The tip winds inward. Its coordinates are the Fresnel integrals C and S.',
            'Chaque petit pas tourne de plus en plus vite pour u positif. La pointe s’enroule. Ses coordonnées sont les intégrales de Fresnel C et S.',
            '正の u で一歩ずつ方向が速く変わり、先端は内側に巻きます。横と縦の座標がフレネル積分 C と S です。',
          ),
          note: t(
            'C adds the horizontal parts, S the vertical parts. The integral is the same tip-to-tail addition with infinitely thin strips.',
            'C additionne les déplacements horizontaux, S les déplacements verticaux. L’intégrale met toujours les flèches bout à bout, avec des bandes infiniment fines.',
            'C は横方向、S は縦方向の成分を足したものです。積分は、帯を限りなく細くして矢印をつなぐ足し算です。',
          ),
          formula: 'C(u)+iS(u)=\\int_0^u e^{i\\pi v^2/2}\\,dv',
          animated: true,
        },
        {
          heading: t('Reveal part of the spiral', 'Dévoiler une partie de la spirale', '渦の一部を見せる'),
          body: t(
            'Cover the light up to a moving edge. For the exposed interval from u to infinity the net wave joins the moving point to the spiral’s limit (½,½). Its squared length explains the ripples beside a shadow.',
            'Masquez la lumière jusqu’à un bord mobile. Pour la partie exposée de u à l’infini, l’onde joint le point mobile à la limite (½,½). Le carré de cette distance explique les ondulations près de l’ombre.',
            '動く縁まで光を遮ります。u から無限遠までの波の和は、動く点から渦の極限 (½,½) までの矢印です。長さの二乗で影のそばの明暗を説明できます。',
          ),
          animated: true,
        },
      ],
    },
  ],
} satisfies Course

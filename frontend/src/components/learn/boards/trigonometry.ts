import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'trigonometry',
  title: t('Trigonometry', 'Trigonométrie', '三角法'),
  subtitle: t(
    'Measure a lighthouse by its shadow, then turn the same triangle into a circle and a wave.',
    'Mesurez un phare grâce à son ombre, puis retrouvez le même triangle dans un cercle et une onde.',
    '影から灯台の高さを測り、同じ三角形で円と波を結びます。',
  ),
  lessons: [
    {
      id: 'similarity',
      title: t('The lighthouse shadow', 'L’ombre du phare', '灯台の影'),
      references: ['Solve'],
      expression: 'Solve[h/8 == (3/2)/2, h]',
      steps: [
        {
          heading: t('Start with a stick', 'Un simple bâton', 'まず棒を立てる'),
          body: t(
            'A lighthouse is too tall to measure with a tape. Plant a stick nearby on level ground. It stands 1.5 metres tall and casts a two-metre shadow. The stick, its shadow and a ray from the sun make a right triangle.',
            'Un phare est trop haut pour un mètre ruban. Plantons un bâton sur le sol plat, tout près. Il mesure 1,5 mètre et son ombre deux mètres. Le bâton, son ombre et un rayon du soleil forment un triangle rectangle.',
            '巻き尺では測れない高さの灯台があります。近くの平らな地面に棒を垂直に立てます。棒の高さは 1.5 メートル、影の長さは 2 メートル。棒と影と太陽の光が直角三角形を作ります。',
          ),
        },
        {
          heading: t('One sun, two triangles', 'Un soleil, deux triangles', '同じ太陽、二つの三角形'),
          body: t(
            'Measure the lighthouse shadow at the same moment. It is eight metres long. Sunlight reaches both objects at essentially the same angle. Both triangles also have a right angle, so their third angles match too.',
            'Au même moment, l’ombre du phare mesure huit mètres. Les rayons du soleil arrivent pratiquement sous le même angle. Les deux triangles ont aussi un angle droit. Leur troisième angle est donc le même.',
            '同時に測った灯台の影は 8 メートルです。太陽光は両方にほぼ同じ角度で当たり、どちらの三角形にも直角があります。すると残る角も等しくなります。',
          ),
          note: t(
            'Triangles with matching angles are similar. You can enlarge one to fit the other.',
            'Des triangles dont les angles correspondent sont semblables. On peut agrandir l’un pour le superposer à l’autre.',
            '角がそれぞれ等しい三角形を相似といいます。一方を拡大すると他方に重なります。',
          ),
        },
        {
          animated: true,
          heading: t('Match the shadows', 'Superposer les ombres', '影を重ねる'),
          body: t(
            'Slide the little triangle onto the big one. To match a shadow of eight metres we must multiply every length by four. The upright side grows by the same factor, so the lighthouse stands six metres tall.',
            'Glissons le petit triangle sur le grand. Pour obtenir une ombre de huit mètres, multiplions chaque longueur par quatre. Le côté vertical est multiplié lui aussi par quatre. Le phare mesure donc six mètres.',
            '小さな三角形を大きな三角形の上に移して重ねます。2 メートルの影を 8 メートルにするには、すべての長さを 4 倍します。高さも 4 倍になるので、灯台の高さは 6 メートルです。',
          ),
          formula: '1.5\\times\\frac{8}{2}=6\\,\\mathrm m',
        },
      ],
    },
    {
      id: 'ratios',
      title: t('Three ways to read an angle', 'Trois lectures d’un angle', '角度を読み取る三つの比'),
      references: ['Sin', 'Cos', 'Tan', 'ArcTan'],
      expression: 'N[180*ArcTan[3/4]/Pi, 8]',
      steps: [
        {
          heading: t('A smaller copy', 'Une copie plus petite', '小さく描き直す'),
          body: t(
            'Draw the lighthouse triangle at half size. From the tip of the shadow, travel four units across and three up. The sloping side measures five by the Pythagorean theorem. Mark the angle at the start with the Greek letter θ, pronounced theta.',
            'Dessinons le triangle du phare à demi-échelle. Depuis la pointe de l’ombre, avançons de quatre unités puis montons de trois. Le côté oblique mesure cinq par le théorème de Pythagore. Marquons l’angle de départ par la lettre grecque θ, thêta.',
            '灯台の三角形を半分の大きさで描きます。影の先から横に 4、上に 3 進みます。三平方の定理より斜辺は 5。出発点の角度にはギリシャ文字の θ（シータ）で印を付けます。',
          ),
          formula: '3^2+4^2=5^2',
        },
        {
          heading: t('Height per unit of sloping side', 'Hauteur par unité de pente', '斜辺 1 に対する高さ'),
          body: t(
            'Divide the height by the long sloping side. This ratio is the sine of θ. Divide the horizontal side by that same long side to get the cosine. Both ratios survive any change of scale because the top and bottom of each fraction change together.',
            'Divisons la hauteur par l’hypoténuse. Ce rapport est le sinus de θ. Divisons le côté horizontal par la même hypoténuse pour obtenir le cosinus. Agrandir la figure multiplie les deux termes de chaque fraction par le même nombre, donc les rapports restent fixes.',
            '高さを斜辺で割った比を θ のサインといいます。横の長さを同じ斜辺で割ればコサインです。拡大しても分数の分子と分母が同じ倍率で変わるので、この二つの比は一定です。',
          ),
          formula: '\\sin\\theta=\\tfrac35,\\quad\\cos\\theta=\\tfrac45',
        },
        {
          heading: t('The steepness of a slope', 'La pente', '傾きの大きさ'),
          body: t(
            'Now compare vertical rise with horizontal travel. This ratio is the tangent. Here it means rising three quarters of a unit for every unit across. Dividing sine by cosine cancels their common sloping side and gives exactly this ratio.',
            'Comparons à présent la montée au trajet horizontal. Ce rapport est la tangente. Ici on monte de trois quarts d’unité pour chaque unité horizontale. En divisant le sinus par le cosinus, l’hypoténuse se simplifie et on retrouve ce rapport.',
            '今度は高さを横の長さで割ります。この比がタンジェントです。ここでは横に 1 進むごとに 4 分の 3 上がります。サインをコサインで割ると共通の斜辺が消え、同じ比が得られます。',
          ),
          formula: '\\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}=\\frac34',
          note: t(
            'The inverse tangent turns this slope back into an angle of about 36.87°.',
            'La fonction arctangente redonne l’angle, environ 36,87°.',
            '逆関数のアークタンジェントを使うと、この傾きから角度は約 36.87° と分かります。',
          ),
        },
      ],
    },
    {
      id: 'unit-circle',
      title: t('A triangle that turns', 'Un triangle en rotation', '回転する三角形'),
      references: ['ParametricPlot', 'Cos', 'Sin'],
      expression: 'ParametricPlot[{Cos[t],Sin[t]},{t,0,2*Pi}]',
      steps: [
        {
          heading: t('Choose a radius of one', 'Un rayon de longueur un', '半径を 1 にする'),
          body: t(
            'Shrink the 3–4–5 triangle until its longest side has length one. Hold one end fixed and turn that side like the hand of a clock. Its tip follows the unit circle. Its horizontal coordinate is cosine and its vertical coordinate is sine.',
            'Réduisons le triangle 3–4–5 pour que son grand côté mesure un. Fixons une extrémité et tournons ce côté comme une aiguille. La pointe suit le cercle unité. Son abscisse est le cosinus et son ordonnée le sinus.',
            '辺の長さが 3、4、5 の三角形を、斜辺が 1 になるまで縮めます。一端を固定して時計の針のように回すと、先端は半径 1 の単位円を描きます。横の座標がコサイン、縦の座標がサインです。',
          ),
          note: t(
            'Divide every side by five. The tip is now 4/5 to the right and 3/5 up. These are exactly the two ratios we called cosine and sine.',
            'Divisons chaque côté par cinq. La pointe est à 4/5 vers la droite et 3/5 vers le haut. On retrouve exactement les deux rapports appelés cosinus et sinus.',
            '各辺を 5 で割ると、先端は右に 4/5、上に 3/5 の位置です。これは先ほどコサイン、サインと呼んだ二つの比そのものです。',
          ),
          formula: '(x,y)=(\\cos\\theta,\\sin\\theta)',
        },
        {
          heading: t('Past a quarter turn', 'Au-delà d’un quart de tour', '4 分の 1 回転を超えると'),
          body: t(
            'Measure turns counterclockwise from the right. Reflect the point across the vertical axis. It stays just as high but moves to the left. Its sine stays positive and its cosine becomes negative. The distance to the centre is still one. Apply the Pythagorean theorem to the two coordinates. The square of the radius is 1.',
            'Comptons les angles depuis la droite, dans le sens inverse des aiguilles d’une montre. Le reflet du point à gauche de l’axe vertical reste à la même hauteur. Son sinus reste positif, son cosinus devient négatif. La distance au centre vaut encore un. Appliquons le théorème de Pythagore aux deux coordonnées. Le carré du rayon vaut 1.',
            '右向きを起点に反時計回りに角度を測ります。縦軸を鏡にして点を移すと、高さは変わらず左側に来ます。サインは正のまま、コサインは負になります。中心からの距離はいつも 1 です。二つの座標に三平方の定理を使うと、半径の 2 乗は 1 です。',
          ),
          formula: '\\cos^2\\theta+\\sin^2\\theta=1',
        },
        {
          animated: true,
          heading: t('A turn becomes a wave', 'Un tour dessine une onde', '1 回転が一つの波になる'),
          body: t(
            'Copy the height of the turning point onto a strip. Travel along the strip as the angle increases. One turn gives a rise, a fall below the centre, and a return to zero. This repeating trace is the sine wave.',
            'Reportons la hauteur du point sur une bande en avançant avec l’angle. En un tour le point monte, passe sous le centre et revient à zéro. Ce motif répété dessine la sinusoïde.',
            '回転する点の高さを右の帯に写します。角度が増すにつれて帯の上を進むと、1 回転で上がり、中心より下に下がり、またゼロに戻ります。この繰り返しが正弦波です。',
          ),
          note: t(
            'Drag the point or use the arrow keys. A full turn is 360°, also written 2π radians. One radian spans a rim length equal to the radius.',
            'Déplacez le point ou utilisez les flèches. Un tour vaut 360°, soit 2π radians. Un radian correspond à un arc de longueur égale au rayon.',
            '点をドラッグするか矢印キーで動かせます。1 回転は 360°、つまり 2π ラジアンです。1 ラジアンは弧の長さが半径と等しくなる角度です。',
          ),
          formula: 'y=\\sin\\theta',
        },
      ],
    },
  ],
} satisfies Course

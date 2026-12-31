import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'geometry',
  title: t('Geometry', 'Géométrie', '幾何学'),
  subtitle: t(
    'Cut, turn and rearrange pieces to discover why familiar area formulas work.',
    'Découpez, tournez et réassemblez des pièces pour comprendre les formules d’aire.',
    '図形を切ったり回したり、並べ替えたりして、面積の公式が成り立つ理由を探ります。',
  ),
  lessons: [
    {
      id: 'area',
      title: t('How much floor?', 'Quelle surface au sol ?', '床の広さを測る'),
      references: ['Graphics', 'Manipulate'],
      expression:
        'Manipulate[Graphics[{Polygon[{{0,0},{4,0},{a,3}}],Line[{{a,3},{a,0}}]},{x,-1,5},{y,-1,4}],{a,2,0,4,0.1}]',
      steps: [
        {
          animated: true,
          heading: t('Cover a room with tiles', 'Carreler une pièce', '部屋にタイルを敷く'),
          body: t(
            'Imagine tiling a room with squares one metre on each side. One tile covers one square metre. Four tiles fit in a row. Three rows cover the floor, so its area is twelve square metres.',
            'Imaginez des dalles carrées d’un mètre de côté. Chacune couvre un mètre carré. On en pose quatre par rangée et trois rangées suffisent. Le sol mesure donc douze mètres carrés.',
            '一辺が 1 メートルの正方形のタイルを部屋に敷きます。1 枚で 1 平方メートルです。横に 4 枚、それを 3 列並べると床が埋まるので、面積は 12 平方メートルです。',
          ),
          formula: '4\\times3=12\\,\\mathrm{m}^2',
        },
        {
          heading: t('One corner to the other', 'D’un coin à l’autre', '向かいの角まで切る'),
          body: t(
            'Cut along the diagonal. Turn one of the two triangles halfway around the centre of the room. It fits exactly over the other. Each piece must cover half the original floor.',
            'Coupez le long de la diagonale. Faites tourner un triangle d’un demi-tour autour du centre. Il recouvre exactement l’autre. Chaque pièce occupe donc la moitié du sol.',
            '対角線に沿って切り、一方の三角形を部屋の中心のまわりに半回転させます。もう一方にぴたりと重なります。どちらの面積も床全体の半分です。',
          ),
          formula: '12\\div2=6\\,\\mathrm{m}^2',
        },
        {
          animated: true,
          heading: t('Slide the top corner', 'Déplacer le sommet', '頂点を横に動かす'),
          body: t(
            'Move the top corner along the opposite wall. The dashed height splits the triangle into two smaller ones. Each still covers half its own rectangle. Together they always cover half the floor.',
            'Faites glisser le sommet le long du mur opposé. La hauteur en pointillés partage le triangle en deux. Chacun des petits triangles occupe la moitié de son rectangle. Ensemble, ils couvrent toujours la moitié du sol.',
            '頂点を向かいの壁に沿って動かします。破線の高さで三角形を二つに分けると、それぞれが自分の長方形の半分を占めます。合計はいつも床の半分です。',
          ),
          note: t(
            'Use the base b and the perpendicular height h. A sloping side would give the wrong height.',
            'Prenez la base b et la hauteur h perpendiculaire à cette base. Un côté oblique donnerait une hauteur incorrecte.',
            '底辺の長さを b、底辺に垂直に測った高さを h とします。斜めの辺の長さは高さには使えません。',
          ),
          formula: 'A=\\tfrac12 b h',
        },
      ],
    },
    {
      id: 'pythagoras',
      title: t('The diagonal shortcut', 'Le raccourci en diagonale', '対角線の長さは？'),
      references: ['Sqrt', 'Power'],
      expression: 'Sqrt[3^2+4^2]',
      steps: [
        {
          heading: t('A length we cannot count', 'Une longueur à découvrir', 'マスを数えても分からない長さ'),
          body: t(
            'We used the diagonal to find an area. Can we use that area to find the diagonal’s length? The room measures four metres by three. Its walls meet at a right angle, a quarter turn. How far apart are opposite corners? Call the diagonal c. In a right triangle this longest side is called the hypotenuse.',
            'La diagonale nous a permis de trouver une aire. Cette aire peut-elle nous donner la longueur de la diagonale ? La pièce mesure quatre mètres sur trois. Ses murs forment un angle droit, un quart de tour. Quelle distance sépare deux coins opposés ? Appelons c la diagonale. Ce grand côté du triangle rectangle s’appelle l’hypoténuse.',
            '対角線で切って面積を求めました。今度はその面積から対角線の長さを求められるでしょうか。部屋は横 4 メートル、縦 3 メートル。壁が作る角は 4 分の 1 回転にあたる直角です。向かい合う角の距離を c とします。直角三角形でいちばん長いこの辺が斜辺です。',
          ),
        },
        {
          animated: true,
          heading: t('Make four copies', 'Quatre exemplaires', '同じ三角形を四つ並べる'),
          body: t(
            'Turn the triangle a quarter turn at a time. The four copies fit around a square of side seven. Their diagonals form the sides of the hole. Each diagonal is a quarter turn from the previous one, so the hole is a square too.',
            'Tournez le triangle d’un quart de tour à chaque fois. Les quatre copies bordent un carré de côté sept. Les hypoténuses forment le trou central. Chacune fait un quart de tour avec la précédente, donc le trou est aussi un carré.',
            '三角形を 4 分の 1 回転ずつ回して四つ並べると、一辺が 7 の正方形になります。中央の穴の辺はすべて斜辺です。隣の辺とは 90 度の角を作るため、穴も正方形です。',
          ),
          formula: '4+3=7',
        },
        {
          heading: t('Subtract what we know', 'Retirer les parties connues', '分かる面積を引く'),
          body: t(
            'The whole square covers 49 square metres. Four triangles take up 24. That leaves 25 for the middle. A square of area 25 has side five. That side is our diagonal!',
            'Le grand carré couvre 49 mètres carrés. Les quatre triangles en occupent 24. Il en reste 25 au milieu. Le côté d’un carré d’aire 25 mesure cinq. C’est la diagonale cherchée !',
            '全体の面積は 49 平方メートル。四つの三角形の面積は合計 24 なので、中央の面積は 25。一辺を 2 回掛けて 25 になるのは 5 です。これが対角線の長さです。',
          ),
          formula: 'c=\\sqrt{7^2-4\\times6}=5',
        },
        {
          animated: true,
          heading: t('Change the proportions', 'Changer les proportions', '縦横の比を変える'),
          body: t(
            'Let a and b be any two sides meeting at a right angle. The big square has area a² + 2ab + b². Four triangles take exactly 2ab. The middle has area a² + b², and also c². This is the Pythagorean theorem.',
            'Appelons a et b les deux côtés de l’angle droit. Le grand carré a pour aire a² + 2ab + b². Les quatre triangles occupent exactement 2ab. Le centre a donc pour aire a² + b², mais aussi c². C’est le théorème de Pythagore.',
            '直角を挟む 2 辺の長さを a、b とします。大きな正方形の面積は a² + 2ab + b²。三角形四つの面積 2ab を引くと、中央の面積は a² + b² です。これは c² でもあります。これが三平方の定理です。',
          ),
          note: t(
            'Each triangle has area ½ab, so four give 2ab. Subtract this from (a + b)² and only the two squares a² and b² remain.',
            'Chaque triangle a pour aire ½ab, donc les quatre couvrent 2ab. En retirant 2ab de (a + b)², il reste les deux carrés a² et b².',
            '三角形の面積は一つが ab の半分なので、四つで 2ab です。(a + b)² から 2ab を引けば a² と b² だけが残ります。',
          ),
          formula: 'a^2+b^2=c^2',
        },
      ],
    },
    {
      id: 'circles',
      title: t('From a wheel to a rectangle', 'D’une roue à un rectangle', '車輪から長方形へ'),
      references: ['Pi', 'N'],
      expression: 'N[Pi*3^2, 12]',
      steps: [
        {
          animated: true,
          heading: t('One revolution', 'Un tour de roue', '車輪が 1 回転すると'),
          body: t(
            'Moving pieces let us measure a diagonal. Can we straighten a curved edge to measure it, too? Mark a wheel where it touches the road. Roll it without slipping until the mark touches again. It travels just over three wheel widths. The exact ratio of the distance around a circle to its width is called pi, written π.',
            'En déplaçant des pièces, on a mesuré une diagonale. Peut-on aussi redresser un bord courbe pour le mesurer ? Marquez une roue au point de contact avec la route. Faites-la rouler sans glisser jusqu’au retour de la marque au sol. Elle parcourt un peu plus de trois diamètres. Le rapport exact du tour du cercle à son diamètre se nomme pi et s’écrit π.',
            '並べ替えて対角線の長さが分かりました。曲がった縁もまっすぐにすれば測れるでしょうか。車輪が地面に触れる点に印を付けます。滑らずに転がして印が再び下に来るまでに進む距離は、直径の 3 倍より少し長くなります。円周を直径で割った値が円周率 π です。',
          ),
          note: t(
            'The radius r goes from centre to rim. A full width is two radii.',
            'Le rayon r va du centre au bord. Le diamètre vaut deux rayons.',
            '中心から縁までが半径 r。直径は半径の 2 倍です。',
          ),
          formula: 'C=2\\pi r',
        },
        {
          heading: t('Twelve equal slices', 'Douze parts égales', '12 等分する'),
          body: t(
            'To measure the inside, cut the disc into slices like a pie. Every straight cut runs from the centre to the rim. Colour alternate slices. Each colour owns half of the rim.',
            'Pour mesurer l’intérieur, partagez le disque comme une tarte. Chaque coupe relie le centre au bord. Alternez les couleurs. Chaque couleur reçoit la moitié du pourtour.',
            '内側の面積を測るため、円をパイのように切り分けます。切り口はどれも中心から縁まで。交互に色を塗ると、一方の色の縁を合わせた長さは円周の半分です。',
          ),
          formula: 'C\\div2=\\pi r',
        },
        {
          heading: t('Fit the slices together', 'Emboîter les parts', '扇形を組み合わせる'),
          body: t(
            'Turn every other slice upside down and line them up. The top and bottom edges are still bumpy. The total area has stayed the same throughout the move.',
            'Retournez une part sur deux et alignez-les. Le haut et le bas sont encore bosselés. Déplacer les parts a conservé toute l’aire.',
            '一つおきに上下を逆にして並べます。上と下の縁はまだ波打っています。並べ替えても面積の合計は元のままです。',
          ),
        },
        {
          animated: true,
          heading: t('Where π enters the area', 'Pourquoi π apparaît dans l’aire', 'なぜ面積にも π が出てくる？'),
          body: t(
            'Cut ever thinner slices. The bumps shrink and the row approaches a rectangle. Its width approaches half the circumference, πr, and its height approaches the radius r. Multiply them for the exact area of the disc.',
            'Découpez des parts toujours plus fines. Les bosses s’aplanissent et la rangée tend vers un rectangle. Sa largeur tend vers un demi-tour, πr, et sa hauteur vers le rayon r. Leur produit donne l’aire exacte du disque.',
            'ますます細く切ると、凹凸が小さくなり全体が長方形に近づきます。横の長さは円周の半分 πr に、縦は半径 r に近づきます。二つを掛けたものが円の正確な面積です。',
          ),
          formula: 'A=\\pi r\\times r=\\pi r^2',
        },
      ],
    },
  ],
} satisfies Course

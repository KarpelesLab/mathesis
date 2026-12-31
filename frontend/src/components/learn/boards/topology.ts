import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'topology',
  title: t('Topology', 'Topologie', '位相幾何学'),
  subtitle: t(
    'Shrink a loop on a sphere, count a hole in a ring and trace the single edge of a Möbius strip.',
    'Resserrez une boucle sur une sphère, comptez le trou d’un anneau et suivez l’unique bord du ruban de Möbius.',
    '球面の輪を縮め、ドーナツの穴を数え、メビウスの帯のたった一つの縁をたどります。',
  ),
  lessons: [
    {
      id: 'surfaces',
      title: t('What counts as a hole?', 'Qu’est-ce qu’un trou ?', '穴とは何だろう？'),
      references: ['ParametricPlot', 'Manipulate'],
      expression: 'Manipulate[ParametricPlot[{Sin[a]*Cos[t],Sin[a]*Sin[t]},{t,0,2*Pi}],{a,1.2,0.01,1.57,0.01}]',
      steps: [
        {
          heading: t('Live on the surface', 'Vivre à la surface', '表面に住んでみる'),
          body: t(
            'Imagine an ant that can walk only on the skin of a box. It can cross the creases at the edges. It cannot enter the box. We will study the skin, which mathematicians call a surface.',
            'Imaginez une fourmi qui marche uniquement sur la peau d’une boîte. Elle franchit les plis des arêtes mais ne peut entrer dans la boîte. Cette peau est ce que les mathématiciens appellent une surface.',
            '箱の表面だけを歩けるアリを想像してください。角を越えて歩けますが、箱の中には入れません。ここで調べるのは、アリが歩くことのできる表面です。',
          ),
          note: t(
            'Drag a model to turn it. The left and right arrow keys also turn it.',
            'Faites glisser le modèle pour le tourner. Les flèches gauche et droite fonctionnent aussi.',
            '図形はドラッグで回転します。左右の矢印キーでも回せます。',
          ),
        },
        {
          animated: true,
          heading: t('A loop can shrink to a dot', 'Une boucle se réduit à un point', '輪を点まで縮める'),
          body: t(
            'Round the corners as if inflating a balloon. Nothing tears or sticks together. Topology treats the original box and this sphere as the same kind of surface. A loop drawn around the equator can slide toward a pole and shrink to a point without ever leaving the surface.',
            'Arrondissons les coins comme en gonflant un ballon. Rien ne se déchire ni ne se colle. En topologie, la boîte et la sphère ont le même type de surface. Une boucle à l’équateur peut glisser vers le pôle et se réduire à un point sans quitter la surface.',
            '風船を膨らませるように角を丸くします。切ったり貼ったりしないので、位相幾何学では元の箱とこの球の表面を同じ種類と考えます。赤道に描いた輪は球面に沿って極に近づけると、最後は点に縮みます。',
          ),
        },
        {
          animated: true,
          heading: t('A loop that cannot disappear', 'Une boucle qui résiste', '消せない輪'),
          body: t(
            'Now take a different surface, a doughnut shape called a torus. Follow the gold loop. Seen from above, it goes once around the central axis. To shrink to a point it would have to lose that turn. That would require crossing the axis, which lies entirely off the surface.',
            'Prenons une autre surface en forme de bouée, le tore. Vue de dessus, la boucle dorée fait un tour autour de l’axe central. Pour se réduire à un point, elle devrait perdre ce tour. Il faudrait alors traverser l’axe, entièrement extérieur à la surface.',
            '今度はドーナツ形の曲面、トーラスです。金色の輪を上から見ると、中心軸を 1 周します。点まで縮むにはこの 1 周が消えなければなりません。それには軸を横切る必要がありますが、軸は曲面上のどの点も通りません。',
          ),
          note: t(
            'Every loop on a sphere can shrink. Finding just one that cannot is enough to tell these surfaces apart.',
            'Toute boucle sur une sphère peut se contracter. Une seule boucle qui résiste suffit pour distinguer ces surfaces.',
            '球面ではどの輪も点まで縮みます。縮まない輪が一つでもあれば、球面とは違うことが分かります。',
          ),
        },
      ],
    },
    {
      id: 'euler',
      title: t('Count a hole', 'Compter un trou', '穴を数える'),
      references: ['Solve'],
      expression: 'Solve[32-e+32 == 0,e]',
      steps: [
        {
          heading: t(
            'Corners minus edges plus faces',
            'Sommets moins arêtes plus faces',
            '頂点から辺を引き、面を足す',
          ),
          body: t(
            'A trapped loop told us the ring was different. Can we spot the difference by counting? Start with the box again. A cube has eight corners, called vertices. Twelve edges connect them and six square faces fill the gaps. Write V, E and F for those three counts. Subtract edges from vertices, then add faces. The result is called the Euler characteristic, written χ.',
            'Une boucle impossible à resserrer distinguait le tore de la sphère. Peut-on voir la différence en comptant ? Reprenons la boîte. Le cube a huit sommets, douze arêtes et six faces carrées. Notons V, E et F ces trois nombres. Du nombre de sommets, retirons celui des arêtes, puis ajoutons les faces. Le résultat se nomme caractéristique d’Euler et se note χ.',
            '縮められない輪がドーナツと球の違いを教えてくれました。数えるだけでも違いは分かるでしょうか。箱に戻ります。立方体には頂点が 8 個、それを結ぶ辺が 12 本、正方形の面が 6 枚あります。順に V、E、F と書きます。頂点の数から辺の数を引いて面の数を足すと、オイラー標数と呼ばれる数 χ が得られます。',
          ),
          formula: '\\chi=V-E+F=8-12+6=2',
        },
        {
          heading: t('Draw one extra line', 'Tracer une ligne de plus', '線を 1 本増やす'),
          body: t(
            'Join two opposite corners on the top face. We have added one edge. A square has become two triangles, so we have also added one face. One subtraction and one addition cancel, keeping the result at two.',
            'Relions deux sommets opposés de la face supérieure. Nous ajoutons une arête. Un carré devient deux triangles, donc une face s’ajoute aussi. La soustraction et l’addition se compensent. Le résultat reste deux.',
            '上面の向かいの頂点を結びます。辺が 1 本増えます。正方形 1 枚が三角形 2 枚になり、面も 1 枚増えます。引く数と足す数が同じだけ増えるので、答えは 2 のままです。',
          ),
          formula: '8-13+7=2',
        },
        {
          heading: t('Split an edge', 'Partager une arête', '辺を二つに分ける'),
          body: t(
            'Put a new vertex halfway along the diagonal. One edge becomes two. Now the extra vertex cancels the extra edge. These two moves let us refine the drawing while preserving its Euler characteristic.',
            'Plaçons un sommet au milieu de la diagonale. Une arête en devient deux. Le sommet ajouté compense l’arête ajoutée. Ces deux gestes permettent d’affiner le dessin en conservant sa caractéristique d’Euler.',
            '対角線の真ん中に頂点を一つ置きます。辺が 1 本から 2 本になるので、増えた頂点と辺が打ち消し合います。この二つの操作で、オイラー標数を変えずに図を細かく分けられます。',
          ),
          formula: '9-14+7=2',
        },
        {
          heading: t('Repeat on the ring', 'Recommencer sur l’anneau', 'トーラスでも数える'),
          body: t(
            'Draw eight loops around the tube and four around the hole. They cross at 32 vertices and enclose 32 four-sided patches. From each vertex count one forward edge in each of two directions. That gives 64 edges. This time the answer is zero.',
            'Traçons huit boucles autour du tube et quatre autour du trou. Elles se croisent en 32 sommets et délimitent 32 quadrilatères. Depuis chaque sommet, comptons une arête vers l’avant dans chaque direction. Cela donne 64 arêtes. Cette fois le résultat vaut zéro.',
            '管を囲む輪を 8 本、穴を囲む輪を 4 本描きます。交点は 32 個、四角い面も 32 枚です。各頂点から二つの方向に 1 本ずつ辺を数えると 64 本です。今度の答えは 0 になります。',
          ),
          formula: '32-64+32=0',
          note: t(
            'On a sphere with g handles, χ = 2 − 2g. The torus is the case with one handle.',
            'Pour une sphère munie de g anses, χ = 2 − 2g. Le tore possède une anse.',
            '球面に取っ手を g 個付けると χ = 2 − 2g。トーラスは取っ手が一つの場合です。',
          ),
        },
      ],
    },
    {
      id: 'mobius',
      title: t('A strip with one side', 'Un ruban à une seule face', '片面しかない帯'),
      references: ['ParametricPlot', 'Cos', 'Sin'],
      expression: 'ParametricPlot[{(2+Cos[t/2])*Cos[t],(2+Cos[t/2])*Sin[t]},{t,0,4*Pi}]',
      steps: [
        {
          heading: t('Colour the long edges', 'Colorier les bords longs', '長い辺を塗り分ける'),
          body: t(
            'Neither the sphere nor the torus has a rim where our ant must stop. What changes when the surface has a boundary? Take a strip of paper. Colour one long edge gold and the other pink. Keep an eye on those colours as we bring the two short ends together.',
            'Ni la sphère ni le tore n’ont de bord qui arrête notre fourmi. Que se passe-t-il si la surface a un bord ? Prenez une bande de papier. Coloriez un bord long en jaune et l’autre en rose. Suivez ces couleurs lorsque nous rapprocherons les deux petits côtés.',
            '球面にもドーナツの表面にも、アリが行き止まりになる縁はありません。縁がある面ではどうでしょうか。細長い紙を用意して、長い辺の片方を金色に、もう一方を桃色に塗ります。短い辺どうしを合わせるときに、色がどうつながるか見てみましょう。',
          ),
        },
        {
          animated: true,
          heading: t('An ordinary paper band', 'Un anneau ordinaire', '普通の輪にすると'),
          body: t(
            'Join the short ends without twisting. Gold meets gold, pink meets pink. A finger tracing one rim can never reach the other rim without leaving the edge. The band has two separate boundary loops.',
            'Joignons les extrémités sans tordre le papier. Le jaune rejoint le jaune et le rose rejoint le rose. Impossible de passer d’un bord à l’autre sans quitter le bord. La frontière comporte deux boucles distinctes.',
            'ひねらずに短い辺を貼り合わせます。金色は金色、桃色は桃色につながります。縁に沿って指を動かしても別の色には行けません。縁は二つの輪になっています。',
          ),
        },
        {
          animated: true,
          heading: t('Add a half twist', 'Ajouter un demi-tour', '半回転だけひねる'),
          body: t(
            'Open the seam. Rotate one end by half a turn and join it again. Gold now meets pink. This new surface is called a Möbius strip.',
            'Ouvrons la jointure. Tournons une extrémité d’un demi-tour, puis recollons. Le jaune rejoint le rose. Cette nouvelle surface est le ruban de Möbius.',
            'つなぎ目を開き、片方の端を半回転させてから貼り直します。今度は金色と桃色がつながります。これがメビウスの帯です。',
          ),
        },
        {
          animated: true,
          heading: t('Two trips, one continuous edge', 'Deux tours, un seul bord', '2 周で一つの縁'),
          body: t(
            'Follow the light along the rim. After one circuit it is on the opposite edge of the original paper. A second circuit brings it home. Together the two colours make just one continuous boundary.',
            'Suivez la lumière sur le bord. Après un tour elle se trouve sur l’autre bord du papier initial. Un second tour la ramène au départ. Les deux couleurs forment ensemble une seule boucle.',
            '縁を走る光を追ってみます。1 周すると元の紙の反対側の縁に来ます。さらに 1 周して出発点に戻ります。二つの色が一続きの縁を作っています。',
          ),
        },
        {
          animated: true,
          heading: t('Which way is up?', 'Où est le haut ?', '表はどちら？'),
          body: t(
            'We counted one edge. Does the paper still have two sides? Move an arrow along the centre line, keeping it perpendicular to the paper. After one trip its base is back where it started, but the arrow points the other way. There is no consistent choice of an outside face. Mathematicians call this non-orientability.',
            'On a trouvé un seul bord. Le papier a-t-il encore deux faces ? Déplaçons une flèche le long de la ligne centrale en la gardant perpendiculaire au papier. Après un tour, son pied revient au départ mais la flèche pointe dans l’autre sens. Impossible de choisir partout une face extérieure cohérente. C’est la non-orientabilité.',
            '縁は一つでした。では、紙にはまだ表と裏があるでしょうか。紙に垂直に立てた矢印を中央の線に沿って動かします。1 周すると根元は元の位置に戻りますが、矢印は逆向きです。どこでも矛盾なく表を選ぶことができません。これを向き付け不可能といいます。',
          ),
        },
      ],
    },
  ],
} satisfies Course

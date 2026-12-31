import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'linear',
  title: t('Linear algebra', 'Algèbre linéaire', '線形代数'),
  subtitle: t(
    'Walk a grid, reshape its squares and lift it into space to find a surprisingly short route.',
    'Parcourez un quadrillage, déformez ses carrés puis déployez-le dans l’espace pour découvrir un raccourci.',
    '方眼の上を歩き、マスを変形し、空間に広げて意外な近道を見つけます。',
  ),
  lessons: [
    {
      id: 'vectors',
      title: t('The geometry of a walk', 'La géométrie d’une promenade', '散歩の幾何学'),
      references: ['Dot', 'IdentityMatrix'],
      expression: 'Dot[{{3,-1},{1,2}}, {{1},{1}}]',
      steps: [
        {
          heading: t('Three east, one north', 'Trois vers l’est, un vers le nord', '東へ 3、北へ 1'),
          body: t(
            'Imagine a city with perfectly square blocks. Walk three blocks east and one north. Draw an arrow from the start to the finish. It records the change in position, even if you took a winding route.',
            'Imaginez une ville aux pâtés de maisons carrés. Parcourez trois rues vers l’est, puis une vers le nord. Une flèche du départ à l’arrivée décrit le déplacement, même si le trajet faisait des détours.',
            '正方形の区画が並ぶ街を想像しましょう。東へ 3 区画、北へ 1 区画進みます。出発点から到着点まで矢印を引くと、途中でどんな道を通っても位置の変化が分かります。',
          ),
          note: t(
            'This arrow is a vector. The first number tells us how far across, the second how far up.',
            'Cette flèche est un vecteur. Le premier nombre donne le déplacement horizontal, le second le déplacement vertical.',
            'この矢印がベクトルです。最初の数が横の移動、次の数が縦の移動を表します。',
          ),
          formula: '\\mathbf a=(3,1)',
        },
        {
          heading: t('An arrow can travel', 'Une flèche se déplace', '矢印を平行移動する'),
          body: t(
            'A second arrow goes one block west and two north. West is negative because we chose east as positive. Slide the arrow to a different street corner. Its length and direction stay the same, so it is still the same vector.',
            'Une seconde flèche avance d’une rue vers l’ouest et de deux vers le nord. L’ouest est négatif puisque nous avons choisi l’est comme sens positif. En déplaçant la flèche à un autre carrefour, sa longueur et sa direction restent les mêmes. Le vecteur est inchangé.',
            'もう一つの矢印は西へ 1、北へ 2 進みます。東を正としたので西は負です。矢印を別の交差点へ移しても、長さと向きは変わりません。同じベクトルのままです。',
          ),
          formula: '\\mathbf b=(-1,2)',
        },
        {
          heading: t('The direct route', 'Le trajet direct', 'まっすぐ結ぶと'),
          body: t(
            'Put the tail of the second arrow at the tip of the first. The westward block cancels one of the three eastward blocks. Both northward moves count. A single arrow two across and three up reaches the same corner.',
            'Placez le départ de la seconde flèche à la pointe de la première. Le pas vers l’ouest annule un des trois pas vers l’est. Les deux déplacements vers le nord s’ajoutent. Deux pas à droite et trois vers le haut mènent au même coin.',
            '最初の矢印の先に次の矢印の根元を置きます。東への 3 区画のうち 1 区画は西への移動で打ち消されます。北への移動は両方を足します。右へ 2、上へ 3 の矢印で同じ場所に着きます。',
          ),
          formula: '\\mathbf a+\\mathbf b=(3-1,1+2)=(2,3)',
        },
        {
          heading: t('Swap the order', 'Inversons l’ordre', '順番を入れ替える'),
          body: t(
            'Walk the same two moves in reverse order. The two routes now outline a parallelogram, a shape with matching opposite sides. Its diagonal connects the same start and finish either way. This is why changing the order of addition leaves the sum unchanged.',
            'Faites les deux déplacements dans l’ordre inverse. Les trajets dessinent un parallélogramme dont les côtés opposés sont parallèles et égaux. Sa diagonale relie les mêmes extrémités dans les deux cas. Voilà pourquoi l’ordre de l’addition ne change pas la somme.',
            '同じ二つの移動を逆の順番でたどります。二つの経路が作るのは、向かい合う辺が平行で長さも等しい平行四辺形です。どちらの順番でも対角線の両端は同じ。これが足し算の順番を変えても答えが変わらない理由です。',
          ),
          formula: '\\mathbf a+\\mathbf b=\\mathbf b+\\mathbf a',
        },
      ],
    },
    {
      id: 'determinant',
      title: t('How a grid changes area', 'Les aires du quadrillage', '方眼の面積はどう変わる？'),
      references: ['Det', 'Inverse', 'Dot'],
      expression: 'Det[{{3,1},{1,2}}]',
      steps: [
        {
          heading: t('A whole grid from two arrows', 'Deux flèches font un quadrillage', '2 本の矢印から方眼へ'),
          body: t(
            'Two walks in either order traced a parallelogram. How much ground does one such tile cover? Start with the simplest pair, one step right and one up. Their square has area one. Repeat both steps across the map, then change the arrows to reshape every tile together.',
            'Les deux ordres de déplacement ont tracé un parallélogramme. Quelle surface couvre une telle case ? Partons d’un pas à droite et d’un pas vers le haut. Leur carré a pour aire un. Répétons ces pas partout, puis modifions les flèches pour déformer toutes les cases à la fois.',
            '二つの移動の順を入れ替えると平行四辺形が描けました。この 1 マスの面積はどれくらいでしょう。まず右に 1 歩、上に 1 歩の組で面積 1 の正方形を作ります。全体に繰り返してから矢印を変え、全マスを一緒に変形します。',
          ),
          note: t(
            'A matrix is a compact way to store the new arrows. Write each one as a column, horizontal part above vertical part.',
            'Une matrice permet de ranger les nouvelles flèches. Chaque colonne décrit une flèche, le déplacement horizontal au-dessus du déplacement vertical.',
            '新しい矢印をまとめて書くのが行列です。矢印 1 本を 1 列とし、横の移動を上に、縦の移動を下に書きます。',
          ),
        },
        {
          heading: t('Stretch in two directions', 'Étirer dans deux directions', '二つの方向に引き伸ばす'),
          body: t(
            'The first step becomes three times as long. The second becomes twice as long. One tile now covers six original squares. This area multiplier is the determinant of the matrix. It also keeps track of orientation, which we’ll see shortly.',
            'Le premier pas triple de longueur et le second double. Une case couvre désormais six anciens carrés. Ce facteur de multiplication des aires est le déterminant de la matrice. Il tient aussi compte de l’orientation, comme nous allons le voir.',
            '最初の歩幅を 3 倍、二つ目を 2 倍にします。1 マスが元の正方形 6 個分になりました。面積を何倍にするかを表すのが行列式です。後で見るように、向きの情報も含んでいます。',
          ),
          formula: '\\det\\begin{pmatrix}3&0\\\\0&2\\end{pmatrix}=6',
        },
        {
          heading: t('Slide the top sideways', 'Décaler le bord du haut', '上辺を横にずらす'),
          body: t(
            'Shift the top of the tile one unit right. A triangle disappears on the left, but the very same triangle appears on the right. The base and height have stayed fixed. This sideways motion, called a shear, preserves area.',
            'Décalez le haut de la case d’une unité vers la droite. Un triangle disparaît à gauche et le même triangle apparaît à droite. La base et la hauteur restent fixes. Ce déplacement latéral, appelé cisaillement, conserve l’aire.',
            'マスの上辺を右に 1 ずらします。左側から三角形が消えますが、右側に同じ三角形が現れます。底辺と高さは変わりません。このように横にずらす変換をせん断といい、面積を保ちます。',
          ),
          formula: '\\det\\begin{pmatrix}3&1\\\\0&2\\end{pmatrix}=6',
        },
        {
          heading: t('Through zero and upside down', 'Passer par zéro puis se retourner', 'ゼロを通り、裏返る'),
          body: t(
            'Lower the top edge. When both arrows lie on one line, the tile has no area. Keep going and the second arrow points below the first. Now the determinant is negative. The tile still covers six squares, but its orientation has reversed.',
            'Abaissez le bord supérieur. Quand les deux flèches sont sur la même droite, l’aire disparaît. Plus bas, la seconde flèche pointe sous la première. Le déterminant devient négatif. La case couvre toujours six carrés, mais son orientation s’est inversée.',
            '上辺を下げると、2 本の矢印が一直線に並んだところで面積が消えます。さらに下げると二つ目の矢印が下向きになり、行列式は負になります。面積はやはり正方形 6 個分ですが、向きは反転しています。',
          ),
          formula: '6\\longrightarrow0\\longrightarrow-6',
          note: t(
            'The area is the absolute value of the determinant. The sign records which way we turn from the first arrow to the second. At zero, a whole tile collapses to a line, so no inverse can recover the original points.',
            'L’aire est la valeur absolue du déterminant. Son signe indique le sens de rotation de la première flèche vers la seconde. À zéro, toute une case s’aplatit sur une ligne et aucune transformation inverse ne peut retrouver chaque point.',
            '面積は行列式の絶対値です。符号は 1 本目から 2 本目へ回る向きを表します。0 ではマス全体が線に潰れ、逆変換で元の各点に戻すことはできません。',
          ),
        },
        {
          heading: t('When both sides tilt', 'Quand les deux côtés penchent', '両方の辺が傾くと'),
          body: t(
            'Bring the tile upright and lift the tip of the first arrow one unit. The new arrows are (3, 1) and (1, 2). Subtract half the second arrow from the first. This slides one edge along the other without changing area and leaves a horizontal base of 2.5. The height is 2.',
            'Redressez la case puis relevez la première flèche d’une unité. On obtient (3, 1) et (1, 2). Retirez la moitié de la seconde à la première. Un bord glisse le long de l’autre sans changer l’aire. La base horizontale mesure alors 2,5 et la hauteur 2.',
            'マスを表向きに戻し、最初の矢印の先を 1 上げます。新しい矢印は (3, 1) と (1, 2) です。最初の矢印から二つ目の半分を引きます。一辺をもう一辺に沿ってずらすだけなので面積は同じです。水平になった底辺は 2.5、高さは 2 です。',
          ),
          formula: '3\\times2-1\\times1=2.5\\times2=5',
          note: t(
            'The short rule for a two-by-two matrix is to multiply down the main diagonal, then subtract the product on the other diagonal.',
            'Pour une matrice deux par deux, multipliez les nombres de la diagonale principale, puis soustrayez le produit des deux autres.',
            '2 行 2 列の行列式は、左上と右下の積から右上と左下の積を引くと求まります。',
          ),
        },
      ],
    },
    {
      id: 'lattice',
      title: t('A shortcut through a lattice', 'Un raccourci dans un réseau', '格子の中の近道'),
      references: ['ShortestVector', 'LatticeReduce', 'ClosestVector'],
      expression: 'ShortestVector[{{3,1,0},{2,2,0},{0,0,2}}]',
      steps: [
        {
          heading: t('Two allowed moves', 'Deux déplacements possibles', '二つの移動ルール'),
          body: t(
            'A pair of arrows sets both the shape of a tile and the positions of its corners. Focus on those corners now. A robot moves three right and one up with a, or two right and two up with b. It can reverse either move, but must finish each whole step.',
            'Deux flèches définissent la forme d’une case et la position de ses sommets. Suivons maintenant les sommets. Le robot avance de trois unités à droite et une vers le haut avec a, de deux à droite et deux vers le haut avec b. Il peut inverser ces pas, mais doit les faire en entier.',
            '2 本の矢印でマスの形も頂点の位置も決まります。今度は頂点に注目します。ロボットは a で右に 3、上に 1、b で右に 2、上に 2 進みます。どちらも逆に進めますが、途中では止まれません。',
          ),
          formula: 'a=(3,1),\\quad b=(2,2)',
        },
        {
          heading: t('A pattern of reachable points', 'Les points accessibles', '到達できる点の模様'),
          body: t(
            'Repeat the moves in both directions. Every reachable point lights up. This repeating pattern is a lattice. The two whole numbers m and n count how many times the robot uses each move. A negative count means walking backwards.',
            'Répétez les déplacements dans les deux sens. Chaque point accessible s’allume. Ce motif périodique est un réseau. Les entiers m et n comptent les pas de chaque type. Un nombre négatif indique un pas en arrière.',
            'それぞれの移動を前後に繰り返します。到達できる点が光り、規則的な模様が現れます。これが格子です。整数 m と n は各移動を使う回数で、負の数は逆向きに進むことを示します。',
          ),
          formula: 'm a+n b',
        },
        {
          animated: true,
          heading: t('A third move lifts the floor', 'Un troisième pas en hauteur', '三つ目の移動で空間へ'),
          body: t(
            'Give the robot a lift that travels exactly two units straight up or down. The same floor repeats at every even height. This is a three-dimensional lattice. Points that look close in a flat picture can now be on different floors.',
            'Ajoutez un ascenseur qui monte ou descend de deux unités exactement. Le même étage se répète à chaque hauteur paire. Voici un réseau à trois dimensions. Des points apparemment voisins sur une image plane peuvent être à des étages différents.',
            '真上か真下にちょうど 2 進むエレベーターを加えます。高さが偶数の場所ごとに同じ床が並び、3 次元の格子になります。平面の絵で近く見えても、別の階にある点かもしれません。',
          ),
          note: t(
            'The third number gives the height. The letter k counts the lift rides, with downward rides counted as negative. Drag the lattice to see the layers.',
            'Le troisième nombre donne la hauteur. La lettre k compte les trajets en ascenseur, en négatif pour les descentes. Faites pivoter le réseau pour voir les étages.',
            '三つ目の数が高さです。k はエレベーターで移動した回数で、下りは負として数えます。格子をドラッグして回すと、階の違いが見えます。',
          ),
          formula: 'c=(0,0,2)',
        },
        {
          animated: true,
          heading: t('Two long moves nearly cancel', 'Deux grands pas se compensent', '長い二歩が打ち消し合う'),
          body: t(
            'Take move a and then reverse b. The robot lands just one unit right and one down from home. The straight-line distance is the diagonal of a unit square. We care about the final displacement, even though the robot took a detour.',
            'Faites le pas a puis le pas b en arrière. Le robot arrive une unité à droite et une en bas du départ. La distance directe est la diagonale d’un carré unité. C’est ce déplacement final qui compte, même si le robot a fait un détour.',
            'a で進んでから b で戻ります。到着点は出発点から右に 1、下に 1 だけです。直線距離は一辺 1 の正方形の対角線です。遠回りをしても、ここで測るのは始点と終点の間の距離です。',
          ),
          formula: 'a-b=(1,-1,0),\\quad d=\\sqrt{2}',
        },
        {
          heading: t(
            'Why no shorter move exists',
            'Pourquoi on ne peut pas faire plus court',
            'これより短い移動がない理由',
          ),
          body: t(
            'Changing floors already costs two units of distance. On one floor, the two coordinates are always both even or both odd. Move a changes both from even to odd or back. Move b changes neither. A single step along one axis would break that rule.',
            'Changer d’étage impose déjà deux unités de distance. Sur un même étage, les coordonnées sont toutes deux paires ou toutes deux impaires. Le pas a change les deux parités et le pas b n’en change aucune. Un pas d’une unité sur un seul axe est donc impossible.',
            '別の階までは少なくとも 2 離れています。同じ階では二つの座標が必ず偶数同士か奇数同士です。a は両方の偶奇を変え、b はどちらも変えません。よって片方の軸に 1 だけ進むことはできません。',
          ),
          note: t(
            'Among points with whole coordinates, only the four unit neighbours could be closer without being home. The opposite diagonal move b − a is equally short.',
            'Parmi les points à coordonnées entières, seuls les quatre voisins à distance un pourraient être plus proches sans être le départ. Le déplacement opposé b − a est aussi court.',
            '整数座標の点で、出発点を除いてもっと近い候補は距離 1 の四つだけです。逆向きの b − a も同じ最短距離になります。',
          ),
          formula: 'd_{\\min}=\\sqrt{1^2+1^2}=\\sqrt{2}',
        },
      ],
    },
  ],
} satisfies Course

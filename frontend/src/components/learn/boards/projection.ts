import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'projection',
  title: t('Where does the shadow land?', 'Où tombe l’ombre ?', '影はどこに落ちる？'),
  subtitle: t(
    'Turn two slanting directions into a ruler with a right angle.',
    'Transformez deux directions obliques en une équerre graduée.',
    '斜めの二方向から直角の物差しを作ります。',
  ),
  lessons: [
    {
      id: 'shadow',
      title: t('Measure along a path', 'Mesurer le long du chemin', '道に沿って測る'),
      references: ['Dot', 'Transpose'],
      expression: '{Transpose[{{3/5},{4/5}}],Dot[{{3/5,4/5}},{{2},{6}}]}',
      steps: [
        {
          heading: t('Walk the diagonal', 'Suivre la diagonale', '斜めに歩く'),
          body: t(
            'A path goes three blocks east and four north. Its straight length is five blocks. Divide each movement by five to make an arrow exactly one block long along the path.',
            'Un chemin avance de trois rues vers l’est et quatre vers le nord. Il mesure cinq unités en ligne droite. Divisons les déplacements par cinq pour une flèche de longueur un.',
            '東に 3 区画、北に 4 区画進む道の直線距離は 5 区画です。各方向の移動量を 5 で割ると、道に沿った長さ 1 の矢印になります。',
          ),
          formula: 'u=(3/5,4/5)',
          animated: true,
        },
        {
          heading: t('A point beside the path', 'Un point à côté du chemin', '道から外れた地点'),
          body: t(
            'A second point lies two blocks east and six north. Drop a perpendicular from it to the extended path. The foot is its shadow, the nearest point on that line.',
            'Un deuxième point est deux rues à l’est et six au nord. Abaissons une perpendiculaire sur le chemin prolongé. Son pied est l’ombre du point, le lieu le plus proche sur la droite.',
            '東に 2、北に 6 の地点から道の延長線に垂線を下ろします。交点が影、つまり直線上で最も近い点です。',
          ),
          note: t(
            'Any other landing point makes a right triangle. The route from that point back to the original dot is its longest side. The perpendicular is shorter.',
            'Tout autre point de la droite forme un triangle rectangle. Le trajet de cet autre point au point initial en est le plus long côté. La perpendiculaire est plus courte.',
            '直線上のほかの点を選ぶと直角三角形ができます。その点と元の点を結ぶ線は最も長い斜辺。垂線の方が短くなります。',
          ),
        },
        {
          heading: t('Read the distance', 'Lire la distance', '距離を読む'),
          body: t(
            'Project the two eastward blocks and six northward blocks separately. Their contributions along the path add up to six. Transpose turns a column into a row so Dot can multiply matching entries and add them.',
            'Projetons séparément les deux unités vers l’est et les six vers le nord. Leurs contributions valent six au total. Transpose transforme une colonne en ligne pour que Dot multiplie puis additionne les termes correspondants.',
            '東へ 2、北へ 6 を別々に射影すると、道に沿う成分は合計 6。Transpose で列を行に変え、Dot で対応する成分の積を足します。',
          ),
          note: t(
            'The number 6 measures distance along the path. Multiply it by the unit direction u to locate the shadow at (3.6,4.8).',
            'Le nombre 6 mesure une distance le long du chemin. Multiplions-le par la direction unitaire u pour placer l’ombre en (3,6, 4,8).',
            '6 は道に沿った距離です。長さ 1 の方向 u に 6 を掛けると、影の位置 (3.6,4.8) が分かります。',
          ),
          formula: 'u^\\mathsf T b=2(3/5)+6(4/5)=6',
        },
      ],
    },
    {
      id: 'basis',
      title: t('Make a second ruler', 'Construire un deuxième axe', 'もう一本の物差し'),
      references: ['Dot', 'IdentityMatrix'],
      expression: '{Dot[{{3/5,4/5},{-4/5,3/5}},{{3/5,-4/5},{4/5,3/5}}],IdentityMatrix[2]}',
      steps: [
        {
          heading: t('Remove the shadow', 'Retirer l’ombre', '影を引く'),
          body: t(
            'For the point b = (2,6) the shadow lies six steps along u = (3/5,4/5), at (3.6,4.8). What remains between the shadow and the point? Subtract their coordinates. This leftover arrow is perpendicular to the path, so its length measures the distance off the path.',
            'Pour b = (2,6), l’ombre est à six pas selon u = (3/5,4/5), en (3,6, 4,8). Que reste-t-il entre l’ombre et le point ? Soustrayons leurs coordonnées. La flèche restante est perpendiculaire au chemin. Sa longueur mesure la distance au chemin.',
            '点 b = (2,6) の影は u = (3/5,4/5) 方向に 6 歩の (3.6,4.8) です。影と点の間には何が残るでしょう。座標を引くと道に垂直な矢印が残り、その長さが道からの距離です。',
          ),
          formula: 'b-6u=(-1.6,1.2)',
        },
        {
          heading: t('Slide the leftover home', 'Ramener le reste à l’origine', '残りを原点に移す'),
          body: t(
            'Slide that arrow back to the start without turning it. Its length is two. Divide by two for another unit arrow. This subtraction and rescaling is the Gram–Schmidt construction.',
            'Faisons glisser cette flèche de longueur deux à l’origine sans la tourner. Divisons par deux pour une seconde flèche unité. Cette soustraction suivie de la normalisation est le procédé de Gram–Schmidt.',
            '向きを変えずに原点へ移します。長さが 2 なので、2 で割るともう一つの単位矢印になります。これがグラム・シュミットの直交化です。',
          ),
          formula: 'v=(-4/5,3/5)',
          animated: true,
        },
        {
          heading: t('A rotated grid', 'Un quadrillage tourné', '回転した方眼'),
          body: t(
            'Repeat the arrows to draw a new grid. Each ruler measures itself as one and the other as zero. Put them in the columns of Q. Multiplying its transpose by Q returns the identity matrix.',
            'Répétons les flèches pour tracer un quadrillage. Chaque axe mesure sa propre unité à un et l’autre à zéro. Plaçons-les dans les colonnes de Q. Sa transposée multipliée par Q donne l’identité.',
            '矢印を繰り返して方眼を描きます。各軸は自分を 1、相手を 0 と測ります。二つを Q の列に並べ、転置と掛けると単位行列になります。',
          ),
          note: t(
            'The top row contains u · u = 1 and u · v = (−12 + 12)/25 = 0. In the second row v · u is zero and v · v is one.',
            'La première ligne contient u · u = 1 et u · v = (−12 + 12)/25 = 0. Dans la seconde, v · u vaut zéro et v · v vaut un.',
            '上の行は u · u = 1 と u · v = (−12 + 12)/25 = 0。下の行は v · u = 0 と v · v = 1 です。',
          ),
          formula: 'Q^\\mathsf T Q=I',
        },
      ],
    },
    {
      id: 'qr',
      title: t('Rebuild the directions', 'Recomposer les directions', '元の方向を復元する'),
      references: ['QRDecomposition', 'LinearSolve', 'Dot'],
      expression: '{QRDecomposition[{{3,2},{4,6}}],LinearSolve[{{5,6},{0,2}},{17,4}],Dot[{{3,2},{4,6}},{{1},{2}}]}',
      steps: [
        {
          heading: t('Two columns of instructions', 'Deux colonnes d’instructions', '二列の指示'),
          body: t(
            'Use the perpendicular unit rulers u and v in the columns of Q to describe the original arrows. The arrow (3,4) takes five u steps. The arrow (2,6) takes six u steps and two v steps. Put those counts in R. The first column needs no v step, so R is triangular.',
            'Décrivons les flèches de départ avec les axes unitaires perpendiculaires u et v des colonnes de Q. Pour (3,4), il faut cinq pas selon u. Pour (2,6), il faut six pas selon u et deux selon v. Rangeons ces nombres dans R. Le zéro en bas de la première colonne rend R triangulaire.',
            'Q の列の直交する単位ベクトル u、v を物差しに元の矢印を測ります。(3,4) は u に 5 歩、(2,6) は u に 6 歩と v に 2 歩。歩数を R の列に書きます。第 1 列では v 方向が 0 なので上三角になります。',
          ),
          formula: 'R=\\begin{pmatrix}5&6\\\\0&2\\end{pmatrix}',
        },
        {
          heading: t('Turn the grid back', 'Revenir aux axes de départ', '方眼を元に戻す'),
          body: t(
            'Rotate those instructions into the original coordinates. Q times R recovers the two starting arrows. The notebook may reverse an axis in Q and the matching row in R. The two sign changes cancel.',
            'Remettons ces instructions dans les coordonnées initiales. Q fois R redonne les deux flèches. Le carnet peut inverser un axe de Q et la ligne correspondante de R. Ces deux signes se compensent.',
            '方眼を元の座標に回すと Q と R の積が元の矢印になります。ノートでは Q の軸と対応する R の行が逆向きの場合がありますが、符号は相殺します。',
          ),
          formula: 'QR=\\begin{pmatrix}3&2\\\\4&6\\end{pmatrix}',
          animated: true,
        },
        {
          heading: t('Solve from the bottom', 'Résoudre en remontant', '下から解く'),
          body: t(
            'A destination reads 17 and 4 on the rotated rulers. Only the second arrow contributes to the 4, so take it twice. That uses 12 of the 17. One first arrow supplies the remaining five. This is back substitution.',
            'La destination porte les coordonnées 17 et 4 sur les nouveaux axes. Seule la deuxième flèche contribue au 4. Prenons-la deux fois. Cela utilise 12 sur 17. Une première flèche fournit les cinq restants. C’est la substitution arrière.',
            '新しい座標で目的地は 17 と 4。4 に寄与するのは二つ目だけなので 2 本使います。これで 17 のうち 12 を使い、残り 5 は最初の矢印 1 本分。これが後退代入です。',
          ),
          note: t(
            'On the city map, one first arrow and two second arrows land at (3,4) + 2(2,6) = (7,16). The same destination is 17u + 4v in the rotated grid.',
            'Sur le plan, une première flèche et deux secondes mènent à (3,4) + 2(2,6) = (7,16). C’est la même destination que 17u + 4v sur la grille tournée.',
            '街の座標なら最初の矢印 1 本と次の矢印 2 本で (3,4) + 2(2,6) = (7,16)。回した格子での 17u + 4v と同じ場所です。',
          ),
          formula: '2y=4,\\quad5x+6y=17\\quad\\Rightarrow (x,y)=(1,2)',
        },
      ],
    },
  ],
} satisfies Course

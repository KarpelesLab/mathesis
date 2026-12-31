import { worked, t } from './types'
export default [
  worked(
    'fractions',
    1,
    '{Numerator[12/18],Denominator[12/18]}',
    t('How many pieces, and of what size?', 'Combien de parts et de quelle taille ?', '何等分したうちの何個？'),
    t(
      'Group the 18 slices into bundles of six. Twelve slices fill two bundles out of three. The numerator counts the bundles you keep, the denominator counts all equal bundles in the whole.',
      'Regroupez les 18 tranches par six. Douze tranches remplissent deux lots sur trois. Le numérateur compte les lots retenus et le dénominateur tous les lots égaux du tout.',
      '18切れを6切れずつまとめると、12切れは3組のうち2組です。分子は選んだ組の数、分母は全体を等しく分けた組の数です。',
    ),
    '12/18 = 2/3',
  ),

  worked(
    'algebra',
    2,
    '{Expand[(x+1)^2],PolynomialIdentityQ[(x+1)^2,x^2+2*x+1]}',
    t(
      'Why is the middle term doubled?',
      'Pourquoi doubler le terme du milieu ?',
      '真ん中の項が2倍になるのはなぜ？',
    ),
    t(
      'Widen a square of side x by one unit in each direction. You add two strips of area x and one corner tile. Expansion lists the pieces. The identity test checks the equality for every x.',
      'Agrandissez un carré de côté x d’une unité dans les deux directions. On ajoute deux bandes d’aire x et un coin. Le développement énumère les pièces. Le test vérifie l’égalité pour tout x.',
      '一辺 x の正方形を縦横に1ずつ広げると、面積 x の帯が2本と角の1マスが増えます。展開で部品を並べ、恒等式の判定ですべての x での一致を確認します。',
    ),
    '(x+1)^2=x^2+2x+1',
  ),
  worked(
    'logic',
    3,
    '{SatisfiableQ[x>5 && x<7],FindInstance[x>5 && x<7,{x},Integers]}',
    t('Can a train fit the gap?', 'Un train peut-il passer ?', '列車は間に入れる？'),
    t(
      'A signal clears after minute five and closes before minute seven. The first question asks if any time works. The second requests a whole minute as evidence. Only minute six fits.',
      'Un signal s’ouvre après la cinquième minute et se ferme avant la septième. La première question porte sur la possibilité de passer. La seconde demande une minute entière comme preuve. Seule la sixième convient.',
      '信号は5分過ぎに開き、7分前に閉じます。最初は通れる時刻の有無を問い、次は整数の分で具体例を探します。入るのは6分だけです。',
    ),
  ),
  worked(
    'logic',
    3,
    'SMT["(declare-const x Int)(assert (> x 5))(assert (< x 7))(check-sat)(get-value (x))"]',
    t(
      'How does a solver read the timetable?',
      'Comment un solveur lit-il l’horaire ?',
      'ソルバーは時刻表をどう読む？',
    ),
    t(
      'In SMT-LIB, declare x as a whole minute, assert the two strict limits, then ask whether they can both hold. The reply sat means they can. Requesting x gives 6. Change 7 to 6 and remove get-value to see the gap close.',
      'En SMT-LIB, déclarez une minute entière x, imposez les deux bornes strictes puis vérifiez leur compatibilité. La réponse sat confirme une solution. La valeur de x est 6. Remplacez 7 par 6 et retirez get-value pour fermer le créneau.',
      'SMT-LIBでは x を整数として宣言し、上下の制約を課し、同時に成立するか調べます。sat は解があるという意味で、x は6です。7を6に替え、get-value を外すと隙間がなくなります。',
    ),
  ),
  worked(
    'optimization',
    1,
    'Minimize[3*x+2*y,x+y>=10 && x>=4 && y>=0,{x,y},Reals]',
    t('Which mix costs least?', 'Quel mélange coûte le moins cher ?', 'いちばん安い配合は？'),
    t(
      'For ten litres, the first ingredient costs 3 per litre and the second costs 2. At least four litres must be the first. Each extra litre of it replaces a cheaper one. Buy four and six for a total of 24.',
      'Pour dix litres, les ingrédients coûtent 3 et 2 par litre. Il faut au moins quatre litres du premier. Chaque litre supplémentaire du premier remplace un litre moins cher. Achetez quatre et six pour un coût de 24.',
      '10リットル作ります。単価3の材料が最低4リットル必要で、もう一方の単価は2です。高い方を1リットル増やすたびに総額も1増えます。4と6なら費用は24です。',
    ),
  ),

  worked(
    'galois',
    2,
    '{GFPower[2,{1,1,1},{0,1},3],GFDivide[2,{1,1,1},{1},{0,1}],GFSubtract[2,{1,1,1},{1,1},{0,1}]}',
    t(
      'What undoes one turn in a four-element field?',
      'Comment annuler un tour dans un corps à quatre éléments ?',
      '4元体で1回の操作を戻すには？',
    ),
    t(
      'Read {0,1} as x. With binary coefficients the rule x²=x+1 makes x³=1. Division by x multiplies by x². Subtract x from that x+1 and only 1 remains.',
      'Lisez {0,1} comme x. Avec des coefficients binaires, la règle x²=x+1 donne x³=1. Diviser par x revient à multiplier par x². Retranchez x de ce x+1 pour retrouver 1.',
      '{0,1} は x です。係数が二進で x²=x+1 なら x³=1 です。x で割ることは x² を掛けることと同じです。この x+1 から x を引くと1に戻ります。',
    ),
    'x^3=x(x+1)=(x+1)+x=1',
  ),
  worked(
    'linear',
    3,
    '{LatticeReduce[{{3,1},{2,2}}],LatticeReduceTransform[{{3,1},{2,2}}],LatticeReduceFP[{{3,1},{2,2}}]}',
    t(
      'Can we shorten the steps on a tiled floor?',
      'Peut-on raccourcir les pas sur un carrelage ?',
      'タイルの上の歩幅を短くできる？',
    ),
    t(
      'Subtract the second arrow from the first. The short step (1,−1) still reaches a tile corner. Adding the second arrow back recovers the original, so both grids coincide. The transformation records these integer combinations. Compare the floating-point version on this floor.',
      'Soustrayez la seconde flèche de la première. Le petit pas (1,−1) mène encore à un coin. En rajoutant la seconde flèche on retrouve la première, donc la grille est la même. La transformation garde les combinaisons entières. Comparez la version en virgule flottante.',
      '最初の矢印から2本目を引くと短い (1,−1) でタイルの角に着きます。2本目を足せば元に戻るので格子は同じです。変換行列はこの整数の組み合わせを記録します。浮動小数点版と比べてみましょう。',
    ),
  ),
  worked(
    'linear',
    3,
    'ClosestVector[{{3,1},{2,2}},{4,1}]',
    t(
      'Where will a grid snap the cursor?',
      'Sur quel nœud le curseur va-t-il se placer ?',
      'カーソルが吸い付く格子点は？',
    ),
    t(
      'The cursor is at (4,1). Stepping to (3,1) costs one unit. It cannot be closer because every grid point has integer coordinates and the cursor itself misses the grid. The nearest point need not be unique.',
      'Le curseur est en (4,1). Le point (3,1) est à une unité. Impossible de faire mieux car tous les nœuds sont entiers et le curseur est hors de la grille. Plusieurs nœuds peuvent être à égalité.',
      'カーソル (4,1) から (3,1) までは距離1。格子点は整数座標で、カーソル自体は格子から外れているのでこれより近くにはありません。同じ距離の候補がある場合もあります。',
    ),
  ),

  worked(
    'complex',
    1,
    '{Re[3+4*I],Im[3+4*I],Arg[3+4*I],RealFunction["hypot",{3,4}],RealFunction["atan2",{4,3}],RealFunction["atan2pi",{4,3}]}',
    t('How far, and which way?', 'Quelle distance et quelle direction ?', '距離と向きは？'),
    t(
      'Walk three east and four north. The real and imaginary parts record those steps. The diagonal has length five. Arg and atan2 both measure the turn from east, about 0.927 radians. The final number counts half turns.',
      'Avancez de trois vers l’est et quatre vers le nord. Les parties réelle et imaginaire gardent ces pas. La diagonale mesure cinq. Arg et atan2 mesurent l’angle depuis l’est, environ 0,927 radian. Le dernier nombre compte les demi-tours.',
      '東へ3、北へ4進むと実部と虚部がその歩幅になります。斜辺は5。Arg と atan2 は東からの角度を約0.927ラジアンで返します。最後は半回転を単位にした角度です。',
    ),
  ),
  worked(
    'complex',
    2,
    '{Conjugate[3+4*I],(3+4*I)*Conjugate[3+4*I]}',
    t('What does a mirror cancel?', 'Qu’annule un miroir ?', '鏡映で消えるものは？'),
    t(
      'Reflect the arrow across the real line. Its length stays five and its angle changes sign. Multiply the pair and their turns cancel, leaving five squared on the positive axis.',
      'Réfléchissez la flèche sur l’axe réel. La longueur reste cinq et l’angle change de signe. Dans le produit les rotations s’annulent, laissant cinq au carré sur l’axe positif.',
      '実軸に関して反転すると長さは5のままで角度の符号が逆になります。積では回転が打ち消し合い、正の実軸に5の二乗が残ります。',
    ),
    'z\\bar z=3^2+4^2=25',
  ),
  worked(
    'trigonometry',
    2,
    '{ArcSin[3/5],ArcCos[4/5],ArcTan[3/4],Tan[ArcTan[3/4]]}',
    t(
      'Can three ratios give the same roof angle?',
      'Trois rapports pour une même pente de toit ?',
      '3つの比から同じ屋根の角度が出る？',
    ),
    t(
      'The roof rises three over a run of four. Its sloping length is five. Each pair of sides determines the same acute angle, about 0.644 radians. Taking the tangent returns the original slope ¾.',
      'Le toit monte de trois pour une base de quatre. Le rampant mesure cinq. Chaque paire donne le même angle aigu, environ 0,644 radian. La tangente redonne la pente ¾.',
      '高さ3、底辺4、斜辺5の屋根です。どの2辺からも同じ鋭角、約0.644ラジアンが求まり、正接を取ると傾き¾に戻ります。',
    ),
  ),
  worked(
    'trigonometry',
    2,
    '{RealFunction["sin",{1/2}],RealFunction["cos",{1/2}],RealFunction["tan",{1/2}],RealFunction["asin",{1/2}],RealFunction["acos",{1/2}],RealFunction["atan",{1/2}]}',
    t('What if the input is half a radian?', 'Et si l’entrée vaut un demi-radian ?', '入力が0.5ラジアンなら？'),
    t(
      'The first three read height, horizontal reach and slope at angle 0.5. The last three treat 0.5 as a ratio instead. A height of ½ occurs at 30°, a reach of ½ at 60° and a slope of ½ near 26.6°.',
      'Les trois premiers donnent hauteur, portée et pente à 0,5 radian. Les suivants lisent 0,5 comme un rapport. La hauteur vaut ½ à 30°, la portée ½ à 60° et la pente ½ vers 26,6°.',
      '前半は角度0.5での高さ、横幅、傾きです。後半は比を0.5とします。高さ½は30度、横幅½は60度、傾き½は約26.6度です。',
    ),
  ),
  worked(
    'trigonometry',
    3,
    '{RealFunction["sinpi",{1/6}],RealFunction["cospi",{1/3}],RealFunction["tanpi",{1/4}],RealFunction["asinpi",{1/2}],RealFunction["acospi",{1/2}],RealFunction["atanpi",{1}]}',
    t('Can a half turn be our unit?', 'Peut-on compter en demi-tours ?', '半回転を単位にできる？'),
    t(
      'One half turn is π radians. Enter 1/6, 1/3 and 1/4 to reach 30°, 60° and 45°. The inverse functions recover these fractions from the height, width and slope.',
      'Un demi-tour vaut π radians. Saisissez 1/6, 1/3 et 1/4 pour 30°, 60° et 45°. Les fonctions inverses retrouvent ces fractions avec la hauteur, la largeur et la pente.',
      '半回転はπラジアンです。1/6、1/3、1/4で30、60、45度を表します。逆関数で高さ、幅、傾きからこの分数に戻れます。',
    ),
  ),

  worked(
    'elliptic',
    1,
    '{ECPointQ[2,2,17,{5,1}],ECOrder[2,2,17],ECPointOrder[2,2,17,{5,1}]}',
    t(
      'How many dots are on a clockwork curve?',
      'Combien de points sur une courbe modulo 17 ?',
      '17で巡る曲線には何点ある？',
    ),
    t(
      'On a 17 by 17 board, keep pairs whose two sides of the equation have the same remainder. At (5,1), 137 leaves 1. Eighteen dots plus the point at infinity give 19. Adding (5,1) repeatedly visits all 19 before starting over.',
      'Sur une grille de 17 par 17, gardez les couples donnant le même reste des deux côtés. En (5,1), 137 donne 1. Dix-huit points et celui à l’infini font 19. En ajoutant (5,1) on parcourt les 19 avant de recommencer.',
      '17×17の盤で両辺の余りが等しい組を残します。(5,1) では137の余りが1。18点と無限遠点で19点です。(5,1) を繰り返し足すと19点すべてを巡ります。',
    ),
    'y^2\\equiv x^3+2x+2\\pmod {17}',
  ),
  worked(
    'elliptic',
    1,
    '{ECDiscriminant[2,2],ECjInvariant[2,2],ECDiscriminant[32,128],ECjInvariant[32,128]}',
    t(
      'What survives rescaling the axes?',
      'Que conserve un changement d’échelle ?',
      '軸を拡大しても変わらないものは？',
    ),
    t(
      'Replace x by 4x and y by 8y. The coefficients become 32 and 128. The discriminant scales by 4096, preserving its nonzero status and hence smoothness. The j-invariant cancels the scale completely.',
      'Multipliez x par 4 et y par 8. Les coefficients deviennent 32 et 128. Le discriminant est multiplié par 4096. Il reste non nul, donc la courbe est lisse. L’invariant j élimine toute trace de l’échelle.',
      'x を4倍、y を8倍にすると係数は32と128です。判別式は4096倍ですがゼロでないので滑らかです。j 不変量は倍率が完全に消えます。',
    ),
  ),
  worked(
    'cubes',
    3,
    'ECDescent[-2,0,10]',
    t(
      'How can a search give a proof of rank?',
      'Comment prouver le rang à partir d’une recherche ?',
      '探索から階数を証明するには？',
    ),
    t(
      'Finding an infinite-order point supplies a lower bound. Descent also restricts the possible classes on two linked curves. Read the first pair as lower and upper rank bounds. Here both are 1. Different bounds would leave the exact rank open.',
      'Un point d’ordre infini fournit une borne inférieure. La descente restreint les classes possibles sur deux courbes liées. Le premier couple donne les bornes du rang. Elles valent toutes deux 1. Deux valeurs différentes laisseraient le rang exact ouvert.',
      '無限位数の点から下限が分かります。降下法は関係する2曲線の類も制限します。最初の組が階数の下限と上限です。今回は両方1。違っていれば階数はまだ確定しません。',
    ),
  ),
  worked(
    'cubes',
    3,
    'QuarticPoints[{1,0,0,0,1},4]',
    t(
      'Can a sum of fourth powers be square?',
      'Une somme de puissances quatrièmes peut-elle être un carré ?',
      '4乗の和は平方数になる？',
    ),
    t(
      'Try coprime coordinates with absolute values up to four. Both displayed triples have a zero coordinate. For (1,1) the sum would be 2, which misses every integer square. A bounded check alone says nothing about larger pairs.',
      'Essayez des coordonnées premières entre elles de valeur absolue au plus quatre. Les deux triplets affichés ont une coordonnée nulle. Pour (1,1) la somme serait 2, qui n’est pas un carré. La recherche bornée ne tranche pas les cas plus grands.',
      '絶対値4以内で互いに素な組を探すと表示される2組には0があります。(1,1) なら和は2で平方数になりません。この範囲の探索だけでは大きな組について結論できません。',
    ),
    'w^2=u^4+v^4',
  ),

  worked(
    'matrices',
    1,
    '{Inverse[{{1,1},{0,1}}],Dot[{{1,-1},{0,1}},{{5},{2}}]}',
    t('How can we undo a slant?', 'Comment annuler une inclinaison ?', '傾きを元に戻すには？'),
    t(
      'A shear adds height to the horizontal coordinate. The inverse subtracts that same height. Apply it to the column (5,2) and the starting position (3,2) reappears.',
      'Un cisaillement ajoute la hauteur à l’abscisse. Son inverse soustrait cette même hauteur. Appliquez-le à la colonne (5,2) pour retrouver la position (3,2).',
      'せん断は横座標に高さを加えます。逆行列は同じ高さを引きます。列 (5,2) に掛けると元の位置 (3,2) に戻ります。',
    ),
  ),
  worked(
    'linear',
    3,
    '{BKZReduce[{{3,1},{2,2}},2],SieveBKZ[{{3,1},{2,2}},2]}',
    t(
      'Does changing the tile change the area?',
      'Une nouvelle tuile change-t-elle l’aire ?',
      '基本のタイルを変えると面積は？',
    ),
    t(
      'Compare two descriptions of the same two-dimensional floor. The original tile spans (3,1) and (2,2). The returned tile spans (−1,1) and (2,2). Both determinants have magnitude four. The sign changes because the orientation flips.',
      'Comparez deux descriptions du même sol. La tuile initiale repose sur (3,1) et (2,2). La nouvelle utilise (−1,1) et (2,2). Les déterminants ont pour valeur absolue quatre. Le signe change car l’orientation s’inverse.',
      '同じ平面の敷き方を比べます。元のタイルの辺は (3,1) と (2,2)。新しい辺は (−1,1) と (2,2) です。向きは反転しますが行列式の絶対値はどちらも4です。',
    ),
  ),
  worked(
    'trigonometry',
    3,
    'PolarPlot[1+Cos[t],{t,0,2*Pi}]',
    t(
      'How does a rotating arm draw a heart?',
      'Comment dessiner un cœur en tournant ?',
      '回る腕でハートを描くには？',
    ),
    t(
      'Extend the arm as it turns right. At angle zero its length is two. At π it shrinks to zero and the path touches the origin. The sharp tip marks that meeting point.',
      'Allongez le bras vers la droite. À l’angle zéro il mesure deux. À π il se rétracte entièrement et le tracé touche l’origine. La pointe marque cette rencontre.',
      '右を向くと腕が伸びます。角度0で長さ2、πで0になり原点に触れます。そこが尖った点です。',
    ),
  ),
  worked(
    'waves',
    3,
    'FourierDrawing[{{0,2},{1,0},{3,0},{1,-1},{2,-3},{0,-2},{-2,-3},{-1,-1},{-3,0},{-1,0}}]',
    t(
      'Can a chain of circles draw a star?',
      'Des cercles peuvent-ils dessiner une étoile ?',
      '円の連なりで星を描ける？',
    ),
    t(
      'Treat the ten corners as equally spaced moments on a trip. A discrete Fourier transform gives rotating arms whose tips add up to each corner in order. Watch the bends between the samples as you vary the number of arms.',
      'Prenez les dix sommets à intervalles de temps égaux. Une transformée de Fourier discrète donne des bras tournants dont la somme passe par chaque sommet. Observez les virages en changeant le nombre de bras.',
      '10頂点を等しい時間間隔で通ります。離散フーリエ変換で回転する腕を求めると、和が順番に各頂点を通ります。腕の本数を変え、間の曲がり方を見ます。',
    ),
  ),
  worked(
    'dynamics',
    3,
    'VectorPlot[{-y,x},{x,-3,3},{y,-2,2}]',
    t('What keeps a whirlpool turning?', 'Pourquoi le tourbillon tourne-t-il ?', '渦が回り続けるのはなぜ？'),
    t(
      'At (1,0) the arrow points straight up. At (0,1) it points left. The direction (−y,x) is always perpendicular to the radius, so following the flow keeps the distance to the centre fixed.',
      'En (1,0) la flèche monte. En (0,1) elle va à gauche. La direction (−y,x) reste perpendiculaire au rayon, donc la distance au centre ne change pas.',
      '(1,0) で矢印は上、(0,1) で左を向きます。(−y,x) は半径に直交するので流れに沿っても中心との距離は変わりません。',
    ),
  ),
  worked(
    'topology',
    1,
    'Plot3D[x^2-y^2,{x,-2,2},{y,-2,2}]',
    t(
      'Can a pass be both uphill and downhill?',
      'Un col peut-il monter et descendre ?',
      '上り坂と下り坂が交わる？',
    ),
    t(
      'Rotate the surface to look along each axis. Leave the centre along x and the ground rises like x². Leave along y and it falls like −y². A flat tangent at the pass hides both behaviours.',
      'Tournez la surface pour regarder suivant chaque axe. Depuis le centre, le sol monte comme x² selon x et descend comme −y² selon y. Le plan tangent horizontal du col cache ces deux comportements.',
      '曲面を回して両軸から見ます。中心から x 方向に進むと x² で上がり、y 方向なら −y² で下がります。峠の水平な接平面には両方が隠れています。',
    ),
  ),
  worked(
    'topology',
    1,
    'ContourPlot[x^2-y^2,{x,-3,3},{y,-2,2}]',
    t('How does a saddle look on a map?', 'Comment reconnaître un col sur une carte ?', '鞍点は地図でどう見える？'),
    t(
      'Slice the surface with horizontal planes. Positive contours open left and right. Negative ones open up and down. The zero contour is the pair of diagonals where the squares cancel.',
      'Coupez la surface par des plans horizontaux. Les niveaux positifs s’ouvrent à gauche et à droite. Les négatifs vers le haut et le bas. Au niveau zéro, les carrés s’annulent sur les deux diagonales.',
      '水平面で切ると正の等高線は左右に、負は上下に開きます。高さ0は二乗が打ち消し合う2本の対角線です。',
    ),
  ),
]

import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'printing',
  title: t('Print a poster that fits', 'Une affiche à la bonne taille', 'ぴったり収まるポスターを作る'),
  subtitle: t(
    'Keep the moon round on a night ferry poster. Size the artwork, centre it on the page and tell the printer where each detail belongs.',
    'Gardez la lune ronde sur l’affiche du ferry de nuit. Réglez la taille, centrez le dessin et indiquez à l’imprimante où placer chaque détail.',
    '夜のフェリーのポスターを、月を丸く保ったまま拡大します。用紙の中央に置き、細部の印刷位置まで求めます。',
  ),
  applicationOf: ['units', 'geometry', 'matrices'],
  lessons: [
    {
      id: 'resize',
      title: t('Enlarge the artwork', 'Agrandir le dessin', '絵を拡大する'),
      references: ['UnitConvert'],
      expression: '{16/8,10*(16/8),UnitConvert[16,"cm","mm"],UnitConvert[20,"cm","mm"]}',
      steps: [
        {
          animated: true,
          heading: t(
            'A small card for a big window',
            'Une petite carte pour une grande vitrine',
            '小さなカードを窓に飾る',
          ),
          body: t(
            'The ferry terminal wants a poster in its window. You have a card 8 centimetres wide and 10 centimetres tall. The crew would like the picture to be 16 centimetres wide. Follow the moon as you resize the card.',
            'La gare maritime veut une affiche pour sa vitrine. Vous avez une carte de 8 centimètres de large sur 10 de haut. L’équipage souhaite une image de 16 centimètres de large. Observez la lune pendant l’agrandissement.',
            'フェリー乗り場の窓にポスターを飾ります。手元のカードは幅 8 センチ、高さ 10 センチ。船員さんの希望は幅 16 センチです。拡大すると月がどう変わるか見てみましょう。',
          ),
        },
        {
          heading: t('Pull the right edge', 'Tirer le bord droit', '右端だけを引っ張る'),
          body: t(
            'Hold the left edge still and pull the right edge until the width doubles. The height stays at 10. See how the moon turns into an oval? The horizontal distances doubled while the vertical ones stayed the same.',
            'Gardez le bord gauche fixe et tirez le bord droit pour doubler la largeur. La hauteur reste à 10. La lune devient ovale. Les distances horizontales ont doublé et les distances verticales sont restées les mêmes.',
            '左端は固定し、右端を引いて幅を 2 倍にします。高さは 10 センチのまま。月が横長になりました。横の長さだけが 2 倍になり、縦の長さは変わっていないからです。',
          ),
          formula: '16\\div 8=2',
        },
        {
          heading: t('Give the height the same treatment', 'Doubler aussi la hauteur', '高さも同じように伸ばす'),
          body: t(
            'Double the height as well. Every little square of the grid grows into a bigger square. The moon is round again. Using one multiplier for both directions keeps the proportions. The new picture measures 16 by 20 centimetres.',
            'Doublez aussi la hauteur. Chaque petit carré du quadrillage devient un grand carré. La lune est à nouveau ronde. Appliquer le même facteur dans les deux directions conserve les proportions. L’image mesure maintenant 16 sur 20 centimètres.',
            '高さも 2 倍にします。方眼の小さな正方形は大きな正方形になり、月もまた丸くなりました。縦と横を同じ倍率で伸ばせば形を保てます。出来上がりは幅 16 センチ、高さ 20 センチです。',
          ),
          formula: '8\\times2=16,\\qquad10\\times2=20',
        },
        {
          heading: t('Enter the print size', 'Saisir le format d’impression', '印刷サイズを入力する'),
          body: t(
            'The print shop asks for millimetres. Each centimetre on a ruler contains ten millimetres. Lock the proportions and enter 160 mm for the width. The height should read 200 mm. The lock keeps the two dimensions linked.',
            'L’imprimeur demande des millimètres. Chaque centimètre d’une règle contient dix millimètres. Verrouillez les proportions et saisissez 160 mm en largeur. La hauteur doit afficher 200 mm. Le verrou relie les deux dimensions.',
            '印刷店ではミリメートルで指定します。物差しの 1 センチには 1 ミリの目盛りが 10 個あります。縦横比を固定して、幅に 160 mm と入力します。高さに 200 mm と出れば正しい大きさです。',
          ),
          formula: '16\\,\\mathrm{cm}=160\\,\\mathrm{mm}',
        },
      ],
    },
    {
      id: 'margins',
      title: t('Leave room for the frame', 'Prévoir la place du cadre', '額縁の分を空ける'),
      references: ['N', 'UnitConvert'],
      expression: '{22-2*3,28-2*3,N[8*22/10,3],(22-16)/2,(28-20)/2}',
      steps: [
        {
          heading: t('The frame covers the edges', 'Le cadre recouvre les bords', '額縁が紙の端を覆う'),
          body: t(
            'Our print is 16 by 20 centimetres. How much of the paper will we actually see? The sheet in the window frame is 22 centimetres wide and 28 tall. The frame covers 3 centimetres along each edge. The crew wants the entire picture to show, including the little stars near the top.',
            'Notre tirage mesure 16 cm sur 20. Quelle partie de la feuille verra-t-on ? La feuille du cadre mesure 22 centimètres de large et 28 de haut. Le cadre recouvre 3 centimètres sur chaque bord. L’équipage tient à voir toute l’image, jusqu’aux petites étoiles en haut.',
            '印刷する絵は幅 16 cm、高さ 20 cm です。用紙のどこまでが見えるでしょうか。窓に掛ける額の中の用紙は幅 22 センチ、高さ 28 センチ。額縁が四辺を 3 センチずつ覆います。絵の上の小さな星まで全部見せたいところです。',
          ),
        },
        {
          heading: t('Measure the opening', 'Mesurer l’ouverture', '見える部分を測る'),
          body: t(
            'Take 3 centimetres off the left and another 3 off the right. That leaves 16 across. Do the same at the top and bottom to find 22 in height. Our 16 by 20 print fits with 2 centimetres of height to spare.',
            'Enlevez 3 centimètres à gauche et encore 3 à droite. Il reste 16 en largeur. En retirant autant en haut et en bas, on obtient 22 en hauteur. Notre tirage de 16 sur 20 entre avec 2 centimètres de hauteur en réserve.',
            '左を 3 センチ、右も 3 センチ引くと、幅は 16 センチ残ります。上と下も同じように引くと高さは 22 センチ。16 × 20 センチの絵が入り、縦に 2 センチ余ります。',
          ),
          formula: '22-3-3=16,\\qquad28-3-3=22',
        },
        {
          heading: t('What if we fill the height?', 'Et si on remplissait la hauteur ?', '高さに合わせたら？'),
          body: t(
            'An image 22 centimetres tall would be 2.2 times the height of the original card. Keeping the moon round makes it 17.6 centimetres wide. The frame would hide 0.8 centimetres on each side of a centred image. The width is what limits our enlargement.',
            'À 22 centimètres de haut, l’image ferait 2,2 fois la hauteur de la carte. Pour garder la lune ronde, il faudrait 17,6 centimètres de large. Sur une image centrée, le cadre cacherait 0,8 centimètre de chaque côté. C’est la largeur qui limite l’agrandissement.',
            '高さを 22 センチにすると、元の 2.2 倍です。月を丸く保つと幅は 17.6 センチ。中央に置くと左右が 0.8 センチずつ隠れます。今回は横幅で拡大の限界が決まります。',
          ),
          formula: '8\\times\\frac{22}{10}=17.6',
        },
        {
          heading: t('Split the spare space', 'Partager l’espace libre', '余白を半分ずつにする'),
          body: t(
            'Return to 16 by 20. Split the extra two centimetres evenly, one above and one below. From the edges of the paper the margins are now 3 on each side and 4 at the top and bottom. These are the settings for a centred print.',
            'Revenons à 16 sur 20. Partageons les deux centimètres libres, un au-dessus et un en dessous. Depuis les bords du papier, les marges mesurent 3 de chaque côté et 4 en haut et en bas. Voilà les réglages pour centrer le tirage.',
            '16 × 20 センチに戻し、余った 2 センチを上下に 1 センチずつ分けます。紙の端から測ると左右の余白は 3 センチずつ、上下は 4 センチずつ。これで中央に印刷できます。',
          ),
          formula: '\\frac{22-16}{2}=3,\\qquad\\frac{28-20}{2}=4',
        },
      ],
    },
    {
      id: 'placement',
      title: t('Line up every detail', 'Placer chaque détail', '細部の位置を決める'),
      references: ['Dot'],
      expression: 'Dot[{{2,0,3},{0,2,4}},{{0,8,8,0,6},{0,0,10,10,3},{1,1,1,1,1}}]',
      steps: [
        {
          heading: t('Find the moon on the card', 'Repérer la lune sur la carte', 'カードの月を探す'),
          body: t(
            'The print shop asks where to place a silver spot over the moon. Start at the top left of the original card. Count 6 centimetres right and 3 down to its centre. Writing these two distances in order gives the moon an address, called its coordinates.',
            'L’imprimeur veut déposer une touche d’argent sur la lune. Partez du coin supérieur gauche de la carte originale. Son centre se trouve à 6 centimètres à droite et 3 vers le bas. Ces deux distances dans cet ordre sont les coordonnées du centre.',
            '印刷店が月に銀色を重ねるため、位置を知りたがっています。元のカードの左上から月の中心までは右へ 6 センチ、下へ 3 センチです。この順番に並べた二つの距離を、中心の座標と呼びます。',
          ),
          formula: '(6,3)',
        },
        {
          heading: t(
            'Double first, then add the margins',
            'Doubler puis ajouter les marges',
            '2 倍してから余白を足す',
          ),
          body: t(
            'On the enlarged artwork the moon sits 12 centimetres right and 6 down. The picture itself starts 3 centimetres right and 4 down from the paper corner. Starting at that corner, we reach the moon at 15 across and 10 down.',
            'Sur le dessin agrandi, la lune est à 12 centimètres à droite et 6 vers le bas. Le dessin commence à 3 centimètres à droite et 4 vers le bas du coin de la feuille. Depuis ce coin, la lune est donc à 15 à droite et 10 vers le bas.',
            '拡大した絵の中では右へ 12 センチ、下へ 6 センチです。絵の左上は紙の左上から右へ 3 センチ、下へ 4 センチ。紙の左上から月の中心までは右へ 15 センチ、下へ 10 センチです。',
          ),
          formula: '2\\times6+3=15,\\qquad2\\times3+4=10',
        },
        {
          heading: t('Write the instructions in rows', 'Écrire les consignes en lignes', '手順を行にまとめる'),
          body: t(
            'The printer needs this rule for many points. List the rightward distance first, then the downward distance, then a fixed 1. The first row doubles the first input, ignores the second and adds 3 times the 1. The second row doubles the downward distance and adds 4. This table of numbers is called a matrix.',
            'L’imprimante applique la règle à de nombreux points. Inscrivons le déplacement vers la droite, celui vers le bas puis un 1 fixe. La première ligne double la première distance, ignore la seconde et ajoute 3 fois le 1. La seconde ligne double la distance vers le bas et ajoute 4. Ce tableau de nombres est une matrice.',
            '同じ規則を多くの点に使います。右への距離、下への距離、毎回同じ 1 をこの順に並べます。上の行では右への距離を 2 倍し、下への距離は使わず、1 の 3 倍を足します。下の行では下への距離を 2 倍して 4 を足します。このような数の表を行列と呼びます。',
          ),
          note: t(
            'Why the 1? A point at (0, 0) still needs to move. The last column gives it the same shift as every other point.',
            'Pourquoi ce 1 ? Même le point (0, 0) doit bouger. La dernière colonne lui donne le même décalage qu’à tous les autres points.',
            'なぜ 1 を付けるのでしょうか。(0, 0) も移動するからです。最後の列で、どの点にも同じ余白の分を足せます。',
          ),
          formula:
            '\\begin{pmatrix}2&0&3\\\\0&2&4\\end{pmatrix}\\begin{pmatrix}6\\\\3\\\\1\\end{pmatrix}=\\begin{pmatrix}15\\\\10\\end{pmatrix}',
        },
        {
          heading: t('Check the four corners', 'Vérifier les quatre coins', '四隅を確かめる'),
          body: t(
            'Give each corner its own column of inputs. Add the moon as the fifth column. The notebook’s Dot command runs our two rows on every column. The top left lands at (3, 4), the bottom right at (19, 24). Subtracting gives width 16 and height 20, just as planned.',
            'Donnons à chaque coin sa colonne de départ et à la lune la cinquième. La commande Dot du carnet applique nos deux lignes à chaque colonne. Le coin supérieur gauche arrive en (3, 4), le coin inférieur droit en (19, 24). Les différences donnent bien 16 de large et 20 de haut.',
            '四隅の点をそれぞれ 1 列にし、5 列目に月を加えます。ノートの Dot は各列に 2 行の計算を適用します。左上は (3, 4)、右下は (19, 24)。差を取ると幅 16、高さ 20 で予定通りです。',
          ),
          formula: '19-3=16,\\qquad24-4=20',
        },
        {
          animated: true,
          heading: t('Send it to print', 'Lancer l’impression', '印刷する'),
          body: t(
            'Use the 22 by 28 centimetre page at actual size. Place the 160 by 200 millimetre artwork 30 millimetres from the left and 40 from the top. Set the silver spot 150 millimetres from the left and 100 from the top. The whole ferry is visible and the moon is round.',
            'Imprimez la page de 22 sur 28 centimètres à taille réelle. Placez le dessin de 160 sur 200 millimètres à 30 millimètres du bord gauche et 40 du haut. Centrez la touche d’argent à 150 millimètres de la gauche et 100 du haut. Le ferry est visible en entier et la lune est ronde.',
            '22 × 28 センチの用紙に原寸で印刷します。160 × 200 ミリの絵は左から 30 ミリ、上から 40 ミリの位置へ。銀色の中心は左から 150 ミリ、上から 100 ミリです。船はすっかり見え、月もまん丸です。',
          ),
          formula: '1\\,\\mathrm{cm}=10\\,\\mathrm{mm}',
        },
      ],
    },
  ],
} satisfies Course

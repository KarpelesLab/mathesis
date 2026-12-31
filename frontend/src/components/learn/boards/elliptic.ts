import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'elliptic',
  title: t('Adding points on a curve', 'Additionner des points sur une courbe', '曲線上の点を足す'),
  subtitle: t(
    'Follow a line to its third meeting with a curve and discover an arithmetic of points.',
    'Suivez une droite jusqu’à sa troisième rencontre avec une courbe et découvrez un calcul sur les points.',
    '直線が曲線と三度目に出会う場所に、点の足し算を見つけます。',
  ),
  lessons: [
    {
      id: 'curve',
      title: t('Where can a point live?', 'Où placer un point ?', '点を置ける場所'),
      references: ['ECRationalPoints', 'Power'],
      expression: 'ECRationalPoints[-2,0,3]',
      steps: [
        {
          heading: t('Slide a vertical line', 'Déplacer une verticale', '縦線を滑らせる'),
          body: t(
            'Pick a horizontal coordinate x and compute x³ − 2x. At x = 2 the result is 4. We want the vertical coordinate y to have that square. Two heights work.',
            'Choisissez x et calculez x³ − 2x. Pour x = 2 le résultat est 4. Nous cherchons une hauteur y dont le carré donne 4. Deux hauteurs conviennent.',
            '横の位置 x を決め、x³ − 2x を計算します。x = 2 なら 4。二乗して 4 になる高さ y を探すと、二つあります。',
          ),
          formula: 'y^2=2^3-2\\cdot 2=4',
          animated: true,
        },
        {
          heading: t('Trace the mirror image', 'Tracer le reflet', '鏡に映った点'),
          body: t(
            'For each positive result, draw both heights. They are equally far above and below the axis. Where the result is zero the two halves meet.',
            'Pour chaque résultat positif, tracez les deux hauteurs à égale distance de l’axe. Les deux moitiés se rejoignent quand le résultat est nul.',
            '結果が正なら、軸から上下に同じだけ離れた点を打ちます。結果が 0 のところで上下の線が出会います。',
          ),
          formula: 'y=\\pm\\sqrt{x^3-2x}',
        },
        {
          heading: t('A gap in the drawing', 'Un trou dans le dessin', '曲線が途切れる'),
          body: t(
            'At x = 1 the square would have to be −1. No real height works. The gap separates an oval from an open branch, both parts of the same elliptic curve.',
            'Pour x = 1 le carré devrait valoir −1. Aucune hauteur réelle ne convient. Le vide sépare un ovale d’une branche ouverte de la même courbe elliptique.',
            'x = 1 では二乗して −1 になる高さが必要で、実数では不可能です。空白の両側にある輪と開いた枝は、同じ楕円曲線の一部です。',
          ),
          formula: 'y^2=x^3-2x',
        },
      ],
    },
    {
      id: 'chord',
      title: t('How can a line add?', 'Comment une droite peut-elle additionner ?', '直線でどう足す？'),
      references: ['ECAdd', 'Factor'],
      expression: '{ECAdd[-2,0,{0,0},{2,2}],Factor[x^3-x^2-2*x]}',
      steps: [
        {
          heading: t('Join two points', 'Relier deux points', '二点を結ぶ'),
          body: t(
            'The rule y² = x³ − 2x tells us which points belong to the curve. Can two of those points pick out a third? Join P = (0,0) to Q = (2,2). Their line rises one unit for each unit to the right. Follow it beyond the segment.',
            'La règle y² = x³ − 2x indique quels points sont sur la courbe. Deux de ces points peuvent-ils en désigner un troisième ? Joignons P = (0,0) à Q = (2,2). La droite monte d’une unité chaque fois qu’on avance d’une unité. Prolongeons-la au-delà du segment.',
            'y² = x³ − 2x で曲線上の点が決まります。そのうちの 2 点から 3 点目を指定できるでしょうか。P = (0,0) と Q = (2,2) を結ぶと、右に 1 進むたびに 1 上がる直線です。線分の先まで延ばしてみましょう。',
          ),
          formula: 'y=x',
        },
        {
          heading: t('Extend past the origin', 'Prolonger au-delà de l’origine', '原点の先へ'),
          body: t(
            'Follow the line backwards. The third meeting is (−1, −1). Substituting y = x makes the three crossings appear as three factors.',
            'Suivez la droite en arrière. La troisième rencontre est (−1, −1). Remplacer y par x fait apparaître les trois intersections sous forme de facteurs.',
            '直線を後ろへ延ばすと (−1, −1) で三度目に交わります。y に x を代入すると三つの交点が三つの因数として現れます。',
          ),
          formula: 'x^3-x^2-2x=x(x-2)(x+1)',
        },
        {
          heading: t('Reflect to finish', 'Terminer par un reflet', '最後に反転する'),
          body: t(
            'Define the sum by reflecting the third meeting across the horizontal axis. Why reflect? Then the mirror image of a point acts as its negative. A vertical line meets the curve at the extra point at infinity, our zero for addition.',
            'On définit la somme comme le reflet du troisième point par rapport à l’axe horizontal. Ainsi le reflet d’un point est son opposé. Une verticale rencontre aussi le point à l’infini, le zéro de cette addition.',
            '三つ目の交点を横軸で反転した点を和と定めます。これで鏡に映した点が元の点の負になります。垂直線が通る無限遠点がこの足し算のゼロです。',
          ),
          note: t(
            'For example, (2,2) and (2,−2) add to zero. Their line is vertical and the point at infinity stays fixed under reflection.',
            'Par exemple, la somme de (2,2) et (2,−2) est nulle. Leur droite est verticale et la réflexion laisse fixe le point à l’infini.',
            'たとえば (2,2) と (2,−2) の和は無限遠点です。2 点を結ぶ直線は垂直で、無限遠点は反転しても動きません。',
          ),
          formula: 'P+Q=(-1,1)',
        },
      ],
    },
    {
      id: 'tangent',
      title: t('What if the two points coincide?', 'Et si les points coïncident ?', '二点が重なったら？'),
      references: ['ECAdd', 'ECMultiply', 'D'],
      expression: '{ECAdd[-2,0,{2,2},{2,2}],ECMultiply[-2,0,2,{2,2}]}',
      steps: [
        {
          heading: t('Bring the points together', 'Rapprocher les points', '二点を近づける'),
          body: t(
            'To add two distinct points, draw the line through them and reflect the third intersection. How do we add Q = (2,2) to itself when a single point leaves the line undecided? Slide a second point along the curve toward Q. The line joining them approaches the tangent.',
            'Pour additionner deux points distincts, on les relie puis on réfléchit la troisième intersection. Comment ajouter Q = (2,2) à lui-même alors qu’un seul point ne fixe aucune droite ? Glissons un second point sur la courbe vers Q. La sécante passant par les deux points tend vers la tangente.',
            '別々の 2 点を足すには、その 2 点を結ぶ直線と曲線の 3 番目の交点を反転します。Q = (2,2) 自身を足すときは 1 点だけなので直線が決まりません。もう 1 点を曲線上で Q に近づけると、2 点を結ぶ直線は接線に近づきます。',
          ),
          formula: 'm=\\lim_{x\\to2}\\frac{y(x)-2}{x-2}',
          animated: true,
        },
        {
          heading: t('Read the slope', 'Lire la pente', '傾きを読む'),
          body: t(
            'Move a tiny distance to the right. Near Q, the change in y² is about 2y times the change in y. The change in x³ − 2x is about (3x² − 2) times the change in x. These must agree. At (2,2), divide 10 by 4 to get the tangent slope.',
            'Avançons un tout petit peu. Près de Q, la variation de y² vaut environ 2y fois celle de y. Celle de x³ − 2x vaut environ (3x² − 2) fois celle de x. Les deux doivent coïncider. En (2,2), on divise 10 par 4 pour trouver la pente de la tangente.',
            '少しだけ右に進みます。Q の近くで y² の変化は y の変化の約 2y 倍。x³ − 2x の変化は x の変化の約 (3x² − 2) 倍。この二つが一致するので、(2,2) では 10 を 4 で割ると接線の傾きが出ます。',
          ),
          formula: "2y\\,y'=3x^2-2,\\qquad y'(2)=\\tfrac52",
        },
        {
          heading: t('A double meeting', 'Un contact double', '二重の交点'),
          body: t(
            'Substitute the tangent into the curve. The factor (x − 2) appears twice, leaving x = 9/4. The tangent there has height 21/8. Reflect, and the sum of Q with itself is another rational point.',
            'Substituez la tangente dans l’équation. Le facteur (x − 2) vient deux fois et il reste x = 9/4. La droite y atteint 21/8. Par réflexion, le double de Q est encore rationnel.',
            '接線を代入すると因数 (x − 2) は二つ現れ、残りは x = 9/4。高さ 21/8 を反転すれば、Q を二つ足した点も有理数の座標を持ちます。',
          ),
          note: t(
            'The third point lies ¼ to the right of Q. Multiply by the slope 5/2 to get the rise 5/8. Add it to 2 before reflecting.',
            'Le troisième point est à ¼ d’unité à droite de Q. Multipliez par la pente 5/2 pour trouver la montée de 5/8. Ajoutez-la à 2 avant de réfléchir le point.',
            '3 点目は Q から右に ¼。傾き 5/2 を掛けると上がる高さは 5/8 です。2 に足してから反転します。',
          ),
          formula: '2Q=\\left(\\tfrac94,-\\tfrac{21}8\\right)',
        },
      ],
    },
  ],
} satisfies Course

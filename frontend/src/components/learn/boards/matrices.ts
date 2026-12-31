import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'matrices',
  title: t('Matrix transformations', 'Transformations matricielles', '行列で空間を変える'),
  subtitle: t(
    'Watch an entire grid move, then find the directions that explain the motion.',
    'Regardez une grille se déformer, puis cherchez les directions qui expliquent ce mouvement.',
    '格子の変形を観察して、動きの鍵となる方向を探します。',
  ),
  lessons: [
    {
      id: 'shear',
      title: t('Shearing a square', 'Cisaillement du carré', '正方形のせん断'),
      references: ['Det', 'Dot'],
      expression: 'Det[{{1,3/2},{0,1}}]',
      steps: [
        {
          animated: true,
          heading: t('A stack of thin strips', 'Une pile de bandes fines', '細い帯を重ねる'),
          body: t(
            'Think of a square as many thin horizontal strips. Leave the bottom one in place. Slide each higher strip a little farther to the right. The straight sides start to lean.',
            'Découpons un carré en fines bandes horizontales. Laissons celle du bas en place et décalons chaque bande un peu plus vers la droite en montant. Les côtés s’inclinent.',
            '正方形を横に細く切ります。一番下は動かさず、上の帯ほど右へ大きくずらすと、両側が傾きます。',
          ),
        },
        {
          heading: t('One rule for every point', 'Une règle pour tous les points', 'すべての点に同じ規則を'),
          body: t(
            'A point one unit high moves one unit right. A point twice as high moves twice as far. This is a shear. Apply it to the whole grid. A horizontal step stays where it was. An upward step becomes diagonal.',
            'Un point à une unité de haut avance d’une unité à droite. Deux fois plus haut, il avance deux fois plus. C’est un cisaillement. Sur la grille, le pas horizontal ne change pas et le pas vertical devient oblique.',
            '高さ 1 の点は右へ 1、高さ 2 なら右へ 2 動きます。この変形がせん断です。格子全体に適用すると横の一歩はそのまま、上への一歩は斜めになります。',
          ),
          formula: '(x,y)\\mapsto(x+y,y)',
        },
        {
          heading: t(
            'A matrix records two journeys',
            'Une matrice mémorise deux trajets',
            '二つの移動先を記録する',
          ),
          body: t(
            'Write the new rightward step in the first column and the new upward step in the second. These four numbers describe the entire motion. Each strip still has the same width and thickness, so the area is unchanged. The determinant, which measures the signed area factor, is one.',
            'Écrivons le nouveau pas vers la droite dans la première colonne et celui vers le haut dans la seconde. Ces quatre nombres décrivent tout le mouvement. Les bandes gardent leur largeur et leur épaisseur. L’aire est conservée et le déterminant, facteur d’aire signé, vaut un.',
            '右への一歩の移動先を第 1 列、上への一歩の移動先を第 2 列に書くと、四つの数で全体を表せます。帯の幅も厚さも同じなので面積は変わりません。符号付きの面積の倍率、行列式は 1 です。',
          ),
          note: t(
            'For the unit shear the columns are (1,0) and (1,1). The notebook changes the slide to 1.5. The top right entry changes but the determinant stays 1.',
            'Pour ce cisaillement les colonnes sont (1,0) et (1,1). Le carnet porte le glissement à 1,5. Le coefficient en haut à droite change et le déterminant reste égal à 1.',
            '今の列は (1,0) と (1,1) です。ノートでは横へのずれを 1.5 にします。右上の成分が変わっても行列式は 1 のままです。',
          ),
          formula: 'A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix},\\quad\\det A=1',
        },
      ],
    },
    {
      id: 'eigenvectors',
      title: t('Finding eigenvectors', 'Trouver les vecteurs propres', '固有ベクトルを探す'),
      references: ['SymmetricEigensystem', 'Dot'],
      expression: 'SymmetricEigensystem[{{2,1},{1,2}}]',
      steps: [
        {
          heading: t('Try a different grid', 'Changeons de grille', '別の格子を試す'),
          body: t(
            'Under a shear, a horizontal arrow keeps its direction. Which arrows stay on their lines for a different matrix? Send a rightward step two across and one up. Send an upward step one across and two up. Both starting arrows turn, so try their sum.',
            'Dans un cisaillement, une flèche horizontale garde sa direction. Quelles flèches restent sur leur droite avec une autre matrice ? Le pas à droite devient deux à droite et un en haut. Le pas vers le haut devient un à droite et deux en haut. Les deux tournent, essayons leur somme.',
            'せん断では横向きの矢印は向きを保ちます。別の行列で同じ直線上に残る矢印はどれでしょう。右の 1 歩を右に 2、上に 1 へ、上の 1 歩を右に 1、上に 2 へ移します。両方とも向きが変わるので、和を試します。',
          ),
          formula: 'B=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}',
        },
        {
          heading: t('The diagonal survives', 'La diagonale persiste', '対角線はそのまま'),
          body: t(
            'Take one of each step. Their images add to three right and three up. The diagonal has tripled along its original line. A nonzero arrow whose image is a multiple of itself is an eigenvector. The multiplier, here 3, is its eigenvalue.',
            'Prenons un pas de chaque sorte. Leurs images donnent trois à droite et trois en haut. La diagonale a triplé sur sa droite initiale. Une flèche non nulle dont l’image est un multiple d’elle-même est un vecteur propre. Le facteur, ici 3, est sa valeur propre.',
            '両方を 1 歩ずつ足すと、変換後は右に 3、上に 3 です。対角線の矢印は同じ直線上で 3 倍になりました。0 でない矢印で変換後が自分の定数倍になるものを固有ベクトル、その倍率を固有値と呼びます。ここでは 3 です。',
          ),
          formula: 'B(1,1)=(3,3)=3(1,1)',
        },
        {
          heading: t(
            'A second direction stays still',
            'Une autre direction reste fixe',
            'もう一つの方向は動かない',
          ),
          body: t(
            'Subtract the upward step instead of adding it. The arrow pointing right and down does not change at all. Any arrow can be split along these two diagonals. Triple one part, keep the other and put them back together.',
            'Soustrayons le pas vers le haut. La flèche qui va à droite et en bas reste fixe. Décomposons toute flèche selon les deux diagonales. Il suffit de tripler une partie, garder l’autre et les réunir.',
            '今度は上の一歩を引きます。右下を向く矢印はまったく動きません。どんな矢印もこの二つの対角線に沿って分けられ、一方だけを 3 倍して足し直せます。',
          ),
          note: t(
            'For example (1,0) is half of (1,1) plus half of (1,−1). Tripling just the first half gives (1.5,1.5) + (0.5,−0.5) = (2,1), precisely the first column of B.',
            'Par exemple, (1,0) est la demi-somme de (1,1) et (1,−1). Triplons seulement la première moitié. On retrouve (1,5, 1,5) + (0,5, −0,5) = (2,1), la première colonne de B.',
            '例えば (1,0) は (1,1) と (1,−1) を半分ずつ足したもの。前者だけ 3 倍すると (1.5,1.5) + (0.5,−0.5) = (2,1) となり、B の第 1 列に戻ります。',
          ),
          formula: 'B(1,-1)=(1,-1)',
        },
      ],
    },
    {
      id: 'svd',
      title: t('From a circle to an ellipse', 'Du cercle à l’ellipse', '円から楕円へ'),
      references: ['SingularValueDecomposition', 'Det'],
      expression: 'SingularValueDecomposition[{{1,3/2},{0,1}}]',
      steps: [
        {
          heading: t(
            'Compare all directions fairly',
            'Comparer toutes les directions',
            'すべての方向を公平に比べる',
          ),
          body: t(
            'Eigenvectors reveal arrows that stay on their lines. How much can an arrow stretch even when it turns? Start every arrow at length one, putting its tip on a circle. Shear the circle by sliding each strip 1.5 units to the right per unit of height.',
            'Les vecteurs propres restent sur leur droite. Mais de combien une flèche qui tourne peut-elle s’allonger ? Prenons des flèches de longueur un, dont les pointes forment un cercle. Cisaillons le cercle en décalant les bandes de 1,5 unité à droite par unité de hauteur.',
            '固有ベクトルは元の直線上に残ります。向きが変わる矢印も含めると、どれだけ伸びるでしょう。すべて長さ 1 にそろえ、先端で円を作ります。この円を高さ 1 ごとに右へ 1.5 ずらしてせん断します。',
          ),
          formula: 'C=\\begin{pmatrix}1&1.5\\\\0&1\\end{pmatrix}',
        },
        {
          heading: t(
            'Measure the farthest and nearest tips',
            'Les deux distances extrêmes',
            '一番遠い点と近い点を測る',
          ),
          body: t(
            'The circle has become an ellipse. The farthest tip is 2 units from the center. The nearest is half a unit away. These two lengths are the singular values. Unlike eigenvectors, their starting directions can turn.',
            'Le cercle devient une ellipse. La pointe la plus éloignée est à 2 unités et la plus proche à une demi-unité. Ces longueurs sont les valeurs singulières. Les directions de départ peuvent tourner, contrairement aux directions propres.',
            '円は楕円になりました。中心から最も遠い先端まで 2、最も近い先端まで 0.5 です。この二つの長さが特異値です。固有ベクトルの方向と違い、元の方向から回転しても構いません。',
          ),
          note: t(
            'Check the direction (1,2). The shear sends it to (4,2), doubling its length from √5 to √20. The perpendicular direction (−2,1) becomes (−½,1), half as long. Normalizing the starting arrows leaves those ratios unchanged.',
            'Vérifions la direction (1,2). Elle devient (4,2) et sa longueur double, de √5 à √20. La perpendiculaire (−2,1) devient (−½,1), de longueur moitié. Ramener les flèches initiales à une longueur de un conserve ces rapports.',
            '方向 (1,2) は (4,2) に移り、長さが √5 から √20 へ 2 倍になります。垂直な (−2,1) は (−½,1) になり、長さは半分。元の矢印を長さ 1 に直しても比は同じです。',
          ),
          formula: '\\sigma_1=2,\\quad\\sigma_2=\\tfrac12',
        },
        {
          animated: true,
          heading: t('Turn, stretch, turn', 'Tourner, étirer, tourner', '回転、伸縮、回転'),
          body: t(
            'Find the starting directions of those two tips. Rotate them onto the horizontal and vertical axes. Double one length and halve the other. A final rotation puts the ellipse in place. This three-part recipe is the singular value decomposition, or SVD. It works on every point of the grid.',
            'Alignons les deux directions de départ sur les axes par rotation. Doublons une longueur et divisons l’autre par deux. Une dernière rotation place l’ellipse. Cette décomposition en valeurs singulières, ou SVD, fonctionne pour chaque point de la grille.',
            '二つの先端の出発方向を回転して横軸と縦軸に合わせます。一方の長さを 2 倍、もう一方を半分にして、最後に回転して置きます。この 3 段階が特異値分解（SVD）です。格子のどの点にも使えます。',
          ),
          formula: 'C=U\\,\\mathrm{diag}(2,\\tfrac12)\\,V^{\\mathsf T}',
        },
      ],
    },
  ],
} satisfies Course

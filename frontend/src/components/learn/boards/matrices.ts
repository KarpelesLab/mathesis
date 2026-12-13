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
            'Reset the grid. This time send a rightward step two across and one up. Send an upward step one across and two up. Most arrows change both direction and length. Look for an arrow that stays on its original line.',
            'Repartons de la grille initiale. Un pas vers la droite devient deux vers la droite et un vers le haut. Un pas vers le haut devient un vers la droite et deux vers le haut. Cherchons une flèche qui reste sur sa droite initiale.',
            '格子を戻します。右の一歩は右に 2、上に 1 へ。上の一歩は右に 1、上に 2 へ移します。向きと長さが変わる中で、元の直線上に残る矢印を探します。',
          ),
          formula: 'B=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}',
        },
        {
          heading: t('The diagonal survives', 'La diagonale persiste', '対角線はそのまま'),
          body: t(
            'Take one of each step. Their images add to three right and three up. The diagonal arrow has tripled without turning. An arrow that the matrix only scales is an eigenvector. Its scale factor, here 3, is an eigenvalue.',
            'Prenons un pas de chaque type. Leurs images donnent trois à droite et trois en haut. La flèche a triplé sans tourner. Une telle flèche est un vecteur propre. Son facteur, ici 3, est une valeur propre.',
            '二つの一歩を足すと、移動先は右に 3、上に 3。対角線の矢印は向きが変わらず 3 倍です。このように定数倍になる矢印を固有ベクトル、その倍率 3 を固有値と呼びます。',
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
            'Give every arrow the same starting length of one. Their tips draw a circle. Now return to the sliding strips, this time with 1.5 units of slide for each unit of height. The image of that circle tells us how much each direction stretches.',
            'Donnons à chaque flèche une longueur initiale de un. Les pointes forment un cercle. Revenons au cisaillement, cette fois de 1,5 unité par unité de hauteur. L’image du cercle révèle les étirements.',
            'すべての矢印の長さを 1 に揃えると先端は円を描きます。今度は高さ 1 につき 1.5 ずらすせん断を施します。円の変形で各方向の伸びが分かります。',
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

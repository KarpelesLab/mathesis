import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'normalforms',
  title: t('A grid in disguise', 'Une grille déguisée', '姿を変えた格子'),
  subtitle: t(
    'Two slanted moves hide a rectangular grid. Uncover it and decide which stops are reachable in whole steps.',
    'Deux pas obliques cachent une grille rectangulaire. Retrouvez-la pour savoir quels arrêts sont accessibles en pas entiers.',
    '二つの斜めの移動に隠れた長方形の格子を見つけ、整数回の移動で届く場所を調べます。',
  ),
  lessons: [
    {
      id: 'rows',
      title: t('Change the moves', 'Changer les pas', '動き方を変える'),
      references: ['HermiteNormalForm', 'HermiteDecomposition'],
      expression: '{HermiteNormalForm[{{2,2},{2,6}}],HermiteDecomposition[{{2,2},{2,6}}]}',
      steps: [
        {
          heading: t('A robot with two buttons', 'Un robot à deux boutons', '二つのボタンのロボット'),
          body: t(
            'Button A sends a robot two right and two up. B sends it two right and six up. Both can run backwards. Put these moves into two rows. Every route adds whole copies of the rows.',
            'Le bouton A fait avancer un robot de deux vers la droite et deux vers le haut. B donne deux à droite et six en haut. Les deux marchent à reculons. Écrivons ces pas en lignes. Chaque trajet en additionne des nombres entiers.',
            'A は右へ 2、上へ 2、B は右へ 2、上へ 6。どちらも逆走できます。この移動を二行に書くと、どの経路も各行の整数倍を足して表せます。',
          ),
          formula: 'A=(2,2),\\quad B=(2,6)',
        },
        {
          heading: t('A vertical shortcut', 'Un raccourci vertical', '縦に進む近道'),
          body: t(
            'Take B forward and A backward. Their horizontal moves cancel, leaving four upward. Call this new move C. It is simpler to see how the robot can climb a column.',
            'Avançons de B et reculons de A. Les déplacements horizontaux s’annulent. Il reste quatre vers le haut. Appelons C ce nouveau pas qui permet de monter une colonne.',
            'B で進み A で戻ると、横の移動が消えて上へ 4 だけ残ります。これを C とすると同じ列を上る方法が見えます。',
          ),
          formula: 'C=B-A=(0,4)',
        },
        {
          heading: t('A reversible change', 'Un changement réversible', '元に戻せる変換'),
          body: t(
            'Keep A and replace B by C. We can rebuild B by adding A back, so the reachable stops are unchanged. This staircase of rows is the Hermite normal form. HermiteDecomposition also records the row changes in a matrix U.',
            'Gardons A et remplaçons B par C. On retrouve B en ajoutant A, donc les arrêts restent les mêmes. Cet escalier de lignes est la forme normale de Hermite. HermiteDecomposition fournit aussi la matrice U des opérations.',
            'A を残して B を C に替えます。A を足せば B に戻るので到達点は同じです。この階段状の行列がエルミート標準形。HermiteDecomposition は行変換の行列 U も返します。',
          ),
          formula: 'H=UM=\\begin{pmatrix}2&2\\\\0&4\\end{pmatrix}',
        },
      ],
    },
    {
      id: 'columns',
      title: t('Change the coordinates', 'Changer les coordonnées', '座標を変える'),
      references: ['SmithNormalForm', 'SmithDecomposition'],
      expression: '{SmithNormalForm[{{2,2},{2,6}}],SmithDecomposition[{{2,2},{2,6}}]}',
      steps: [
        {
          heading: t('Slide each column down', 'Faire glisser les colonnes', '各列を下にずらす'),
          body: t(
            'Measure height relative to the diagonal line through A. At horizontal position x, subtract x from the ordinary height y. Adding x back reverses the change. Whole coordinates stay whole both ways.',
            'Mesurons la hauteur par rapport à la diagonale passant par A. À l’abscisse x, retirons x de la hauteur y. Pour revenir, ajoutons x. Dans les deux sens les coordonnées restent entières.',
            'A を通る対角線を基準に高さを測ります。横の位置 x で高さ y から x を引きます。戻すには x を足すだけ。行きも帰りも座標は整数のままです。',
          ),
          formula: '(x,y)\\mapsto(x,y-x)',
        },
        {
          heading: t('Read the diagonal', 'Lire la diagonale', '対角線を読む'),
          body: t(
            'A becomes two right and C stays four up. The two directions separate. In the table this subtracts the first column from the second. Only the diagonal entries remain.',
            'A devient un pas de deux à droite et C garde ses quatre vers le haut. Les directions se séparent. Dans le tableau on retranche la première colonne de la seconde. Seule la diagonale subsiste.',
            'A は右へ 2、C は上へ 4 のまま。二方向が分かれました。表では第 2 列から第 1 列を引く操作で、対角成分だけが残ります。',
          ),
          formula: 'D=\\begin{pmatrix}2&0\\\\0&4\\end{pmatrix}',
        },
        {
          heading: t('Keep the instructions', 'Garder les instructions', '変換手順を残す'),
          body: t(
            'Two divides four. A diagonal form with positive entries each dividing the next, followed by any zeros, is Smith normal form. The decomposition gives U for row changes and V for column changes. Both have integer inverses.',
            'Deux divise quatre. Une diagonale de termes positifs divisant chacun le suivant, puis des zéros éventuels, donne la forme normale de Smith. La décomposition fournit U pour les lignes et V pour les colonnes. Leurs inverses sont entiers.',
            '2 は 4 を割り切ります。正の対角成分が次を割り切り、0 は最後に並ぶのがスミス標準形です。分解では行変換 U と列変換 V も得られ、どちらも整数で逆変換できます。',
          ),
          formula: 'D=UMV',
        },
      ],
    },
    {
      id: 'reach',
      title: t('Which stops are reachable?', 'Quels arrêts sont accessibles ?', 'たどり着ける場所'),
      references: ['InvariantFactors', 'IntegerLinearSolve'],
      expression: '{InvariantFactors[{{2,2},{2,6}}],IntegerLinearSolve[{{2,2},{2,6}},{6,10}]}',
      steps: [
        {
          heading: t('Test a destination', 'Tester une destination', '目的地を調べる'),
          body: t(
            'Can we reach six right and ten up? The new coordinates are six and four. Six is three horizontal moves. Four is one vertical move. Both counts are whole.',
            'Peut-on aller six à droite et dix en haut ? Les nouvelles coordonnées sont six et quatre. Il faut trois pas horizontaux et un vertical. Les deux comptes sont entiers.',
            '右へ 6、上へ 10 の点に行けるでしょうか。新座標は 6 と 4。横に 3 回、縦に 1 回で、どちらも整数です。',
          ),
          formula: '(6,10)\\mapsto(6,4)',
        },
        {
          heading: t('Return to the original buttons', 'Revenir aux boutons de départ', '最初のボタンに戻す'),
          body: t(
            'Three A moves and one C simplify to two A moves and one B. IntegerLinearSolve takes moves in columns. Our original matrix is symmetric, so its columns already have the same numbers as its rows.',
            'Trois A et un C donnent deux A et un B. IntegerLinearSolve lit les pas en colonnes. Notre matrice initiale est symétrique, ses colonnes contiennent donc déjà les mêmes nombres que ses lignes.',
            'A を 3 回と C を 1 回は、A を 2 回と B を 1 回に直せます。IntegerLinearSolve は移動を列に並べます。元の行列は対称なので行と列が一致します。',
          ),
          formula: '3A+C=2A+B=(6,10)',
        },
        {
          heading: t('Count the unreachable patterns', 'Compter les autres positions', '届かない位置の型を数える'),
          body: t(
            'In the new coordinates each two-by-four block has eight possible pairs of remainders. Only the pair of zeros is reachable from the origin. The sizes two and four are the invariant factors. Their product counts the eight classes of stops.',
            'Dans les nouvelles coordonnées, chaque bloc de deux sur quatre donne huit couples de restes. Seul le couple nul est accessible depuis l’origine. Deux et quatre sont les facteurs invariants. Leur produit compte les huit classes.',
            '新しい座標では 2 × 4 の区画に余りの組が 8 通りあります。原点から届くのは両方 0 の組だけ。2 と 4 を不変因子と呼び、積が位置の種類の数になります。',
          ),
          formula: '2\\cdot4=8',
        },
      ],
    },
  ],
} satisfies Course

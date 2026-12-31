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
          note: t(
            'M is the original table. Read the second row of U as instructions to take one copy of B and subtract one copy of A.',
            'M est le tableau initial. La seconde ligne de U dit de prendre une copie de B et de retrancher une copie de A.',
            'M は元の表です。U の第 2 行は B を一つ取り A を一つ引くという指示です。',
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
            'Replacing the robot’s second button with C = (0,4) made climbing easy. But A = (2,2) still moves both ways at once. Let its diagonal y = x be the new zero height. At position x, measure height by y − x. Adding x back restores the old coordinates. Both changes preserve whole numbers.',
            'Remplacer le deuxième bouton du robot par C = (0,4) a simplifié la montée. Mais A = (2,2) déplace encore le robot dans deux directions. Prenons sa diagonale y = x comme nouvelle hauteur zéro. En x, mesurons la hauteur par y − x. Ajouter x rétablit les anciennes coordonnées. Les deux opérations préservent les entiers.',
            'ロボットの 2 番目のボタンを C = (0,4) に替えると上りやすくなりました。でも A = (2,2) はまだ横と縦に同時に動きます。そこで A の対角線 y = x を高さ 0 と決めます。横位置 x での高さは y − x。x を足せば元の座標に戻り、どちらの変換でも整数は整数のままです。',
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
            'In the diagonal table, 2 divides 4. A diagonal form with positive entries each dividing the next, followed by any zeros, is called Smith normal form. The original table M comes with two sets of instructions. U changes the moves and V changes the coordinates. Their inverses use only integers, so every route can be translated back.',
            'Sur la diagonale, 2 divise 4. Cette forme diagonale où chaque entier positif divise le suivant, avec les éventuels zéros à la fin, est la forme normale de Smith. Le tableau initial M s’accompagne de deux modes d’emploi. U change les mouvements et V les coordonnées. Leurs inverses sont entiers, on peut donc retraduire chaque trajet.',
            '対角の 2 は次の 4 を割り切ります。正の対角成分が順に次の成分を割り切り、0 があれば末尾に並ぶ形がスミス標準形です。元の表 M に対し、U は動きの変更、V は座標の変更を記録します。逆変換も整数だけで書けるので、どの経路も元に戻せます。',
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
            'The new grid separates the robot’s steps into two across and four up. Test the destination (6,10) by changing its height to y − x = 4. Six divides into three steps of two, and four into one step of four. Since neither leaves a remainder, we can reach it from the origin.',
            'Sur la nouvelle grille, le robot avance de deux à droite ou de quatre vers le haut. Pour tester (6,10), remplaçons sa hauteur par y − x = 4. Six donne trois pas de deux, et quatre un pas de quatre. Il n’y a aucun reste, on peut donc y aller depuis l’origine.',
            '新しい格子での動きは横に 2、縦に 4 です。目的地 (6,10) の高さを y − x = 4 に替えます。横の 6 は 2 ずつ 3 歩、縦の 4 は 4 ずつ 1 歩。どちらも余りがないので原点から到達できます。',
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
            'What would prevent a trip? Divide the new horizontal coordinate by two and the new height by four. Every allowed move keeps both remainders unchanged. There are two possible horizontal remainders and four vertical ones. The step sizes 2 and 4 are the invariant factors. They split the grid into eight classes, only one containing the origin.',
            'Qu’est-ce qui bloquerait le trajet ? Divisons la nouvelle abscisse par deux et la nouvelle hauteur par quatre. Chaque déplacement autorisé conserve les deux restes. Il y en a deux possibles à l’horizontale et quatre à la verticale. Les pas 2 et 4 sont les facteurs invariants. Ils partagent la grille en huit classes, dont une seule contient l’origine.',
            '到達を妨げるものは何でしょう。新しい横座標を 2 で、高さを 4 で割ります。どの動きでも二つの余りは変わりません。横の余りは 2 通り、縦は 4 通り。歩幅 2 と 4 を不変因子と呼びます。格子は 8 組に分かれ、原点と同じ組は一つだけです。',
          ),
          formula: '2\\cdot4=8',
        },
      ],
    },
  ],
} satisfies Course

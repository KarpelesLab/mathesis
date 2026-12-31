import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'statistics',
  title: t('Statistics', 'Statistiques', '統計学'),
  subtitle: t(
    'Where should five observations balance? Follow one outlier from the median to least squares.',
    'Où placer le point d’équilibre de cinq observations ? De la médiane aux moindres carrés, suivez une valeur extrême.',
    '五つの観測値のつり合いはどこ？外れ値を追って、中央値から最小二乗法へ。',
  ),
  lessons: [
    {
      id: 'average',
      title: t('Two ways to find the center', 'Deux façons de trouver le centre', '中心の見つけ方'),
      references: ['Solve'],
      expression: 'Solve[5*x==1+2+3+4+10,x]',
      steps: [
        {
          heading: t('Five equal weights', 'Cinq masses identiques', '同じ重さを五つ'),
          body: t(
            'Five seedlings measure 1, 2, 3, 4 and 5 cm. Put an equal weight at each height on a ruler. The two pairs on either side balance at 3. This is their arithmetic mean.',
            'Cinq pousses mesurent 1, 2, 3, 4 et 5 cm. Posez un poids identique à chaque mesure sur une règle. Les deux paires s’équilibrent autour de 3. C’est la moyenne arithmétique.',
            '芽の高さは 1、2、3、4、5 cm。定規の対応する位置に同じ重さを置きます。左右の二組が 3 でつり合います。これが算術平均です。',
          ),
          formula: '\\bar x=\\frac{1+2+3+4+5}5=3',
        },
        {
          heading: t('Move just one', 'Une seule pousse grandit', '一つだけ伸びる'),
          body: t(
            'The tallest seedling grows five more centimeters. The total rises by five. Spread across five seedlings that adds one to the mean. The support must slide right to 4.',
            'La plus grande pousse gagne cinq centimètres. Le total augmente de cinq. Répartie sur cinq pousses, cette hausse ajoute un à la moyenne. Le support glisse à droite jusqu’à 4.',
            '一番高い芽だけが 5 cm 伸びました。合計が 5 増えるので、五つに均すと平均は 1 増えます。支点は 4 に移ります。',
          ),
          formula: '\\bar x=20/5=4',
        },
        {
          heading: t('The middle stays put', 'Le milieu reste en place', '真ん中は動かない'),
          body: t(
            'Read the measurements in order. The third seedling still has two shorter neighbors and two taller ones. Its height, 3, is the median. An extreme value can pull the mean a long way while leaving that rank untouched.',
            'Lisez les hauteurs dans l’ordre. La troisième pousse en a toujours deux plus petites et deux plus grandes. Sa hauteur, 3, est la médiane. Une valeur extrême peut déplacer la moyenne sans changer ce rang.',
            '順に並べると、3 番目の芽の両側には今も二つずつあります。この高さ 3 が中央値です。極端な値は平均を大きく動かしてもこの順位は変えません。',
          ),
        },
      ],
    },
    {
      id: 'spread',
      title: t('How far apart?', 'Quelle dispersion ?', 'どのくらい散らばる？'),
      references: ['Sqrt', 'N'],
      expression: '{(9+4+1+0+36)/5,N[Sqrt[10],6]}',
      steps: [
        {
          heading: t('Stretch a thread to the mean', 'Tendre un fil vers la moyenne', '平均まで糸を張る'),
          body: t(
            'The five heights 1, 2, 3, 4 and 10 cm balance at 4. How far do they spread out? Draw one thread per seedling from 4 to its height. The leftward distances total six, exactly cancelling the six on the right. Adding signed distances at the mean always gives zero.',
            'Les cinq hauteurs de 1, 2, 3, 4 et 10 cm s’équilibrent à 4. Sont-elles dispersées ? Tirons un fil de 4 vers chaque hauteur. Les six unités à gauche compensent les six à droite. La somme des écarts signés à la moyenne est toujours nulle.',
            '高さ 1、2、3、4、10 cm の 5 本は 4 でつり合います。では、どれくらい散らばっているでしょう。4 から各苗の高さまで糸を張ります。左の合計 6 が右の 6 を打ち消します。平均からの差は符号付きで足すと必ず 0 です。',
          ),
          formula: '-3-2-1+0+6=0',
        },
        {
          heading: t('Build a square on each thread', 'Un carré sur chaque fil', '糸を一辺とする正方形'),
          body: t(
            'Use each length as the side of a square. Now all the areas add. The six-centimeter difference alone contributes 36 square centimeters. Doubling a difference quadruples its influence.',
            'Chaque fil devient le côté d’un carré. Toutes les aires s’ajoutent. Le seul écart de six centimètres apporte 36 centimètres carrés. Doubler un écart quadruple son influence.',
            '長さを一辺にした正方形を作れば面積が足し合わされます。6 cm の差だけで 36 cm²。差が 2 倍になると影響は 4 倍です。',
          ),
          formula: '9+4+1+0+36=50',
        },
        {
          heading: t('Return to centimeters', 'Revenir aux centimètres', '長さの単位へ戻す'),
          body: t(
            'Treat these five as the entire population. Their mean squared difference from the mean is the variance, 10 cm². Take its square root to get the standard deviation, a measure of spread in centimeters.',
            'Ces cinq pousses forment toute notre population. La moyenne des carrés des écarts donne la variance, 10 cm². Sa racine carrée donne l’écart type, une mesure de dispersion en centimètres.',
            'この五つが母集団のすべてとします。平均との差の二乗の平均が分散で、10 cm²。その平方根が標準偏差で、散らばりを cm で表せます。',
          ),
          formula: '\\sigma=\\sqrt{50/5}\\approx3.16',
        },
      ],
    },
    {
      id: 'least-squares',
      title: t('Why least squares picks the mean', 'Pourquoi la moyenne gagne', '最小二乗法が平均を選ぶ理由'),
      references: ['Plot', 'D'],
      expression: 'Plot[(1-x)^2+(2-x)^2+(3-x)^2+(4-x)^2+(10-x)^2,{x,0,9}]',
      steps: [
        {
          heading: t('Predict one height for everyone', 'Une prédiction pour tous', '一つの高さで予測する'),
          body: t(
            'The five squares around the mean height of 4 cm total 50 cm². Could another prediction c make that total smaller? Try the median, 3 cm, for all five seedlings. Its squared errors add to 55 cm².',
            'Les cinq carrés autour de la moyenne de 4 cm couvrent 50 cm². Une autre prédiction c ferait-elle mieux ? Essayons la médiane de 3 cm pour les cinq plants. La somme des erreurs au carré atteint 55 cm².',
            '平均の 4 cm を基準にした五つの正方形の面積は合計 50 cm²。別の予測値 c で小さくできるでしょうか。5 本とも中央値の 3 cm と予想すると、誤差の二乗の和は 55 cm² です。',
          ),
          formula: 'C(3)=4+1+0+1+49=55',
        },
        {
          heading: t('Separate the extra cost', 'Isoler le surcoût', '増えた分だけを見る'),
          body: t(
            'Move c by a distance d from the mean. In each expanded square a cross term appears. All five cross terms cancel because the signed threads summed to zero. Five copies of d squared remain.',
            'Décalons c de d par rapport à la moyenne. Chaque carré développé contient un terme croisé. Leur somme s’annule grâce à la somme nulle des écarts signés. Il reste cinq copies de d au carré.',
            '平均から d ずらします。各二乗を展開すると交差項が現れますが、符号つきの差の和が 0 なので合計すると消えます。残るのは d の二乗が五つです。',
          ),
          note: t(
            'For the 10 cm seedling the square changes from 6² to (6 − d)² = 36 − 12d + d². The shorter seedlings together contribute +12d in their middle terms. That leaves one d² per seedling.',
            'Pour le plant de 10 cm, le carré passe de 6² à (6 − d)² = 36 − 12d + d². Les termes du milieu des plants plus petits apportent ensemble +12d. Il reste un d² par plant.',
            '10 cm の苗では 6² が (6 − d)² = 36 − 12d + d² に変わります。低い苗の真ん中の項は合わせて +12d。打ち消すと 1 本につき d² だけが残ります。',
          ),
          formula: 'C(4+d)=50+5d^2',
        },
        {
          heading: t('Find the bottom', 'Trouver le minimum', '谷底を探す'),
          body: t(
            'Drag across the curve or use the arrow keys. Every prediction away from 4 adds a positive cost. So the mean uniquely minimizes squared error. Fitting a line by least squares uses this same idea with a different prediction at each point.',
            'Glissez sur la courbe ou utilisez les flèches. Toute prédiction autre que 4 augmente le coût. Seule la moyenne minimise la somme des carrés. Ajuster une droite reprend cette idée avec une prédiction par point.',
            '曲線上をドラッグするか矢印キーを使います。4 からずれると必ずコストが増えます。二乗誤差を最小にするのは平均だけ。最小二乗法で直線を当てはめる場合も、点ごとに予測を変えて同じ考えを使います。',
          ),
          formula: 'C(c)=50+5(c-4)^2',
        },
      ],
    },
  ],
} satisfies Course

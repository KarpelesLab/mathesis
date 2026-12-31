import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'heating',
  title: t('Why do hot spots fade?', 'Pourquoi les points chauds s’effacent-ils ?', '熱い所が消える理由'),
  subtitle: t(
    'Watch heat move between four tiles. Then turn a whole plate into a stack of fading waves.',
    'Suivez la chaleur entre quatre carreaux. Décomposez ensuite la plaque en ondes qui s’atténuent.',
    '4枚のタイルの間で熱を追い、板全体を減衰する波に分けます。',
  ),
  lessons: [
    {
      id: 'neighbours',
      title: t('Four neighbours', 'Quatre voisins', '4つの隣'),
      references: ['Mean'],
      expression: 'Mean[{0,0,12,8}]',
      steps: [
        {
          heading: t('Hold the border cold', 'Un bord maintenu froid', '縁を冷やす'),
          body: t(
            'Picture four metal tiles touching along their edges. The frame stays at zero. A tile trades heat with its four immediate neighbours, including any part of the frame it touches.',
            'Quatre carreaux métalliques se touchent par les côtés. Le cadre reste à zéro. Un carreau échange de la chaleur avec ses quatre voisins, cadre compris.',
            '金属タイル4枚が辺で接し、枠は0に保ちます。各タイルは枠を含む上下左右と熱を交換します。',
          ),
        },
        {
          heading: t('Compare the neighbours', 'Comparer les voisins', '隣を比べる'),
          body: t(
            'For the upper left tile two neighbours are at zero. Its other neighbours are at 12 and 8. The average is 5. Below 5 the tile gains heat, above 5 it loses heat.',
            'En haut à gauche, deux voisins sont à zéro. Les autres sont à 12 et 8. Leur moyenne vaut 5. En dessous de 5 ce carreau gagne de la chaleur, au-dessus il en perd.',
            '左上のタイルの隣は0が2つと12、8で平均5です。5未満なら温まり、5を超えると冷えます。',
          ),
        },
        {
          heading: t('Balance the flow', 'Équilibrer les flux', '熱の出入りが釣り合う'),
          body: t(
            'Hold the neighbours fixed. At 5 the tile still receives heat from the warm sides, but it passes exactly as much to the frame. That is a local equilibrium.',
            'Fixez les voisins. À 5 le carreau reçoit encore de la chaleur des côtés chauds mais en transmet autant au cadre. C’est un équilibre local.',
            '隣を固定すると5でも温かい側から熱が来ますが、同じ量が枠へ出ます。これが局所的な平衡です。',
          ),
          formula: '4u=12+8+0+0',
          animated: true,
        },
      ],
    },
    {
      id: 'source',
      title: t('One heater, four unknowns', 'Un chauffage, quatre inconnues', '熱源1つ、未知数4つ'),
      references: ['LinearSolve'],
      expression: 'LinearSolve[{{4,-1,-1,0},{-1,4,0,-1},{-1,0,4,-1},{0,-1,-1,4}},{1,0,0,0}]',
      steps: [
        {
          heading: t('Supply one unit', 'Fournir une unité', '1単位を供給する'),
          body: t(
            'Release all four tiles. Add a heater at the top left. In our units its outward flow must now exceed the incoming flow by one. The other tiles still balance.',
            'Libérez les quatre carreaux. Chauffez celui en haut à gauche. Le flux sortant doit dépasser le flux entrant d’une unité. Les autres carreaux restent en équilibre.',
            '4枚を自由にし左上に熱源を置きます。流出が流入より1だけ多くなり、他のタイルでは釣り合います。',
          ),
          formula: '4a-b-c=1',
        },
        {
          heading: t('Write one row per tile', 'Une ligne par carreau', '1枚につき1行'),
          body: t(
            'Read left to right, then down. Each row puts 4 on its own tile and −1 on each adjacent interior tile. The diagonally opposite tile contributes zero.',
            'Lisez de gauche à droite puis vers le bas. Chaque ligne place 4 sur son carreau, −1 sur ses voisins intérieurs et zéro sur le carreau opposé en diagonale.',
            '左から右、上から下に読みます。各行は自身に4、隣り合う内部タイルに−1、対角のタイルに0を置きます。',
          ),
        },
        {
          heading: t('Solve them together', 'Résoudre ensemble', 'まとめて解く'),
          body: t(
            'Measure in twenty-fourths. The temperatures are 7, 2, 2 and 1. The first row gives 28−2−2 = 24. This tiny notebook system is the same balance that puremp’s native poisson2 solves on a rectangular grid.',
            'En vingt-quatrièmes les températures valent 7, 2, 2 et 1. La première ligne donne 28−2−2 = 24. Ce système du carnet illustre l’équilibre que poisson2 de puremp résout sur une grille rectangulaire.',
            '24分の1を単位にすると7、2、2、1。先頭行は28−2−2 = 24です。この小さな連立方程式は puremp の poisson2 が長方形格子で解く釣り合いです。',
          ),
        },
      ],
    },
    {
      id: 'cooling',
      title: t('Switch the heater off', 'Couper le chauffage', '熱源を止める'),
      references: ['Exp', 'Plot'],
      expression: 'Plot[{Exp[-2*t],Exp[-6*t]},{t,0,2}]',
      steps: [
        {
          heading: t('Two patterns', 'Deux motifs', '2つの模様'),
          body: t(
            'Start again with equal temperatures. Each tile loses two shares to the frame. In a checkerboard of opposite temperatures each also loses two shares to each interior neighbour. The decay rates are two and six.',
            'Repartez de températures égales. Chaque carreau perd deux parts vers le cadre. Sur un damier de températures opposées, deux parts de plus partent vers chaque voisin intérieur. Les taux sont deux et six.',
            '全て同温なら各タイルは枠へ2単位ずつ失います。正負交互なら内部の各隣とも2単位分の差が生じ、減衰率はそれぞれ2と6です。',
          ),
        },
        {
          heading: t('Fine detail fades first', 'Les détails disparaissent d’abord', '細部が先に消える'),
          body: t(
            'Combine a uniform warmth and a checkerboard. Half a time unit later about 37% of the uniform part remains. The contrast is already down to 5%.',
            'Combinez une chaleur uniforme et un damier. Après une demi-unité de temps il reste environ 37 % de la partie uniforme. Le contraste tombe déjà à 5 %.',
            '一様な熱と市松模様を重ねます。0.5時間単位後、一様な成分は約37%残りますが、濃淡はもう5%です。',
          ),
          formula: 'u(t)=e^{-2t}u_0+e^{-6t}u_1',
          animated: true,
        },
        {
          heading: t('A larger plate', 'Une plaque plus grande', '大きな板へ'),
          body: t(
            'On a larger plate the patterns are products of sine waves that vanish on the frame. The native Dirichlet2Plan separates them, fades each at its own rate and puts them back together.',
            'Sur une grande plaque les motifs sont des produits de sinus nuls sur le cadre. Dirichlet2Plan les sépare, les atténue chacun à son rythme puis les recombine.',
            '大きな板では枠で0になる正弦波の積が模様です。Dirichlet2Plan はそれを分け、各々の速さで減衰させて重ね直します。',
          ),
          formula: 'u_{jk}(t)=u_{jk}(0)e^{-\\mu_{jk}t}',
          animated: true,
        },
      ],
    },
  ],
} satisfies Course

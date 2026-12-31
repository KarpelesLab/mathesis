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
            'For the upper left tile two neighbours are at zero. Its other neighbours are at 12 and 8. The average is 5. Below 5 the tile gains heat, above 5 it loses heat. We count one contribution from each side, so the total 20 is shared four ways.',
            'En haut à gauche, deux voisins sont à zéro. Les autres sont à 12 et 8. Leur moyenne vaut 5. En dessous de 5 ce carreau gagne de la chaleur, au-dessus il en perd. Chacun des quatre côtés contribue une fois. On divise donc le total de 20 par quatre.',
            '左上のタイルの隣は0が2つと12、8で平均5です。5未満なら温まり、5を超えると冷えます。各辺から一つずつ数えるので、合計の 20 を 4 で割ります。',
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
          note: t(
            'Call the four temperatures a, b, c, d in reading order. The top left sends out four shares of a and receives b and c. The cold frame contributes two zeros.',
            'Notons les températures a, b, c, d dans le sens de la lecture. La case en haut à gauche cède quatre parts de a et reçoit b et c. Le cadre froid apporte deux zéros.',
            '左上から横に順に温度を a、b、c、d とします。左上からは a が 4 方向に出て、b と c が入ります。冷たい枠の寄与は二つとも 0 です。',
          ),
          formula: '4a-b-c=1',
        },
        {
          heading: t('Write one row per tile', 'Une ligne par carreau', '1枚につき1行'),
          body: t(
            'Read left to right, then down. Each row puts 4 on its own tile and −1 on each adjacent interior tile. The diagonally opposite tile contributes zero. The board shows the first row. At the opposite corner d touches b and c but has no heater, so its row reads 4d − b − c = 0.',
            'Lisez de gauche à droite puis vers le bas. Chaque ligne place 4 sur son carreau, −1 sur ses voisins intérieurs et zéro sur le carreau opposé en diagonale. La figure montre la première ligne. Au coin opposé, d touche b et c mais n’a pas de chauffage. Sa ligne donne 4d − b − c = 0.',
            '左から右、上から下に読みます。各行は自身に4、隣り合う内部タイルに−1、対角のタイルに0を置きます。図には最初の行が出ています。対角の d は b、c に接し、熱源がないので、対応する式は 4d − b − c = 0 です。',
          ),
        },
        {
          heading: t('Solve them together', 'Résoudre ensemble', 'まとめて解く'),
          body: t(
            'Measure in twenty-fourths. The temperatures are 7, 2, 2 and 1. The first row gives 28−2−2 = 24. This tiny notebook system is the same balance that puremp’s native poisson2 solves on a rectangular grid.',
            'En vingt-quatrièmes les températures valent 7, 2, 2 et 1. La première ligne donne 28−2−2 = 24. Ce système du carnet illustre l’équilibre que poisson2 de puremp résout sur une grille rectangulaire.',
            '24分の1を単位にすると7、2、2、1。先頭行は28−2−2 = 24です。この小さな連立方程式は puremp の poisson2 が長方形格子で解く釣り合いです。',
          ),
          note: t(
            'The two neighbours of the heater match by symmetry. In the far corner four times 1/24 exactly balances 2/24 + 2/24.',
            'Les deux voisines du chauffage ont la même température par symétrie. Au coin opposé, quatre fois 1/24 équilibrent exactement 2/24 + 2/24.',
            '対称なので熱源の隣の 2 枚は同温です。対角の隅では 1/24 の 4 倍と 2/24 + 2/24 がつり合います。',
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
            'Switch off the heater. The same differences now tell us how fast each tile cools. If all four are at +1, each loses one unit of heat per second to each of two cold sides. In the checkerboard the neighbours of a +1 tile are at −1. Each of the other sides now costs two more units per second, giving 2 + 2 + 2 = 6. The cold tiles warm just as fast.',
            'Éteignons le chauffage. Les mêmes écarts donnent la vitesse du refroidissement. Si tout est à +1, chaque case perd une unité par seconde par côté touchant le cadre, soit deux. Dans le damier, les voisines de la case +1 sont à −1. Chacun des deux autres côtés coûte deux unités de plus par seconde. On obtient 2 + 2 + 2 = 6. Les cases froides se réchauffent aussi vite.',
            '加熱を止めると、同じ温度差から冷える速さが分かります。全部が +1 なら、枠に接する 2 辺から毎秒 1 ずつ、計 2 失います。市松模様では +1 の隣が −1 です。残る 2 辺からも毎秒それぞれ 2 失うので 2 + 2 + 2 = 6 です。冷たいタイルは同じ速さで温まります。',
          ),
        },
        {
          heading: t('Fine detail fades first', 'Les détails disparaissent d’abord', '細部が先に消える'),
          body: t(
            'Combine a uniform warmth and a checkerboard. Half a time unit later about 37% of the uniform part remains. The contrast is already down to 5%.',
            'Combinez une chaleur uniforme et un damier. Après une demi-unité de temps il reste environ 37 % de la partie uniforme. Le contraste tombe déjà à 5 %.',
            '一様な熱と市松模様を重ねます。0.5時間単位後、一様な成分は約37%残りますが、濃淡はもう5%です。',
          ),
          note: t(
            'The numbers 2 and 6 tell how fast each pattern shrinks. At time t = ½ the two multipliers are e⁻¹ and e⁻³. This is why the tiles soon look alike.',
            'Les nombres 2 et 6 donnent la vitesse de disparition de chaque motif. Au temps t = ½ les deux facteurs sont e⁻¹ et e⁻³. Voilà pourquoi les cases se ressemblent si vite.',
            '2 と 6 はそれぞれの模様が薄れる速さです。時刻 t = ½ では倍率が e⁻¹ と e⁻³ になります。すぐにタイルが同じように見えてくる理由です。',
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

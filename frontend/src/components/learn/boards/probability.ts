import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'probability',
  title: t('Probability', 'Probabilités', '確率'),
  subtitle: t(
    'Follow a ball through a row of pins. How do simple choices make a bell curve?',
    'Suivez une bille entre des clous. Comment des choix simples dessinent-ils une cloche ?',
    'ピンの間を落ちる玉。単純な分岐がどうして釣り鐘形を生むのでしょう。',
  ),
  lessons: [
    {
      id: 'paths',
      title: t('Count the paths', 'Compter les chemins', '道順を数える'),
      references: ['Power', 'RandomChoice'],
      expression: '{1/2,1/2^2,2/2^2}',
      steps: [
        {
          animated: true,
          heading: t('One fork', 'Une bifurcation', '最初の分岐'),
          body: t(
            'Drop a ball onto a pin. Imagine a perfect board where the ball has the same chance of leaving on either side. One of two equally likely paths goes right.',
            'Lâchez une bille sur un clou. Imaginons une planche parfaite où la bille a autant de chances de partir d’un côté que de l’autre. Un des deux chemins mène à droite.',
            'ピンの上に玉を落とします。左右どちらへも同じ確率で転がる理想の板を想像しましょう。二通りの道のうち右へ行くのは一通り。',
          ),
          formula: 'P(\\rightarrow)=\\tfrac12',
        },
        {
          animated: true,
          heading: t('A fresh choice', 'Un nouveau choix', 'もう一度分岐'),
          body: t(
            'Add a second row of pins. Wherever the ball arrives, the next bounce is again a fair choice. Each half splits into two quarters. There are four equally likely journeys.',
            'Ajoutez une seconde rangée. Quel que soit le premier choix, le suivant reste équilibré. Chaque moitié se partage en deux quarts. Il y a quatre trajets équiprobables.',
            'ピンをもう一段追加します。最初にどちらへ行っても、次の分岐はまた半々。半分を二つに分け、同じ確率の道が四通りできます。',
          ),
          formula: '\\tfrac12\\cdot\\tfrac12=\\tfrac14',
        },
        {
          animated: true,
          heading: t('Two ways to the middle', 'Deux accès au centre', '中央へは二通り'),
          body: t(
            'Left then right and right then left both reach the middle. The two outer cups have only one route each. Three possible destinations need not have the same chance.',
            'Gauche puis droite et droite puis gauche mènent au centre. Chaque bord n’a qu’un chemin. Les trois destinations n’ont donc pas la même probabilité.',
            '左から右、右から左。どちらも中央に着きます。両端へは一通りずつ。着地点は三つでも、確率は同じではありません。',
          ),
          formula: '\\tfrac14+\\tfrac14=\\tfrac12',
        },
      ],
    },
    {
      id: 'pascal',
      title: t('Pascal’s triangle', 'Le triangle de Pascal', 'パスカルの三角形'),
      references: ['Binomial', 'Factorial'],
      expression: '{Binomial[4,2],Binomial[6,3]}',
      steps: [
        {
          heading: t('Carry the counts down', 'Transmettre les nombres', '道の数を下へ渡す'),
          body: t(
            'Two bounces gave the counts 1, 2, 1. Let those cups become pins for the next row. Each pin can be reached from its two neighbours above, so add their route counts. At an edge the missing neighbour contributes zero.',
            'Deux rebonds donnaient les nombres 1, 2, 1. Remplaçons les cases par des clous. Chaque clou de la rangée suivante reçoit les chemins de ses deux voisins du dessus. Additionnons leurs nombres en comptant zéro pour le voisin absent au bord.',
            '2 回跳ねた後の道順は 1、2、1 通りでした。受け皿をピンに替えて続けます。次のピンに来る道は上の左右のピンから来るので、その道順の数を足します。端で隣がない側は 0 です。',
          ),
          formula: '1+2=3',
        },
        {
          heading: t('Choose the right turns', 'Choisir les virages à droite', '右に行く回を選ぶ'),
          body: t(
            'To finish in the middle after four bounces, choose two of the four moments to go right. There are six different pairs. The symbol below counts these choices.',
            'Pour arriver au centre en quatre rebonds, choisissez les deux moments où partir à droite. Il y a six paires. Le symbole ci-dessous les compte.',
            '4 回の分岐で中央に着くには、右へ行く 2 回を選びます。組み合わせは 6 通りです。下の記号はこの選び方の数です。',
          ),
          note: t(
            'There are four choices for the first marked bounce and three for the second. Marking bounces 1 and 3 gives the same path as marking 3 and 1. Divide the twelve pairs by two.',
            'On peut marquer un premier rebond de quatre façons, puis un deuxième de trois façons. Marquer 1 puis 3 ou 3 puis 1 donne le même chemin. Divisons donc les douze paires par deux.',
            '右へ進む回を一つ選ぶ方法は 4 通り、もう一つは 3 通り。1 回目と 3 回目を選ぶ順を逆にしても道は同じなので、12 を 2 で割ります。',
          ),
          formula: '\\binom42=\\frac{4\\cdot3}{2\\cdot1}=6',
        },
        {
          heading: t('From counts to chances', 'Des nombres aux chances', '道の数から確率へ'),
          body: t(
            'Let K count the right turns. After six fair, independent bounces, each of the 64 paths has the same chance. The middle cup needs three right turns. Its twenty paths give a probability of 20/64. Dividing the whole row by 64 makes its entries sum to one.',
            'Notons K le nombre de virages à droite. Après six rebonds indépendants et équilibrés, les 64 chemins sont équiprobables. La case centrale exige trois virages à droite. Ses vingt chemins donnent une probabilité de 20/64. La rangée divisée par 64 a pour somme un.',
            '右に進む回数を K とします。独立で公平な分岐が 6 回あれば、64 通りの道は等確率です。中央には右へ 3 回進む 20 通りが届くので、確率は 20/64。列全体を 64 で割ると合計は 1 になります。',
          ),
          formula: 'P(K=3)=\\frac{20}{2^6}=\\frac5{16}',
        },
      ],
    },
    {
      id: 'binomial',
      title: t('Why a bell appears', 'Pourquoi une cloche ?', '釣り鐘形の理由'),
      references: ['Binomial', 'Sqrt', 'Plot'],
      expression: 'Plot[Exp[-x^2/2]/Sqrt[2*Pi],{x,-4,4}]',
      steps: [
        {
          heading: t('Turn each count into a height', 'Transformer le nombre en hauteur', '数を高さに変える'),
          body: t(
            'Draw a bar for each cup in Pascal’s row. With n fair bounces, the height for k right turns is the number of matching paths divided by 2ⁿ. Only one path reaches either extreme. Many orders lead near the middle, so the bars rise there.',
            'Traçons une barre par case de la rangée de Pascal. Pour n rebonds équilibrés, la hauteur associée à k virages à droite est le nombre de chemins correspondants divisé par 2ⁿ. Un seul chemin atteint chaque extrémité. Au centre, les nombreux ordres possibles font monter les barres.',
            'パスカルの三角形の一列を棒にします。公平な分岐が n 回なら、右へ k 回進む棒の高さは該当する道の数を 2ⁿ で割った値です。両端はそれぞれ 1 通り。中央付近は順番の選び方が多いので高くなります。',
          ),
          formula: 'P(K=k)=\\binom nk2^{-n}',
        },
        {
          heading: t('Keep the spread in view', 'Garder la dispersion en vue', '広がりの尺度をそろえる'),
          body: t(
            'With more bounces the centre moves and the bars spread. To compare rows, slide the average number of right turns, n/2, to zero. Measure the remaining distance in units of one standard deviation, √n/2. The new coordinate z tells how many such units away a cup is.',
            'Avec plus de rebonds le centre se déplace et les barres s’étalent. Pour comparer les rangées, ramenons la moyenne n/2 à zéro. Mesurons les écarts en prenant pour unité l’écart type √n/2. La coordonnée z compte ces unités depuis le centre.',
            '分岐が増えると中心が動き、棒の分布が広がります。列を比べるため右へ進む回数の平均 n/2 を 0 に移し、標準偏差 √n/2 を 1 目盛りとします。新しい座標 z は中央からの目盛りの数です。',
          ),
          note: t(
            'A bounce contributes 0 or 1. Both are ½ away from their mean, so the squared distance is ¼. Independent bounces add their variances, giving n/4. Its square root is our unit.',
            'Un rebond donne 0 ou 1. Les deux sont à ½ de la moyenne, donc l’écart au carré vaut ¼. Les variances des rebonds indépendants s’ajoutent et donnent n/4. Sa racine carrée est notre unité.',
            '1 回の分岐は 0 か 1。どちらも平均から ½ 離れ、その二乗は ¼ です。独立なら分散を足して n/4 になり、その平方根が新しい単位です。',
          ),
          formula: 'z=\\frac{K-n/2}{\\sqrt{n}/2}',
        },
        {
          heading: t('Let the bars get thinner', 'Affiner les colonnes', '棒を細くしていく'),
          body: t(
            'Each extra right turn moves z by just 2/√n. Divide each bar’s probability by this width so its area stays equal to that probability. As n grows, the outline approaches a normal bell and areas under the curve estimate interval probabilities. This is the central limit theorem for our fair bounces.',
            'Un virage à droite de plus déplace z de 2/√n. Divisons chaque probabilité par cette largeur pour que l’aire de la barre reste égale à la probabilité. Quand n augmente, le profil tend vers une cloche normale. Ses aires estiment les probabilités sur des intervalles. C’est le théorème central limite appliqué aux rebonds.',
            '右に進む回数が一つ増えたときの z の差は 2/√n です。確率をこの幅で割って高さにすると棒の面積が確率になります。n が増えると輪郭は正規分布に近づき、曲線下の面積で区間の確率を見積もれます。この分岐での中心極限定理です。',
          ),
          formula: 'f(z)=\\frac{e^{-z^2/2}}{\\sqrt{2\\pi}}',
        },
      ],
    },
  ],
} satisfies Course

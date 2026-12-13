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
            'Write the number of routes on each pin. Every route to a new pin comes from one of the two pins just above. Add their counts. A missing neighbor contributes zero.',
            'Inscrivez le nombre de trajets sur chaque clou. Tout trajet vient de l’un des deux clous juste au-dessus. Additionnez leurs nombres. Un voisin absent compte pour zéro.',
            'それぞれのピンに、そこまでの道の数を書きます。一つ上の左右のピンのどちらかを通るので、二つの数を足します。隣がなければ 0 です。',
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
          formula: '\\binom42=\\frac{4\\cdot3}{2\\cdot1}=6',
        },
        {
          heading: t('From counts to chances', 'Des nombres aux chances', '道の数から確率へ'),
          body: t(
            'After six bounces there are 64 routes. Twenty finish in the middle. Divide the count in any cup by 64 to get its probability. The whole row now adds up to one.',
            'Après six rebonds, il y a 64 trajets, dont vingt au centre. Divisez le nombre de chaque case par 64 pour obtenir sa probabilité. La somme vaut alors un.',
            '6 回で道は 64 通り。そのうち中央に着くのは 20 通り。各箱の数を 64 で割れば確率になり、合計は 1 になります。',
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
            'Let each cup grow a column as tall as its probability. Only a single route reaches each extreme. Many different orders give a nearly even mix of left and right. That is why the center rises.',
            'Dressez une colonne proportionnelle à la probabilité de chaque case. Un seul trajet atteint chaque extrême. Beaucoup d’ordres équilibrent gauche et droite. Voilà pourquoi le centre monte.',
            '各箱の確率を棒の高さにします。端まで行く道は一つずつですが、左右が同じくらいになる順序はたくさんあります。だから中央が高くなります。',
          ),
          formula: 'P(K=k)=\\binom nk2^{-n}',
        },
        {
          heading: t('Keep the spread in view', 'Garder la dispersion en vue', '広がりの尺度をそろえる'),
          body: t(
            'K counts right turns. Its average is half the number of bounces n. Each independent bounce adds ¼ to the variance, a measure of squared spread. Divide the distance from the average by the square root of that variance.',
            'K compte les virages à droite. Sa moyenne vaut la moitié des n rebonds. Chaque rebond indépendant ajoute ¼ à la variance, qui mesure la dispersion au carré. Divisons l’écart à la moyenne par la racine de cette variance.',
            'K は右へ進んだ回数。平均は全 n 回の半分です。独立な分岐のたびに、ばらつきを二乗で測る分散が ¼ 増えます。中心からの差を分散の平方根で割り、横軸をそろえます。',
          ),
          formula: 'z=\\frac{K-n/2}{\\sqrt{n}/2}',
        },
        {
          heading: t('Let the bars get thinner', 'Affiner les colonnes', '棒を細くしていく'),
          body: t(
            'Give each bar an area equal to its probability. With more bounces the bars narrow and their outline approaches the normal bell curve. An area under this curve estimates the chance of falling in an interval. This is the central limit theorem for our fair bounces.',
            'Donnons à chaque colonne une aire égale à sa probabilité. Avec plus de rebonds, le profil se rapproche de la courbe normale. Une aire sous celle-ci estime la probabilité d’un intervalle. C’est ici le théorème central limite.',
            '棒の面積が確率になるようにします。分岐が増えると棒は細くなり、輪郭は正規分布の曲線に近づきます。曲線の下の面積がその区間に入る確率の近似です。この現象が中心極限定理の一例です。',
          ),
          formula: 'f(z)=\\frac{e^{-z^2/2}}{\\sqrt{2\\pi}}',
        },
      ],
    },
  ],
} satisfies Course

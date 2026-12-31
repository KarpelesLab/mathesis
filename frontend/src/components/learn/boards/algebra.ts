import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'algebra',
  title: t('Algebra', 'Algèbre', '代数'),
  subtitle: t(
    'Follow an unknown weight from a balance to a square with two possible answers.',
    'D’une masse inconnue à un carré qui donne deux réponses.',
    '天びんの未知の重さから、二つの答えをもつ正方形へ。',
  ),
  lessons: [
    {
      id: 'balance',
      title: t('What can a balance tell us?', 'Que dit la balance ?', '天びんから分かること'),
      references: ['Solve'],
      expression: 'Solve[2*x+3==11,x]',
      steps: [
        {
          heading: t('Give the mystery a name', 'Nommer l’inconnue', '未知の量に名前をつける'),
          body: t(
            'Two identical parcels and three brass weights balance eleven weights. Each weight is one unit. Write x on each parcel. The level beam is an equals sign you can see.',
            'Deux colis identiques et trois poids en laiton équilibrent onze poids. Chaque poids vaut une unité. Écrivons x sur chaque colis. La barre horizontale rend le signe égal visible.',
            '同じ荷物二つとおもり三つが、おもり十一個とつり合っています。おもりは一個が 1。荷物に x と書きましょう。水平な棒が等号を表します。',
          ),
          formula: '2x+3=11',
        },
        {
          heading: t('Take three from each pan', 'Retirer trois poids de chaque côté', '両側から三つずつ取る'),
          body: t(
            'The three loose weights hide what the parcels weigh together. Remove them. Removing the same amount on the other side keeps the beam level. Eight weights remain.',
            'Les trois poids cachent la masse totale des colis. Ôtez-les et retirez autant de l’autre côté pour garder l’équilibre. Il reste huit poids.',
            'ばらのおもり三つを取り除きます。反対側からも同じだけ取ると、つり合いは保たれます。残った八個が荷物二つ分です。',
          ),
          formula: '2x+3-3=11-3',
        },
        {
          heading: t('Share what is left', 'Partager le reste', '残りを等分する'),
          body: t(
            'Match each parcel with half of the eight weights. One parcel weighs four. Put that value back into the original balance to check it.',
            'Associez à chaque colis la moitié des huit poids. Un colis pèse quatre unités. Remettez cette valeur dans l’équation de départ pour vérifier.',
            '八個を半分ずつに分ければ、荷物一つはおもり四個分。元の式に戻して確かめましょう。',
          ),
          formula: 'x=4,\\qquad2\\cdot4+3=11',
        },
      ],
    },
    {
      id: 'square',
      title: t('Make a square from an equation', 'Transformer une équation en carré', '式から正方形を作る'),
      references: ['Power', 'Sqrt'],
      expression: '{4^2+6*4, (4+3)^2}',
      steps: [
        {
          heading: t('Let x be a length', 'Une longueur inconnue', '今度の x は長さ'),
          body: t(
            'Keep the rule of the balance. Both sides of an equation must describe the same amount. Now x is a length. A square of side x and a strip of width six along one edge cover 40 tiles together. The square covers x times x tiles, the strip six times x.',
            'Gardons la règle de la balance. Les deux membres de l’équation doivent donner la même quantité. Cette fois x est une longueur. Un carré de côté x et une bande de largeur six le long d’un côté couvrent ensemble 40 carreaux. Le carré en couvre x fois x et la bande six fois x.',
            '天びんのときと同じく、等式の両辺は同じ量です。今度は長さを x とします。1 辺が x の正方形と、辺に沿った幅 6 の帯を合わせるとタイル 40 枚分です。正方形は x × x 枚分、帯は 6 × x 枚分です。',
          ),
          formula: 'x^2+6x=40',
        },
        {
          heading: t('Wrap the strip around a corner', 'Faire tourner une demi-bande', '帯を半分にして回す'),
          body: t(
            'Cut the strip into two equal widths of three. Leave one half on the right and move the other to the top. We have almost built a larger square.',
            'Coupez la bande en deux largeurs de trois. Gardez une moitié à droite et posez l’autre au-dessus. On devine déjà un carré plus grand.',
            '帯を幅 3 ずつに切り、片方を右に残し、もう片方を上に移します。大きな正方形まであと少しです。',
          ),
          formula: '6x=3x+3x',
        },
        {
          heading: t('Pay for the missing corner', 'Compléter le coin', '足りない角を埋める'),
          body: t(
            'The gap measures three by three. Adding nine tiles brings the total to 49. The new side is seven, so the original length was four. This trick is called completing the square.',
            'Le trou mesure trois sur trois. Neuf carreaux en plus donnent 49. Le grand côté vaut sept, l’ancien quatre. C’est la mise sous forme canonique par complétion du carré.',
            '隙間は 3 × 3。9 枚足すと全体は 49 枚です。新しい一辺は 7 なので元の長さは 4。この方法を平方完成といいます。',
          ),
          note: t(
            'The new side is x + 3. To recover x, take the extra three off seven.',
            'Le nouveau côté mesure x + 3. Pour retrouver x, on retire à sept les trois unités ajoutées.',
            '新しい正方形の 1 辺は x + 3 です。7 から足した分の 3 を引くと x が分かります。',
          ),
          formula: '(x+3)^2=40+9=49',
        },
      ],
    },
    {
      id: 'quadratic',
      title: t('How can there be two roots?', 'Pourquoi deux solutions ?', 'なぜ解が二つあるの？'),
      references: ['Solve', 'Plot'],
      expression: 'Solve[x^2+6*x==40,x]',
      steps: [
        {
          heading: t('Release the length restriction', 'Au-delà des longueurs', '長さという制限を外す'),
          body: t(
            'Completing the square gave us (x + 3)² = 49. A physical side must be positive. An equation can also accept negative numbers. Both seven and negative seven square to 49. So x plus three can have either sign. The symbol ± keeps both choices in view.',
            'En complétant le carré, on a obtenu (x + 3)² = 49. Une longueur est positive. Une équation accepte aussi les nombres négatifs. Sept et moins sept ont pour carré 49. La quantité x plus trois peut donc avoir les deux signes. Le signe ± rappelle ces deux possibilités.',
            '平方完成で (x + 3)² = 49 となりました。図形の長さは正ですが、式には負の数も使えます。7 も −7 も二乗すると 49。つまり x に 3 を足した数はどちらの符号でもよいのです。± という記号で二つの可能性をまとめて書きます。',
          ),
          formula: 'x+3=\\pm7',
        },
        {
          heading: t('Measure from a new zero', 'Changer de point de départ', '基準を移す'),
          body: t(
            'On a number line, x plus three measures the signed distance from −3. Travel seven units right and land at 4. Travel seven left and land at −10. Both solve the equation.',
            'Sur la droite, x plus trois mesure l’écart signé depuis −3. Sept pas à droite mènent à 4. Sept à gauche mènent à −10. Les deux nombres conviennent.',
            '数直線で x + 3 は −3 からの向きつきの距離です。右へ 7 進めば 4、左へ 7 進めば −10。両方とも解です。',
          ),
          formula: 'x=-3\\pm7',
        },
        {
          heading: t('Lift each point by its square', 'Élever chaque point au carré', '距離の二乗を高さに'),
          body: t(
            'Give every point a height equal to its squared distance from −3. The heights draw a parabola. A horizontal line at 49 cuts it twice. Lower the line to zero and the two roots meet. Below zero no real number works.',
            'Donnons à chaque point pour hauteur le carré de sa distance à −3. Une parabole apparaît. À 49, l’horizontale la coupe deux fois. À zéro les solutions se rejoignent. Plus bas, aucune solution réelle.',
            '−3 からの距離の二乗を高さにすると放物線が現れます。高さ 49 では交点が二つ。高さを 0 に下げると二つは重なり、負の高さでは実数の解がありません。',
          ),
          formula: 'y=(x+3)^2',
        },
      ],
    },
  ],
} satisfies Course

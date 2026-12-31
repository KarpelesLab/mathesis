import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'continued',
  title: t('A ratio in four tile sizes', 'Un rapport en quatre tailles de carreaux', '4 種類の正方形で比を表す'),
  subtitle: t(
    'Tile a long rectangle, read off a continued fraction and choose a close match on a coarse ruler.',
    'Carrelez un rectangle, lisez une fraction continue et trouvez une mesure proche sur une règle peu graduée.',
    '長方形を正方形で埋めて連分数を読み取り、目盛りの粗い物差しで近い値を探します。',
  ),
  lessons: [
    {
      id: 'tiles',
      title: t('Pack the largest squares', 'Poser les plus grands carrés', '最大の正方形を並べる'),
      references: ['Numerator', 'Denominator', 'IntegerPart', 'FractionalPart'],
      expression: '{Numerator[86/38],Denominator[86/38],IntegerPart[43/19],FractionalPart[43/19]}',
      steps: [
        {
          heading: t('Keep the shape', 'Garder la forme', '形を保つ'),
          body: t(
            'A banner measures 86 by 38. Halve both lengths to get 43 by 19. The reduced fraction records width over height. The top number is the numerator and the bottom one the denominator.',
            'Une bannière mesure 86 sur 38. Divisons chaque longueur par deux. On obtient 43 sur 19. Dans la fraction réduite, la largeur est au numérateur et la hauteur au dénominateur.',
            '横 86、縦 38 の旗を半分に縮めると横 43、縦 19。横を縦で割った既約分数では、上の分子が横、下の分母が縦です。',
          ),
          formula: '\\frac{86}{38}=\\frac{43}{19}',
        },
        {
          heading: t('Two squares fit', 'Deux carrés tiennent', '正方形が二つ入る'),
          body: t(
            'Slide in two squares of side 19. They cover 38 units across. The strip at the end is five units wide, so the ratio has whole part two and fractional part five nineteenths.',
            'Glissons deux carrés de côté 19. Ils couvrent 38 en largeur. La bande restante mesure cinq. La partie entière vaut deux et la partie fractionnaire cinq dix-neuvièmes.',
            '一辺 19 の正方形を二つ入れると幅 38 を使い、幅 5 の帯が残ります。整数部分は 2、小数部分は 19 分の 5 です。',
          ),
          formula: '\\frac{43}{19}=2+\\frac5{19}',
        },
        {
          heading: t('Turn to the strip', 'Passer à la bande', '残りの帯を見る'),
          body: t(
            'The strip is tall and narrow. Measure its height in units of its width. Three squares of side five fit down the strip and leave four units of height.',
            'La bande est haute et étroite. Mesurons sa hauteur avec sa largeur. Trois carrés de côté cinq y entrent et il reste quatre en hauteur.',
            '細長い帯の幅を単位にして高さを測ります。一辺 5 の正方形が縦に三つ入り、高さ 4 が残ります。',
          ),
          formula: '19=3\\cdot5+4',
        },
      ],
    },
    {
      id: 'turns',
      title: t('Read the turns', 'Lire les changements de sens', '向きの変化を読む'),
      references: ['ContinuedFraction', 'FromContinuedFraction'],
      expression: '{ContinuedFraction[43/19],FromContinuedFraction[{2,3,1,4}]}',
      steps: [
        {
          heading: t('Finish the corner', 'Finir le coin', '隅を埋める'),
          body: t(
            'In the five by four corner, place one square of side four. Fill the last narrow gap with four unit squares. The counts in order are 2, 3, 1 and 4.',
            'Dans le coin de cinq sur quatre, posons un carré de côté quatre. Quatre carrés unités comblent le dernier espace. Dans l’ordre on en a posé 2, 3, 1 et 4.',
            '5 × 4 の隅に一辺 4 の正方形を一つ置き、最後の隙間を一辺 1 の正方形四つで埋めます。順に 2、3、1、4 個です。',
          ),
          formula: '5=1\\cdot4+1',
        },
        {
          heading: t('Why a reciprocal?', 'Pourquoi un inverse ?', '逆数が現れる理由'),
          body: t(
            'The little strip took up 5/19 of one big square. To count squares inside it we switched to 19/5. Every change of direction swaps top and bottom like this.',
            'La bande occupait 5/19 d’un grand carré. Pour y compter les petits, on est passé à 19/5. Chaque changement de direction échange ainsi le haut et le bas.',
            '帯は大きな正方形の 5/19。帯の中の正方形を数えるときには 19/5 を使いました。向きを変えるたびに分子と分母が入れ替わります。',
          ),
          formula: '\\frac5{19}=\\frac1{3+4/5}',
        },
        {
          heading: t('Walk back out', 'Remonter le chemin', '逆にたどる'),
          body: t(
            'Start with four. Take the reciprocal and add one. Take that reciprocal and add three. Repeat with two. This nested expression is a continued fraction. Each count restores one layer of the rectangle.',
            'Partons de quatre. Prenons son inverse et ajoutons un. Inversions et additions se poursuivent avec trois puis deux. Cette expression emboîtée est une fraction continue. Chaque nombre restitue une couche du rectangle.',
            '4 から始め、逆数にして 1 を足します。その逆数に 3 を足し、最後は逆数に 2 を足します。これが連分数です。数を一つ戻すたび長方形の一層が戻ります。',
          ),
          formula: '\\frac{43}{19}=2+\\cfrac1{3+\\cfrac1{1+\\cfrac14}}',
        },
      ],
    },
    {
      id: 'ruler',
      title: t('A simpler substitute', 'Une mesure plus simple', '簡単な分数で近似する'),
      references: ['Rationalize', 'FromContinuedFraction', 'Abs'],
      expression: '{FromContinuedFraction[{2,3}],Rationalize[43/19,3],Rationalize[43/19,4],Abs[43/19-9/4]}',
      steps: [
        {
          heading: t('Stop after two counts', 'S’arrêter après deux nombres', '二つで止める'),
          body: t(
            'Suppose a ruler offers only halves and thirds. Stop the continued fraction after 2 and 3. Seven thirds overshoots the target by four fifty-sevenths.',
            'La règle ne propose que demis et tiers. Arrêtons la fraction continue après 2 et 3. Sept tiers dépassent la cible de quatre cinquante-septièmes.',
            '物差しに 2 等分と 3 等分の目盛りしかないとします。2 と 3 で連分数を止めると 7/3。目標を 4/57 超えます。',
          ),
          formula: '\\frac73-\\frac{43}{19}=\\frac4{57}',
        },
        {
          heading: t('Allow quarters', 'Autoriser les quarts', '4 等分も使う'),
          body: t(
            'Keep one more count. Three plus one is four. Two and a quarter now falls just short. The error is a single part in 76.',
            'Gardons un nombre de plus. Trois plus un font quatre. Deux et un quart tombe juste en dessous. L’écart n’est plus que de un sur 76.',
            'もう一つ残すと 3 足す 1 は 4。2 と 1/4 は目標に少し届きませんが、差はわずか 1/76 です。',
          ),
          formula: '\\frac{43}{19}-\\frac94=\\frac1{76}',
        },
        {
          heading: t('Compare every allowed mark', 'Comparer toutes les graduations', '使える目盛りを全部比べる'),
          body: t(
            'Between two and two and a half, the distinct marks with denominator up to four are 2, 9/4, 7/3 and 5/2. The closest is 9/4. Rationalize sets a ceiling on the denominator and finds the best fit.',
            'Entre deux et deux et demi, les graduations de dénominateur au plus quatre sont 2, 9/4, 7/3 et 5/2. La plus proche est 9/4. Rationalize cherche le meilleur choix sous cette limite.',
            '2 から 2.5 の間で分母が 4 以下の目盛りは 2、9/4、7/3、5/2。最も近いのは 9/4 です。Rationalize は分母の上限を決めて最も近い値を求めます。',
          ),
          formula: '\\frac94<\\frac{43}{19}<\\frac73',
        },
      ],
    },
  ],
} satisfies Course

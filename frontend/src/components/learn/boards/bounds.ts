import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'bounds',
  title: t('How sure can a measurement be?', 'Peut-on garantir une mesure ?', '測定値はどこまで確か？'),
  subtitle: t(
    'Turn a rough length into a guaranteed range, then see how the same calculation can give tighter bounds.',
    'Encadrez une longueur approximative, puis voyez comment une autre écriture du calcul resserre les bornes.',
    '長さの概算から確実な範囲を作り、式の書き方で範囲が狭まる理由を見ます。',
  ),
  lessons: [
    {
      id: 'measure',
      title: t('Between two marks', 'Entre deux repères', '二つの目盛りの間'),
      references: ['IntervalBall', 'BallInterval', 'BallBounds'],
      expression: '{IntervalBall[{1,3}],BallInterval[2,1],BallBounds[x+y,{x,2,1},{y,2,1}]}',
      steps: [
        {
          heading: t('A board cut to order', 'Une planche à découper', '板を切り出す'),
          body: t(
            'We need a board for a garden bed. It can be anywhere from one to three metres long. The shaded interval keeps every permitted length, including both ends. It makes no claim about which length is most likely.',
            'Pour un potager, il faut une planche de un à trois mètres. L’intervalle coloré contient toutes les longueurs permises, extrémités comprises. Il ne dit rien sur la probabilité de chaque longueur.',
            '花壇に使う板を 1 メートル以上 3 メートル以下で切り出します。色の付いた区間は両端を含めて許される長さすべてです。どの長さが出やすいかについては何も述べていません。',
          ),
          formula: 'x\\in[1,3]',
          animated: true,
        },
        {
          heading: t('Mark the centre instead', 'Marquer le centre', '中心を印にする'),
          body: t(
            'The midpoint is two. Reach one metre to either side and we cover exactly the same lengths. A centre and a radius describe a closed ball. On a line that ball is an interval.',
            'Le milieu est deux. Un mètre de chaque côté suffit pour retrouver les mêmes longueurs. Un centre et un rayon décrivent une boule fermée. Sur une droite, cette boule est un intervalle.',
            '中心は 2 です。左右に 1 メートルずつ広げると同じ範囲になります。中心からの距離が半径以下の点の集まりを閉球と呼びます。直線上の閉球は区間です。',
          ),
          formula: '\\lvert x-2\\rvert\\le1\\quad\\Longleftrightarrow\\quad x\\in[1,3]',
        },
        {
          heading: t('Join two boards end to end', 'Mettre deux planches bout à bout', '板を 2 枚つなぐ'),
          body: t(
            'Pick another board with the same limits. Two short boards reach two metres and two long ones reach six. The centres add and the radii add. The new ball has centre four and radius two.',
            'Prenons une deuxième planche soumise aux mêmes limites. Deux courtes donnent deux mètres et deux longues, six. Les centres s’ajoutent, les rayons aussi. La nouvelle boule a pour centre quatre et pour rayon deux.',
            '同じ条件でもう 1 枚。最短同士なら合計 2 メートル、最長同士なら 6 メートルです。中心同士、半径同士を足し、中心 4、半径 2 の閉球になります。',
          ),
          formula: '[1,3]+[1,3]=[2,6]',
        },
      ],
    },
    {
      id: 'products',
      title: t('How much soil to cover?', 'Quelle surface couvrir ?', '覆う面積は？'),
      references: ['IntervalBounds', 'BallBounds'],
      expression: '{IntervalBounds[x*y,{x,1,3},{y,1,3}],BallBounds[x*y,{x,2,1},{y,2,1}]}',
      steps: [
        {
          heading: t('Two sides of a garden', 'Deux côtés du potager', '花壇の二辺'),
          body: t(
            'Set one board along each side of a right angle. Opposite sides will match. Both lengths can still vary independently from one to three metres. Every possible far corner of the garden lies in the marked square.',
            'Plaçons deux planches à angle droit. Les côtés opposés auront les mêmes longueurs. Chaque planche peut mesurer de un à trois mètres, indépendamment de l’autre. Le coin opposé du potager se trouve donc dans le carré indiqué.',
            '2 枚を直角に置き、向かい側にも同じ長さの板を置きます。縦と横はそれぞれ独立に 1〜3 メートルの間を動けます。向かいの角は印を付けた正方形の中にあります。',
          ),
          formula: 'A=xy,\\qquad x,y\\in[1,3]',
          animated: true,
        },
        {
          heading: t('Check the corners', 'Vérifier les sommets', '四隅を調べる'),
          body: t(
            'For a fixed width, the area changes linearly with height. Its extremes occur at the two ends. Apply the same argument to the width. Only four corner products need checking, a rule that even works for signed intervals.',
            'À largeur fixée, l’aire varie linéairement avec la hauteur. Les extrêmes se trouvent aux deux bouts. Même raisonnement pour la largeur. Il suffit de vérifier quatre produits, une règle valable même pour des intervalles négatifs.',
            '幅を固定すると面積は高さに比例し、最大と最小は両端にあります。幅についても同じです。四隅の積だけ調べれば十分で、負の数を含む区間にもこの方法が使えます。',
          ),
          formula: '1\\cdot1=1,\\ \\ 1\\cdot3=3,\\ \\ 3\\cdot1=3,\\ \\ 3\\cdot3=9',
        },
        {
          heading: t('The middle can shift', 'Le milieu se déplace', '中心がずれる'),
          body: t(
            'The areas run from one to nine square metres. Their midpoint is five. A two-by-two garden has area four. Multiplying the centre lengths alone misses the new midpoint. Convert the full result to a ball to get its actual centre and radius.',
            'Les aires vont de un à neuf mètres carrés. Leur milieu est cinq. Or deux mètres sur deux donnent quatre. Le produit des centres manque le nouveau milieu. Convertissons l’intervalle entier en boule pour obtenir le centre et le rayon.',
            '面積は 1〜9 平方メートルで、中心は 5 です。ところが辺の中心同士を掛けると 2 × 2 で 4。面積の区間全体を閉球に変換すれば、本当の中心と半径が分かります。',
          ),
          formula: '[1,3]\\cdot[1,3]=[1,9]=5\\pm4',
        },
      ],
    },
    {
      id: 'dependency',
      title: t('When the sides are linked', 'Quand les côtés sont liés', '二辺が連動するとき'),
      references: ['IntervalBounds'],
      expression: '{IntervalBounds[x-x,{x,1,3}],IntervalBounds[x*(4-x),{x,1,3}],IntervalBounds[4-(x-2)^2,{x,1,3}]}',
      steps: [
        {
          heading: t('One board measured twice', 'La même planche deux fois', '同じ板を 2 回測る'),
          body: t(
            'A length minus itself is zero. But subtracting the interval from itself lets the two copies vary separately. It allows three minus one and one minus three. The answer still contains zero, yet it is wider than necessary. This is the dependency problem.',
            'Une longueur moins elle-même donne zéro. Mais soustraire l’intervalle de lui-même laisse varier les deux copies séparément. Trois moins un et un moins trois deviennent possibles. Le résultat contient zéro, mais il est trop large. C’est le problème de dépendance.',
            '長さから同じ長さを引けば 0。ところが区間同士で引くと、二つを別々に動かせるので 3 − 1 や 1 − 3 も含まれます。結果に 0 は含まれますが、必要以上に広くなります。これが依存性の問題です。',
          ),
          formula: '[1,3]-[1,3]=[-2,2]',
        },
        {
          heading: t('Only eight metres of edging', 'Huit mètres de bordure', '縁取りは 8 メートルだけ'),
          body: t(
            'Use exactly eight metres around the garden. The width and height must add to four. As the width grows, the height shrinks. Only the diagonal remains possible. A direct interval product still sees the entire square.',
            'Le tour du potager doit mesurer exactement huit mètres. Largeur et hauteur ont donc pour somme quatre. L’une grandit quand l’autre diminue. Il reste seulement la diagonale. Le produit direct des intervalles considère encore tout le carré.',
            '花壇の周りをちょうど 8 メートルにします。幅と高さの和が 4 なので、幅が伸びれば高さが縮みます。可能なのは対角線上だけですが、区間をそのまま掛けると正方形全体を使ってしまいます。',
          ),
          formula: 'y=4-x,\\qquad A=x(4-x)',
          animated: true,
        },
        {
          heading: t('Measure departure from a square', 'Mesurer l’écart au carré', '正方形からのずれを測る'),
          body: t(
            'Rewrite the area so the uncertain width appears just once. Its distance from two is at most one. Squaring that distance loses between zero and one square metre from the best area, four. Both bounds are reached. The square wins.',
            'Réécrivons l’aire pour que la largeur incertaine n’apparaisse qu’une fois. Sa distance à deux vaut au plus un. Le carré de cette distance enlève de zéro à un mètre carré à l’aire optimale de quatre. Les deux bornes sont atteintes. Le carré l’emporte.',
            '不確かな幅が一度しか現れない式に直します。2 からの距離は大きくても 1。その二乗を最大面積 4 から引くと、減る量は 0〜1 平方メートルです。両端とも実現でき、正方形が最大です。',
          ),
          formula: 'A=4-(x-2)^2\\ \\in\\ [3,4]',
        },
      ],
    },
  ],
} satisfies Course

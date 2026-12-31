import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'gradients',
  title: t('Find the shape that fits', 'Trouver le rectangle qui convient', '条件に合う長方形を探す'),
  subtitle: t(
    'Size a garden with two measurements. Follow a small change forward, trace an error backward and find the best compromise when space runs out.',
    'Dimensionnez un jardin à partir de deux mesures. Suivez une variation, remontez une erreur et trouvez le meilleur compromis quand la place manque.',
    '二つの測定値から庭の形を決めます。小さな変化を順に伝え、誤差を逆向きにたどり、場所の制約に合わせます。',
  ),
  lessons: [
    {
      id: 'forward',
      title: t(
        'What changes when a side moves?',
        'Que change le déplacement d’un côté ?',
        '辺を動かすとどうなる？',
      ),
      references: ['D'],
      expression: 'D[{x+y-5,x*y-6},{{x,y}}]',
      steps: [
        {
          heading: t('Ten metres of fence', 'Dix mètres de clôture', '10 メートルの柵'),
          body: t(
            'A rectangular garden should enclose six square metres with ten metres of fence. Try four metres wide and one deep. Twice the width plus twice the depth uses every metre of fence, yet the area is two squares short. Compare half the perimeter to five and the area to six. Each difference from its target is a residual.',
            'On veut six mètres carrés de jardin avec dix mètres de clôture. Essayons quatre mètres de large sur un de profondeur. Deux largeurs et deux profondeurs utilisent toute la clôture. Il manque pourtant deux carrés. Comparons le demi-périmètre à cinq et l’aire à six. Chaque différence avec sa cible est un résidu.',
            '10 m の柵を使って面積 6 m² の長方形の庭を作ります。幅 4 m、奥行き 1 m なら、幅と奥行きが 2 本ずつで柵を使い切ります。でも面積は 2 m² 足りません。周長の半分を 5 と、面積を 6 と比べます。それぞれの目標との差を残差と呼びます。',
          ),
          formula: 'r=(x+y-5,\\ xy-6)=(0,-2)',
        },
        {
          heading: t('Add a thin strip', 'Ajouter une bande étroite', '細い帯を足す'),
          body: t(
            'Slide the right edge out by a tenth of a metre. You add a strip of area 0.1. Move the top edge instead and you add 0.4. The same small move has four times the effect. Dividing each area change by the distance moved gives the partial derivatives.',
            'Décalons le bord droit d’un dixième de mètre. La bande ajoutée a une aire de 0,1. Si l’on déplace plutôt le bord supérieur, on ajoute 0,4. Le même déplacement a quatre fois plus d’effet. En divisant la variation d’aire par le déplacement on obtient les dérivées partielles.',
            '右の辺を 0.1 m 動かすと幅の狭い帯が加わり、面積は 0.1 増えます。上の辺だけなら 0.4 増えます。同じ移動で効果は 4 倍。面積の増加分を動かした距離で割った値がそれぞれの偏微分です。',
          ),
          formula: '\\frac{\\partial(xy)}{\\partial x}=y=1,\\quad\\frac{\\partial(xy)}{\\partial y}=x=4',
        },
        {
          heading: t('One column per move', 'Une colonne par mouvement', '動かす辺ごとに 1 列'),
          body: t(
            'Both moves also change half the perimeter at rate one. Put the rates for a width change into the first column and those for depth into the second. This table is the Jacobian. Forward automatic differentiation builds it by following one input change at a time through the calculation.',
            'Dans les deux cas le demi-périmètre varie au taux un. Rangeons les taux pour la largeur dans la première colonne, ceux pour la profondeur dans la seconde. C’est la matrice jacobienne. La différentiation automatique en mode direct propage une variation d’entrée à la fois dans les calculs.',
            'どちらの移動でも周長の半分の変化率は 1。幅を動かした結果を第 1 列に、奥行きを動かした結果を第 2 列に並べます。これがヤコビ行列です。自動微分の順モードでは入力を一つずつ変えた影響を計算の順に伝えます。',
          ),
          formula: 'J=\\begin{pmatrix}1&1\\\\y&x\\end{pmatrix}',
        },
      ],
    },
    {
      id: 'newton',
      title: t('Make both residuals vanish', 'Annuler les deux résidus', '両方の残差を消す'),
      references: ['Dot', 'Inverse'],
      expression: '{Dot[Inverse[{{1,1},{1,4}}],{{0},{2}}],(10/3)*(5/3)-6,3*2-6}',
      steps: [
        {
          heading: t('Trade width for depth', 'Échanger de la largeur contre de la profondeur', '幅を奥行きに回す'),
          body: t(
            'Keep the fence length fixed. Shift a length d from width to depth. The two strips suggest a net gain of 4d minus d. To make up two squares, try d = ⅔. Solving this local linear estimate for a correction is a Newton step.',
            'Gardons la longueur de clôture. Retirons une longueur d à la largeur et ajoutons-la à la profondeur. Les bandes suggèrent un gain de 4d moins d. Pour gagner deux carrés, essayons d = ⅔. Résoudre cette estimation linéaire locale pour trouver la correction donne un pas de Newton.',
            '柵の長さを固定し、幅を d 減らして奥行きを d 増やします。帯の面積からは 4d から d を引いた分だけ増えそうです。2 増やすため d = ⅔ とします。このような局所的な一次近似から修正量を求めるのがニュートン法の 1 歩です。',
          ),
          formula: 'J\\binom{-d}{d}=\\binom{0}{3d}=\\binom02',
        },
        {
          heading: t('A corner that disappears', 'Un coin compté en trop', '余分に数えた角'),
          body: t(
            'The new upper strip is shorter than four. A corner of area d² never materialises. With d = ⅔ the remaining shortage is 4/9. Recompute the Jacobian for this narrower garden and use it to make another, smaller correction.',
            'La bande du haut mesure désormais moins de quatre. Le coin d’aire d² n’existe pas. Pour d = ⅔, il manque encore 4/9. Recalculons la jacobienne du jardin rétréci pour faire une correction plus petite.',
            '上に足す帯の長さはもう 4 もありません。角の面積 d² は余分でした。d = ⅔ ならまだ 4/9 足りません。この狭くなった庭でヤコビ行列を計算し直し、もう少しだけ修正します。',
          ),
          formula: '(4-d)(1+d)=4+3d-d^2',
        },
        {
          heading: t('Check the actual garden', 'Vérifier le jardin obtenu', '実際の庭で確かめる'),
          body: t(
            'The successive rectangles approach three by two. Check both measurements directly. The side sum is five and the area is six. Swapping the sides gives a second solution. A local root finder can reach different answers from different starting shapes.',
            'Les rectangles successifs approchent trois sur deux. Vérifions les deux mesures. La somme des côtés vaut cinq et l’aire vaut six. Permuter les côtés donne une autre solution. Un solveur local peut aboutir à des réponses différentes selon le rectangle initial.',
            '長方形はしだいに 3 × 2 に近づきます。確かめてみましょう。辺の和は 5 で面積は 6。辺を入れ替えたもう一つの解もあります。局所的な求根法では出発点によって行き着く解が変わります。',
          ),
          formula: 'r(3,2)=r(2,3)=(0,0)',
        },
      ],
    },
    {
      id: 'backward',
      title: t(
        'When an exact fit is impossible',
        'Quand l’ajustement exact est impossible',
        'ぴったり合わせられないとき',
      ),
      references: ['Dot', 'Transpose'],
      expression: '{Dot[Transpose[{{1,1},{1,4}}],{{0},{-2}}],(7/2)*(3/2)-6}',
      steps: [
        {
          heading: t('A score for the mismatch', 'Une note pour l’écart', 'ずれを数値にする'),
          body: t(
            'Return to the first garden. A wide gate will soon limit our choices. To compare near misses, measure length in metres and area in square metres. Square each numerical residual, add and halve. The score is two. Changing units or weights can change which compromise wins.',
            'Revenons au premier jardin. Un grand portail va limiter les possibilités. Pour comparer les essais, exprimons les longueurs en mètres et les aires en mètres carrés. Élevons les résidus numériques au carré, additionnons et divisons par deux. Le score vaut deux. Un changement d’unités ou de poids peut changer le compromis.',
            '初めの庭に戻ります。大きな門が必要になり、選べる形が減ります。長さを m、面積を m² で表し、残差の数値をそれぞれ二乗して足し、2 で割った値を比べます。今の値は 2。単位や重みで最良の妥協点が変わる場合があります。',
          ),
          formula: 'L=\\tfrac12(r_1^2+r_2^2)',
        },
        {
          heading: t('Run the calculation backward', 'Remonter le calcul', '計算を逆にたどる'),
          body: t(
            'The score changes at rates zero and −2 with respect to the two residuals. Send these numbers backward through the Jacobian. The resulting rates for width and depth are −2 and −8. This pair is the gradient. Reverse automatic differentiation follows the same chain rule back from one score to many inputs.',
            'Le score varie aux taux zéro et −2 par rapport aux résidus. Renvoyons ces nombres à travers la jacobienne. On obtient −2 pour la largeur et −8 pour la profondeur. Ce couple est le gradient. La différentiation automatique en mode inverse remonte ainsi d’un score vers plusieurs entrées par la règle de la chaîne.',
            '二つの残差に対する評価値の変化率は 0 と −2。これをヤコビ行列で逆に伝えると幅について −2、奥行きについて −8 になります。この組が勾配です。逆モード自動微分は同じ連鎖律で一つの評価値から多くの入力へさかのぼります。',
          ),
          formula: '\\nabla L=J^{\\mathsf T}r=(-2,-8)',
        },
        {
          heading: t('A gate sets the limit', 'Le portail fixe la limite', '門が決める限界'),
          body: t(
            'The gate requires width at least 3.5. Keep using all ten metres of fence. Each extra bit of width now costs more area than it adds because depth is smaller than width. The best feasible garden is 3.5 by 1.5. Its area is 5.25. A nonzero gradient can remain at a constrained minimum.',
            'Le portail impose au moins 3,5 de largeur. Utilisons toujours les dix mètres de clôture. La profondeur étant inférieure à la largeur, tout élargissement fait perdre de l’aire. Le meilleur jardin admissible mesure 3,5 sur 1,5, d’aire 5,25. Le gradient peut rester non nul au minimum sous contrainte.',
            '門のため幅は 3.5 以上、柵は 10 m 全部使います。奥行きの方が短いので、幅を増やすと面積は減ります。最良は 3.5 × 1.5、面積は 5.25 です。制約付きの最小点では勾配が 0 にならないことがあります。',
          ),
          formula: 'x\\ge 3.5,\\quad y=5-x,\\quad r_2=-0.75',
        },
      ],
    },
  ],
} satisfies Course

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
          note: t(
            'Use x for width and y for depth. With x = 4 and y = 1, the first entry is 4 + 1 − 5 = 0. The second is 4 × 1 − 6 = −2.',
            'Notons x la largeur et y la profondeur. Avec x = 4 et y = 1, la première composante vaut 4 + 1 − 5 = 0. La seconde vaut 4 × 1 − 6 = −2.',
            '幅を x、奥行きを y と書きます。x = 4、y = 1 なら、最初の値は 4 + 1 − 5 = 0、次の値は 4 × 1 − 6 = −2 です。',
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
          note: t(
            'The curled ∂ reminds us to move just one edge while keeping the other fixed. For a width change we get 0.1/0.1 = 1, for a depth change 0.4/0.1 = 4.',
            'Le symbole ∂ rappelle qu’on déplace un seul bord en maintenant l’autre fixe. On trouve 0,1/0,1 = 1 pour la largeur et 0,4/0,1 = 4 pour la profondeur.',
            '記号 ∂ は、もう一方を固定して一つだけ変えるという目印です。幅を変えると 0.1/0.1 = 1、奥行きを変えると 0.4/0.1 = 4 です。',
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
            'At four metres by one, we use all ten metres of fence but need two more square metres of area. The Jacobian tells us that trading d metres of width for depth gains roughly 4d − d. Set this estimate equal to two and try d = ⅔. This local correction is a Newton step.',
            'Avec quatre mètres sur un, les dix mètres de clôture sont utilisés mais il manque deux mètres carrés. D’après le jacobien, céder d mètres de largeur pour la profondeur fait gagner environ 4d − d. Égalons ce gain à deux et essayons d = ⅔. Cette correction locale est un pas de Newton.',
            '4 m × 1 m なら柵 10 m を使い切っても面積が 2 m² 足りません。ヤコビ行列によると幅を d m 減らして奥行きを同じだけ増やせば、約 4d − d 増えます。これを 2 と置いて d = ⅔ を試します。この局所的な修正がニュートン法の 1 歩です。',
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
          note: t(
            'The new sides are 10/3 and 5/3. Now an exchange of d gains about (10/3 − 5/3)d. Dividing the remaining 4/9 by 5/3 suggests a second move of 4/15 metre.',
            'Les côtés mesurent maintenant 10/3 et 5/3. Un échange de d rapporte environ (10/3 − 5/3)d. Diviser les 4/9 restants par 5/3 suggère un deuxième pas de 4/15 de mètre.',
            '新しい辺は 10/3 と 5/3 です。今度の交換で増える面積は約 (10/3 − 5/3)d。残りの 4/9 を 5/3 で割ると、次に動かす長さは 4/15 m です。',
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
            'Both exact gardens, 3 by 2 and 2 by 3, are too narrow for a 3.5 m gate. How can we compare near misses? Start at 4 by 1. The half-perimeter error is 0 metres and the area error is −2 square metres. Square the numerical errors, add and halve. The score is two.',
            'Les jardins exacts de 3 sur 2 et de 2 sur 3 sont trop étroits pour un portail de 3,5 m. Comment comparer les approximations ? Partons de 4 sur 1. L’erreur de demi-périmètre vaut 0 mètre et celle de surface −2 mètres carrés. Élevons ces nombres au carré, additionnons et divisons par deux. Le score vaut deux.',
            'ぴったり合う 3 × 2 と 2 × 3 の庭は幅 3.5 m の門には狭すぎます。近い案をどう比べましょう。4 × 1 なら半周の誤差は 0 m、面積の誤差は −2 m²。数値を二乗して足し、半分にするとスコアは 2 です。',
          ),
          note: t(
            'The score uses metres and square metres as chosen scales. Changing units or assigning a larger penalty to one error can change the preferred compromise.',
            'On utilise ici le mètre et le mètre carré comme échelles. Changer d’unité ou donner plus de poids à une erreur peut modifier le meilleur compromis.',
            'ここではメートルと平方メートルを基準にしました。単位を変えたり一方の誤差を重く扱ったりすると、最善の妥協点が変わることがあります。',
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
          note: t(
            'The slope of ½r₂² is the area error itself, −2. A metre of extra width changes area at rate 1 and extra depth at rate 4. Multiply each by −2 to obtain the two components.',
            'La pente de ½r₂² est l’erreur de surface elle-même, soit −2. La surface varie au taux 1 pour la largeur et au taux 4 pour la profondeur. Multiplions chacun par −2 pour obtenir les deux composantes.',
            '½r₂² の傾きは面積の誤差そのものの −2。幅に対する面積の変化率は 1、奥行きに対しては 4 です。それぞれに −2 を掛けると二つの成分が得られます。',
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

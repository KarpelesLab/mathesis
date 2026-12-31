import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'catenary',
  title: t('The shape of a hanging chain', 'La forme d’une chaîne suspendue', '鎖を吊るすとできる形'),
  subtitle: t(
    'Watch gravity turn a straight line into a catenary. Read the length of the chain from its slope.',
    'Voyez la pesanteur former une chaînette. Lisez la longueur de la chaîne sur sa pente.',
    '重力で直線が懸垂線に変わります。傾きから鎖の長さを読み取りましょう。',
  ),
  lessons: [
    {
      id: 'sag',
      title: t('Let the middle drop', 'Laisser descendre le milieu', '中央をたるませる'),
      references: ['Cosh', 'Exp'],
      expression: '{Cosh[1],(Exp[1]+Exp[-1])/2}',
      steps: [
        {
          heading: t('Stretch a chain', 'Tendre la chaîne', '鎖を張る'),
          body: t(
            'Two hooks hold a uniform chain. With almost no slack it looks straight. Feed in more links and the hooks stay put while the middle sinks.',
            'Deux crochets portent une chaîne uniforme. Presque tendue, elle paraît droite. Ajoutez des maillons, le milieu descend sans déplacer les crochets.',
            '均一な鎖を2本のフックに掛けます。張るとほぼ直線です。鎖を足すと、両端は動かず中央が下がります。',
          ),
        },
        {
          heading: t('More weight to carry', 'Un poids croissant', '支える重さが増える'),
          body: t(
            'Cut the chain in your imagination at its lowest point. Follow the right half upwards. Each link has to carry the weight of all the links between it and the middle. Near the middle there is little weight to support. Near a hook there is much more. That is why we expect the chain to get steeper as we move outwards.',
            'Coupez mentalement au point le plus bas. Remontez le côté droit. Chaque maillon porte le poids de tous les maillons entre lui et le milieu. Près du milieu, le poids à soutenir est faible. Près du crochet, il est bien plus grand. On s’attend donc à ce que la pente augmente en s’éloignant du milieu.',
            '最低点で鎖を切ったと考え、右側を上へ追います。各輪は中央からそこまでの輪の重さを支えます。中央付近で支える重さはわずかですが、フックに近づくほど重くなります。外に行くほど傾きが大きくなると予想できます。',
          ),
        },
        {
          heading: t('Two mirror curves', 'Deux courbes en miroir', '対称な2本の曲線'),
          body: t(
            'We need a flat middle and two equally steep sides. Try the rising curve eˣ and its mirror e⁻ˣ. At each x the chain lies halfway between the two dashed curves. Their average is the hyperbolic cosine, written cosh. Next we can check whether its slope really carries the right weight.',
            'Il faut un milieu horizontal et deux côtés de même pente en valeur absolue. Prenons la courbe croissante eˣ et son reflet e⁻ˣ. Pour chaque x, la chaîne passe à mi-hauteur entre les pointillés. Cette moyenne est le cosinus hyperbolique, noté cosh. Vérifions si sa pente correspond bien au poids à soutenir.',
            '中央で水平になり、左右で同じだけ傾く曲線が必要です。増加する eˣ とその鏡像 e⁻ˣ を考えます。どの x でも鎖の高さは 2 本の破線の中間です。この平均を双曲線余弦 cosh といいます。傾きが支える重さに合うかを次に確かめます。',
          ),
          formula: 'y=\\cosh x=\\frac{e^x+e^{-x}}2',
        },
      ],
    },
    {
      id: 'slope',
      title: t('Measure with a tangent', 'Mesurer avec une tangente', '接線で測る'),
      references: ['Sinh', 'Tanh'],
      expression: '{Sinh[1],Cosh[1],Tanh[1]}',
      steps: [
        {
          heading: t('Follow the tangent', 'Suivre la tangente', '接線を追う'),
          body: t(
            'The horizontal pull stays constant because gravity acts vertically. The vertical pull grows with the length carried. The tangent tilts by the ratio of those pulls. Choose units so that a unit length of chain weighs as much as the horizontal pull. Then the slope must equal the length of the gold stretch.',
            'La traction horizontale reste constante car la pesanteur est verticale. La traction verticale croît avec la longueur portée. Leur rapport donne la pente. Choisissons l’unité de longueur pour que le poids d’une unité de chaîne égale la traction horizontale. La pente doit alors être égale à la longueur du tronçon doré.',
            '重力は鉛直なので水平の張力は一定です。鉛直成分は支える長さに比例し、両者の比が接線の傾きです。鎖 1 単位分の重さが水平に引く力と等しくなるよう長さの単位を選びます。すると傾きは金色の区間の長さと等しくなるはずです。',
          ),
          animated: true,
        },
        {
          heading: t('A difference gives the slope', 'Une différence donne la pente', '差が傾きを生む'),
          body: t(
            'Differentiate the two exponentials. The reflected one acquires a minus sign. This difference is sinh. Here it also measures arc length from the middle on the right.',
            'Dérivez les exponentielles. Le reflet prend un signe moins. Cette différence donne sinh. Ici, à droite, elle mesure aussi la longueur depuis le milieu.',
            '指数関数を微分すると鏡像の方に負号が付きます。これが sinh です。右半分では中央からの弧の長さも表します。',
          ),
          note: t(
            'Why length? A horizontal step dx rises by sinh(x) dx. By Pythagoras its tiny sloping length is √(1 + sinh²x) dx = cosh(x) dx. Adding those lengths from 0 to x gives sinh(x), the slope we needed.',
            'Pourquoi la longueur ? Un pas horizontal dx fait monter de sinh(x) dx. Par Pythagore, la petite longueur oblique vaut √(1 + sinh²x) dx = cosh(x) dx. En les additionnant de 0 à x, on obtient sinh(x), la pente cherchée.',
            'なぜ長さになるのでしょうか。横に dx 進むと高さは sinh(x) dx だけ増えます。三平方の定理で斜めの微小な長さは √(1 + sinh²x) dx = cosh(x) dx です。0 から x まで足すと、求めた傾きと同じ sinh(x) になります。',
          ),
          formula: "y'=\\sinh x=\\frac{e^x-e^{-x}}{2}",
        },
        {
          heading: t('A unit of chain', 'Une unité de chaîne', '鎖を1だけ進む'),
          body: t(
            'Now measure the rise per step along the chain, using s for distance walked. At x = 1 the slope is about 1.175. A short step along the chain gains about 0.762 units of height per unit travelled. This fraction is tanh.',
            'Mesurons maintenant la montée par pas le long de la chaîne. On note s la distance parcourue. En x = 1 la pente vaut environ 1,175. Pour une petite distance le long de la chaîne, le gain en hauteur par unité vaut environ 0,762. Cette fraction est tanh.',
            '今度は鎖に沿った 1 歩あたりの上昇を考え、歩いた距離を s と書きます。x = 1 で傾きは約1.175。鎖に沿って少し進むと単位距離あたり約0.762上がります。この比が tanh です。',
          ),
          formula: '\\frac{dy}{ds}=\\frac{\\sinh x}{\\cosh x}=\\tanh x',
        },
      ],
    },
    {
      id: 'recover',
      title: t('Reconstruct the distance', 'Retrouver la distance', '水平距離を逆算する'),
      references: ['ArcSinh', 'ArcCosh', 'ArcTanh'],
      expression: '{ArcSinh[1],ArcCosh[2],ArcTanh[1/2]}',
      steps: [
        {
          heading: t('When does the slope reach one?', 'Où la pente vaut-elle un ?', '傾きが1になる場所は？'),
          body: t(
            'We used x to predict a slope. An inverse function works backwards, finding x from a measured slope. Slide the contact point until the tangent makes a 45° angle. Inverting sinh puts the contact about 0.881 units to the right of centre.',
            'On a déduit la pente de x. Une fonction réciproque fait le trajet inverse et retrouve x à partir de la pente mesurée. Déplacez le contact jusqu’à une tangente à 45°. L’inverse de sinh place le contact à environ 0,881 unité à droite du centre.',
            'これまでは x から傾きを求めました。逆関数を使うと、測った傾きから x を求められます。接線が45度になる所を探します。sinh の逆関数を使うと中央の右約0.881です。',
          ),
          formula: 'x=\\operatorname{arsinh}(1)',
        },
        {
          heading: t(
            'Where is the height two?',
            'À quelle distance la hauteur vaut-elle deux ?',
            '高さが2になる場所は？',
          ),
          body: t(
            'A horizontal line cuts the chain twice. Inverse cosh returns the right-hand distance, about 1.317. Reflect it for the other answer.',
            'Une horizontale coupe la chaîne deux fois. L’inverse de cosh donne la distance à droite, environ 1,317. Son opposé donne l’autre réponse.',
            '水平線は鎖と2回交わります。cosh の逆関数は右側の距離約1.317を返し、符号を変えると左側です。',
          ),
          formula: 'x=\\pm\\operatorname{arcosh}(2)',
        },
        {
          heading: t('Half a unit of rise', 'Une demi-unité de montée', '上昇率が半分の所'),
          body: t(
            'A vertical gain of half the distance walked gives x ≈ 0.549. The vertical fraction stays strictly between −1 and 1 along any finite stretch. Those are the limits for inverse tanh.',
            'Une montée égale à la moitié du chemin donne x ≈ 0,549. La fraction verticale reste strictement entre −1 et 1 sur tout tronçon fini. C’est le domaine de l’inverse de tanh.',
            '進んだ距離の半分だけ上がる点は x ≈ 0.549 です。有限の位置で鉛直成分の比は常に −1 と1の間です。これが tanh の逆関数の定義域です。',
          ),
          formula: 'x=\\operatorname{artanh}(1/2)',
        },
      ],
    },
  ],
} satisfies Course

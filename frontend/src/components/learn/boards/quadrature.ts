import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'quadrature',
  title: t(
    'How much water passed the gauge?',
    'Combien d’eau a franchi la jauge ?',
    '流量計を通った水は合計何リットル？',
  ),
  subtitle: t(
    'Place a few readings where they matter. Follow a sharp surge, a spike at the edge and a trickle that never quite ends.',
    'Choisissez où mesurer le débit. Suivez une pointe soudaine, un pic au bord et un filet d’eau sans fin.',
    'どこで流量を測ればよいでしょう。急な増水、端での鋭い山、いつまでも続く細い流れを追います。',
  ),
  lessons: [
    {
      id: 'weights',
      title: t('Where should we take a reading?', 'Où prendre une mesure ?', 'どこで測る？'),
      references: ['NIntegrate', 'Sqrt'],
      expression: '{(1/2)^2,N[(1/2-1/(2*Sqrt[3]))^2/2+(1/2+1/(2*Sqrt[3]))^2/2],NIntegrate[x^2,{x,0,1}]}',
      steps: [
        {
          heading: t('From flow to volume', 'Du débit au volume', '流量から水量へ'),
          body: t(
            'During one hour a pump speeds up. At time x in hours its flow is x² litres per hour. A short slice of time times its flow gives a small volume. The area under the curve adds up all these slices.',
            'Pendant une heure, une pompe accélère. Au temps x en heures, son débit est de x² litres par heure. Multiplier une courte durée par le débit donne un petit volume. L’aire sous la courbe additionne ces tranches.',
            '1 時間かけてポンプの勢いが増します。開始から x 時間後の流量は毎時 x² リットル。短い時間に流量を掛ければ少量の水の体積になり、曲線の下の面積がそれらをすべて足した水量です。',
          ),
          formula: 'V=\\int_0^1 x^2\\,dx',
          animated: true,
        },
        {
          heading: t(
            'A single reading falls short',
            'Une seule mesure sous-estime le volume',
            '1 回だけでは少ない',
          ),
          body: t(
            'The midpoint reading is ¼ litre per hour. Holding that value for a whole hour gives a rectangle of area ¼. The curve rises faster near the end, so this estimate misses water. Averaging only the two endpoint readings gives too much, ½.',
            'À mi-parcours on lit ¼ de litre par heure. Prolonger ce débit sur une heure donne un rectangle d’aire ¼. La courbe monte plus vite à la fin, d’où un manque. La moyenne des deux extrémités donne au contraire trop, ½.',
            '中間の流量は毎時 ¼ リットルです。1 時間それが続くと見れば長方形の面積は ¼。終わりほど急に上がるため、水量を少なく見積もります。逆に両端の平均だけなら ½ と多すぎます。',
          ),
          formula: 'f(1/2)=1/4,\\qquad\\frac{f(0)+f(1)}2=1/2',
        },
        {
          heading: t('Two readings that balance', 'Deux mesures bien placées', '2 点でつり合わせる'),
          body: t(
            'Place the readings the same distance d either side of the midpoint. Their average is ¼ + d². Choose d² = 1/12 so this becomes the correct ⅓ litre. Symmetry also balances odd powers about the middle. This two-point Gauss rule works for every cubic.',
            'Plaçons les mesures à distance égale d du milieu. Leur moyenne vaut ¼ + d². Prenons d² = 1/12 pour obtenir le bon tiers de litre. La symétrie équilibre aussi les puissances impaires autour du milieu. Cette règle de Gauss à deux points convient à tout polynôme de degré au plus trois.',
            '中点から左右に同じ距離 d だけ離すと、平均は ¼ + d² です。d² = 1/12 なら正しい ⅓ リットルになります。中心からの奇数乗も左右でつり合います。この 2 点ガウス公式は 3 次以下のすべての多項式に使えます。',
          ),
          formula: 'x_{1,2}=\\tfrac12\\pm\\tfrac{1}{2\\sqrt3}',
          animated: true,
          note: t(
            'A weighted sum of readings is a quadrature rule. Native GaussRule::legendre_on builds the nodes and weights for a chosen interval. The notebook calculates the two-point estimate and checks it with NIntegrate, which uses Romberg quadrature.',
            'Une formule de quadrature est une somme pondérée de mesures. GaussRule::legendre_on fournit les points et les poids sur un intervalle donné. Le carnet calcule les deux termes puis vérifie avec NIntegrate, qui utilise Romberg.',
            '測定値を重み付きで足すのが数値積分公式です。GaussRule::legendre_on は指定区間の節点と重みを作ります。ノートでは 2 点の結果を計算し、ロンバーグ法の NIntegrate で確かめます。',
          ),
        },
      ],
    },
    {
      id: 'panels',
      title: t('Zoom in on the difficult part', 'Agrandir la zone difficile', '難しい場所を拡大する'),
      references: ['NIntegrate'],
      expression:
        '{NIntegrate[1/4-x,{x,0,1/4}]+NIntegrate[x-1/4,{x,1/4,1}],NIntegrate[1/(1+400*(x-3/4)^2),{x,0,1}]}',
      steps: [
        {
          heading: t('Mark a known corner', 'Signaler un coude connu', '分かっている折れ目で切る'),
          body: t(
            'A different pump slows to zero at a quarter hour and speeds up again. Put a boundary at that instant. Each side is now a straight ramp. The two triangles have areas 1/32 and 9/32, so together they carry 5/16 litre.',
            'Une autre pompe ralentit jusqu’à s’arrêter au quart d’heure puis repart. Fixons une limite à cet instant. Chaque côté devient une droite. Les triangles ont pour aires 1/32 et 9/32, soit 5/16 de litre en tout.',
            '別のポンプは 15 分で流量が 0 になり、また増え始めます。そこで区間を切れば両側が直線です。二つの三角形の面積は 1/32 と 9/32 なので、合わせて 5/16 リットルです。',
          ),
          formula: 'f(x)=\\vert x-1/4\\vert',
          note: t(
            'The notebook adds two finite integrals. The native integrate_piecewise function accepts ordered breakpoints and shares the error target across the pieces.',
            'Le carnet additionne deux intégrales finies. La fonction integrate_piecewise accepte les points de coupe ordonnés et partage la tolérance entre les morceaux.',
            'ノートは有限区間の積分を二つ足します。puremp の integrate_piecewise は順序付きの分割点を取り、区間全体で誤差の目標を共有します。',
          ),
        },
        {
          heading: t(
            'Ask two rules about one surge',
            'Deux estimations pour une poussée',
            '一つの山を二つの方法で測る',
          ),
          body: t(
            'Now the flow surges near ¾ hour. A seven-point Gauss estimate gives 0.1363. The Kronrod rule keeps those locations and adds eight more, changing the weights too. Its estimate is 0.1344. The gap suggests where more readings might help.',
            'Le débit culmine maintenant vers ¾ d’heure. Les sept points de Gauss donnent 0,1363. La règle de Kronrod conserve ces positions et en ajoute huit en changeant aussi les poids. Elle donne 0,1344. L’écart indique où approfondir les mesures.',
            '今度は 45 分付近で流量が急増します。ガウス 7 点で 0.1363。クロンロッド公式ではその位置を残して 8 点を追加し、重みも変えます。結果は 0.1344。この差がさらに測る場所の手掛かりです。',
          ),
          formula: 'f(x)=\\frac{1}{1+400(x-3/4)^2}',
          animated: true,
        },
        {
          heading: t('Spend readings near the peak', 'Concentrer les mesures sur le pic', '山の近くに測定を集める'),
          body: t(
            'Cut the panel with the largest gap in half and repeat. After the first split the estimates actually disagree more. Another split lays out the peak clearly. With five panels the estimate settles near 0.143881 litre. A thin spike between all the readings could still be missed.',
            'Coupons en deux la partie où l’écart est maximal et recommençons. Après la première coupe, le désaccord augmente. La coupe suivante révèle mieux le pic. Avec cinq parties, on approche 0,143881 litre. Une pointe étroite entre les mesures pourrait encore passer inaperçue.',
            '差が最大の区間を半分にして繰り返します。最初の分割ではかえって差が大きくなり、次の分割で山の形が見えてきます。5 区間で約 0.143881 リットルに落ち着きますが、すべての測定点の間に隠れた細い山は見逃し得ます。',
          ),
          formula: '\\widehat e=\\sum_j\\vert K_{15,j}-G_{7,j}\\vert',
          animated: true,
          note: t(
            'Native integrate_gauss_kronrod uses 15 readings at first and 30 for each split. The board shows the embedded estimates. NIntegrate provides an independent numerical comparison.',
            'La fonction integrate_gauss_kronrod utilise 15 mesures au départ puis 30 par coupe. Le dessin montre les estimations imbriquées. NIntegrate fournit un calcul numérique indépendant.',
            'integrate_gauss_kronrod は最初に 15 点、分割ごとに 30 点を使います。図は組み合わせた公式の推定値です。NIntegrate は別の数値計算で比較します。',
          ),
        },
      ],
    },
    {
      id: 'limits',
      title: t(
        'What if the graph never fits?',
        'Et si la courbe sort du cadre ?',
        'グラフが枠に収まらなかったら？',
      ),
      references: ['NIntegrate', 'Tanh', 'Sinh'],
      expression:
        '{(1+Tanh[Pi/2*Sinh[0]])/2,NIntegrate[2,{t,0,1}],NIntegrate[1/(1+x)^2,{x,0,9}],NIntegrate[1,{t,0,1}]}',
      steps: [
        {
          heading: t('An endless height, a finite area', 'Hauteur infinie, aire finie', '高さが無限でも面積は有限'),
          body: t(
            'Consider the idealized rate 1/√x. It shoots up at zero. Write x = t² so a tiny step dt covers width 2t dt. The growing height 1/t cancels the shrinking width factor. The new height is just 2, giving area 2.',
            'Prenons le débit idéal 1/√x. Il s’envole près de zéro. Posons x = t². Un petit pas dt couvre une largeur 2t dt. La hauteur 1/t compense le rétrécissement. La nouvelle hauteur vaut simplement 2 et l’aire aussi.',
            '理想化した流量 1/√x は 0 の近くで限りなく大きくなります。x = t² とすると、小さな刻み dt は幅 2t dt に対応します。高さ 1/t と縮む幅の係数が打ち消し合い、新しい高さも面積も 2 です。',
          ),
          formula: '\\int_0^1\\frac{dx}{\\sqrt{x}}=\\int_0^1 2\\,dt',
        },
        {
          heading: t('Cluster readings at both ends', 'Resserrer les points aux deux bouts', '両端に点を集める'),
          body: t(
            'A more general trick sends evenly spaced marks on a new ruler through two functions, sinh then tanh. The outer marks crowd towards both ends of the interval. Each gets a weight reflecting its tiny width. This helps integrate many endpoint spikes without sampling the spike itself.',
            'Une astuce plus générale transforme une règle graduée régulièrement avec deux fonctions, sinh puis tanh. Les points se tassent aux deux bouts. Chacun reçoit un poids lié à sa faible largeur. On intègre ainsi de nombreux pics aux extrémités sans mesurer leur sommet.',
            'より一般的な方法では等間隔の目盛りを sinh と tanh の順に通します。両端ほど点が密になり、各点には小さな幅に応じた重みが付きます。端の頂点そのものを測らずに多くの特異な積分を計算できます。',
          ),
          formula: 'x=\\tfrac12\\left[1+\\tanh\\!\\left(\\tfrac\\pi2\\sinh u\\right)\\right]',
          animated: true,
          note: t(
            'Native integrate_tanh_sinh reuses earlier readings as the step halves. NIntegrate samples endpoints, so the notebook uses the regularized constant above.',
            'La fonction integrate_tanh_sinh réutilise les mesures quand le pas est divisé par deux. NIntegrate évalue les extrémités, donc le carnet utilise la constante régularisée ci-dessus.',
            'integrate_tanh_sinh は刻みを半分にするたびに以前の値を再利用します。NIntegrate は端も評価するので、ノートでは先ほどの定数に変換しています。',
          ),
        },
        {
          heading: t(
            'Fit infinite time onto one ruler',
            'Ramener l’infini à une règle',
            '無限の時間を一本の物差しに',
          ),
          body: t(
            'For a trickle 1/(1+x)², the first nine hours deliver 0.9 litre. Could we count the rest? Put t = 1/(1+x). Every equal slice of t represents the same volume. The whole future fits between t = 1 and 0, giving one litre in all.',
            'Pour un filet d’eau de débit 1/(1+x)², neuf heures donnent 0,9 litre. Et la suite ? Posons t = 1/(1+x). Chaque tranche égale de t représente un même volume. Tout l’avenir tient entre t = 1 et 0, soit un litre au total.',
            '流量 1/(1+x)² の細い流れは最初の 9 時間で 0.9 リットル。残りも数えるには t = 1/(1+x) と置きます。t を等分すると水量も等分されます。これから先すべてが t = 1 と 0 の間に収まり、合計は 1 リットルです。',
          ),
          formula: '\\int_0^\\infty\\frac{dx}{(1+x)^2}=\\int_0^1 t^2\\,\\frac{dt}{t^2}=1',
          animated: true,
          note: t(
            'This is the infinite-tail substitution used by integrate_piecewise with starting point zero. For an improper integral, justify convergence separately on each tail. A small difference between rules cannot do that for us.',
            'C’est le changement de variable de integrate_piecewise pour une queue infinie partant de zéro. Il faut justifier séparément la convergence de chaque queue d’une intégrale impropre. Un faible écart entre règles ne suffit pas.',
            'これは integrate_piecewise が 0 から無限までの区間に使う変換です。広義積分では左右それぞれの収束を別途確かめます。公式同士の差が小さいだけでは収束は分かりません。',
          ),
        },
      ],
    },
  ],
} satisfies Course

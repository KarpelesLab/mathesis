import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'iteration',
  title: t('How warm is the middle of the bar?', 'Quelle température au cœur de la barre ?', '棒の真ん中は何度？'),
  subtitle: t(
    'Let neighbouring sensors trade readings. Then find a faster route to equilibrium.',
    'Faites dialoguer des capteurs voisins, puis trouvez une voie plus rapide vers l’équilibre.',
    '隣の温度計の値で予測を直し、つり合いに早く到達する道を探します。',
  ),
  lessons: [
    {
      id: 'heat',
      title: t('Two missing temperatures', 'Deux températures manquantes', '分からない温度は二つ'),
      references: ['LinearSolve', 'SparseEntries'],
      expression:
        '{LinearSolve[{{2,-1},{-1,2}},{0,90}],SparseEntries[{{2,-1,0,0},{-1,2,-1,0},{0,-1,2,-1},{0,0,-1,2}}]}',
      steps: [
        {
          heading: t('Two ends held steady', 'Les extrémités restent fixes', '両端の温度は一定'),
          body: t(
            'Hold the ends of a uniform metal bar at 0 and 90 degrees. Insulate the sides. At equilibrium, each interior sensor halfway between its neighbours reads their average. Call the two readings x and y.',
            'Maintenons les bouts d’une barre métallique uniforme à 0 et 90 degrés. Isolons les côtés. À l’équilibre, chaque capteur intérieur à mi-distance de ses voisins indique leur moyenne. Appelons x et y les deux valeurs.',
            '一様な金属棒の両端を 0 度と 90 度に保ち、側面を断熱します。つり合うと、両隣から等距離にある温度計の値は両隣の平均になります。内側の二つを x と y と呼びます。',
          ),
          formula: 'x=(0+y)/2,\\qquad y=(x+90)/2',
        },
        {
          heading: t('Guess, average, repeat', 'Estimer, moyenner, recommencer', '予想して平均し、繰り返す'),
          body: t(
            'Start both guesses at zero. Using the old values together, the first update gives 0 and 45. The next gives 22.5 and 45. Repeat and the guesses close in on 30 and 60. These rounds of averaging are a calculation, with no clock time assigned.',
            'Partons de deux zéros. En utilisant ensemble les anciennes valeurs, on obtient d’abord 0 et 45, puis 22,5 et 45. En répétant, on se rapproche de 30 et 60. Ces tours de calcul n’ont pas de durée physique imposée.',
            'どちらも 0 から始め、前の値だけを使って同時に更新します。最初は 0 と 45、次は 22.5 と 45。繰り返すと 30 と 60 に近づきます。この反復の回数は計算の回数で、実際の経過時間とは別です。',
          ),
          note: t(
            'The small k counts rounds. At round two, x uses the previous y = 45 and y still uses the previous x = 0. That is why only one guess changes in this round.',
            'L’indice k compte les tours. Au deuxième tour, x utilise l’ancien y = 45 et y utilise encore l’ancien x = 0. Voilà pourquoi une seule estimation change cette fois.',
            '右下の k は更新回数です。2 回目は x に前の y = 45 を使い、y にはまだ前の x = 0 を使います。だから今回は片方の予想だけが変わります。',
          ),
          formula: '\\binom{x_{k+1}}{y_{k+1}}=\\tfrac12\\binom{y_k}{x_k+90}',
          animated: true,
        },
        {
          heading: t('Only immediate neighbours', 'Seulement les voisins directs', '必要なのはすぐ隣だけ'),
          body: t(
            'Move the unknowns to the left. Each sensor contributes 2 times itself minus its interior neighbours. Even with a thousand sensors, each row needs at most three entries. A sparse matrix stores just those connections. The board extends our chain to four unknowns.',
            'Rassemblons les inconnues à gauche. Chaque ligne prend deux fois la mesure locale et soustrait les voisines intérieures. Même avec mille capteurs, trois coefficients par ligne suffisent. Une matrice creuse conserve ces seuls liens. Le dessin passe à quatre inconnues.',
            '未知数を左に集めます。各行では自分を 2 倍し、内側の隣の値を引きます。温度計が千個あっても 1 行に必要な係数は高々三つ。疎行列はこうしたつながりだけを保存します。図では未知数を四つに増やしています。',
          ),
          formula: '2x-y=0,\\qquad -x+2y=90',
          note: t(
            'The notebook first solves our two equations, then lists the ten nonzero entries of the four-sensor matrix. SparseDot can compute a matrix product while skipping zeros.',
            'Le carnet résout nos deux équations, puis liste les dix termes non nuls de la matrice à quatre capteurs. SparseDot permet de calculer un produit en ignorant les zéros.',
            'ノートでは二つの式を解いてから、温度計 4 個の場合の非零要素 10 個を表示します。SparseDot なら 0 を飛ばして行列の積を計算できます。',
          ),
        },
      ],
    },
    {
      id: 'route',
      title: t('A shorter route to equilibrium', 'Un chemin plus court vers l’équilibre', 'つり合いへの近道'),
      references: ['SparseDot', 'Dot'],
      expression:
        '{SparseDot[{{2,-1},{-1,2}},{{0},{45}}],Dot[{{0,90}},Dot[{{2,-1},{-1,2}},{{45},{45/2}}]],SparseDot[{{2,-1},{-1,2}},{{30},{60}}]}',
      steps: [
        {
          heading: t('A landscape of guesses', 'Une carte des estimations', '予想を地図にする'),
          body: t(
            'Averaging the neighbours led the two sensors towards 30 and 60 degrees. Can we get there faster? Plot every guess as a point with x across and y up. Add the squares of the three temperature jumps between 0 and 90 degrees. The rings join guesses with equal totals.',
            'La moyenne des voisins rapprochait les deux capteurs de 30 et 60 degrés. Peut-on y arriver plus vite ? Plaçons chaque estimation avec x à l’horizontale et y à la verticale. Additionnons les carrés des trois écarts entre 0 et 90 degrés. Les courbes relient les estimations de même somme.',
            '隣の平均を取ると 2 点の温度は 30 度と 60 度に近づきました。もっと早く着けるでしょうか。予想を横軸 x、縦軸 y の点にします。0 度から 90 度までの 3 区間の温度差を二乗して足し、合計が同じ点を線で結びます。',
          ),
          note: t(
            'The three jumps always sum to 90. If two differ, moving them closer together while keeping their sum reduces their squared total. The minimum occurs when all three equal 30.',
            'Les trois écarts totalisent toujours 90. Rapprocher deux écarts différents en gardant leur somme réduit la somme de leurs carrés. Au minimum, les trois valent 30.',
            '3 区間の差の合計は必ず 90 です。異なる二つの差を合計を保って近づければ二乗和は減ります。すべて 30 で最小です。',
          ),
          formula: 'F=x^2+(y-x)^2+(90-y)^2',
        },
        {
          heading: t('Follow the mismatch', 'Suivre l’écart', 'ずれの方向に進む'),
          body: t(
            'Write our equations as Au = b. The mismatch r = b − Au points downhill. At the origin it points straight up. Climb the y axis to the lowest value of F along this line, at y = 45. The new mismatch points right.',
            'Écrivons les équations Au = b. Le résidu r = b − Au indique la descente. À l’origine il pointe vers le haut du dessin. Montons sur l’axe y jusqu’au minimum de F sur cette droite, à y = 45. Le nouveau résidu pointe à droite.',
            '式を Au = b と書くと、残差 r = b − Au は F が下がる方向を向きます。原点では真上です。y 軸上で F が最も小さくなる y = 45 まで進むと、新たな残差は右を向きます。',
          ),
          note: t(
            'A maps u = (x,y) to (2x − y, 2y − x), which should equal b = (0,90). For u = (0,45) we get (−45,90). Subtracting from b leaves (45,0), exactly half the negative gradient of F there.',
            'A envoie u = (x,y) sur (2x − y, 2y − x), avec pour cible b = (0,90). En (0,45) on obtient (−45,90). La différence avec b donne (45,0), soit la moitié de l’opposé du gradient de F.',
            'A は u = (x,y) を (2x − y, 2y − x) に写し、目標は b = (0,90) です。(0,45) なら結果は (−45,90)。b から引くと (45,0) で、F の勾配の −½ 倍です。',
          ),
          formula: 'r_0=(0,90),\\quad r_1=(45,0)',
          animated: true,
        },
        {
          heading: t(
            'Keep part of the first direction',
            'Garder une part de la première direction',
            '初めの方向を少し残す',
          ),
          body: t(
            'At (0,45) the second equation 2y − x = 90 already holds. To keep it true, move up half as far as you move right. Add one quarter of the original direction (0,90) to (45,0). Two thirds of the resulting arrow moves us by (30,15) to (30,60). Both equations now hold.',
            'En (0,45) la seconde équation 2y − x = 90 est déjà satisfaite. Pour la préserver, montons de la moitié du déplacement vers la droite. Ajoutons donc un quart de (0,90) à (45,0). Les deux tiers de cette flèche nous déplacent de (30,15) vers (30,60). Les deux équations sont satisfaites.',
            '(0,45) では既に 2y − x = 90 です。これを保つには右に動く半分だけ上に進みます。(45,0) に元の方向 (0,90) の ¼ を足します。その矢印の ⅔ だけ、つまり (30,15) 進むと (30,60) です。両方の式が成り立ちます。',
          ),
          formula: 'd_1=(45,22.5),\\quad d_0^\\mathsf{T} A d_1=0',
          animated: true,
          note: t(
            'This zero product defines conjugate directions. Here d₀ = r₀ and the quarter is the ratio of squared residual lengths. Native conjugate_gradient needs a symmetric positive definite matrix. This two-step result assumes exact arithmetic.',
            'Ce produit nul définit des directions conjuguées. Ici d₀ = r₀ et le quart est le rapport des carrés des normes des résidus. La fonction conjugate_gradient exige une matrice symétrique définie positive. Les deux pas supposent un calcul exact.',
            'この積が 0 の方向を共役と呼びます。d₀ = r₀ で、4 分の 1 は残差の長さの二乗の比です。puremp の conjugate_gradient には対称正定値行列が必要です。2 回での到達は厳密計算の場合です。',
          ),
        },
      ],
    },
    {
      id: 'scales',
      title: t('Change the measuring scale', 'Changer d’échelle', '目盛りを変える'),
      references: ['Inverse', 'Dot', 'Eigenvalues'],
      expression:
        '{Eigenvalues[{{1,0},{0,9}}],Dot[Inverse[{{1,0},{0,9}}],{{1,0},{0,9}}],Dot[Inverse[{{1,0},{0,9}}],{{2},{9}}]}',
      steps: [
        {
          heading: t('A narrow valley', 'Une vallée étroite', '細長い谷'),
          body: t(
            'Choosing the second direction carefully saved a detour on the temperature map. Can we also improve the map itself? Consider two controls with target (2,1). A unit error in y costs nine times as much as one in x. Following the steepest descent can bounce us across this narrow valley.',
            'Bien choisir la deuxième direction a évité un détour sur la carte des températures. Peut-on aussi améliorer la carte ? Prenons deux réglages de cible (2,1). Une unité d’erreur en y coûte neuf fois plus qu’en x. La plus forte pente peut nous faire zigzaguer dans cette vallée étroite.',
            '温度の地図では 2 歩目の方向を工夫して遠回りを避けました。地図自体も工夫できるでしょうか。目標が (2,1) の二つのつまみを考えます。y の誤差 1 は x の誤差 1 の 9 倍効きます。最急降下方向を進むと細い谷を往復することがあります。',
          ),
          formula: 'G=(x-2)^2+9(y-1)^2',
          animated: true,
        },
        {
          heading: t('Round out the contours', 'Arrondir les courbes', '等高線を丸くする'),
          body: t(
            'Count each vertical unit as three units on the drawing. The same error now makes circles because 9 = 3². In these coordinates steepest descent goes straight to the centre. Back in the original units this amounts to dividing the vertical residual by nine.',
            'Donnons trois fois plus de place à chaque unité verticale. Les courbes deviennent des cercles puisque 9 = 3². Dans ces coordonnées la plus forte pente mène droit au centre. Dans les unités initiales, cela revient à diviser le résidu vertical par neuf.',
            '縦の 1 目盛りを 3 倍に伸ばして描きます。9 = 3² なので等高線が円になります。この座標の最急降下方向は中心に直行します。元の単位では縦方向の残差を 9 で割るのと同じです。',
          ),
          note: t(
            'At the origin the residual is (2,9). The diagonal matrix M has entries 1 and 9. Solving Mz = (2,9) gives z = (2,1), the direct route to the target.',
            'À l’origine le résidu vaut (2,9). La matrice diagonale M porte 1 et 9. Résoudre Mz = (2,9) donne z = (2,1), le chemin direct vers la cible.',
            '原点での残差は (2,9)。対角行列 M の成分は 1 と 9 です。Mz = (2,9) を解くと z = (2,1) で目標へ直行できます。',
          ),
          formula: 'M^{-1}r=\\mathrm{diag}(1,1/9)\\,r',
          animated: true,
        },
        {
          heading: t('An affordable approximation', 'Une approximation peu coûteuse', '軽い計算で近似する'),
          body: t(
            'Here the diagonal M already equals the whole matrix, so the rescaled first move solves the problem. For a large coupled system use an inexpensive M that mimics A. Applying its inverse to a residual is called preconditioning. Check the original mismatch before stopping.',
            'Ici la diagonale M vaut déjà la matrice entière et un pas suffit. Pour un grand système couplé on choisit une matrice M peu coûteuse qui imite A. Appliquer son inverse au résidu est un préconditionnement. Avant de s’arrêter, vérifions le résidu initialement défini.',
            'ここでは対角成分 M が行列全体と一致し、1 歩で解けます。大きな連立方程式では A に似た計算の軽い M を使います。残差にその逆行列を作用させるのが前処理です。終了前には元の式で残差を確かめます。',
          ),
          formula: 'Mz=r,\\qquad r=b-Au',
          note: t(
            'In puremp, Jacobi uses the diagonal. Pass its solve operation to conjugate_gradient_preconditioned for suitable positive definite problems. A tiny residual still needs interpretation if A amplifies input errors.',
            'Dans puremp, Jacobi utilise la diagonale. Pour un problème symétrique défini positif, on peut fournir sa résolution à conjugate_gradient_preconditioned. Un faible résidu reste à interpréter si A amplifie les erreurs de données.',
            'puremp の Jacobi は対角成分を使います。対称正定値の問題では解く操作を conjugate_gradient_preconditioned に渡せます。入力の誤差が増幅される行列では、小さい残差も慎重に読みます。',
          ),
        },
      ],
    },
  ],
} satisfies Course

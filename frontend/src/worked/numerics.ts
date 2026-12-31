import { worked, t } from './types'
export default [
  worked(
    'interpolation',
    1,
    'Dot[{{3/8,3/4,-1/8}},{{0,0},{3,1},{4,4}}]',
    t(
      'Can two cameras share the same weights?',
      'Deux caméras peuvent-elles partager les poids ?',
      '2 台のカメラで同じ重みを使える？',
    ),
    t(
      'Yes, if the times agree. This dot product gives heights 7/4 and 1/4 from two columns. In native Rust, BarycentricInterpolator::polynomial computes grid weights once. Use set_values for a new column and eval_many for several times inside the sampled interval.',
      'Oui, si les instants coïncident. Le produit calcule 7/4 et 1/4 sur deux colonnes. En Rust, BarycentricInterpolator::polynomial calcule une fois les poids du maillage. Utilisez set_values pour une nouvelle colonne et eval_many pour plusieurs instants de l’intervalle mesuré.',
      '時刻が同じなら使えます。この積で 2 列から高さ 7/4 と 1/4 が出ます。Rust の BarycentricInterpolator::polynomial なら格子の重みを一度計算し、別の列には set_values、測定区間内の複数時刻には eval_many を使えます。',
    ),
  ),
  worked(
    'interpolation',
    1,
    '{(3/2)^2,D[x^2,x]}',
    t(
      'Do local quadratics agree on a square law?',
      'Des paraboles locales s’accordent-elles sur une loi carrée ?',
      '二次関数なら局所的な放物線でも合う？',
    ),
    t(
      'Any three distinct samples of x² recover it exactly. At 1.5 the value is 9/4 and the slope 2x is 3. This symbolic check illustrates Rust’s BarycentricInterpolator::floater_hormann at degree two. It blends consecutive triples into a rational fit. Query both quantities with eval_with_derivative.',
      'Trois points distincts de x² suffisent à le retrouver. En 1,5 la valeur est 9/4 et la pente 2x vaut 3. Ce calcul symbolique illustre BarycentricInterpolator::floater_hormann en Rust au degré deux. Il combine les triplets successifs en une fonction rationnelle. eval_with_derivative donne valeur et pente.',
      'x² 上の異なる 3 点から元の式を復元できます。1.5 で値は 9/4、傾き 2x は 3。これは Rust の BarycentricInterpolator::floater_hormann で次数を 2 にした場合の手計算です。連続する 3 点ずつから有理関数を作り、eval_with_derivative で値と傾きを得ます。',
    ),
  ),
  worked(
    'interpolation',
    2,
    '{D[(3*x-x^3)/2,{x,2}],3/4-1/8}',
    t(
      'Does smooth motion imply smooth bending?',
      'Une vitesse continue garantit-elle une courbure continue ?',
      '滑らかに動けば曲がり方もつながる？',
    ),
    t(
      'On the first piece the second derivative tends to −3. On the plateau it is zero. The notebook also checks the first piece’s area, 5/8. In Rust, CubicSpline::pchip preserves the plateau, second_derivative takes the right side of an interior knot and integral sums areas piece by piece.',
      'La dérivée seconde tend vers −3 à gauche et vaut zéro sur le palier. Le carnet vérifie aussi l’aire du premier morceau, 5/8. En Rust, CubicSpline::pchip préserve le palier, second_derivative prend la valeur à droite d’un nœud intérieur et integral additionne les aires par morceaux.',
      '初めの区間では 2 階微分が −3 に近づき、平らな部分では 0 です。最初の区間の面積 5/8 も手計算で確認します。Rust の CubicSpline::pchip は水平な区間を保ち、second_derivative は内部の節点で右側を使い、integral は区間ごとの面積を足します。',
    ),
  ),
  worked(
    'interpolation',
    2,
    '{D[t*(3-t)/2,t],D[t*(3-t)/2,{t,2}]}',
    t(
      'Could the arch repeat seamlessly?',
      'L’arche peut-elle se répéter sans raccord visible ?',
      'この弧を滑らかに繰り返せる？',
    ),
    t(
      'At times 0 and 3 the heights agree but the slopes are 1.5 and −1.5. The symbolic derivatives expose a kink. In native Rust, CubicSpline::periodic matches slopes and curvature across the seam. For an open curve, clamped sets endpoint slopes, natural sets endpoint second derivatives to zero and not_a_knot merges the first two and last two pieces.',
      'Aux temps 0 et 3 les hauteurs coïncident mais les pentes valent 1,5 et −1,5. La dérivation symbolique révèle un angle. En Rust, CubicSpline::periodic raccorde pentes et courbures. En courbe ouverte, clamped fixe les pentes aux extrémités, natural y annule les dérivées secondes et not_a_knot fusionne les deux premiers et les deux derniers morceaux.',
      '時刻 0 と 3 で高さは一致しても傾きは 1.5 と −1.5。式を微分すると折れ目が分かります。Rust の CubicSpline::periodic は端で傾きと曲率をそろえます。開曲線なら clamped で両端の傾きを指定、natural で端の 2 階微分を 0 にし、not_a_knot は最初と最後でそれぞれ 2 区間を一つの式にします。',
    ),
  ),
  worked(
    'interpolation',
    2,
    '{D[3*t^2-2*t^3,t],3*(1/2)^2-2*(1/2)^3}',
    t(
      'Can a lift stop gently at both floors?',
      'Un ascenseur peut-il partir et arriver en douceur ?',
      'エレベーターを両端でそっと止められる？',
    ),
    t(
      'This cubic has slope zero at 0 and 1 and reaches half height halfway through. Rust’s CubicSpline::hermite takes known slopes at every sample. If a sensor gives only heights, akima estimates slopes from nearby samples and makima adjusts the weights to reduce overshoot near flat regions.',
      'Cette cubique a une pente nulle en 0 et 1 et atteint la mi-hauteur à mi-parcours. En Rust, CubicSpline::hermite utilise les pentes connues en chaque point. Si le capteur donne seulement la hauteur, akima estime les pentes localement et makima ajuste les poids pour limiter les dépassements près des paliers.',
      'この 3 次式は 0 と 1 で傾きが 0、中間で高さも半分です。Rust の CubicSpline::hermite は各点の既知の傾きを使います。高さしかなければ akima は近くの点から傾きを推定し、makima は重みを調整して平坦部での行き過ぎを抑えます。',
    ),
  ),
  worked(
    'interpolation',
    3,
    '{Cos[Pi/18],Cos[0],2*8+1+2}',
    t(
      'How many readings does refinement cost?',
      'Combien de mesures pour affiner ?',
      '細かくすると測定は何回必要？',
    ),
    t(
      'With nine nodes the rightmost interior point is about 0.985. Lobatto reaches 1. This count illustrates Rust’s ChebyshevSeries::interpolate and interpolate_lobatto grids. After one doubling, interpolate_adaptive has used 17 grid readings plus two checks, 19 in total. Its Estimate can miss narrow peaks. ChebyshevPlan reuses a fixed grid and cosine transform.',
      'À neuf points le dernier point intérieur est vers 0,985. Lobatto atteint 1. Ce calcul illustre les grilles de ChebyshevSeries::interpolate et interpolate_lobatto en Rust. Après un doublement, interpolate_adaptive utilise 17 mesures et deux contrôles, soit 19. Son Estimate peut manquer un pic étroit. ChebyshevPlan réutilise grille et transformée en cosinus.',
      '9 点のとき内部点の一番右は約 0.985、ロバット点なら 1 です。Rust の ChebyshevSeries::interpolate と interpolate_lobatto の格子を比べる計算です。interpolate_adaptive では次数を一度倍にすると格子 17 点と検査 2 点の計 19 回。Estimate は狭い山を見逃すこともあります。ChebyshevPlan なら格子と余弦変換を再利用できます。',
    ),
  ),
  worked(
    'trajectories',
    1,
    '{7/2,13/4,25/8,2*13/4-7/2}',
    t(
      'Can two rough flights predict a better one?',
      'Peut-on combiner deux vols approximatifs ?',
      '粗い予測を二つ合わせると？',
    ),
    t(
      'Euler heights with 2, 4 and 8 steps overshoot by ½, ¼ and ⅛. Twice the second minus the first gives 3 exactly here. This illustrates extrapolation. Rust’s solve_ivp refines the entire interval using a modified midpoint rule on even grids for smooth nonstiff systems.',
      'Avec 2, 4 puis 8 pas d’Euler les excès sont ½, ¼ puis ⅛. Le double de la deuxième hauteur moins la première donne ici exactement 3. C’est une illustration de l’extrapolation. En Rust, solve_ivp raffine tout l’intervalle par une méthode du point milieu modifiée avec un nombre pair de pas pour les systèmes lisses non raides.',
      'オイラー法で 2、4、8 歩のとき超過は ½、¼、⅛。2 番目の高さを倍にして最初の高さを引くとちょうど 3 です。これが外挿の例です。Rust の solve_ivp は滑らかで硬くない系に対し、偶数分割と修正中点法で区間全体を細かくします。',
    ),
  ),
  worked(
    'trajectories',
    1,
    '{D[t*(4-t),t],D[t*(4-t),{t,2}]}',
    t('Where does the velocity come from?', 'D’où vient la vitesse ?', '速度はどこから来る？'),
    t(
      'Differentiating the answer gives 4−2t and then −2. Rust’s ode_dopri5 can integrate velocity alone when its rate is known. ode_dopri5_system tracks both height and velocity with adaptive steps. Ask for a positive tolerance and enough evaluations to avoid NumericalError::InvalidTolerance or EvaluationLimit.',
      'En dérivant la solution on trouve 4−2t puis −2. En Rust, ode_dopri5 peut suivre la seule vitesse si son taux est connu. ode_dopri5_system suit hauteur et vitesse à pas adaptatifs. Choisissez une tolérance positive et assez d’évaluations pour éviter NumericalError::InvalidTolerance ou EvaluationLimit.',
      '答えを微分すると 4−2t、さらに −2。Rust の ode_dopri5 は変化率が分かれば速度だけを追えます。ode_dopri5_system は高さと速度を可変の刻みで追います。許容誤差は正にし、計算回数も確保して NumericalError::InvalidTolerance や EvaluationLimit を避けます。',
    ),
  ),
  worked(
    'trajectories',
    2,
    '{4*(3/2)-(3/2)^2,4-2*(3/2)}',
    t('What happened between two frames?', 'Que s’est-il passé entre deux images ?', 'コマの間で何が起きた？'),
    t(
      'At 1.5 seconds the exact height and speed are 15/4 and 1. Use them to check a Rust simulation. ode_dopri5_dense returns an OdeTrajectory. Its times() lists accepted times and at(t) interpolates from stored states and slopes. The final error estimate excludes interpolation error.',
      'À 1,5 seconde la hauteur et la vitesse exactes valent 15/4 et 1. Vérifiez ainsi une simulation en Rust. ode_dopri5_dense donne une OdeTrajectory. times() liste les instants acceptés et at(t) interpole les états et pentes enregistrés. L’erreur finale estimée exclut celle de l’interpolation.',
      '1.5 秒で高さと速度の正確な値は 15/4 と 1。これで Rust の結果を確認できます。ode_dopri5_dense が返す OdeTrajectory の times() は採用した時刻を並べ、at(t) は保存した状態と傾きから補間します。最終誤差の推定に補間誤差は入りません。',
    ),
  ),
  worked(
    'trajectories',
    2,
    '{0-3,4-3,0-3,RealRootIntervals[{-4,4,-1},8]}',
    t(
      'How can one extra sample find two crossings?',
      'Une seule mesure de plus pour deux passages ?',
      '1 点増やすだけで二つの通過を見つけられる？',
    ),
    t(
      'At launch, peak and landing the offsets −3, 1, −3 give two sign changes. Rust’s events can sample midpoints. first_event with EventDirection::Falling selects a downward crossing in forward time. At level four a double root needs no sign change. component_roots isolates roots of the stored cubic. An OdeEvent bracket measures location uncertainty on that fit.',
      'Au départ, au sommet et à l’arrivée, les écarts −3, 1, −3 révèlent deux changements de signe. En Rust, events peut sonder les milieux. first_event avec EventDirection::Falling sélectionne une descente en temps croissant. Au niveau quatre, la racine double ne change pas le signe. component_roots isole les racines de la cubique enregistrée. L’encadrement de OdeEvent porte sur cet ajustement.',
      '投げ始め、頂点、着地で差は −3、1、−3。符号が 2 回変わります。Rust の events で中点を調べ、時間順なら first_event で EventDirection::Falling を指定し下降を選べます。高さ 4 では重根で符号は変わりません。component_roots なら保存した 3 次以下の式の根を分離できます。OdeEvent の幅は補間上の位置の不確かさです。',
    ),
  ),
  worked(
    'trajectories',
    3,
    'D[{-20*f,-q},{{f,q}}]',
    t(
      'Which rates does an implicit solver need?',
      'De quels taux un solveur implicite a-t-il besoin ?',
      '陰解法にはどんな変化率が必要？',
    ),
    t(
      'The diagonal −20, −1 and zeros off it show independent cooling. This symbolic Jacobian supplies the data needed by Rust’s ode_sdirk2_system and ode_bdf2_system. For one object use ode_sdirk2 or ode_bdf2. The first uses two implicit stages. The second starts that way then uses two accepted states. Compare one full step with two half steps to estimate error.',
      'Les termes diagonaux −20, −1 et les zéros ailleurs indiquent des refroidissements indépendants. Cette jacobienne symbolique est celle que demandent ode_sdirk2_system et ode_bdf2_system en Rust. Pour un objet, utilisez ode_sdirk2 à deux étapes implicites ou ode_bdf2, qui démarre ainsi puis utilise deux états acceptés. Comparez un pas entier à deux demi-pas pour estimer l’erreur.',
      '対角は −20、−1、ほかは 0 で独立に冷えます。式から求めたこのヤコビ行列を Rust の ode_sdirk2_system と ode_bdf2_system で使います。物体一つなら陰的な 2 段の ode_sdirk2 か、同じ方法で開始して以後は採用済みの二つの状態を使う ode_bdf2。1 歩と半分ずつの 2 歩を比べて誤差を見積もります。',
    ),
  ),
  worked(
    'gradients',
    1,
    '{(9-1)/2,(9+1/10-1)/2}',
    t(
      'What if the only data are two photos?',
      'Et si l’on a seulement deux photos ?',
      '写真が 2 枚しかないときは？',
    ),
    t(
      'Sample x² at 1 and 3. The slope estimate at 2 is 4. Adding 0.1 to the last reading shifts it to 4.05. In Rust, FiniteDifference reuses the weights −½, ½ for these locations. finite_difference_weights_exact gives exact rational weights. Noise in the samples remains.',
      'Échantillonnons x² en 1 et 3. En 2 la pente estimée vaut 4. Ajouter 0,1 à la dernière mesure la fait passer à 4,05. En Rust, FiniteDifference réutilise les poids −½, ½ pour ces positions. finite_difference_weights_exact donne les poids rationnels exacts. Le bruit des données reste.',
      'x² を 1 と 3 で測ると 2 での推定の傾きは 4。最後の値に 0.1 足すと 4.05 になります。Rust の FiniteDifference は重み −½、½ を再利用し、finite_difference_weights_exact は正確な有理数の重みを求めます。測定の雑音は残ります。',
    ),
  ),
  worked(
    'gradients',
    1,
    '{D[x*y,{{x,y}}],D[(4-t)*(1+t),t]}',
    t('Can we move both sides at once?', 'Peut-on déplacer les deux côtés ensemble ?', '両辺を同時に動かすと？'),
    t(
      'With direction (−1,1), the area slope at t = 0 is −1 + 4 = 3. The notebook differentiates symbolically. In Rust, Dual carries a value and a change. dual::gradient collects slopes for one output and dual::jacobian handles several. dual::directional_derivatives follows a chosen line to higher orders.',
      'Dans la direction (−1,1) la pente de l’aire en t = 0 vaut −1 + 4 = 3. Le carnet dérive symboliquement. En Rust, Dual porte une valeur et une variation. dual::gradient collecte les pentes d’une sortie et dual::jacobian traite plusieurs sorties. dual::directional_derivatives suit une droite jusqu’aux ordres supérieurs.',
      '方向 (−1,1) では t = 0 で面積の傾きは −1 + 4 = 3。ノートでは記号微分します。Rust の Dual は値と変化を運びます。出力一つなら dual::gradient、複数なら dual::jacobian で傾きを集めます。dual::directional_derivatives は指定方向の高階微分も求めます。',
    ),
  ),
  worked(
    'gradients',
    1,
    '{2*2+1,Dot[{{1,1},{1,4}},{{-1},{1}}]}',
    t(
      'How many measurements build a Jacobian?',
      'Combien de mesures pour construire la jacobienne ?',
      'ヤコビ行列を作るのに何回測る？',
    ),
    t(
      'Two inputs need five evaluations for centered differences including the centre. The exact check predicts rates 0 and 3. Rust’s finite_difference_jacobian samples nearby points while automatic_jacobian propagates one Dual seed per input. Their optional _parallel variants distribute independent work.',
      'Pour deux entrées les différences centrées requièrent cinq évaluations, centre compris. Le calcul exact prédit les taux 0 et 3. En Rust, finite_difference_jacobian évalue des points voisins et automatic_jacobian propage une variation Dual par entrée. Les variantes _parallel répartissent ces calculs indépendants.',
      '入力が二つなら中心を含め 5 回の評価で中心差分を求めます。厳密な計算では変化率は 0 と 3。Rust の finite_difference_jacobian は周辺を測り、automatic_jacobian は入力ごとに Dual の変化を伝えます。オプションの _parallel 版で独立な計算を分担できます。',
    ),
  ),
  worked(
    'gradients',
    2,
    '{(10/3)*(5/3)-6,(46/15)*(29/15)-6}',
    t('Does another Newton step help?', 'Un autre pas de Newton est-il utile ?', 'もう 1 歩進めると？'),
    t(
      'A further trade of 4/15 brings the area residual from −4/9 to −16/225. The perimeter stays fixed. This hand check illustrates solve_nonlinear in Rust. Its NonlinearSolution reports the largest absolute residual, here 16/225 after that step.',
      'Un échange supplémentaire de 4/15 porte le résidu d’aire de −4/9 à −16/225 à périmètre constant. Ce calcul manuel illustre solve_nonlinear en Rust. Sa NonlinearSolution indique le plus grand résidu absolu, ici 16/225 après ce pas.',
      'さらに 4/15 移すと周長は同じで面積の残差は −4/9 から −16/225 になります。Rust の solve_nonlinear の手計算例です。NonlinearSolution が示す残差の絶対値の最大値はこの段階では 16/225 です。',
    ),
  ),
  worked(
    'gradients',
    2,
    '{RealRootIntervals[{-6,5,-1},8],D[(x-3)^2,x]}',
    t(
      'Is finding a root like finding a minimum?',
      'Racine et minimum, est-ce la même chose ?',
      '根と最小点の違いは？',
    ),
    t(
      'The area residual x(5−x)−6 has roots 2 and 3. Only 3 lies between 2.5 and 4. In Rust, brent_root uses opposite signs at these endpoints. For a single valley such as (x−3)², minimize_brent returns the minimizing coordinate 3. The notebook checks both without calling the native searches.',
      'Le résidu x(5−x)−6 a pour racines 2 et 3. Seule 3 est entre 2,5 et 4. En Rust, brent_root utilise les signes opposés aux bornes. Pour un seul creux comme (x−3)², minimize_brent donne l’abscisse du minimum, 3. Le carnet vérifie les deux sans lancer ces recherches natives.',
      '面積の残差 x(5−x)−6 の根は 2 と 3。2.5 と 4 の間には 3 だけです。Rust の brent_root は区間両端の符号の違いを使います。(x−3)² のように谷が一つなら minimize_brent は最小にする座標 3 を返します。ノートではこれらの探索を呼ばずに結果を確認します。',
    ),
  ),
  worked(
    'gradients',
    2,
    '{D[(x-2)^2+(x-4)^2,x],(3-2)^2+(3-4)^2}',
    t('What if two rulers disagree?', 'Deux règles en désaccord ?', '二つのものさしが食い違ったら？'),
    t(
      'Readings of 2 and 4 cannot both be exact. The squared errors sum to 2 at x = 3, where the derivative vanishes. For many residuals Rust’s levenberg_marquardt fits them with damped steps using QR factorization. The notebook checks this small fit by differentiation.',
      'Les mesures 2 et 4 ne peuvent être toutes deux exactes. La somme des carrés des écarts vaut 2 en x = 3, où la dérivée s’annule. Pour plusieurs résidus, levenberg_marquardt en Rust utilise des pas amortis et une factorisation QR. Le carnet vérifie ce cas par dérivation.',
      '測定値 2 と 4 の両方に合わせることはできません。微分が 0 となる x = 3 で二乗誤差の和は 2。Rust の levenberg_marquardt は QR 分解を使い、歩幅を抑えながら多くの残差に合わせます。ここでは微分で確かめます。',
    ),
  ),
  worked(
    'gradients',
    3,
    '{D[((x+y-5)^2+(x*y-6)^2)/2,{{x,y}}],Dot[Transpose[{{1,1},{1,4}}],{{0},{-2}}]}',
    t(
      'Where do the backward weights come from?',
      'D’où viennent les poids en sens inverse ?',
      '逆向きの重みはどこから来る？',
    ),
    t(
      'At (4,1), differentiating the score and multiplying by the transposed Jacobian both give (−2,−8). Rust’s Reverse values record operations. ReverseTape::pullback propagates weights 0 and −2 from both residuals in one pass. For a single score, reverse_gradient starts with weight one.',
      'En (4,1), dériver le score ou multiplier par la jacobienne transposée donne (−2,−8). En Rust, les valeurs Reverse enregistrent les opérations. ReverseTape::pullback propage en une passe les poids 0 et −2 des deux résidus. Pour un score unique, reverse_gradient part du poids un.',
      '点 (4,1) では評価値の微分もヤコビ行列の転置との積も (−2,−8)。Rust の Reverse は演算を記録し、ReverseTape::pullback は二つの残差から重み 0 と −2 を一度に逆向きに伝えます。一つの評価値なら reverse_gradient は重み 1 で始めます。',
    ),
  ),
  worked(
    'gradients',
    3,
    '{D[(4-t)*(1+t),{t,2}],Dot[{{0,1},{1,0}},{{-1},{1}}]}',
    t(
      'How quickly does the area gain fade?',
      'À quel rythme le gain d’aire diminue-t-il ?',
      '面積の増え方はどう鈍る？',
    ),
    t(
      'The second derivative is −2. The area’s matrix of second derivatives sends (−1,1) to (1,−1). Dotting those vectors gives −2 again. This checks the idea behind Rust’s dual::hessian and dual::hessian_vector_product. minimize_trust_region uses curvature and compares predicted and actual gain to adjust the search radius.',
      'La dérivée seconde vaut −2. La matrice des dérivées secondes de l’aire envoie (−1,1) sur (1,−1). Leur produit scalaire redonne −2. C’est le principe de dual::hessian et dual::hessian_vector_product en Rust. minimize_trust_region utilise la courbure et compare le gain prédit au gain réel pour ajuster le rayon de recherche.',
      '2 階微分は −2。面積の 2 階微分を並べた行列は (−1,1) を (1,−1) に移します。この二つの内積も −2。Rust の dual::hessian と dual::hessian_vector_product の考え方です。minimize_trust_region は曲率を使い、予想と実際の改善量を比べて探索半径を調整します。',
    ),
  ),
  worked(
    'gradients',
    3,
    '{D[(x-3)^2,x],(7/2-3)^2,2*(7/2-3)}',
    t(
      'Can a positive slope mark the best width?',
      'Une pente positive pour la largeur optimale ?',
      '傾きが正でも最良の幅になる？',
    ),
    t(
      'Penalise distance from width 3. At the allowed lower bound 3.5 the penalty is ¼ and the slope is 1. The downhill step is blocked. In Rust, minimize_bounded respects box bounds. Its OptimizationResult reports a projected gradient. Without bounds, minimize_bfgs keeps a dense inverse curvature model and minimize_lbfgs stores recent changes only.',
      'Pénalisons l’écart à la largeur 3. À la borne 3,5 la pénalité vaut ¼ et la pente 1. La descente est bloquée. En Rust, minimize_bounded respecte les bornes et son OptimizationResult indique un gradient projeté. Sans bornes, minimize_bfgs garde une matrice dense approchant la hessienne inverse et minimize_lbfgs conserve les variations récentes.',
      '幅 3 からのずれを二乗します。下限 3.5 で値は ¼、傾きは 1。でも下り方向へは動けません。Rust の minimize_bounded は上下限を守り、OptimizationResult は射影した勾配を示します。制約がなければ minimize_bfgs は逆ヘッセ行列の近似を保持し、minimize_lbfgs は最近の変化だけを保存します。',
    ),
  ),
  worked(
    'gradients',
    3,
    '{7/2+3/2-5,7/2-7/2,((7/2)*(3/2)-6)^2/2}',
    t(
      'Does the best garden satisfy both rules?',
      'Le meilleur jardin respecte-t-il les deux règles ?',
      '最良の庭は両方の条件を満たす？',
    ),
    t(
      'The two constraint values vanish and the score is 9/32. In Rust, encode x+y−5 with Constraint::Equal and 3.5−x with Constraint::LessEqual. constrained_least_squares builds the score from residuals. minimize_constrained takes a general objective and may try infeasible points. Check feasibility and stationarity in ConstrainedResult.',
      'Les deux contraintes valent zéro et le score vaut 9/32. En Rust, utilisez Constraint::Equal pour x+y−5 et Constraint::LessEqual pour 3,5−x. constrained_least_squares forme le score à partir des résidus. minimize_constrained accepte un objectif général et peut tester des points non admissibles. Vérifiez faisabilité et stationnarité dans ConstrainedResult.',
      '二つの制約式は 0 で、評価値は 9/32。Rust では x+y−5 に Constraint::Equal、3.5−x に Constraint::LessEqual を使います。constrained_least_squares は残差から評価値を作り、minimize_constrained は一般の目的関数を取り、途中で制約外の点を試すこともあります。ConstrainedResult で制約と停留条件を確認します。',
    ),
  ),
]

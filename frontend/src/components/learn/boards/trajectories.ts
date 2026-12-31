import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'trajectories',
  title: t('Follow a moving ball', 'Suivre une balle en vol', '飛んでいくボールを追う'),
  subtitle: t(
    'Turn a speed into a path, spot a crossing between frames and see why fast and slow changes can be hard to simulate together.',
    'De la vitesse à la trajectoire, repérez un passage entre deux images puis découvrez le défi de simuler des variations rapides et lentes ensemble.',
    '速さから軌道を描き、コマの間で通過を捉え、速い変化と遅い変化が重なると起こる問題を見ます。',
  ),
  lessons: [
    {
      id: 'launch',
      title: t('From speed to height', 'De la vitesse à la hauteur', '速度から高さへ'),
      references: ['D'],
      expression: '{4-1,4*(1/2)+3*(1/2),D[4*t-t^2,t]}',
      steps: [
        {
          heading: t('Freeze the speed', 'Figer la vitesse', '速度を固定する'),
          body: t(
            'A ball leaves the ground at four height units per second. A second later, how high is it? Using only the launch speed gives four units. That is one Euler step. It ignores any change in speed during that second.',
            'Une balle quitte le sol à quatre unités de hauteur par seconde. Où sera-t-elle une seconde plus tard ? En utilisant la seule vitesse initiale on obtient quatre unités. Ce pas d’Euler ignore toute variation de vitesse pendant la seconde.',
            'ボールを上に投げます。初速は毎秒 4 目盛り。1 秒後の高さは？ 初めの速度だけを使うと 4 目盛りです。これがオイラー法の 1 ステップ。この間の速度変化は無視しています。',
          ),
          formula: 'h_{\\rm next}=h+v\\,\\Delta t',
          animated: true,
        },
        {
          heading: t('Use a fresh speed halfway', 'Actualiser la vitesse à mi-chemin', '途中で速度を更新する'),
          body: t(
            'In our model, upward speed drops by two every second. Half a second in, it is three. Using four for the first half and three for the second gives 3.5. Refreshing the speed more often bends the path toward the real arc.',
            'Dans notre modèle, la vitesse verticale baisse de deux par seconde. Au bout d’une demi-seconde elle vaut trois. Avec quatre puis trois sur deux demi-pas, la balle monte de 3,5. Des mises à jour plus fréquentes rapprochent le tracé de la trajectoire réelle.',
            'このモデルでは上向きの速度は毎秒 2 ずつ減ります。0.5 秒後には 3 です。前半は 4、後半は 3 で進めると高さは 3.5。こまめに更新すると軌道が本来の弧に近づきます。',
          ),
          formula: '\\tfrac12(4)+\\tfrac12(3)=3.5',
          animated: true,
        },
        {
          heading: t('Keep two numbers together', 'Suivre deux nombres à la fois', '二つの量を一緒に追う'),
          body: t(
            'Height changes at the current velocity. Velocity changes at a fixed rate. Together these rules form a system of ordinary differential equations. The exact height at one second is three. An adaptive Runge–Kutta solver samples several slopes to estimate the error and adjust the next step.',
            'La hauteur varie selon la vitesse, qui évolue à taux constant. Ces deux règles forment un système d’équations différentielles ordinaires. À une seconde la hauteur exacte vaut trois. Une méthode de Runge–Kutta adaptative utilise plusieurs pentes pour estimer l’erreur et ajuster le pas suivant.',
            '高さの変化率が速度で、速度の変化率は一定です。この組が連立常微分方程式です。正確には 1 秒後の高さは 3。刻み幅を変えるルンゲ・クッタ法では、いくつかの傾きから誤差を見積もり次の幅を決めます。',
          ),
          formula: "h'=v,\\quad v'=-2\\quad\\Rightarrow\\quad h=4t-t^2",
          animated: true,
        },
      ],
    },
    {
      id: 'events',
      title: t('When does it cross?', 'Quand passe-t-elle ?', '通過するのはいつ？'),
      references: ['RealRootIntervals'],
      expression: '{RealRootIntervals[{-3,4,-1},8],RealRootIntervals[{-4,4,-1},8]}',
      steps: [
        {
          heading: t('One height, two times', 'Une hauteur, deux instants', '同じ高さを 2 回通る'),
          body: t(
            'Stretch a ribbon at height three. The ball passes it once going up and once going down. A camera that records only launch and landing sees the ball below the ribbon both times. A single test for a change of sign misses both crossings.',
            'Tendons un ruban à la hauteur trois. La balle le franchit en montant puis en descendant. Une caméra qui ne filme que le départ et l’arrivée voit la balle sous le ruban les deux fois. Un seul test de changement de signe manque les deux passages.',
            '高さ 3 にリボンを張ります。ボールは上昇中と下降中に 1 回ずつ通ります。投げた瞬間と着地しか撮らないカメラでは、どちらもリボンの下。両端の符号の変化だけでは両方の通過を見逃します。',
          ),
          formula: 'h(t)-3=-(t-1)(t-3)',
          animated: true,
        },
        {
          heading: t('Find the downward crossing', 'Repérer la descente', '下降中の通過を探す'),
          body: t(
            'Check halfway through the flight. The ball is above the ribbon then. Keep the interval from there to landing and halve it to find the downward crossing. A solver can fill in missing frames with a cubic matching heights and slopes at both ends. For this parabola the fit is exact.',
            'À mi-vol la balle est au-dessus. Gardons l’intervalle qui va de cet instant à l’arrivée et coupons-le en deux pour trouver le passage en descente. Le solveur peut interpoler par une cubique qui reproduit hauteurs et pentes aux deux extrémités. Pour cette parabole le raccord est exact.',
            '飛行の中間点ではリボンより上です。そこから着地までに絞って二分すると下降中の通過が見つかります。両端の高さと傾きに合う 3 次以下の多項式で間の様子を補えます。この放物線ならぴったり一致します。',
          ),
          formula: 'h(2)>3,\\quad h(3)=3,\\quad h(4)<3',
          animated: true,
        },
        {
          heading: t('A touch without a crossing', 'Un contact sans traversée', '横切らずに触れる'),
          body: t(
            'Lift the ribbon to height four. The ball just touches it. Height minus four reaches zero twice in the algebraic sense, at a single time. The notebook returns a bracket and a multiplicity for each root. Isolating roots of a fitted curve cannot certify the accuracy of the flight model.',
            'Montons le ruban à quatre. La balle le frôle. La différence s’annule en un seul instant, une racine double. Le carnet donne un encadrement et une multiplicité par racine. Isoler les racines d’une courbe interpolée ne garantit pas la précision du modèle de vol.',
            'リボンを高さ 4 に上げると、ボールは触れるだけ。差は一つの時刻で 0 になり、代数的には重根です。ノートには各根の区間と重複度が出ます。補間した曲線の根を求めても、飛行モデルそのものの精度までは保証できません。',
          ),
          formula: 'h(t)-4=-(t-2)^2',
          animated: true,
        },
      ],
    },
    {
      id: 'stiff',
      title: t('When one clock races ahead', 'Deux rythmes très différents', '二つの時間尺度'),
      references: ['Exp'],
      expression: '{1-20*3/20,1/(1+20*3/20),Exp[-3]}',
      steps: [
        {
          heading: t('Two cooling rates', 'Deux vitesses de refroidissement', '二つの冷え方'),
          body: t(
            'Now follow two objects cooling toward room temperature. Both start one degree above it. The fast one loses heat at twenty times the rate of the slow one for the same temperature excess. After 0.15 time units one is almost cool while the other barely changed.',
            'Suivons deux objets initialement un degré au-dessus de la température ambiante. À écart égal le premier refroidit vingt fois plus vite. Après 0,15 unité de temps, l’un est presque à température ambiante et l’autre a peu changé.',
            '室温より 1 度高い二つの物体を追います。同じ温度差なら一方はもう一方の 20 倍の速さで冷えます。0.15 時間単位たつと一方はほぼ室温、もう一方はまだ少ししか冷えていません。',
          ),
          formula: "f'=-20f,\\quad q'=-q",
          animated: true,
        },
        {
          heading: t('The wrong side of zero', 'Du mauvais côté de zéro', 'ゼロを飛び越える'),
          body: t(
            'Take Euler steps of length 0.15. The fast temperature excess gets multiplied by −2 at every step. It flips sign and grows. A stable, fast decay forces tiny explicit steps even while we mostly care about the slow process. This is stiffness.',
            'Prenons des pas d’Euler de 0,15. L’écart rapide est multiplié par −2 à chaque pas. Il change de signe et grossit. Une décroissance rapide et stable impose de petits pas explicites même si l’évolution lente nous intéresse surtout. C’est la raideur.',
            '幅 0.15 のオイラー法では速い方の温度差が毎回 −2 倍。符号が変わり、大きくなってしまいます。安定に急減する成分のせいで、遅い変化だけを追いたいときにも陽解法の刻みを細かくする必要があります。これが硬さです。',
          ),
          formula: '1-20(0.15)=-2',
        },
        {
          heading: t('Use the arrival slope', 'Utiliser la pente à l’arrivée', '到着時の傾きを使う'),
          body: t(
            'Evaluate the cooling rate at the unknown next value and solve for it. This implicit Euler step multiplies the excess by ¼. It stays positive but still misses the true factor of about 0.050. Higher order implicit methods such as SDIRK2 and BDF2 need both the rate and how it changes with the state.',
            'Calculons le refroidissement à partir de la future valeur inconnue puis résolvons l’équation. Ce pas d’Euler implicite multiplie l’écart par ¼. Il reste positif mais loin du facteur exact, environ 0,050. Les méthodes implicites d’ordre supérieur SDIRK2 et BDF2 utilisent le taux et sa dérivée par rapport à l’état.',
            '次の未知の値から冷却速度を計算して方程式を解きます。この陰的オイラー法では温度差は ¼ 倍。正を保ちますが、正確な係数約 0.050 とは開きがあります。高次の陰解法 SDIRK2 や BDF2 は変化率と状態に関するその微分を使います。',
          ),
          formula: 'f_1=f_0-3f_1\\quad\\Rightarrow\\quad f_1=f_0/4',
        },
      ],
    },
  ],
} satisfies Course

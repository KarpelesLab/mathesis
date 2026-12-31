import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'dynamics',
  title: t('Differential equations', 'Équations différentielles', '微分方程式'),
  subtitle: t(
    'Watch light multiply, then ask how a rule for this instant determines a whole future.',
    'Regardez la lumière se multiplier. Comment une règle instantanée détermine-t-elle tout un avenir ?',
    '光の点を増やしましょう。瞬間の規則から未来の動きがどう決まるかを追います。',
  ),
  lessons: [
    {
      id: 'growth',
      title: t('Adding or multiplying?', 'Ajouter ou multiplier ?', '足す？掛ける？'),
      references: ['Power', 'Log2'],
      expression: '{1+6,2^6,Log2[64]}',
      steps: [
        {
          animated: true,
          heading: t('One new light per beat', 'Un point par battement', '一拍に一つ'),
          body: t(
            'Start with one light. At each beat switch on one more. After six beats there are seven. Equal intervals of time give equal increases. That is linear growth.',
            'Allumez un point, puis un autre à chaque battement. Après six battements il y en a sept. Le gain est le même à chaque intervalle. On parle de croissance affine.',
            '最初は光が一つ。一拍ごとに一つ点灯させると、6 拍後に 7 個になります。時間の間隔が同じなら増加量も同じ。これが直線的な増加です。',
          ),
          formula: 'L(n)=1+n',
        },
        {
          animated: true,
          heading: t('Each light makes a copy', 'Chaque point se dédouble', '一つずつが分身する'),
          body: t(
            'Give every lit point the power to light a neighbor. One becomes two, two become four, then eight. The more lights there are, the more join at each beat. Six doublings produce 64.',
            'Chaque point allumé en allume un autre. Un devient deux, puis quatre, puis huit. Plus il y a de points, plus il en arrive à chaque battement. Six doublements en donnent 64.',
            '点灯した光がそれぞれ隣に一つ光を生みます。1 から 2、4、8 と増えます。光が多いほど増える数も多くなり、6 回で 64 個です。',
          ),
          formula: 'L(n)=2^n',
        },
        {
          heading: t('Undo the growth', 'Remonter le temps', '増加を逆にたどる'),
          body: t(
            'Stack each generation into a column. A height of 32 belongs to beat five. Asking which exponent gives a chosen height is taking a logarithm. Each step back halves the height.',
            'Empilez chaque génération en colonne. La hauteur 32 correspond au cinquième battement. Chercher l’exposant qui donne une hauteur, c’est prendre un logarithme. En reculant, on divise par deux.',
            '世代ごとに光を積みます。高さ 32 は 5 拍目。ある高さになる指数を探すのが対数です。一歩戻ると高さは半分になります。',
          ),
          formula: '\\log_2(32)=5',
        },
      ],
    },
    {
      id: 'exponential',
      title: t('Where does e come from?', 'D’où vient e ?', 'e はどこから？'),
      references: ['Exp', 'E', 'N'],
      expression: '{(1+1/2)^2,N[(1+1/1000)^1000],N[E]}',
      steps: [
        {
          heading: t('Let brightness vary smoothly', 'Faire varier la luminosité', '明るさを連続量にする'),
          body: t(
            'The lights doubled because each one made a whole copy on the beat. What if new light can start contributing immediately? Now measure brightness instead of counting lights. Suppose the rate of increase is always one unit of brightness per unit already present, per second. Freezing the starting rate for a full second would take us from one to two.',
            'Les lumières doublaient parce que chacune créait une copie à chaque battement. Et si la lumière nouvelle pouvait contribuer aussitôt ? Mesurons la luminosité. Supposons qu’à chaque instant elle augmente d’une unité par seconde pour chaque unité présente. Garder la vitesse initiale une seconde nous mènerait de un à deux.',
            '拍ごとに光が一つずつ複製されるので、数は倍になりました。生まれた光がその瞬間から増え始めたらどうでしょうか。光の数を明るさに変えます。どの瞬間も明るさ 1 あたり毎秒 1 の速さで増えるとします。最初の速さのまま 1 秒進むと 1 から 2 になります。',
          ),
          formula: '1+1=2',
        },
        {
          heading: t('Update halfway through', 'Corriger à mi-parcours', '途中で速さを更新する'),
          body: t(
            'After half a second our estimate is 1.5. Use that brighter value as the new rate. The next half adds 0.75. Updating the rate twice gives 2.25 because the second gain is larger.',
            'Après une demi-seconde, notre estimation vaut 1,5. Prenons cette valeur pour nouvelle vitesse. La demi-seconde suivante ajoute 0,75. On obtient 2,25 car le second gain est plus grand.',
            '半秒で予測値は 1.5。その値を次の速さにすると、次の半秒で 0.75 増えます。後半の増加量が大きくなるので合計は 2.25 です。',
          ),
          note: t(
            'The rate is now 1.5 units per second. Over half a second that adds 1.5 × ½ = 0.75.',
            'La vitesse d’augmentation est maintenant de 1,5 unité par seconde. Sur une demi-seconde, on gagne 1,5 × ½ = 0,75 unité.',
            '今の増加率は毎秒 1.5 です。半秒の増加分は 1.5 × ½ = 0.75 になります。',
          ),
          formula: '\\left(1+\\tfrac12\\right)^2=2.25',
        },
        {
          heading: t('Update at every instant', 'À chaque instant', '瞬間ごとに更新する'),
          body: t(
            'Divide the second into n steps. Each multiplies our estimate by 1 plus 1/n. As the steps shrink, the final brightness approaches a fixed number called e. The smooth curve is the exponential function.',
            'Découpons la seconde en n pas. Chacun multiplie la valeur par 1 plus 1/n. Quand les pas raccourcissent, la valeur finale tend vers un nombre appelé e. La courbe lisse est l’exponentielle.',
            '1 秒を n 分割すると、毎回 1 + 1/n 倍です。刻みを細かくすると最終的な明るさは e という定数に近づきます。滑らかな曲線は指数関数です。',
          ),
          formula: '\\lim_{n\\to\\infty}(1+1/n)^n=e',
        },
      ],
    },
    {
      id: 'field',
      title: t('Read a field of slopes', 'Lire un champ de pentes', '傾きの場を読む'),
      references: ['ODESolve', 'Exp'],
      expression: 'ODESolve[y,{t,0,1},{y,1}]',
      steps: [
        {
          heading: t('A rule for the next moment', 'Une règle locale', '次の瞬間の規則'),
          body: t(
            'The curve tells us the brightness after one second, about 2.718. What tells it how to bend along the way? Write y for brightness and y′ for its rate of change. At height one, draw a short stroke with slope one. At height two use slope two. These little strokes show how a curve should leave each point.',
            'La courbe donne la luminosité au bout d’une seconde, environ 2,718. Qu’est-ce qui fixe sa forme en chemin ? Notons y la luminosité et y′ sa vitesse de variation. À hauteur un, traçons un segment de pente un. À hauteur deux, de pente deux. Ces traits indiquent la direction à suivre en chaque point.',
            '曲線から 1 秒後の明るさは約 2.718 と分かります。途中の曲がり方は何が決めているのでしょうか。明るさを y、変化の速さを y′ とします。高さ 1 では傾き 1、高さ 2 では傾き 2 の短い線を描きます。各点からどちらへ進むべきかが見えます。',
          ),
          formula: "y'=y",
        },
        {
          heading: t('A family of possible futures', 'Plusieurs avenirs possibles', 'いくつもの未来'),
          body: t(
            'A differential equation specifies a rate. Many curves obey this one. Start twice as bright and the whole path stays twice as high. The initial brightness C selects a single path.',
            'Une équation différentielle fixe une vitesse. Plusieurs courbes conviennent ici. En doublant la luminosité initiale, toute la courbe reste deux fois plus haute. La valeur initiale C choisit une trajectoire.',
            '微分方程式は変化の速さを指定します。初めの明るさを 2 倍にすれば、その後もずっと高さは 2 倍。初期値 C を決めると一本の曲線が決まります。',
          ),
          formula: 'y(0)=C,\\qquad y(t)=Ce^t',
        },
        {
          heading: t('Turn growth into fading', 'De la lumière au déclin', '増加から減衰へ'),
          body: t(
            'Reverse the sign of every slope. Bright points now fade faster and dim ones fade more slowly. Start at one and each second divides the remaining light by e. The curve tends to zero without reaching it in finite time.',
            'Inversons les pentes. Les points brillants faiblissent vite, les autres plus lentement. Partons de un. Chaque seconde divise par e la lumière restante. La courbe tend vers zéro sans l’atteindre en temps fini.',
            'すべての傾きの符号を逆にすると、明るいほど速く、暗いほどゆっくり減ります。1 から始めると 1 秒ごとに e で割った値になります。曲線は 0 に近づきますが有限の時間では届きません。',
          ),
          formula: "y'=-y,\\qquad y(0)=1\\Rightarrow y=e^{-t}",
        },
      ],
    },
  ],
} satisfies Course
